import React, { useState } from 'react';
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
          <img src="/img/logo-192.webp" alt="" width={44} height={44} className="h-11 w-11 rounded-md" />
          <span className="leading-tight">
            <span className="block font-serif text-xl font-semibold text-navy">Briarwood Inn</span>
            <span className="block text-sm text-slate-500">Fairfield, Illinois</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => go(e, l.id)} className="font-medium text-slate-700 hover:text-navy">
              {l.name}
            </a>
          ))}
          <a href={PHONE_TEL} className="rounded-md bg-navy px-5 py-3 font-semibold text-white transition-colors hover:bg-navy-dark">
            Call to book
          </a>
        </div>

        <button className="-mr-2 p-2 text-navy lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-slate-200 bg-white px-5 pb-6 pt-2 lg:hidden">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => go(e, l.id)} className="block border-b border-slate-100 py-3.5 text-lg text-slate-800">
              {l.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
