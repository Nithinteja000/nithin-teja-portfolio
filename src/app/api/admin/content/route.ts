import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin, recordAdminAuditLog } from '@/lib/supabase/auth';
import { createSupabaseAdminClient } from '@/lib/supabase/server';
import { revalidatePortfolioPaths } from '@/lib/cache/revalidate';
import {
  ADMIN_MANAGED_TABLES,
  type AdminManagedTable,
  validateAdminContentPayload,
} from '@/lib/validation/admin';

const ALLOWED_TABLES = new Set<string>(ADMIN_MANAGED_TABLES);
const OWNER_ONLY_TABLES = new Set<string>(['site_settings', 'contact_settings']);
const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function GET(req: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const table = req.nextUrl.searchParams.get('table') || '';
  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json({ error: 'Invalid table' }, { status: 400 });
  }

  const db = createSupabaseAdminClient();
  if (!db) {
    return NextResponse.json(
      { error: 'Supabase service key not configured' },
      { status: 503 }
    );
  }

  const { data, error } = await db
    .from(table)
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}

export async function POST(req: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const db = createSupabaseAdminClient();
  if (!db) {
    return NextResponse.json(
      { error: 'Supabase service key not configured' },
      { status: 503 }
    );
  }

  const body = (await req.json()) as {
    table?: string;
    payload?: Record<string, unknown>;
  };

  if (!body.table || !ALLOWED_TABLES.has(body.table) || !body.payload) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  if (OWNER_ONLY_TABLES.has(body.table) && admin.role !== 'owner') {
    return NextResponse.json(
      { error: 'Owner role required for global settings.' },
      { status: 403 }
    );
  }

  const validation = validateAdminContentPayload(
    body.table as AdminManagedTable,
    body.payload,
    'create'
  );
  if (!validation.success) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const { data, error } = await db
    .from(body.table)
    .insert(validation.data)
    .select('*')
    .single();

  if (error) {
    const status = error.code === '23505' ? 409 : 500;
    const message =
      error.code === '23505'
        ? 'A record with this slug or unique identifier already exists.'
        : error.message;
    return NextResponse.json({ error: message }, { status });
  }

  const recordSlug = (data as { slug?: string } | null)?.slug ?? null;
  revalidatePortfolioPaths(body.table, recordSlug);

  await recordAdminAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: 'create',
    targetTable: body.table,
    targetId: String((data as { id?: string }).id || ''),
    summary: `Created record in ${body.table}`,
  });

  return NextResponse.json({ data }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const db = createSupabaseAdminClient();
  if (!db) {
    return NextResponse.json(
      { error: 'Supabase service key not configured' },
      { status: 503 }
    );
  }

  const body = (await req.json()) as {
    table?: string;
    id?: string;
    payload?: Record<string, unknown>;
  };

  if (
    !body.table ||
    !ALLOWED_TABLES.has(body.table) ||
    !body.id ||
    !UUID_REGEX.test(body.id) ||
    !body.payload
  ) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  if (OWNER_ONLY_TABLES.has(body.table) && admin.role !== 'owner') {
    return NextResponse.json(
      { error: 'Owner role required for global settings.' },
      { status: 403 }
    );
  }

  const validation = validateAdminContentPayload(
    body.table as AdminManagedTable,
    body.payload,
    'update'
  );
  if (!validation.success) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const { data, error } = await db
    .from(body.table)
    .update(validation.data)
    .eq('id', body.id)
    .select('*')
    .single();

  if (error) {
    const status = error.code === '23505' ? 409 : 500;
    const message =
      error.code === '23505'
        ? 'A record with this slug or unique identifier already exists.'
        : error.message;
    return NextResponse.json({ error: message }, { status });
  }

  const recordSlug = (data as { slug?: string } | null)?.slug ?? null;
  revalidatePortfolioPaths(body.table, recordSlug);

  await recordAdminAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: 'update',
    targetTable: body.table,
    targetId: body.id,
    summary: `Updated record in ${body.table}`,
  });

  return NextResponse.json({ data });
}

export async function DELETE(req: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (admin.role !== 'owner') {
    return NextResponse.json(
      { error: 'Only the site owner can delete records.' },
      { status: 403 }
    );
  }

  const db = createSupabaseAdminClient();
  if (!db) {
    return NextResponse.json(
      { error: 'Supabase service key not configured' },
      { status: 503 }
    );
  }

  const table = req.nextUrl.searchParams.get('table') || '';
  const id = req.nextUrl.searchParams.get('id') || '';

  if (!ALLOWED_TABLES.has(table) || !UUID_REGEX.test(id)) {
    return NextResponse.json({ error: 'Invalid delete target' }, { status: 400 });
  }

  const { data: existing } = await db
    .from(table)
    .select('id, slug')
    .eq('id', id)
    .maybeSingle();

  const { error } = await db.from(table).delete().eq('id', id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  revalidatePortfolioPaths(table, (existing as { slug?: string } | null)?.slug ?? null);

  await recordAdminAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: 'delete',
    targetTable: table,
    targetId: id,
    summary: `Deleted record from ${table}`,
  });

  return NextResponse.json({ ok: true });
}
