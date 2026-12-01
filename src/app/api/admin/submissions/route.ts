import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin, recordAdminAuditLog } from '@/lib/supabase/auth';
import { createSupabaseAdminClient } from '@/lib/supabase/server';
import { sendOwnerNotificationEmail } from '@/lib/email/resend';

const VALID_STATUSES = new Set(['new', 'reviewed', 'contacted', 'closed']);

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
    type?: 'contact' | 'collaboration';
    id?: string;
    submission_status?: string;
    admin_notes?: string;
    retryEmail?: boolean;
  };

  if (!body.type || !body.id) {
    return NextResponse.json({ error: 'Missing submission target' }, { status: 400 });
  }

  const table =
    body.type === 'collaboration'
      ? 'collaboration_submissions'
      : 'contact_submissions';

  if (body.retryEmail) {
    const { data: record, error } = await db
      .from(table)
      .select('*')
      .eq('id', body.id)
      .single();
    if (error || !record) {
      return NextResponse.json({ error: 'Submission not found' }, { status: 404 });
    }

    const res = await sendOwnerNotificationEmail({
      submissionType: body.type,
      submissionId: body.id,
      subject: `[Retry Notification] ${body.type.toUpperCase()} from ${record.name}`,
      replyTo: record.email,
      html: `<p>Retried notification for submission ID <strong>${body.id}</strong> from ${record.name} (${record.email}).</p>`,
    });

    await recordAdminAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      action: 'retry_email',
      targetTable: table,
      targetId: body.id,
      summary: `Retried owner notification (${res.status})`,
    });

    return NextResponse.json({ ok: true, emailStatus: res.status });
  }

  if (body.submission_status && !VALID_STATUSES.has(body.submission_status)) {
    return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
  }

  const updates: Record<string, unknown> = {};
  if (body.submission_status) updates.submission_status = body.submission_status;
  if (body.admin_notes !== undefined) updates.admin_notes = body.admin_notes;

  const { data, error } = await db
    .from(table)
    .update(updates)
    .eq('id', body.id)
    .select('*')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await recordAdminAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: 'update_submission_status',
    targetTable: table,
    targetId: body.id,
    summary: `Updated submission status to ${body.submission_status || 'updated'}`,
  });

  return NextResponse.json({ data });
}
