// Single source of truth for contact details.
// Change the number here and every button on the site follows.
export const WHATSAPP_NUMBER = '212644870099';
export const SUPPORT_EMAIL = 'support@ninhotv.net';
export const TELEGRAM_URL = 'https://t.me/ninhotv';

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// Must be called directly inside a click handler (no setTimeout),
// otherwise Safari/iOS and most popup blockers silently block the new tab.
export function openWhatsApp(message?: string): void {
  window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer');
}

// Go to a section of the home page from anywhere on the site.
export function goToSection(hash: string): void {
  if (window.location.pathname === '/') {
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
  } else {
    window.location.assign(`/${hash}`);
  }
}
