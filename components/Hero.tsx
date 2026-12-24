import React from 'react';
import { PHONE_LABEL, PHONE_TEL, scrollToId, srcSet, img } from '../lib';

/* Horizon opening: the real building as the skyline, title low left, one action low right. */
const Hero: React.FC = () => (
  <section id="top" className="relative isolate md:min-h-[min(100svh,62vw)]">
    <div className="relative aspect-[4/3] md:aspect-auto md:absolute md:inset-0 md:h-auto">
      <picture>
        <source media="(max-width: 767px)" srcSet={srcSet('hotel_hero')} sizes="100vw" />
        <img
        src={img('hotel_image_1', 1600)}
        srcSet={srcSet('hotel_image_1')}
        sizes="100vw"
        alt="Briarwood Inn from the parking lot at sunset: a long single-story building with a covered entrance"
        width={1600}
        height={1200}
        fetchPriority="high"
        className="h-full w-full object-cover object-[50%_42%]"
        />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-transparent md:via-black/0 md:to-black/55" />
    </div>

    <div className="relative mx-auto flex max-w-7xl flex-col gap-6 px-5 pb-10 pt-8 md:min-h-[min(100svh,62vw)] md:flex-row md:items-end md:justify-between md:px-8 md:pb-16 md:pt-0 md:text-white">
      <div className="max-w-2xl">
        <h1 className="text-[clamp(2.4rem,7vw,6.5rem)] font-semibold leading-[0.98]">
          Briarwood Inn, Fairfield
        </h1>
        <p className="mt-5 max-w-[40ch] text-lg leading-relaxed md:text-xl md:text-white/90">
          Quiet single-story rooms on Market Avenue in Fairfield, Illinois. The front desk takes bookings by phone.
        </p>
      </div>
      <div className="flex flex-col items-start gap-3 md:items-end">
        <a href={PHONE_TEL} className="hidden rounded-full bg-white px-7 py-4 text-lg font-semibold text-brand-900 transition-colors hover:bg-brand-100 md:inline-block">
          Call {PHONE_LABEL}
        </a>
        <a href="#rooms" onClick={(e) => { e.preventDefault(); scrollToId('rooms'); }} className="text-base underline underline-offset-4">
          See rooms and prices
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
