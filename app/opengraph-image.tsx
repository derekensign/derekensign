import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Derek Ensign. Built with you, not just for you.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const ink = '#22252a';
const inkMuted = '#5d626b';
const rule = '#d9dce1';

/**
 * Satori (next/og) uses only the fonts it is given, so load Archivo in regular and extra-bold.
 * A non-browser user agent makes Google Fonts return TTF, which Satori can read (it cannot read woff2).
 */
async function loadArchivo(): Promise<{ regular: ArrayBuffer; bold: ArrayBuffer } | null> {
  try {
    const css = await fetch(
      'https://fonts.googleapis.com/css2?family=Archivo:wght@400;800&display=swap',
      { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; og-image)' } }
    ).then((response) => response.text());
    const blocks = css.split('@font-face').slice(1);
    const urlForWeight = (weight: string): string | undefined =>
      blocks
        .find((block) => block.includes(`font-weight: ${weight}`))
        ?.match(/src: url\(([^)]+)\) format\('(?:truetype|opentype)'\)/)?.[1];
    const regularUrl = urlForWeight('400');
    const boldUrl = urlForWeight('800');
    if (!regularUrl || !boldUrl) return null;
    const [regular, bold] = await Promise.all([
      fetch(regularUrl).then((response) => response.arrayBuffer()),
      fetch(boldUrl).then((response) => response.arrayBuffer()),
    ]);
    return { regular, bold };
  } catch {
    return null;
  }
}

export default async function Image() {
  const archivo = await loadArchivo();
  const family = archivo ? 'Archivo' : 'system-ui, sans-serif';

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
          fontFamily: family,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            borderBottom: `3px solid ${ink}`,
            paddingBottom: '18px',
          }}
        >
          <span style={{ fontSize: '30px', fontWeight: 800 }}>Derek Ensign</span>
          <span style={{ fontSize: '22px', color: inkMuted }}>derekensign.com</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: '104px', fontWeight: 800, lineHeight: 1, letterSpacing: '-0.02em' }}>
          <div>Built with you,</div>
          <div>not just for you.</div>
        </div>
        <div style={{ display: 'flex', borderTop: `1px solid ${rule}`, paddingTop: '18px', fontSize: '24px', color: inkMuted }}>
          Full-stack developer in Austin, Texas. Web apps, dashboards and AI tools.
        </div>
      </div>
    ),
    {
      ...size,
      fonts: archivo
        ? [
            { name: 'Archivo', data: archivo.regular, weight: 400, style: 'normal' },
            { name: 'Archivo', data: archivo.bold, weight: 800, style: 'normal' },
          ]
        : undefined,
    }
  );
}
