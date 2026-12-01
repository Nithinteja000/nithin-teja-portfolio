import { NextResponse } from 'next/server';
import {
  isSupabaseAdminConfigured,
  isSupabaseServerConfigured,
} from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json(
    {
      status: 'ok',
      service: 'nithinteja-portfolio',
      timestamp: new Date().toISOString(),
      integrations: {
        supabaseConfigured: isSupabaseServerConfigured(),
        supabaseAdminConfigured: isSupabaseAdminConfigured(),
        resendConfigured: Boolean(
          process.env.RESEND_API_KEY &&
            !process.env.RESEND_API_KEY.includes('re_your')
        ),
        kvConfigured: Boolean(
          process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN
        ),
      },
    },
    { status: 200 }
  );
}
