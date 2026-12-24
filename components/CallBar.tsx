import React from 'react';
import { Phone } from 'lucide-react';
import { PHONE_LABEL, PHONE_TEL } from '../lib';

/* Phones only: the booking call stays in reach. */
const CallBar: React.FC = () => (
  <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white p-3 md:hidden">
    <a href={PHONE_TEL} className="flex items-center justify-center gap-2 rounded-md bg-navy py-3.5 text-lg font-semibold text-white">
      <Phone className="h-5 w-5" aria-hidden="true" /> Call to book {PHONE_LABEL}
    </a>
  </div>
);

export default CallBar;
