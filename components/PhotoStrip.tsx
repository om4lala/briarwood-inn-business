import React, { useState } from 'react';
import { ImageLightbox } from './ImageLightbox';
import { img } from '../lib';

const photos = [
  { name: 'front_desk_night_window', title: 'Front desk' },
  { name: 'breakfast_area', title: 'Breakfast area' },
  { name: 'suite_living_room', title: 'Family Suite living area' },
  { name: 'hallway_left', title: 'Guest hallway' },
  { name: 'breakfast_area_2', title: 'Breakfast seating' },
  { name: 'vending_area', title: 'Vending and ice' },
];

/* Phones: one sideways strip. Larger screens: a classic three-column gallery grid. */
const PhotoStrip: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  return (
    <>
      <ul className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0" aria-label="Photos of the property">
        {photos.map((p, i) => (
          <li key={p.name} className="w-[80%] shrink-0 snap-start md:w-auto">
            <button onClick={() => { setIndex(i); setOpen(true); }} className="group relative block w-full overflow-hidden rounded-lg" aria-label={`Open photo: ${p.title}`}>
              <span className="block aspect-[4/3] bg-slate-100">
                <img src={img(p.name)} alt={p.title} loading="lazy" decoding="async" width={800} height={600} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              </span>
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/80 to-transparent px-4 pb-3 pt-10 text-left font-medium text-white">{p.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <ImageLightbox images={photos.map((p) => img(p.name, 1600))} initialIndex={index} isOpen={open} onClose={() => setOpen(false)} title={photos[index].title} />
    </>
  );
};

export default PhotoStrip;
