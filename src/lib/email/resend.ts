import { Resend } from 'resend';
import { createSupabaseAdminClient } from '@/lib/supabase/server';
import { SITE_CONFIG } from '@/config/site';

interface SendNotificationParams {
  submissionType: 'contact' | 'collaboration';
  submissionId: string;
  subject: string;
  html: string;
  replyTo: string;
}

export async function sendOwnerNotificationEmail({
  submissionType,
  submissionId,
  subject,
  html,
  replyTo,
}: SendNotificationParams): Promise<{
  status: 'sent' | 'failed' | 'queued';
  providerMessageId: string | null;
  error: string | null;
}> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'portfolio@nithinteja.in';
  const toEmail = process.env.OWNER_NOTIFICATION_EMAIL || SITE_CONFIG.contact.email;
  const adminDb = createSupabaseAdminClient();

  if (!apiKey || apiKey.includes('re_your')) {
    if (adminDb) {
      await adminDb.from('email_delivery_logs').insert({
        submission_type: submissionType,
        submission_id: submissionId,
        provider: 'resend',
        recipient: toEmail,
        delivery_status: 'queued',
        last_error: 'RESEND_API_KEY not configured yet',
      });
    }
    return {
      status: 'queued',
      providerMessageId: null,
      error: 'Email queued locally (Resend API key not configured).',
    };
  }

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from: `NITHIN TEJA® Portfolio <${fromEmail}>`,
      to: [toEmail],
      replyTo,
      subject,
      html,
    });

    if (result.error) {
      if (adminDb) {
        await adminDb.from('email_delivery_logs').insert({
          submission_type: submissionType,
          submission_id: submissionId,
          provider: 'resend',
          recipient: toEmail,
          delivery_status: 'failed',
          last_error: result.error.message,
        });
      }
      return {
        status: 'failed',
        providerMessageId: null,
        error: result.error.message,
      };
    }

    const messageId = result.data?.id ?? null;
    if (adminDb) {
      await adminDb.from('email_delivery_logs').insert({
        submission_type: submissionType,
        submission_id: submissionId,
        provider: 'resend',
        provider_message_id: messageId,
        recipient: toEmail,
        delivery_status: 'sent',
      });
    }

    return {
      status: 'sent',
      providerMessageId: messageId,
      error: null,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown email error';
    if (adminDb) {
      await adminDb.from('email_delivery_logs').insert({
        submission_type: submissionType,
        submission_id: submissionId,
        provider: 'resend',
        recipient: toEmail,
        delivery_status: 'failed',
        last_error: message,
      });
    }
    return {
      status: 'failed',
      providerMessageId: null,
      error: message,
    };
  }
}
