/**
 * Editorial content used by static sections (hero, lifestyle, about, testimonials).
 * Everything here is PLACEHOLDER copy and imagery: replace it with your own before launch.
 * Property listings, projects, enquiries, bookings and users are NEVER stored here; they
 * come from the backend API.
 */

const photo = (id, width = 1800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=75`;

export const BRAND = {
  name: 'REAL ESTATES',
  phone: '+91 8531971069',
  email: 'siva@realestates.com',
  address: 'Street 40, Tiruvannamalai District',
  hours: 'Monday to Saturday, 9:00 to 18:00',
};

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/properties', label: 'Properties' },
  { to: '/projects', label: 'Developments' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const HERO_SLIDES = [
  { id: 'waterfront', place: 'Marina Crescent', note: 'Waterfront villas', image: photo('photo-1613490493576-7fde63acd811', 2200) },
  { id: 'skyline', place: 'Crown District', note: 'Skyline penthouses', image: photo('photo-1512917774080-9991f1c4c750', 2200) },
  { id: 'gardens', place: 'Highgarden Ridge', note: 'Estates and gardens', image: photo('photo-1600596542815-ffad4c1539a9', 2200) },
];

export const PROPERTY_TYPES = [
  { value: 'apartment', label: 'Apartment' },
  { value: 'villa', label: 'Villa' },
  { value: 'penthouse', label: 'Penthouse' },
  { value: 'townhouse', label: 'Townhouse' },
  { value: 'mansion', label: 'Mansion' },
  { value: 'land', label: 'Land' },
];

export const LISTING_TYPES = [
  { value: '', label: 'All' },
  { value: 'sale', label: 'Buy' },
  { value: 'rent', label: 'Rent' },
];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'price_asc', label: 'Price: low to high' },
  { value: 'price_desc', label: 'Price: high to low' },
  { value: 'bedrooms_desc', label: 'Most bedrooms' },
];

export const BEDROOM_OPTIONS = ['1', '2', '3', '4', '5'];

export const LIFESTYLE = [
  {
    title: 'On the water',
    text: 'Private moorings, promenades and homes where the view is the first thing you see in the morning.',
    image: photo('photo-1600585154340-be6161a56a0c', 1200),
  },
  {
    title: 'Above the city',
    text: 'Double-height living rooms and terraces set well above the noise, close to everything that matters.',
    image: photo('photo-1545324418-cc1a3fa10c00', 1200),
  },
  {
    title: 'In the green',
    text: 'Low-density communities with mature gardens, quiet streets and room for the whole family.',
    image: photo('photo-1564013799919-ab600027ffc6', 1200),
  },
];

export const WHY_US = [
  { title: 'Verified listings', text: 'Every home is inspected and documented by our team before it is published.' },
  { title: 'One advisor, start to finish', text: 'The person who shows you a home stays with you through offer, financing and handover.' },
  { title: 'Clear pricing', text: 'We state fees and service charges up front, so the number you see is the number you plan around.' },
  { title: 'After-sale care', text: 'Interiors, leasing and property management are available once you have the keys.' },
];

export const TESTIMONIALS = [
  {
    quote: 'We viewed three homes in one afternoon and made an offer the next morning. Nothing felt rushed, and nothing was left unexplained.',
    name: 'Pavanesh',
    detail: 'Bought a villa in Marina Crescent',
  },
  {
    quote: 'Our advisor understood what we wanted before we did. The handover was the smoothest part of relocating.',
    name: 'siva',
    detail: 'Bought a penthouse in Crown District',
  },
  {
    quote: 'As an investor, I needed honest numbers on yield and service charges. That is exactly what I got.',
    name: 'sugan',
    detail: 'Owns two apartments through REAL ESTATES',
  },
];

export const ABOUT = {
  intro:
    'REAL ESTATES is a property company that sells, leases and develops residences for people who care how a home is built and where it stands. We started with one tower and a small team, and we still run every project the same way: fewer homes, better materials, and a named person responsible for each one.',
  vision: 'To be the first name people think of when they want a home that holds its value and its character.',
  mission:
    'To pair honest advice with exceptional design, so every client buys, builds or rents with confidence.',
  achievements: [
    { value: '10', label: 'years in business' },
    { value: '80', label: 'developments delivered' },
    { value: '100', label: 'homes handed over' },
    { value: '30', label: 'design and construction awards' },
  ],
  leadership: [
    { name: 'siva', role: 'Chief Executive Officer', bio: 'Leads strategy and every new development decision.' },
    { name: 'sugan', role: 'Chief Design Officer', bio: 'Oversees architecture, interiors and landscape across all projects.' },
    { name: 'pavanesh', role: 'Head of Sales and Advisory', bio: 'Runs the advisory team that works directly with buyers and tenants.' },
    { name: 'santhosh', role: 'Head of Construction', bio: 'Responsible for quality, safety and delivery dates on site.' },
  ],
};

export const AUTH_IMAGE = photo('photo-1600607687939-ce8a6c25118c', 1400);
export const ABOUT_IMAGE = photo('photo-1486406146926-c627a92ad1ab', 2000);
export const CONTACT_IMAGE = photo('photo-1602343168117-bb8ffe3e2e9f', 1600);

export const USER_NAV = [
  { to: '/dashboard', label: 'Overview', end: true },
  { to: '/dashboard/saved', label: 'Saved properties' },
  { to: '/dashboard/wishlist', label: 'Wishlist' },
  { to: '/dashboard/enquiries', label: 'My enquiries' },
  { to: '/dashboard/visits', label: 'Scheduled visits' },
  { to: '/dashboard/profile', label: 'Profile' },
];

export const ADMIN_NAV = [
  { to: '/admin', label: 'Statistics', end: true },
  { to: '/admin/properties', label: 'Properties' },
  { to: '/admin/projects', label: 'Projects' },
  { to: '/admin/enquiries', label: 'Enquiries' },
  { to: '/admin/bookings', label: 'Bookings' },
  { to: '/admin/users', label: 'Users' },
];

export const TIME_SLOTS = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];
