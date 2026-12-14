import { ImageResponse } from 'next/og';

export const alt = 'NinhoTV – Live TV, movies and series on all your devices';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Branded share preview (WhatsApp, Facebook, X, Telegram…), generated at build time.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #000000 0%, #1f0a0a 55%, #7f1d1d 100%)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 96, fontWeight: 800, letterSpacing: -2 }}>
          Ninho<span style={{ color: '#ef4444' }}>TV</span>
        </div>
        <div style={{ display: 'flex', fontSize: 44, marginTop: 24, color: '#e5e7eb' }}>
          33,000+ live channels · 150,000+ movies & series
        </div>
        <div style={{ display: 'flex', fontSize: 32, marginTop: 48, color: '#fca5a5' }}>
          Free 24-hour trial · All devices · 24/7 support
        </div>
      </div>
    ),
    size,
  );
}
