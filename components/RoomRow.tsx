import React, { useState } from 'react';
import { Room } from '../types';
import { ImageSlider } from './ImageSlider';
import { ImageLightbox } from './ImageLightbox';
import { PHONE_TEL, img } from '../lib';

const RoomRow: React.FC<{ room: Room; flip?: boolean }> = ({ room, flip }) => {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const photos = room.images && room.images.length ? room.images : [room.image];

  return (
    <article id={`room-${room.id}`} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
      <div data-reveal="picture" className={`aspect-[4/3] overflow-hidden rounded-xl bg-brand-100 md:col-span-7 ${flip ? 'md:order-2' : ''}`}>
        <ImageSlider
          images={photos.map((p) => img(p, 800))}
          alt={room.name}
          onImageClick={(i) => { setIndex(i); setOpen(true); }}
        />
      </div>
      <div data-reveal data-reveal-delay="1" className="md:col-span-5">
        <h3 className="text-3xl font-semibold">{room.name}</h3>
        <p className="mt-2 text-lg">
          <span className="font-semibold">{room.price}</span> a night, plus tax
        </p>
        <p className="mt-4 text-lg leading-relaxed text-brand-600">{room.description}</p>
        <p className="mt-4 text-brand-600">{room.features.join(' · ')}</p>
        <a href={PHONE_TEL} className="mt-6 inline-block font-semibold text-roof underline underline-offset-4 hover:text-roof-dark">
          Call to book the {room.name}
        </a>
      </div>
      <ImageLightbox
        images={photos.map((p) => img(p, 1600))}
        initialIndex={index}
        isOpen={open}
        onClose={() => setOpen(false)}
        title={room.name}
      />
    </article>
  );
};

export default RoomRow;
