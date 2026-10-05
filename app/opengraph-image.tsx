import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Derek Ensign. Built with you, not just for you.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const ink = '#22252a';
const inkMuted = '#5d626b';
const rule = '#d9dce1';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#ffffff',
          color: ink,
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: `3px solid ${ink}`, paddingBottom: '18px' }}>
          <span style={{ fontSize: '30px', fontWeight: 800, letterSpacing: '-0.01em' }}>Derek Ensign</span>
          <span style={{ fontSize: '22px', color: inkMuted }}>derekensign.com</span>
        </div>
        <h1 style={{ fontSize: '104px', fontWeight: 800, lineHeight: 0.98, letterSpacing: '-0.02em', margin: 0 }}>
          Built with you,<br />not just for you.
        </h1>
        <div style={{ display: 'flex', borderTop: `1px solid ${rule}`, paddingTop: '18px', fontSize: '24px', color: inkMuted }}>
          Full-stack developer in Austin, Texas. Web apps, dashboards and AI tools.
        </div>
      </div>
    ),
    { ...size }
  );
}
