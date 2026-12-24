export const PHONE_TEL = 'tel:+16188423667';
export const PHONE_LABEL = '(618) 842-3667';
export const ADDRESS = '116 Market Avenue, Fairfield, IL';
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('116 Market Avenue Fairfield Illinois')}`;

/** Photo helpers: every photo exists as /img/<name>-800.webp and /img/<name>-1600.webp */
export const img = (name: string, w: 800 | 1600 = 800) => `/img/${name}-${w}.webp`;
export const srcSet = (name: string) => `${img(name, 800)} 800w, ${img(name, 1600)} 1600w`;

export const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const header = document.querySelector('header')?.getBoundingClientRect().height ?? 72;
  const top = el.getBoundingClientRect().top + window.scrollY - header - 8;
  window.scrollTo({ top, behavior: 'smooth' });
};
