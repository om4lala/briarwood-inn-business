import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RoomPicker from './components/RoomPicker';
import Reframe from './components/Reframe';
import PhotoStrip from './components/PhotoStrip';
import Footer from './components/Footer';
import CallBar from './components/CallBar';
import { rooms } from './rooms';
import { useReveal } from './useReveal';
import { PHONE_LABEL, PHONE_TEL, img, srcSet } from './lib';

const facts = [
  { title: 'Cancellations', body: 'Cancel or change at least 24 hours before arrival for a full refund, with no fees.' },
  { title: 'On site', body: 'Vending machines open 24/7 in the lobby, an ice machine in the central corridor, and coffee, tea and light refreshments every morning. The outdoor pool is closed for maintenance.' },
  { title: 'Questions', body: 'The front desk can help with room choices, accessibility and booking details.' },
];

const App: React.FC = () => {
  useReveal();
  const [selected, setSelected] = useState(rooms[0].id);
  const room = rooms.find((r) => r.id === selected) ?? rooms[0];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <div className="relative">
          <Hero />

          {/* Sheet rises: the rooms come up over the held hero, a straight top edge. */}
          <section id="rooms" className="relative z-10 scroll-mt-16 bg-white py-14 md:py-24">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <div data-reveal className="mb-8 flex flex-col gap-2 md:mb-10 md:flex-row md:items-end md:justify-between">
                <h2 className="text-4xl font-semibold md:text-6xl">Pick your room</h2>
                <p className="max-w-[44ch] text-brand-600 md:text-right md:text-lg">Phone rates, per night, plus tax.</p>
              </div>
              <RoomPicker rooms={rooms} selected={selected} onSelect={setSelected} />
            </div>
          </section>
        </div>

        <section id="property" className="relative z-10 scroll-mt-16 bg-white pb-14 md:pb-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 data-reveal className="mb-6 text-4xl font-semibold md:mb-8 md:text-6xl">Inside the inn</h2>
            <PhotoStrip />
          </div>
        </section>

        <Reframe />

        <section id="rates" className="scroll-mt-16 bg-brand-100 py-14 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-12 md:gap-12 md:px-8">
            <div data-reveal className="md:col-span-5">
              <p className="text-[clamp(3.5rem,9vw,8rem)] font-semibold leading-none text-roof">$425</p>
              <h2 className="mt-2 text-3xl font-semibold md:text-4xl">a week for longer stays</h2>
              <p className="mt-4 max-w-[36ch] text-lg text-brand-700">Call the front desk to check which rooms are open for your dates.</p>
            </div>
            <dl data-reveal data-reveal-delay="1" className="divide-y divide-brand-200 border-y border-brand-200 md:col-span-7">
              {facts.map((f) => (
                <div key={f.title} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="font-semibold">{f.title}</dt>
                  <dd className="text-brand-700">{f.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="relative isolate overflow-hidden">
          <img
            src={img('suite_living_room', 1600)}
            srcSet={srcSet('suite_living_room')}
            sizes="100vw"
            alt="The living area of the Family Suite"
            loading="lazy"
            width={1600}
            height={1200}
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-black/60" />
          <div className="mx-auto max-w-7xl px-5 py-20 text-white md:px-8 md:py-32">
            <h2 data-reveal className="max-w-3xl text-[clamp(1.9rem,5vw,4.5rem)] font-semibold leading-[1.02]">
              Book the {room.name} with the front desk.
            </h2>
            <a href={PHONE_TEL} className="mt-8 hidden rounded-full bg-white px-7 py-4 text-lg font-semibold text-brand-900 hover:bg-brand-100 md:inline-block">
              Call {PHONE_LABEL}
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <CallBar roomName={room.name} />
    </div>
  );
};

export default App;
