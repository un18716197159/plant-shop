// Store settings and catalog. Add a product by copying one block below.
window.STORE = {
  name: 'Grønn',
  currency: 'kr',
  freeShippingFrom: 799,
  promo: { GREEN10: 0.10, WELCOME15: 0.15 },

  delivery: [
    { id: 'pickup',  name: 'Pick up in store',         price: 0,   time: 'Ready in 2 hours' },
    { id: 'post',    name: 'Home delivery',           price: 99,  time: '2–4 working days' },
    { id: 'express', name: 'Express, same day in Oslo', price: 199, time: 'Order before 14:00' }
  ],

  pots: [
    { id: 'clay',  name: 'Terracotta', color: '#d9764a' },
    { id: 'white', name: 'Chalk white', color: '#f1efe9' },
    { id: 'black', name: 'Matte black', color: '#2a2a2a' },
    { id: 'sage',  name: 'Sage',        color: '#9bb59a' }
  ],

  sizes: [
    { id: 'S', name: 'Small',  note: '20–30 cm', add: 0 },
    { id: 'M', name: 'Medium', note: '40–60 cm', add: 150 },
    { id: 'L', name: 'Large',  note: '80–100 cm', add: 400 }
  ],

  categories: [
    { id: 'all',    name: 'All plants' },
    { id: 'big',    name: 'Statement plants' },
    { id: 'easy',   name: 'Easy care' },
    { id: 'small',  name: 'Small and desk' },
    { id: 'hang',   name: 'Trailing' }
  ],

  // kind = drawing used for the plant: monstera | snake | pothos | cactus | fiddle | zz | olive | calathea | fern | palm
  products: [
    { id: 'monstera', name: 'Monstera Deliciosa', latin: 'Swiss cheese plant', kind: 'monstera', price: 349, cat: ['big'], light: 'Bright, indirect', water: 'Every 1–2 weeks', pet: false, easy: true, best: true,
      text: 'Big split leaves that make any room feel like a jungle. Grows fast and forgives a missed watering.' },
    { id: 'snake', name: 'Snake Plant', latin: 'Sansevieria', kind: 'snake', price: 249, cat: ['easy'], light: 'Low to bright', water: 'Every 3–4 weeks', pet: false, easy: true, best: true,
      text: 'Upright, architectural and almost impossible to kill. Cleans the air and is happy in a dark corner.' },
    { id: 'pothos', name: 'Golden Pothos', latin: 'Epipremnum aureum', kind: 'pothos', price: 199, cat: ['hang', 'easy'], light: 'Low to bright', water: 'Every 1–2 weeks', pet: false, easy: true,
      text: 'Long trailing vines for shelves and hanging pots. Tells you when it is thirsty by drooping a little.' },
    { id: 'cactus', name: 'Bunny Ear Cactus', latin: 'Opuntia microdasys', kind: 'cactus', price: 149, cat: ['small', 'easy'], light: 'Full sun', water: 'Once a month', pet: true, easy: true,
      text: 'A small, round cactus for a sunny windowsill. Needs water about as often as you pay rent.' },
    { id: 'fiddle', name: 'Fiddle Leaf Fig', latin: 'Ficus lyrata', kind: 'fiddle', price: 449, cat: ['big'], light: 'Bright, indirect', water: 'Every week', pet: false, easy: false, best: true,
      text: 'The designer favourite. Large violin-shaped leaves on a tall stem. Likes a fixed spot and a routine.' },
    { id: 'zz', name: 'ZZ Plant', latin: 'Zamioculcas', kind: 'zz', price: 279, cat: ['easy'], light: 'Low to medium', water: 'Every 2–3 weeks', pet: false, easy: true,
      text: 'Glossy leaves that look polished all year. Perfect for offices and people who travel.' },
    { id: 'olive', name: 'Olive Tree', latin: 'Olea europaea', kind: 'olive', price: 529, cat: ['big'], light: 'Full sun', water: 'Every week', pet: true, easy: false,
      text: 'Silver-green leaves and a Mediterranean mood. Loves the brightest window you have.' },
    { id: 'calathea', name: 'Calathea Orbifolia', latin: 'Prayer plant', kind: 'calathea', price: 299, cat: ['small'], light: 'Medium, indirect', water: 'Keep slightly moist', pet: true, easy: false,
      text: 'Round striped leaves that fold up at night. A living pattern for a bathroom or bedroom.' },
    { id: 'fern', name: 'Boston Fern', latin: 'Nephrolepis exaltata', kind: 'fern', price: 189, cat: ['hang', 'small'], light: 'Medium, indirect', water: 'Keep moist', pet: true, easy: false,
      text: 'Soft, feathery fronds that love humidity. Beautiful in a hanging pot by the shower.' },
    { id: 'palm', name: 'Kentia Palm', latin: 'Howea forsteriana', kind: 'palm', price: 599, cat: ['big', 'easy'], light: 'Low to bright', water: 'Every 1–2 weeks', pet: true, easy: true,
      text: 'Elegant arching fronds and slow, steady growth. A classic that copes with Nordic winters.' }
  ]
};
