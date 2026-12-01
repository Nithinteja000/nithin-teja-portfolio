import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { createSupabaseAdminClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  const secret = process.env.RESEND_WEBHOOK_SECRET;
  const rawBody = await req.text();

  if (secret && !secret.includes('whsec_your')) {
    const signature = req.headers.get('svix-signature') || '';
    const msgId = req.headers.get('svix-id') || '';
    const timestamp = req.headers.get('svix-timestamp') || '';

    if (!signature || !msgId || !timestamp) {
      return NextResponse.json({ error: 'Missing signature' }, { status: 401 });
    }

    const signedContent = `${msgId}.${timestamp}.${rawBody}`;
    const secretBytes = Buffer.from(secret.replace(/^whsec_/, ''), 'base64');
    const expected = crypto
      .createHmac('sha256', secretBytes)
      .update(signedContent)
      .digest('base64');

    const matches = signature.split(' ').some((part) => {
      const [, sig] = part.split(',');
      return sig && sig === expected;
    });

    if (!matches) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }
  }

  try {
    const payload = JSON.parse(rawBody) as {
      type?: string;
      data?: { email_id?: string };
    };
    const emailId = payload.data?.email_id;
    const eventType = payload.type || '';

    if (emailId) {
      const adminDb = createSupabaseAdminClient();
      if (adminDb) {
        const nextStatus =
          eventType === 'email.delivered'
            ? 'delivered'
            : eventType === 'email.bounced' || eventType === 'email.delivery_delayed'
              ? 'failed'
              : null;

        if (nextStatus) {
          await adminDb
            .from('email_delivery_logs')
            .update({
              delivery_status: nextStatus,
              last_error: nextStatus === 'failed' ? eventType : null,
            })
            .eq('provider_message_id', emailId);
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: 'Invalid webhook payload' }, { status: 400 });
  }
}
