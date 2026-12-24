import React from 'react';
import { ADDRESS, MAPS_URL, PHONE_LABEL, PHONE_TEL } from '../lib';

const Footer: React.FC = () => (
  <footer className="bg-navy-dark pb-28 pt-14 text-white/80 md:pb-10">
    <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-3 md:px-8">
      <div>
        <div className="flex items-center gap-3">
          <img src="/img/logo-192.webp" alt="" width={44} height={44} className="h-11 w-11 rounded-md bg-white" loading="lazy" />
          <p className="font-serif text-xl font-semibold text-white">Briarwood Inn Fairfield</p>
        </div>
        <p className="mt-4 max-w-[34ch] leading-relaxed">A welcoming, single-story inn with hometown hospitality.</p>
      </div>
      <div>
        <h2 className="font-serif text-lg text-white">Contact</h2>
        <ul className="mt-3 space-y-2">
          <li><a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">{ADDRESS}</a></li>
          <li><a href={PHONE_TEL} className="hover:text-white">{PHONE_LABEL}</a></li>
        </ul>
      </div>
      <div>
        <h2 className="font-serif text-lg text-white">Explore</h2>
        <ul className="mt-3 grid grid-cols-2 gap-2">
          {['Rooms', 'Amenities', 'Gallery', 'Policies', 'Location'].map((l) => (
            <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-white">{l}</a></li>
          ))}
        </ul>
      </div>
    </div>
    <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 px-5 pt-6 text-sm text-white/60 md:px-8">
      © {new Date().getFullYear()} Briarwood Inn. All rights reserved.
    </div>
  </footer>
);

export default Footer;
