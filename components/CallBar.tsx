import React from 'react';
import { Phone } from 'lucide-react';
import { PHONE_TEL } from '../lib';

/* Phones only: the one action stays in reach, and carries the room the visitor picked. */
const CallBar: React.FC<{ roomName: string }> = ({ roomName }) => (
  <div className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-200 bg-white/95 p-3 backdrop-blur md:hidden">
    <a href={PHONE_TEL} className="flex items-center justify-center gap-2 rounded-full bg-roof py-3.5 text-lg font-semibold text-white">
      <Phone className="h-5 w-5" aria-hidden="true" /> Call to book the {roomName}
    </a>
  </div>
);

export default CallBar;
