import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RoomRow from './components/RoomRow';
import Amenities from './components/Amenities';
import PropertyGallery from './components/PropertyGallery';
import Footer from './components/Footer';
import CallBar from './components/CallBar';
import { Room } from './types';
import { useReveal } from './useReveal';
import { ADDRESS, MAPS_URL, PHONE_LABEL, PHONE_TEL, img, srcSet } from './lib';

// Ordered by price. Facts and prices unchanged from the live site.
const rooms: Room[] = [
  {
    id: 'king',
    name: 'King Room',
    description: 'A spacious room with one large king bed. A good fit for couples who want a comfortable, relaxing stay.',
    price: '$65.99',
    image: 'king_bedroom',
    images: ['king_bedroom', 'vanity', 'hotel_bathroom2'],
    features: ['One king bed', 'Lounge chair', 'Cable TV', 'Mini fridge'],
  },
  {
    id: 'double',
    name: 'Double Room',
    description: 'Made for families or friends traveling together, with two double beds, a private bathroom and a large vanity.',
    price: '$75.99',
    image: 'double_bed_bedroom',
    images: ['double_bed_bedroom', 'vanity', 'hotel_bathroom'],
    features: ['Two double beds', 'Private bathroom', 'Vanity counter', 'Cable TV', 'Work desk', 'Free Wi-Fi'],
  },
  {
    id: 'suite',
    name: 'Family Suite',
    description: 'Our largest room, with space to spread out, a kitchenette and a small living area.',
    price: '$139.99',
    image: 'suite_bedroom',
    images: ['suite_bedroom', 'suite_living_room', 'suite_kitchenette', 'suite_vanity'],
    features: ['King bed and sofa', 'Kitchenette', 'Dining area', 'Large bath'],
  },
];

const Section: React.FC<{ id: string; className?: string; children: React.ReactNode }> = ({ id, className = '', children }) => (
  <section id={id} className={`scroll-mt-20 ${className}`}>
    <div className="mx-auto max-w-7xl px-5 md:px-8">{children}</div>
  </section>
);

const App: React.FC = () => {
  useReveal();
  return (
  <div className="min-h-screen bg-white">
    <Navbar />
    <main>
      <div className="relative">
      <Hero />

      <Section id="rooms" className="relative z-10 bg-white py-20 md:py-28">
        <div data-reveal className="max-w-2xl">
          <h2 className="text-4xl font-semibold md:text-5xl">Rooms</h2>
          <p className="mt-4 text-lg leading-relaxed text-brand-600">
            These rates are for reservations made directly by phone. Prices are per night, plus tax.
          </p>
        </div>
        <div className="mt-14 space-y-20 md:space-y-28">
          {rooms.map((room, i) => <RoomRow key={room.id} room={room} flip={i % 2 === 1} />)}
        </div>
      </Section>
      </div>

      <section id="weekly" className="scroll-mt-20 bg-brand-900 text-white">
        <div className="mx-auto grid max-w-7xl md:grid-cols-2">
          <div data-reveal className="px-5 py-20 md:px-8 md:py-28">
            <h2 className="text-[clamp(2.4rem,5.5vw,4.75rem)] font-semibold leading-[1.02]">Staying a week or longer? $425 a week.</h2>
            <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-white/80">
              Extended stays are booked by phone. Call the front desk to check which rooms are open for your dates.
            </p>
            <a href={PHONE_TEL} className="mt-8 inline-block rounded-full bg-white px-7 py-4 text-lg font-semibold text-brand-900 hover:bg-brand-100">
              Call {PHONE_LABEL}
            </a>
          </div>
          <img
            src={img('suite_kitchenette')}
            srcSet={srcSet('suite_kitchenette')}
            sizes="(min-width: 768px) 50vw, 100vw"
            alt="Kitchenette in the Family Suite"
            loading="lazy"
            width={1600}
            height={1200}
            className="h-72 w-full object-cover md:h-full"
          />
        </div>
      </section>

      <Section id="property" className="py-20 md:py-28">
        <h2 className="text-4xl font-semibold md:text-5xl">Around the property</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-brand-600">The outside, the lobby, the breakfast area and the hallways.</p>
        <div className="mt-10"><PropertyGallery /></div>
      </Section>

      <Amenities />

      <Section id="policies" className="py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="text-4xl font-semibold md:text-5xl">Cancellations</h2>
            <p className="mt-6 text-xl leading-relaxed">
              Cancel or change your reservation at least 24 hours before arrival and you get a full refund, with no fees.
            </p>
          </div>
          <div>
            <h2 className="text-4xl font-semibold md:text-5xl">Questions</h2>
            <p className="mt-6 text-xl leading-relaxed">
              The front desk can help with room choices, accessibility and booking details.
            </p>
            <a href={PHONE_TEL} className="mt-6 inline-block text-xl font-semibold text-roof underline underline-offset-4 hover:text-roof-dark">
              Call {PHONE_LABEL}
            </a>
          </div>
        </div>
      </Section>

      <section id="find-us" className="scroll-mt-20 border-t border-brand-200">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-12 md:px-8 md:py-28">
          <div data-reveal className="md:col-span-5">
            <h2 className="text-4xl font-semibold md:text-5xl">Find us</h2>
            <p className="mt-6 text-2xl">{ADDRESS}</p>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded-full border border-brand-900 px-7 py-3.5 font-semibold hover:bg-brand-900 hover:text-white">
              Open in Google Maps
            </a>
          </div>
          <img
            src={img('hotel_image_4')}
            srcSet={srcSet('hotel_image_4')}
            sizes="(min-width: 768px) 58vw, 100vw"
            alt="Briarwood Inn and its parking lot on a sunny day"
            data-reveal="picture"
            loading="lazy"
            width={1600}
            height={1200}
            className="aspect-[16/10] w-full rounded-xl object-cover md:col-span-7"
          />
        </div>
      </section>

      <section className="relative isolate overflow-hidden">
        <img
          src={img('front_desk_night_window', 1600)}
          srcSet={srcSet('front_desk_night_window')}
          sizes="100vw"
          alt="The front desk window lit up at night"
          loading="lazy"
          width={1600}
          height={1200}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-black/55" />
        <div className="mx-auto max-w-7xl px-5 py-28 text-white md:px-8 md:py-40">
          <h2 data-reveal className="max-w-3xl text-[clamp(2.2rem,5vw,4.5rem)] font-semibold leading-[1.02]">Book your stay with the front desk.</h2>
          <a href={PHONE_TEL} className="mt-8 inline-block rounded-full bg-white px-7 py-4 text-lg font-semibold text-brand-900 hover:bg-brand-100">
            Call {PHONE_LABEL}
          </a>
        </div>
      </section>
    </main>
    <Footer />
    <CallBar />
  </div>
  );
};

export default App;
