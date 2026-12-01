import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin, recordAdminAuditLog } from '@/lib/supabase/auth';
import { createSupabaseAdminClient } from '@/lib/supabase/server';

const ALLOWED_TABLES = new Set([
  'profile',
  'projects',
  'research',
  'case_studies',
  'experience',
  'education',
  'skills',
  'interests',
  'services',
  'contact_settings',
  'site_settings',
]);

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

  const { data, error } = await db
    .from(body.table)
    .insert(body.payload)
    .select('*')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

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

  if (!body.table || !ALLOWED_TABLES.has(body.table) || !body.id || !body.payload) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const { data, error } = await db
    .from(body.table)
    .update(body.payload)
    .eq('id', body.id)
    .select('*')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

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

  const db = createSupabaseAdminClient();
  if (!db) {
    return NextResponse.json(
      { error: 'Supabase service key not configured' },
      { status: 503 }
    );
  }

  const table = req.nextUrl.searchParams.get('table') || '';
  const id = req.nextUrl.searchParams.get('id') || '';

  if (!ALLOWED_TABLES.has(table) || !id) {
    return NextResponse.json({ error: 'Invalid delete target' }, { status: 400 });
  }

  const { error } = await db.from(table).delete().eq('id', id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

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
