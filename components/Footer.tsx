import React from 'react';
import { ADDRESS, PHONE_LABEL, PHONE_TEL, MAPS_URL } from '../lib';

const Footer: React.FC = () => (
  <footer className="border-t border-brand-200 bg-white pb-28 pt-10 md:pb-10">
    <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 text-brand-600 md:flex-row md:items-center md:justify-between md:px-8">
      <p>© {new Date().getFullYear()} Briarwood Inn, Fairfield</p>
      <p className="flex flex-wrap gap-x-6 gap-y-1">
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:underline">{ADDRESS}</a>
        <a href={PHONE_TEL} className="hover:underline">{PHONE_LABEL}</a>
      </p>
    </div>
  </footer>
);

export default Footer;
