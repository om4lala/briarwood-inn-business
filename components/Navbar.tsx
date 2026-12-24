import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PHONE_LABEL, PHONE_TEL, scrollToId } from '../lib';

const links = [
  { name: 'Rooms', id: 'rooms' },
  { name: 'Weekly stays', id: 'weekly' },
  { name: 'Property', id: 'property' },
  { name: 'Policies', id: 'policies' },
  { name: 'Find us', id: 'find-us' },
];

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
    history.replaceState(null, '', `#${id}`);
  };

  const onPhoto = !solid && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        onPhoto ? 'bg-transparent text-white' : 'bg-white/95 text-brand-900 shadow-[0_1px_0_var(--color-brand-200)] backdrop-blur'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 md:px-8" aria-label="Main">
        <a href="#top" rel="home" onClick={(e) => { e.preventDefault(); setOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex items-center gap-3">
          <img src="/img/logo-192.webp" alt="" width={40} height={40} className="h-10 w-10 rounded-md bg-white" />
          <span className="text-lg font-semibold">Briarwood Inn</span>
        </a>

        <div className="hidden items-center gap-7 text-[15px] md:flex">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => go(e, l.id)} className="underline-offset-4 hover:underline">
              {l.name}
            </a>
          ))}
          <a
            href={PHONE_TEL}
            className={`rounded-full px-5 py-2.5 font-semibold transition-colors ${
              onPhoto ? 'bg-white text-brand-900 hover:bg-brand-100' : 'bg-roof text-white hover:bg-roof-dark'
            }`}
          >
            Call {PHONE_LABEL}
          </a>
        </div>

        <button
          className="-mr-2 p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-brand-200 bg-white px-5 pb-6 pt-2 md:hidden">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => go(e, l.id)} className="block py-3 text-lg">
              {l.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
