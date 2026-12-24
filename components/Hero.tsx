import React from 'react';
import { BedDouble, CalendarDays, ShieldCheck } from 'lucide-react';
import { PHONE_LABEL, PHONE_TEL, srcSet, img } from '../lib';

const rates = [
  { icon: BedDouble, label: 'Rooms from', value: '$65.99 a night' },
  { icon: CalendarDays, label: 'Weekly stays', value: '$425 a week' },
  { icon: ShieldCheck, label: 'Cancel 24 hours ahead', value: 'Full refund' },
];

const Hero: React.FC = () => (
  <section id="top" className="relative">
    <div className="hero-enter relative isolate flex min-h-[68svh] items-center justify-center overflow-hidden bg-navy-dark md:min-h-[78svh]">
      <img
        src={img('hotel_image_1', 1600)}
        srcSet={srcSet('hotel_image_1')}
        sizes="100vw"
        alt="Briarwood Inn from the parking lot at sunset: a long single-story building with a covered entrance"
        width={1600}
        height={1200}
        fetchPriority="high"
        className="hero-photo absolute inset-0 -z-10 h-full w-full object-cover object-[50%_45%]"
      />
      <div className="absolute inset-0 -z-10 bg-navy-dark/45" />
      <div className="mx-auto max-w-3xl px-5 pb-16 text-center text-white md:pb-24">
        <p className="hero-side text-lg text-white/90">Fairfield, Illinois</p>
        <h1 className="hero-word mt-3 text-[clamp(2.6rem,6.5vw,5.25rem)] leading-[1.05]">Welcome to Briarwood Inn</h1>
        <p className="hero-side mx-auto mt-5 max-w-[46ch] text-lg leading-relaxed text-white/90 md:text-xl">
          A cozy, single-story inn with comfortable rooms and extended stays. Your quiet home away from home.
        </p>
      </div>
    </div>

    {/* Rates bar: the classic booking strip, overlapping the photo */}
    <div className="relative z-10 mx-auto -mt-12 max-w-6xl px-5 md:-mt-14 md:px-8">
      <div className="grid overflow-hidden rounded-lg bg-white shadow-[0_12px_40px_rgba(12,28,53,0.18)] md:grid-cols-[repeat(3,1fr)_auto]">
        <div className="grid grid-cols-3 divide-x divide-slate-200 md:contents">
          {rates.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex flex-col items-center gap-1 px-2 py-4 text-center md:flex-row md:gap-4 md:border-r md:border-slate-200 md:px-6 md:py-6 md:text-left">
              <Icon className="h-6 w-6 shrink-0 text-gold md:h-7 md:w-7" aria-hidden="true" />
              <span>
                <span className="block text-xs text-slate-500 md:text-sm">{label}</span>
                <span className="block text-sm font-semibold text-navy md:text-lg">{value}</span>
              </span>
            </div>
          ))}
        </div>
        <a href={PHONE_TEL} className="hidden items-center justify-center bg-navy px-8 py-4 text-lg md:flex font-semibold text-white transition-colors hover:bg-navy-dark">
          Call {PHONE_LABEL}
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
