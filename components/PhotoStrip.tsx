import React, { useState } from 'react';
import { ImageLightbox } from './ImageLightbox';
import { img } from '../lib';

const photos = [
  { name: 'front_desk_night_window', title: 'Front desk window' },
  { name: 'breakfast_area', title: 'Breakfast area and coffee counter' },
  { name: 'breakfast_area_2', title: 'Breakfast seating' },
  { name: 'hallway_left', title: 'Left guest wing' },
  { name: 'hallway_right', title: 'Right guest wing' },
  { name: 'vending_area', title: 'Vending and ice' },
];

/* A sideways strip: the whole property in one swipe instead of a long column. */
const PhotoStrip: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  return (
    <>
      <ul className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:-mx-8 md:gap-4 md:px-8" aria-label="Photos of the property">
        {photos.map((p, i) => (
          <li key={p.name} className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]">
            <button onClick={() => { setIndex(i); setOpen(true); }} className="group block w-full text-left" aria-label={`Open photo: ${p.title}`}>
              <span className="block aspect-[4/3] overflow-hidden rounded-xl bg-brand-100">
                <img src={img(p.name)} alt={p.title} loading="lazy" decoding="async" width={800} height={600} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              </span>
              <span className="mt-2 block text-brand-700">{p.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <ImageLightbox images={photos.map((p) => img(p.name, 1600))} initialIndex={index} isOpen={open} onClose={() => setOpen(false)} title={photos[index].title} />
    </>
  );
};

export default PhotoStrip;
