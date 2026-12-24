import React, { useEffect, useRef } from 'react';
import { img, srcSet, ADDRESS, MAPS_URL } from '../lib';

/*
 * The taste skill's "reframe" transition, ported to React: the photo starts close on the covered
 * entrance and pulls back to the whole building as you scroll. Reduced motion and very short screens
 * get the finished, still picture.
 */
const Reframe: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current, pin = scene.current;
    if (!el || !pin) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const short = matchMedia('(max-height: 390px)');
    let frame = 0;
    const render = (t: number) => {
      const e = t * t * (3 - 2 * t);
      pin.style.setProperty('--zoom', String(1 + 1.25 * (1 - e) * (1 - e)));
    };
    const sync = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(pin).top) || 0;
      const length = rect.height - pin.offsetHeight;
      render(length > 1 ? Math.max(0, Math.min(1, (top - rect.top) / length)) : 1);
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(sync); };
    const start = () => {
      if (reduced.matches || short.matches) { el.removeAttribute('data-running'); render(1); return; }
      el.setAttribute('data-running', '');
      sync();
    };
    start();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    reduced.addEventListener('change', start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      reduced.removeEventListener('change', start);
    };
  }, []);

  return (
    <section id="find-us" className="reframe scroll-mt-16 bg-brand-900" ref={root} aria-labelledby="find-us-h">
      <div ref={scene} className="reframe-scene">
        <img
          src={img('hotel_image_4', 1600)}
          srcSet={srcSet('hotel_image_4')}
          sizes="100vw"
          alt="Briarwood Inn seen from the street: the long single-story building with its covered entrance and parking"
          loading="lazy"
          width={1600}
          height={1200}
          className="reframe-photo"
        />
        <div ref={words} className="reframe-words absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-5 pb-8 pt-24 text-white md:px-12 md:pb-12">
          <h2 id="find-us-h" className="text-[clamp(2rem,4.6vw,4rem)] font-semibold leading-[1.02]">{ADDRESS}</h2>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-full bg-white px-6 py-3 font-semibold text-brand-900 hover:bg-brand-100">
            Open in Google Maps
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reframe;
