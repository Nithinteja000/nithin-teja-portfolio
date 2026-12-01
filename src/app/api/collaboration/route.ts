import { NextRequest, NextResponse } from 'next/server';
import { collaborationSubmissionSchema } from '@/lib/validation/forms';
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
    const parsed = collaborationSubmissionSchema.safeParse(body);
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
    const rate = await checkSubmissionRateLimit(ip, 'collaboration');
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

    // Honeypot triggered
    if (parsed.data.company_url && parsed.data.company_url.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message:
          "You're in. Different minds, one possibility. Let's see what we can build together.",
      });
    }

    const adminDb = createSupabaseAdminClient();
    let submissionId = crypto.randomUUID();

    if (adminDb) {
      const { data: inserted, error: insertError } = await adminDb
        .from('collaboration_submissions')
        .insert({
          name: parsed.data.name,
          email: parsed.data.email,
          profession_background: parsed.data.profession_background,
          building_interest: parsed.data.building_interest,
          message: parsed.data.message ?? null,
          submission_status: 'new',
          ip_hash: hashIp(ip),
        })
        .select('id')
        .single();

      if (insertError) {
        console.error('Collaboration DB insert failed:', insertError.message);
        return NextResponse.json(
          {
            ok: false,
            error:
              'Unable to save your submission right now. Please retry or email iamnithinteja000@gmail.com.',
          },
          { status: 500 }
        );
      }
      submissionId = inserted.id;
    }

    await sendOwnerNotificationEmail({
      submissionType: 'collaboration',
      submissionId,
      subject: `[Collaboration Request] ${parsed.data.name} — ${parsed.data.profession_background}`,
      replyTo: parsed.data.email,
      html: `
        <h2>New Collaboration Submission — NITHIN TEJA®</h2>
        <p><strong>Name:</strong> ${escapeHtml(parsed.data.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(parsed.data.email)}</p>
        <p><strong>Background:</strong> ${escapeHtml(parsed.data.profession_background)}</p>
        <p><strong>Interested in building:</strong><br/>${escapeHtml(parsed.data.building_interest).replaceAll('\n', '<br/>')}</p>
        ${
          parsed.data.message
            ? `<p><strong>Additional notes:</strong><br/>${escapeHtml(parsed.data.message).replaceAll('\n', '<br/>')}</p>`
            : ''
        }
      `,
    });

    return NextResponse.json({
      ok: true,
      id: submissionId,
      message: "Message received. Let's see where this takes us.",
    });
  } catch (err) {
    console.error(
      'Collaboration route error:',
      err instanceof Error ? err.message : err
    );
    return NextResponse.json(
      { ok: false, error: 'Invalid request format.' },
      { status: 400 }
    );
  }
}
