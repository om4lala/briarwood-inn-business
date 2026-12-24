import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { Room } from '../types';
import { ImageSlider } from './ImageSlider';
import { ImageLightbox } from './ImageLightbox';
import { PHONE_TEL, img } from '../lib';

const RoomCard: React.FC<{ room: Room }> = ({ room }) => {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const photos = room.images?.length ? room.images : [room.image];

  return (
    <article id={`room-${room.id}`} className="flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="aspect-[4/3] bg-slate-100">
        <ImageSlider images={photos.map((p) => img(p, 800))} alt={room.name} onImageClick={(i) => { setIndex(i); setOpen(true); }} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-2xl text-navy">{room.name}</h3>
          <p className="shrink-0 text-right"><span className="text-xl font-semibold text-navy">{room.price}</span><span className="text-sm text-slate-500"> /night</span></p>
        </div>
        <p className="mt-3 leading-relaxed text-slate-600">{room.description}</p>
        <ul className="mb-6 mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-700">
          {room.features.slice(0, 6).map((f) => (
            <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />{f}</li>
          ))}
        </ul>
        <a href={PHONE_TEL} className="mt-auto block rounded-md border-2 border-navy py-3 text-center font-semibold text-navy transition-colors hover:bg-navy hover:text-white">
          Call to book
        </a>
      </div>
      <ImageLightbox images={photos.map((p) => img(p, 1600))} initialIndex={index} isOpen={open} onClose={() => setOpen(false)} title={room.name} />
    </article>
  );
};

export default RoomCard;
