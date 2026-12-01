import { NextRequest, NextResponse } from 'next/server';
import { contactSubmissionSchema } from '@/lib/validation/forms';
import { checkSubmissionRateLimit, hashIp } from '@/lib/security/rate-limit';
import { createSupabaseAdminClient } from '@/lib/supabase/server';
import { sendOwnerNotificationEmail } from '@/lib/email/resend';

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return req.headers.get('x-real-ip') || '127.0.0.1';
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSubmissionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message || 'Invalid input provided.',
        },
        { status: 400 }
      );
    }

    const ip = getClientIp(req);
    const rate = await checkSubmissionRateLimit(ip, 'contact');
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Too many submissions from your connection. Please wait an hour and try again.',
        },
        {
          status: 429,
          headers: { 'Retry-After': String(rate.retryAfterSeconds) },
        }
      );
    }

    // Honeypot triggered — silently accept without storing/sending spam
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: 'Message received. Thank you for reaching out.',
      });
    }

    const adminDb = createSupabaseAdminClient();
    let submissionId = crypto.randomUUID();

    if (adminDb) {
      const { data: inserted, error: insertError } = await adminDb
        .from('contact_submissions')
        .insert({
          name: parsed.data.name,
          email: parsed.data.email,
          subject: parsed.data.subject,
          message: parsed.data.message,
          inquiry_type: parsed.data.inquiry_type ?? null,
          ip_hash: hashIp(ip),
        })
        .select('id')
        .single();

      if (insertError) {
        console.error('Contact DB insert failed:', insertError.message);
        return NextResponse.json(
          {
            ok: false,
            error:
              'Unable to save your message right now. Please email iamnithinteja000@gmail.com directly.',
          },
          { status: 500 }
        );
      }
      submissionId = inserted.id;
    }

    await sendOwnerNotificationEmail({
      submissionType: 'contact',
      submissionId,
      subject: `[Portfolio Contact] ${parsed.data.subject}`,
      replyTo: parsed.data.email,
      html: `
        <h2>New Contact Message — NITHIN TEJA®</h2>
        <p><strong>Name:</strong> ${escapeHtml(parsed.data.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(parsed.data.email)}</p>
        <p><strong>Type:</strong> ${escapeHtml(parsed.data.inquiry_type || 'General')}</p>
        <p><strong>Subject:</strong> ${escapeHtml(parsed.data.subject)}</p>
        <p><strong>Message:</strong><br/>${escapeHtml(parsed.data.message).replaceAll('\n', '<br/>')}</p>
      `,
    });

    return NextResponse.json({
      ok: true,
      id: submissionId,
      message: "Message received. Let's see where this takes us.",
    });
  } catch (err) {
    console.error('Contact route error:', err instanceof Error ? err.message : err);
    return NextResponse.json(
      { ok: false, error: 'Invalid request format.' },
      { status: 400 }
    );
  }
}
