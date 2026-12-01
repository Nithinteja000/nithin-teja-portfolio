import { ImageResponse } from 'next/og';
import { SITE_CONFIG } from '@/config/site';

export const alt = `${SITE_CONFIG.fullName} — ${SITE_CONFIG.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0A0A0D',
          backgroundImage:
            'radial-gradient(circle at 80% 25%, rgba(117, 76, 255, 0.35), transparent 50%), radial-gradient(circle at 18% 80%, rgba(0, 217, 255, 0.25), transparent 45%)',
          padding: '72px',
          color: '#E8E8EB',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 24,
            letterSpacing: '0.2em',
            color: '#00D9FF',
          }}
        >
          <span>NITHIN TEJA®</span>
          <span>nithinteja.in</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div
            style={{
              fontSize: 74,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
            }}
          >
            I Turn Ideas Into Experiences.
          </div>
          <div
            style={{
              fontSize: 28,
              color: '#9C9CA8',
              maxWidth: 920,
            }}
          >
            Product Thinker · Builder · AI Explorer · Creative Technologist
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: 18,
            fontSize: 20,
            color: '#D9FF57',
            letterSpacing: '0.12em',
          }}
        >
          <span>EXPLORING</span>
          <span>·</span>
          <span>THINKING</span>
          <span>·</span>
          <span>BUILDING</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
