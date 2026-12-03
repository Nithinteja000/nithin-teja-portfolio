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
          backgroundColor: '#1E1A16',
          backgroundImage:
            'radial-gradient(circle at 80% 25%, rgba(223, 200, 168, 0.22), transparent 50%), radial-gradient(circle at 18% 80%, rgba(156, 122, 84, 0.22), transparent 45%)',
          padding: '72px',
          color: '#FFFFFF',
          fontFamily: 'serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 24,
            letterSpacing: '0.2em',
            color: '#DFC8A8',
          }}
        >
          <span>NITHIN TEJA®</span>
          <span>nithinteja.in</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div
            style={{
              fontSize: 74,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
            }}
          >
            I Turn Ideas Into Experiences.
          </div>
          <div
            style={{
              fontSize: 28,
              color: '#EAE7E1',
              maxWidth: 920,
              fontFamily: 'sans-serif',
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
            color: '#DFC8A8',
            letterSpacing: '0.12em',
            fontFamily: 'sans-serif',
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
