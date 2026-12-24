import React, { useRef, useState } from 'react';
import { Room } from '../types';
import { ImageSlider } from './ImageSlider';
import { ImageLightbox } from './ImageLightbox';
import { PHONE_TEL, img } from '../lib';

/* The signature: pick a room by its photo and price, and the booking call carries that choice. */
const RoomPicker: React.FC<{ rooms: Room[]; selected: string; onSelect: (id: string) => void }> = ({ rooms, selected, onSelect }) => {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const room = rooms.find((r) => r.id === selected) ?? rooms[0];
  const photos = room.images?.length ? room.images : [room.image];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + rooms.length) % rooms.length;
    onSelect(rooms[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Choose a room" className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-1 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0">
        {rooms.map((r, i) => {
          const on = r.id === room.id;
          return (
            <button
              key={r.id}
              ref={(el) => { tabs.current[i] = el; }}
              role="tab"
              id={`tab-${r.id}`}
              aria-selected={on}
              aria-controls="room-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => onSelect(r.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={`group flex min-w-[15.5rem] snap-start items-center gap-3 rounded-xl border p-2 pr-4 text-left transition-colors duration-300 md:min-w-0 ${
                on ? 'border-brand-900 bg-brand-900 text-white' : 'border-brand-200 bg-white hover:border-brand-400'
              }`}
            >
              <img src={img(r.image)} alt="" width={96} height={72} className="h-16 w-20 shrink-0 rounded-lg object-cover" />
              <span>
                <span className="block font-semibold">{r.name}</span>
                <span className={on ? 'text-white/75' : 'text-brand-600'}>{r.price} a night</span>
              </span>
            </button>
          );
        })}
      </div>

      <div id="room-panel" role="tabpanel" aria-labelledby={`tab-${room.id}`} className="mt-6 grid gap-6 md:mt-8 md:grid-cols-12 md:gap-10">
        <div key={room.id} className="room-swap aspect-[4/3] overflow-hidden rounded-xl bg-brand-100 md:col-span-8">
          <ImageSlider images={photos.map((p) => img(p, 800))} alt={room.name} onImageClick={(i) => { setIndex(i); setOpen(true); }} />
        </div>
        <div key={`${room.id}-text`} className="room-swap md:col-span-4 md:self-end">
          <h3 className="text-3xl font-semibold md:text-4xl">{room.name}</h3>
          <p className="mt-2 text-lg"><span className="font-semibold">{room.price}</span> a night, plus tax</p>
          <p className="mt-4 leading-relaxed text-brand-600 md:text-lg">{room.description}</p>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-brand-700">
            {room.features.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <a href={PHONE_TEL} className="mt-6 inline-block rounded-full bg-roof px-6 py-3.5 font-semibold text-white transition-colors hover:bg-roof-dark">
            Call to book the {room.name}
          </a>
        </div>
      </div>

      <ImageLightbox images={photos.map((p) => img(p, 1600))} initialIndex={index} isOpen={open} onClose={() => setOpen(false)} title={room.name} />
    </div>
  );
};

export default RoomPicker;
