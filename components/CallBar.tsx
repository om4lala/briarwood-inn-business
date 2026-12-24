import React from 'react';
import { Phone } from 'lucide-react';
import { PHONE_LABEL, PHONE_TEL } from '../lib';

/* Phones only: the one action stays in reach while scrolling. */
const CallBar: React.FC = () => (
  <div className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-200 bg-white/95 p-3 backdrop-blur md:hidden">
    <a href={PHONE_TEL} className="flex items-center justify-center gap-2 rounded-full bg-roof py-3.5 text-lg font-semibold text-white">
      <Phone className="h-5 w-5" aria-hidden="true" /> Call {PHONE_LABEL}
    </a>
  </div>
);

export default CallBar;
