import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { ADDRESS, MAPS_URL, PHONE_LABEL, PHONE_TEL, scrollToId } from '../lib';

const links = [
  { name: 'Rooms', id: 'rooms' },
  { name: 'Amenities', id: 'amenities' },
  { name: 'Gallery', id: 'gallery' },
  { name: 'Policies', id: 'policies' },
  { name: 'Location', id: 'location' },
];

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  // Closed menu stays in the page so it can animate, but keyboards and screen readers skip it.
  useEffect(() => { if (panel.current) panel.current.inert = !open; }, [open]);
  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
    history.replaceState(null, '', `#${id}`);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_1px_0_rgba(19,41,75,0.08)]">
      <div className="hidden bg-navy-dark text-sm text-white/85 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-2">
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
            <MapPin className="h-4 w-4 text-gold" aria-hidden="true" /> {ADDRESS}
          </a>
          <a href={PHONE_TEL} className="flex items-center gap-2 hover:text-white">
            <Phone className="h-4 w-4 text-gold" aria-hidden="true" /> Front desk {PHONE_LABEL}
          </a>
        </div>
      </div>

      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 md:px-8 md:py-4" aria-label="Main">
        <a href="#top" rel="home" onClick={(e) => { e.preventDefault(); setOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex items-center gap-3">
          <img src="/img/logo-192.webp" alt="" width={44} height={44} className="h-11 w-11" />
          <span className="leading-tight">
            <span className="block font-serif text-xl font-semibold text-navy">Briarwood Inn</span>
            <span className="block text-sm text-slate-500">Fairfield, Illinois</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => go(e, l.id)} className="nav-link relative py-1 font-medium text-slate-700 transition-colors hover:text-navy">
              {l.name}
            </a>
          ))}
          <a href={PHONE_TEL} className="rounded-md bg-navy px-5 py-3 font-semibold text-white transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-px hover:bg-navy-dark hover:shadow-md">
            Call to book
          </a>
        </div>

        <button className="-mr-2 p-2 text-navy lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          <span className="menu-icon relative block h-6 w-6" data-open={open}>
            <Menu className="menu-icon-bars absolute inset-0 h-6 w-6" aria-hidden="true" />
            <X className="menu-icon-close absolute inset-0 h-6 w-6" aria-hidden="true" />
          </span>
        </button>
      </nav>

      <div className="menu-backdrop lg:hidden" data-open={open} onClick={() => setOpen(false)} aria-hidden="true" />
      <div id="mobile-menu" ref={panel} className="menu-panel lg:hidden" data-open={open}>
        <div className="menu-sheet border-t border-slate-200 bg-white px-5 pb-6 pt-2 shadow-lg">
          {links.map((l, i) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => go(e, l.id)} style={{ '--i': i } as React.CSSProperties} className="menu-link block border-b border-slate-100 py-3.5 text-lg text-slate-800">
              {l.name}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
