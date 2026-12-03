import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin, recordAdminAuditLog } from '@/lib/supabase/auth';
import { createSupabaseAdminClient } from '@/lib/supabase/server';
import { revalidatePortfolioPaths } from '@/lib/cache/revalidate';

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const ALLOWED_MIME_TYPES = new Set([
  'image/webp',
  'image/png',
  'image/jpeg',
  'image/avif',
  'application/pdf',
]);
const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB cap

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

  const formData = await req.formData();
  const file = formData.get('file');
  const altText = String(formData.get('alt_text') || '').trim();
  const assetKind = String(formData.get('asset_kind') || 'image');

  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'No file provided' }, { status: 400 });
  }

  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: 'Unsupported file type. Allowed: WebP, PNG, JPEG, AVIF, PDF.' },
      { status: 400 }
    );
  }

  if (file.size > MAX_FILE_BYTES) {
    return NextResponse.json(
      { error: 'File exceeds 10 MB maximum upload limit.' },
      { status: 400 }
    );
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase();
  const bucket = assetKind === 'resume' ? 'resume' : 'portfolio-media';
  const filePath = `${Date.now()}-${safeName}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error: uploadError } = await db.storage
    .from(bucket)
    .upload(filePath, buffer, {
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) {
    return NextResponse.json({ error: uploadError.message }, { status: 500 });
  }

  const { data: urlData } = db.storage.from(bucket).getPublicUrl(filePath);
  const publicUrl = urlData.publicUrl;

  const { data: asset, error: assetError } = await db
    .from('media_assets')
    .insert({
      bucket,
      file_path: filePath,
      public_url: publicUrl,
      filename: safeName,
      mime_type: file.type,
      size_bytes: file.size,
      alt_text: altText,
      asset_kind: assetKind === 'resume' ? 'resume' : 'image',
      uploaded_by: admin.id,
    })
    .select('*')
    .single();

  if (assetError) {
    return NextResponse.json({ error: assetError.message }, { status: 500 });
  }

  // If uploaded as Resume PDF, update profile & contact_settings automatically
  if (assetKind === 'resume' && file.type === 'application/pdf') {
    await db
      .from('profile')
      .update({ resume_url: publicUrl, resume_filename: safeName })
      .neq('id', '00000000-0000-0000-0000-000000000000');
    await db
      .from('contact_settings')
      .update({ resume_url: publicUrl })
      .neq('id', '00000000-0000-0000-0000-000000000000');
    revalidatePortfolioPaths('profile');
  }

  revalidatePortfolioPaths('media_assets');

  await recordAdminAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: 'upload_media',
    targetTable: 'media_assets',
    targetId: asset.id,
    summary: `Uploaded ${assetKind}: ${safeName}`,
  });

  return NextResponse.json({ data: asset }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (admin.role !== 'owner') {
    return NextResponse.json(
      { error: 'Only the site owner can delete media assets.' },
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

  const id = req.nextUrl.searchParams.get('id') || '';
  if (!UUID_REGEX.test(id)) {
    return NextResponse.json({ error: 'Invalid asset ID' }, { status: 400 });
  }

  const { data: asset } = await db
    .from('media_assets')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (!asset) {
    return NextResponse.json({ error: 'Asset not found' }, { status: 404 });
  }

  await db.storage.from(asset.bucket).remove([asset.file_path]);
  await db.from('media_assets').delete().eq('id', id);

  revalidatePortfolioPaths('media_assets');

  await recordAdminAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: 'delete_media',
    targetTable: 'media_assets',
    targetId: id,
    summary: `Deleted media asset ${asset.filename}`,
  });

  return NextResponse.json({ ok: true });
}
