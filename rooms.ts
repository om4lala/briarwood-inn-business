import { Room } from './types';

// Ordered by price. Facts and prices unchanged from the live site.
export const rooms: Room[] = [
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
