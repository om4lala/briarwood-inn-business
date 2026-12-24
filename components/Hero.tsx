import React from 'react';
import { PHONE_LABEL, PHONE_TEL, scrollToId, srcSet, img } from '../lib';

/* Horizon opening: the real building as the skyline, type set on the calm forecourt, one action. */
const Hero: React.FC = () => (
  <section id="top" className="hero-enter sticky top-0 isolate flex min-h-[88svh] items-end overflow-hidden bg-brand-900 text-white md:min-h-[min(100svh,62vw)]">
    <picture className="absolute inset-0 -z-10">
      <img
        src={img('hotel_image_1', 1600)}
        srcSet={srcSet('hotel_image_1')}
        sizes="100vw"
        alt="Briarwood Inn from the parking lot at sunset: a long single-story building with a covered entrance"
        width={1600}
        height={1200}
        fetchPriority="high"
        className="hero-photo h-full w-full object-cover object-[50%_50%] md:object-[50%_42%]"
      />
    </picture>
    <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/40 via-black/0 via-45% to-black/75 md:via-50% md:to-black/55" />

    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 pb-28 md:flex-row md:items-end md:justify-between md:px-8 md:pb-16">
      <div className="max-w-2xl">
        <h1 className="text-[clamp(2.75rem,7vw,6.5rem)] font-semibold leading-[0.96]">
          <span className="hero-word inline-block">Briarwood</span>{' '}
          <span className="hero-word inline-block">Inn,</span>{' '}
          <span className="hero-word inline-block">Fairfield</span>
        </h1>
        <p className="hero-side mt-4 max-w-[38ch] text-lg leading-relaxed text-white/90 md:mt-5 md:text-xl">
          Quiet single-story rooms on Market Avenue. Rooms from $65.99 a night when you book by phone.
        </p>
      </div>
      <div className="hero-side flex flex-wrap items-center gap-x-6 gap-y-3 md:flex-col md:items-end">
        <a href={PHONE_TEL} className="hidden rounded-full bg-white px-7 py-4 text-lg font-semibold text-brand-900 transition-colors hover:bg-brand-100 md:inline-block">
          Call {PHONE_LABEL}
        </a>
        <a href="#rooms" onClick={(e) => { e.preventDefault(); scrollToId('rooms'); }} className="text-lg underline underline-offset-4">
          Choose a room
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
