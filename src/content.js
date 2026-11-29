// All site copy and contact details live here so they are easy to edit.
// Content is based on the example site Weston shared. Anything marked
// PLACEHOLDER is a guess and should be confirmed before launch.

export const company = {
  name: 'Ice Games 88',
  shortName: 'Ice Games',
  legalName: 'Ice Games 88 LLC',
  location: 'Marion, Indiana',
  email: 'contact@icegames88.com',
  phone: '(765) 227-0551',
  phoneHref: 'tel:+17652270551',
};

export const nav = [
  { label: 'Rink services', href: '#services' },
  { label: 'Rink gallery', href: '#rinks' },
  { label: 'About', href: '#about' },
  { label: 'Request a quote', href: '#quote', cta: true },
];

export const hero = {
  eyebrow: 'Portable real-ice rinks',
  title: 'Bring real ice to your town.',
  text: 'Custom rink layouts in any size for cities, parks, adventure venues, and corporate events.',
  cta: { label: 'Plan your rink', href: '#quote' },
  secondary: { label: 'See our rinks', href: '#rinks' },
  image: '/images/sky-lake.webp',
  imageAlt: 'Real-ice rink at Sky Lake Adventures at night, framed by warm string lights',
  caption: 'Sky Lake Adventures · Sheridan, Indiana',
};

export const stats = [
  { value: '15+ years', label: 'in business' },
  { value: 'Custom layouts', label: 'in any size' },
  { value: 'Seasonal rentals', label: 'and lease-to-own' },
];

export const services = {
  title: 'From site plan to opening day.',
  intro:
    'We specialize in portable ice rinks for corporate events, and we also build for cities, parks, and adventure venues.',
  items: [
    {
      icon: 'plan',
      title: 'Design for your venue',
      text: 'Tell us about your space and your opening date. We plan the rink footprint and coordinate site access, power, and water.',
    },
    {
      icon: 'ice',
      title: 'Installation and ice-making',
      text: 'We handle flooring, dasher boards, refrigeration, and the initial ice build, with rental skates, resurfacing equipment, and seasonal maintenance support available.',
    },
    {
      icon: 'calendar',
      title: 'Rental or lease-to-own',
      text: 'Rent a rink for a single season or event, or choose a multi-year lease-to-own plan for a rink you bring back every winter.',
    },
  ],
};

export const gallery = {
  title: 'Indiana rink gallery',
  intro:
    'From an adventure park to a covered pavilion to a baseball stadium turned winter skating destination.',
  items: [
    {
      name: 'Sky Lake Adventures',
      place: 'Sheridan, Indiana',
      image: '/images/sky-lake.webp',
      alt: 'Outdoor rink at Sky Lake Adventures lit by string lights at night',
    },
    {
      name: 'Fire on Ice',
      place: 'Portage, Indiana',
      image: '/images/portage.webp',
      alt: 'Covered pavilion rink at Fire on Ice in Portage',
    },
    {
      name: 'The Frozen Sandlot',
      place: 'Kokomo, Indiana',
      image: '/images/kokomo.webp',
      alt: 'Ice rink set up inside a baseball stadium in Kokomo',
      credit: {
        label: 'Photo: The Kokomo Post',
        href: 'https://www.thekokomopost.com/articles/the-kokomo-post-picks-of-the-week-december-4th',
      },
    },
  ],
};

export const about = {
  title: 'Family-run for over 15 years',
  text: [
    'Ice Games 88 was founded by Wayne Seybold, a 1988 U.S. Olympic pairs figure skater and former mayor of Marion, Indiana.',
    'Today the family builds real-ice rinks for communities and corporate events, bringing the same love of the ice to every town we work with.',
  ],
  // PLACEHOLDER: short highlights, confirm or edit.
  highlights: ['1988 U.S. Olympic pairs skater', 'Based in Marion, Indiana', 'Communities and corporate events'],
};

export const quote = {
  title: 'Get a quote for your rink.',
  text: 'Tell us where you plan to skate, when you want to open, and how much space you have. We will follow up with a plan and pricing.',
};
