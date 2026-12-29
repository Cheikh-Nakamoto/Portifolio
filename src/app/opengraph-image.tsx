import { ImageResponse } from 'next/og';
import { siteConfig } from '@/config/site';

export const alt = `${siteConfig.name}, Java and Go backend developer`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#0a0b0d',
          color: '#f3f5f8',
        }}
      >
        <div style={{ display: 'flex', fontSize: 34, color: '#c2703d' }}>Java &amp; Go backend</div>
        <div style={{ display: 'flex', fontSize: 82, lineHeight: 1.1, letterSpacing: -2, maxWidth: 980 }}>
          Multi-tenant SaaS backends
        </div>
        <div style={{ display: 'flex', fontSize: 34, color: '#a7b0bc' }}>{siteConfig.name}</div>
      </div>
    ),
    size,
  );
}
