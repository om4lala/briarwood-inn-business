import React from 'react';
import { Coffee, DoorOpen, Snowflake, Cookie, Waves, CalendarDays, ShieldCheck, Phone, Receipt, MapPin } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RoomCard from './components/RoomCard';
import PhotoStrip from './components/PhotoStrip';
import Footer from './components/Footer';
import CallBar from './components/CallBar';
import { rooms } from './rooms';
import { useReveal } from './useReveal';
import { ADDRESS, MAPS_URL, PHONE_LABEL, PHONE_TEL, img, srcSet } from './lib';

const highlights = [
  { icon: DoorOpen, title: 'Single-story rooms', body: 'Every room on the ground floor' },
  { icon: Coffee, title: 'Morning coffee', body: 'Coffee, tea and light refreshments' },
  { icon: Cookie, title: 'Vending 24/7', body: 'Snacks and drinks in the lobby' },
  { icon: Snowflake, title: 'Ice machine', body: 'In the central guest corridor' },
];

const amenities = [
  { icon: Coffee, title: 'Morning coffee', body: 'Freshly brewed coffee, tea and light refreshments served daily.' },
  { icon: Cookie, title: 'Vending machines', body: 'Snacks and drinks available 24/7 in the lobby.' },
  { icon: Snowflake, title: 'Ice machine', body: 'In the central guest corridor.' },
  { icon: Waves, title: 'Outdoor pool', body: 'Closed for maintenance at the moment.' },
];

const policies = [
  { icon: ShieldCheck, title: 'Cancellations', body: 'Cancel or change at least 24 hours before arrival for a full refund, with no fees.' },
  { icon: CalendarDays, title: 'Extended stays', body: '$425 per week. Call to check availability for your dates.' },
  { icon: Phone, title: 'Phone rates', body: 'Room rates shown are for reservations made directly by phone.' },
  { icon: Receipt, title: 'Taxes', body: 'Nightly rates are shown before tax.' },
];

const Heading: React.FC<{ title: string; sub?: string; center?: boolean }> = ({ title, sub, center = true }) => (
  <div data-reveal className={center ? 'mx-auto max-w-2xl text-center' : ''}>
    <h2 className="text-[clamp(2rem,4vw,3rem)] leading-tight text-navy">{title}</h2>
    <div className={`mt-4 h-0.5 w-14 bg-gold ${center ? 'mx-auto' : ''}`} />
    {sub && <p className="mt-4 text-lg text-slate-600">{sub}</p>}
  </div>
);

const IconList: React.FC<{ items: typeof amenities }> = ({ items }) => (
  <ul className="mt-6 space-y-5">
    {items.map(({ icon: Icon, title, body }) => (
      <li key={title} className="flex gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-soft text-navy"><Icon className="h-5 w-5" aria-hidden="true" /></span>
        <span><span className="block font-semibold text-navy">{title}</span><span className="text-slate-600">{body}</span></span>
      </li>
    ))}
  </ul>
);

const App: React.FC = () => {
  useReveal();
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />

        {/* Highlights strip */}
        <section aria-label="Highlights" className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
          <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {highlights.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex flex-col items-center text-center">
                <Icon className="h-8 w-8 text-gold" strokeWidth={1.5} aria-hidden="true" />
                <span className="mt-3 font-semibold text-navy">{title}</span>
                <span className="mt-1 text-sm text-slate-600">{body}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="rooms" className="scroll-mt-24 bg-mist py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <Heading title="Our Rooms" sub="Exclusive rates for reservations made by phone. Per night, plus tax." />
            <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:mt-12 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
              {rooms.map((r) => (
                <div key={r.id} className="w-[86%] shrink-0 snap-start md:w-auto"><RoomCard room={r} /></div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-8 md:py-24">
          <img
            src={img('front_desk_night_window')}
            srcSet={srcSet('front_desk_night_window')}
            sizes="(min-width: 768px) 50vw, 100vw"
            alt="The lobby and front desk window"
            loading="lazy"
            width={1600}
            height={1200}
            data-reveal="picture"
            className="aspect-[4/3] w-full rounded-lg object-cover shadow-md"
          />
          <div data-reveal data-reveal-delay="1">
            <Heading center={false} title="A quiet place to stay in Fairfield" />
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Briarwood Inn is a cozy, single-story inn at {ADDRESS.replace(', IL', '')}. Our front desk staff is always here to help with room choices, accessibility and booking details.
            </p>
            <a href={PHONE_TEL} className="mt-8 inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3.5 font-semibold text-white hover:bg-navy-dark">
              <Phone className="h-5 w-5" aria-hidden="true" /> Call the front desk
            </a>
          </div>
        </section>

        <section id="gallery" className="scroll-mt-24 bg-mist py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <Heading title="Photo Gallery" sub="Take a look around the property." />
            <div className="mt-10 md:mt-12"><PhotoStrip /></div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-5 py-16 md:grid-cols-2 md:gap-8 md:px-8 md:py-24">
          <div id="amenities" className="scroll-mt-24 rounded-lg border border-slate-200 p-6 md:p-10">
            <h2 className="text-3xl text-navy">Amenities</h2>
            <div className="mt-4 h-0.5 w-14 bg-gold" />
            <IconList items={amenities} />
          </div>
          <div id="policies" className="scroll-mt-24 rounded-lg border border-slate-200 p-6 md:p-10">
            <h2 className="text-3xl text-navy">Policies</h2>
            <div className="mt-4 h-0.5 w-14 bg-gold" />
            <IconList items={policies} />
          </div>
        </section>

        <section id="location" className="scroll-mt-24 bg-navy text-white">
          <div className="mx-auto grid max-w-7xl md:grid-cols-2">
            <div className="px-5 py-16 md:px-8 md:py-24">
              <h2 className="text-[clamp(2rem,4vw,3rem)] leading-tight">Location</h2>
              <div className="mt-4 h-0.5 w-14 bg-gold" />
              <p className="mt-6 flex items-start gap-3 text-xl"><MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />{ADDRESS}</p>
              <p className="mt-3 flex items-center gap-3 text-xl"><Phone className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" /><a href={PHONE_TEL} className="hover:underline">{PHONE_LABEL}</a></p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="rounded-md bg-white px-6 py-3.5 font-semibold text-navy hover:bg-navy-soft">Get directions</a>
                <a href={PHONE_TEL} className="hidden rounded-md border-2 border-white/70 px-6 py-3 font-semibold text-white hover:bg-white/10 md:inline-block">Call to book</a>
              </div>
            </div>
            <img
              src={img('hotel_image_4')}
              srcSet={srcSet('hotel_image_4')}
              sizes="(min-width: 768px) 50vw, 100vw"
              alt="Briarwood Inn and its parking lot on a sunny day"
              loading="lazy"
              width={1600}
              height={1200}
              className="h-64 w-full object-cover md:h-full"
            />
          </div>
        </section>
      </main>
      <Footer />
      <CallBar />
    </div>
  );
};

export default App;
