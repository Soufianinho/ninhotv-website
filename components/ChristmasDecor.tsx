'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

// ---------------------------------------------------------------------------
// Christmas decoration for the home page.
// To remove after the holidays: delete the <Christmas… /> lines in app/page.tsx
// and the <SantaHat /> line in components/Navigation.tsx.
// ---------------------------------------------------------------------------

const texts: Record<string, { title: string; text: string; gift: string; cta: string; scene: string }> = {
  en: { title: 'Merry Christmas!', text: 'Enjoy the holidays with all your favourite channels, films and sport on NinhoTV.', gift: 'A gift for you!', cta: 'Try NinhoTV free for 24 hours', scene: 'Happy holidays from the whole NinhoTV team' },
  fr: { title: 'Joyeux Noël !', text: 'Profitez des fêtes avec toutes vos chaînes, films et sports préférés sur NinhoTV.', gift: 'Un cadeau pour vous !', cta: 'Essayez NinhoTV gratuitement 24h', scene: "Joyeuses fêtes de la part de toute l'équipe NinhoTV" },
  de: { title: 'Frohe Weihnachten!', text: 'Genießen Sie die Feiertage mit all Ihren Lieblingssendern, Filmen und Sport auf NinhoTV.', gift: 'Ein Geschenk für Sie!', cta: 'NinhoTV 24 Stunden gratis testen', scene: 'Frohe Festtage vom ganzen NinhoTV-Team' },
  es: { title: '¡Feliz Navidad!', text: 'Disfruta de las fiestas con todos tus canales, películas y deportes favoritos en NinhoTV.', gift: '¡Un regalo para ti!', cta: 'Prueba NinhoTV gratis 24 horas', scene: 'Felices fiestas de parte de todo el equipo NinhoTV' },
  nl: { title: 'Vrolijk Kerstfeest!', text: 'Geniet van de feestdagen met al je favoriete zenders, films en sport op NinhoTV.', gift: 'Een cadeau voor jou!', cta: 'Probeer NinhoTV 24 uur gratis', scene: 'Fijne feestdagen van het hele NinhoTV-team' },
  sv: { title: 'God Jul!', text: 'Njut av helgerna med alla dina favoritkanaler, filmer och sport på NinhoTV.', gift: 'En present till dig!', cta: 'Testa NinhoTV gratis i 24 timmar', scene: 'Glad helg från hela NinhoTV-teamet' },
  no: { title: 'God Jul!', text: 'Nyt høytiden med alle favorittkanalene, filmene og sporten din på NinhoTV.', gift: 'En gave til deg!', cta: 'Prøv NinhoTV gratis i 24 timer', scene: 'God høytid fra hele NinhoTV-teamet' },
  ar: { title: 'عيد ميلاد مجيد!', text: 'استمتع بالعطلات مع جميع قنواتك وأفلامك ورياضاتك المفضلة على NinhoTV.', gift: 'هدية لك!', cta: 'جرّب NinhoTV مجانًا لمدة 24 ساعة', scene: 'أعياد سعيدة من كل فريق NinhoTV' },
};

function useXmasText() {
  const { language } = useLanguage();
  return texts[language] ?? texts.en;
}

const COLORS = ['#ef4444', '#facc15', '#22c55e', '#3b82f6', '#f97316', '#e879f9'];

// Deterministic pseudo-random so server and browser render identical markup.
const rand = (i: number, n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;

// ---------------------------------------------------------------------------
/** Falling snow (with the odd star) over the whole page; clicks pass through. */
export function Snowfall() {
  const flakes = Array.from({ length: 70 }, (_, i) => ({
    left: `${rand(i, 1) * 100}%`,
    size: 8 + rand(i, 2) * 14,
    duration: 9 + rand(i, 3) * 12,
    delay: -rand(i, 4) * 20,
    drift: `${(rand(i, 5) - 0.5) * 140}px`,
    opacity: 0.4 + rand(i, 6) * 0.55,
    char: i % 17 === 0 ? '⭐' : i % 3 === 0 ? '❄' : '•',
  }));

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: f.left,
            fontSize: f.char === '•' ? f.size * 1.4 : f.char === '⭐' ? f.size * 0.8 : f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            ['--drift' as string]: f.drift,
          }}
        >
          {f.char}
        </span>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
/** Santa's sleigh flying across the top of the screen, dropping gifts. */
export function FlyingSanta() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-44 z-40 h-28 overflow-hidden md:top-40">
      <div className="xmas-sleigh absolute top-0 flex items-end whitespace-nowrap text-4xl md:text-5xl">
        <span className="xmas-bob" style={{ animationDelay: '0s' }}>🦌</span>
        <span className="xmas-bob" style={{ animationDelay: '.15s' }}>🦌</span>
        <span className="xmas-bob" style={{ animationDelay: '.3s' }}>🦌</span>
        <span className="mx-1 text-yellow-300 text-xl">〰</span>
        <span className="xmas-bob text-5xl md:text-6xl" style={{ animationDelay: '.45s' }}>🛷</span>
        <span className="xmas-bob -ml-8 -translate-y-4 text-4xl md:-ml-10 md:text-5xl" style={{ animationDelay: '.45s' }}>🎅</span>
        <span className="ml-2 text-2xl">✨🎁✨</span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
/** Banner with light garland + greeting, and baubles hanging over the hero. */
export function ChristmasBanner() {
  const m = useXmasText();

  return (
    <div className="relative z-30 bg-black pt-16">
      <div className="relative overflow-hidden border-b-4 border-yellow-400/70 bg-gradient-to-r from-red-800 via-red-600 to-green-800">
        {/* Candy-cane stripes */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'repeating-linear-gradient(45deg, #fff 0 12px, transparent 12px 24px)' }}
        />

        {/* Garland of blinking lights */}
        <div aria-hidden="true" className="relative flex justify-between px-2 pt-1">
          {Array.from({ length: 34 }, (_, i) => (
            <span key={i} className="flex flex-col items-center">
              <span className="h-1.5 w-1 rounded-sm bg-gray-800" />
              <span
                className="xmas-bulb h-3.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: COLORS[i % COLORS.length],
                  boxShadow: `0 0 10px ${COLORS[i % COLORS.length]}`,
                  animationDelay: `${(i % 4) * 0.4}s`,
                }}
              />
            </span>
          ))}
        </div>

        <div className="container relative mx-auto flex items-center justify-center gap-3 px-4 py-3 text-center">
          <span aria-hidden="true" className="xmas-bob text-3xl md:text-4xl">🎅</span>
          <span aria-hidden="true" className="hidden text-3xl sm:inline md:text-4xl">🎁</span>
          <p className="text-sm text-white md:text-lg">
            <span className="font-extrabold text-yellow-300 drop-shadow">{m.title}</span>{' '}
            <span className="text-white/95">{m.text}</span>
          </p>
          <span aria-hidden="true" className="hidden text-3xl sm:inline md:text-4xl">🎄</span>
          <span aria-hidden="true" className="xmas-bob hidden text-3xl md:inline md:text-4xl" style={{ animationDelay: '.6s' }}>🎅</span>
        </div>
      </div>

      {/* Baubles hanging over the top of the hero */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-full flex justify-around px-6">
        {Array.from({ length: 9 }, (_, i) => {
          const len = 20 + rand(i, 7) * 60;
          const c = COLORS[i % COLORS.length];
          return (
            <div
              key={i}
              className={`xmas-swing flex flex-col items-center ${i % 2 ? 'hidden md:flex' : ''}`}
              style={{ animationDelay: `${-rand(i, 8) * 3}s` }}
            >
              <span className="w-px bg-yellow-200/70" style={{ height: len }} />
              {i % 3 === 1 ? (
                <span className="-mt-1 text-2xl md:text-3xl">⭐</span>
              ) : i % 3 === 2 ? (
                <span className="-mt-1 text-2xl md:text-3xl">🔔</span>
              ) : (
                <span className="flex flex-col items-center">
                  <span className="h-1.5 w-2.5 rounded-sm bg-yellow-400" />
                  <span
                    className="h-7 w-7 rounded-full md:h-9 md:w-9"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, #fff 0 8%, ${c} 35%, #000 140%)`,
                      boxShadow: `0 0 18px ${c}88`,
                    }}
                  />
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
/** Snowy scene with trees, Santas, presents, reindeer and a snowman. */
export function ChristmasScene() {
  const m = useXmasText();
  const items = ['🎄', '🎁', '🎅', '🎁', '⛄', '🎄', '🦌', '🎁', '🎅', '🎄', '🎁', '🤶', '🎁', '🎄', '⛄', '🎁', '🎅', '🎄'];

  return (
    <section aria-label={m.scene} className="relative overflow-hidden bg-gradient-to-b from-black via-[#06122b] to-[#0b1d3d] pt-10">
      <p className="relative z-10 mb-4 px-4 text-center text-xl font-extrabold text-white md:text-3xl">
        <span aria-hidden="true">🎄 </span>
        <span className="bg-gradient-to-r from-red-400 via-yellow-300 to-green-400 bg-clip-text text-transparent">{m.scene}</span>
        <span aria-hidden="true"> 🎄</span>
      </p>

      {/* Characters standing on the snow */}
      <div aria-hidden="true" className="relative z-10 flex items-end justify-center gap-1 overflow-hidden px-2 md:gap-4">
        {items.map((e, i) => (
          <span
            key={i}
            className={`${e === '🎄' ? 'text-5xl md:text-7xl' : e === '🎁' ? 'xmas-wiggle text-3xl md:text-5xl' : 'xmas-bob text-4xl md:text-6xl'} ${i > 10 ? 'hidden md:inline' : ''}`}
            style={{ animationDelay: `${(i % 5) * 0.3}s` }}
          >
            {e}
          </span>
        ))}
      </div>

      {/* Snow ground */}
      <svg aria-hidden="true" className="relative -mt-3 block h-14 w-full md:h-20" viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path fill="#f8fafc" d="M0,30 C180,5 360,55 540,30 C720,5 900,55 1080,28 C1260,5 1380,40 1440,30 L1440,80 L0,80 Z" />
        <path fill="#e2e8f0" d="M0,55 C240,35 480,75 720,55 C960,35 1200,75 1440,55 L1440,80 L0,80 Z" />
        <path fill="#111827" d="M0,72 C360,64 1080,80 1440,70 L1440,80 L0,80 Z" />
      </svg>
    </section>
  );
}

// ---------------------------------------------------------------------------
/** Santa with a present in the corner, linking to the free trial. */
export function SantaGift() {
  const m = useXmasText();
  const [closed, setClosed] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Only appear once the visitor has scrolled past the hero, so Santa never covers the main buttons.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (closed || !scrolled) return null;

  return (
    <div className="fixed bottom-24 left-3 z-50 flex items-end gap-1 lg:bottom-6 lg:left-6">
      <Link href="/free-trial" className="group flex items-end gap-1" aria-label={`${m.gift} ${m.cta}`}>
        <span aria-hidden="true" className="xmas-bob relative text-5xl drop-shadow-lg md:text-6xl">
          🎅
          <span className="xmas-wiggle absolute -bottom-1 -right-3 text-2xl md:text-3xl">🎁</span>
        </span>
        <span className="mb-6 ml-2 hidden rounded-2xl rounded-bl-none border-2 border-yellow-300 bg-gradient-to-br from-red-600 to-red-700 px-3 py-2 text-left text-white shadow-xl shadow-red-900/50 transition-transform group-hover:scale-105 sm:block">
          <span className="block text-sm font-extrabold text-yellow-300">{m.gift}</span>
          <span className="block text-xs">{m.cta} →</span>
        </span>
      </Link>
      <button
        type="button"
        onClick={() => setClosed(true)}
        aria-label="Close"
        className="mb-14 hidden h-6 w-6 items-center justify-center rounded-full bg-gray-800 text-xs text-gray-300 hover:bg-gray-700 sm:flex"
      >
        ✕
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
/** Small Santa hat drawn over the logo icon. */
export function SantaHat({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 32" className={`pointer-events-none absolute ${className}`}>
      <path d="M6 24 C10 10 20 2 32 6 C28 10 27 16 28 24 Z" fill="#dc2626" />
      <rect x="3" y="22" width="28" height="8" rx="4" fill="#f8fafc" />
      <circle cx="33" cy="7" r="4.5" fill="#f8fafc" />
    </svg>
  );
}
