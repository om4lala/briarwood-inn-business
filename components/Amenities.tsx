import React from 'react';
import { img, srcSet } from '../lib';

const amenities = [
  { title: 'Vending machines', description: 'Snacks and drinks, open 24/7 in the lobby.' },
  { title: 'Ice machine', description: 'In the central guest corridor.' },
  { title: 'Morning coffee', description: 'Coffee, tea and light refreshments every day.' },
  { title: 'Outdoor pool', description: 'Closed for maintenance right now.' },
];

const Amenities: React.FC = () => (
  <section id="amenities" className="bg-brand-100 py-20 md:py-28">
    <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-2 md:items-center md:gap-16 md:px-8">
      <img
        src={img('breakfast_area')}
        srcSet={srcSet('breakfast_area')}
        sizes="(min-width: 768px) 50vw, 100vw"
        alt="Breakfast area with tables, chairs and the coffee counter"
        loading="lazy"
        data-reveal="picture"
        width={1600}
        height={1200}
        className="aspect-[4/3] w-full rounded-xl object-cover"
      />
      <div data-reveal data-reveal-delay="1">
        <h2 className="text-4xl font-semibold md:text-5xl">What's on site</h2>
        <dl className="mt-8 divide-y divide-brand-200 border-y border-brand-200">
          {amenities.map((a) => (
            <div key={a.title} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
              <dt className="font-semibold">{a.title}</dt>
              <dd className="text-brand-600">{a.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default Amenities;
