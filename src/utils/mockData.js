// Seeds realistic demo data for every supported city into localStorage on first load.

import {
  isSeeded,
  markSeeded,
  saveDonations,
  saveShelters,
  saveBaseStats,
  logActivity,
} from './localStorage';
import { CITIES } from './cities';

const hoursFromNow = (h) => new Date(Date.now() + h * 3600 * 1000).toISOString();
const minutesAgo = (m) => new Date(Date.now() - m * 60 * 1000).toISOString();

export const DIETARY_TAGS = [
  'Vegan',
  'Vegetarian',
  'Halal',
  'Kosher',
  'Gluten-Free',
  'Nut-Free',
  'Dairy-Free',
];

export const CATEGORIES = [
  'Prepared Meals',
  'Produce',
  'Bakery',
  'Dairy',
  'Canned Goods',
  'Other',
];

export const CATEGORY_ICONS = {
  'Prepared Meals': '🍛',
  Produce: '🥬',
  Bakery: '🥖',
  Dairy: '🥛',
  'Canned Goods': '🥫',
  Other: '🍽️',
};

// Deterministic PRNG so the demo looks identical on every reload.
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STREETS = [
  'Main St', 'Oak Ave', 'Maple Blvd', 'Market St', 'Elm St', '5th Ave',
  'Park Rd', 'Cedar Ln', 'Mission St', 'Harbor Way', 'Grand Ave', 'Union St',
];

// Donation templates — reused per city with fresh coords, donors and timing.
const DONATION_TEMPLATES = [
  { donor: 'Spice Garden Kitchen',   food: 'Chicken Tikka Masala + Rice', category: 'Prepared Meals', qty: 45, unit: 'servings', tags: ['Halal'],                 expiryH: 3 },
  { donor: 'Morning Bloom Bakery',   food: 'Assorted Pastries & Bread',   category: 'Bakery',         qty: 60, unit: 'items',    tags: ['Vegetarian'],            expiryH: 5 },
  { donor: 'Fresh & Co',             food: 'Mixed Salad Boxes',           category: 'Produce',        qty: 30, unit: 'servings', tags: ['Vegan', 'Gluten-Free'],  expiryH: 8 },
  { donor: 'Community Food Drive',   food: 'Canned Soup & Beans',         category: 'Canned Goods',   qty: 120,unit: 'items',    tags: ['Vegan', 'Vegetarian'],   expiryH: 24 * 30 },
  { donor: 'Harbor Grill',           food: 'Grilled Salmon Plates',       category: 'Prepared Meals', qty: 20, unit: 'servings', tags: ['Gluten-Free'],           expiryH: 2 },
  { donor: 'Daily Greens Market',    food: 'Fresh Produce Crates',        category: 'Produce',        qty: 80, unit: 'lbs',      tags: ['Vegan'],                 expiryH: 18 },
  { donor: 'Sunrise Cafe',           food: 'Yogurt & Milk Cartons',       category: 'Dairy',          qty: 50, unit: 'items',    tags: ['Vegetarian'],            expiryH: 10 },
  { donor: 'Trattoria Roma',         food: 'Veggie Lasagna Trays',        category: 'Prepared Meals', qty: 35, unit: 'servings', tags: ['Vegetarian'],            expiryH: 4 },
];

const SHELTER_TEMPLATES = [
  { name: 'Hope House Shelter',        residents: 85,  tags: ['Halal', 'Gluten-Free'] },
  { name: 'Sunrise Community Kitchen', residents: 120, tags: ['Vegan', 'Vegetarian'] },
  { name: 'St. Mary\'s Food Bank',     residents: 200, tags: [] },
  { name: 'Open Door Outreach',        residents: 65,  tags: ['Vegetarian', 'Dairy-Free'] },
];

function buildForCity(city, idx) {
  const rand = mulberry32(idx * 1000 + 7);
  const street = () => `${Math.floor(rand() * 900) + 100} ${STREETS[Math.floor(rand() * STREETS.length)]}, ${city.name}, ${city.state}`;
  const phone = () => `(${Math.floor(rand() * 800) + 200}) 555-0${Math.floor(rand() * 900) + 100}`;
  const spots = city.spots;

  // Donations sit exactly on real, on-land spots.
  const donations = DONATION_TEMPLATES.map((t, i) => {
    const [lat, lng] = spots[i % spots.length];
    return {
      id: `${city.id}-d${i}`,
      city: city.id,
      donorName: t.donor,
      foodName: t.food,
      category: t.category,
      quantity: t.qty,
      unit: t.unit,
      tags: t.tags,
      expiry: hoursFromNow(t.expiryH),
      address: street(),
      pickupStart: '17:00',
      pickupEnd: '21:00',
      phone: phone(),
      postedAt: minutesAgo(Math.floor(rand() * 110) + 10),
      claimedBy: null,
      lat,
      lng,
    };
  });

  // Shelters reuse on-land spots nudged ~450m north so they don't overlap pins.
  const shelters = SHELTER_TEMPLATES.map((s, i) => {
    const [lat, lng] = spots[(i * 2 + 1) % spots.length];
    return {
      id: `${city.id}-s${i}`,
      city: city.id,
      name: s.name,
      address: street(),
      residents: s.residents,
      tags: s.tags,
      lat: lat + 0.004,
      lng,
    };
  });

  return { donations, shelters };
}

export function seedMockData() {
  if (isSeeded()) return;

  const allDonations = [];
  const allShelters = [];

  CITIES.forEach((city, idx) => {
    const { donations, shelters } = buildForCity(city, idx);
    allDonations.push(...donations);
    allShelters.push(...shelters);
  });

  // Historical stats so the impact dashboard looks lived-in on day one
  saveDonations(allDonations);
  saveShelters(allShelters);
  saveBaseStats({ mealsRescued: 12480, poundsSaved: 6230, donationsPosted: 318 });

  const pastClaims = [
    'Hope House Shelter claimed "Veggie Lasagna Trays" from Trattoria Roma',
    'Sunrise Community Kitchen claimed "Fresh Produce Crates" from Daily Greens Market',
    'St. Mary\'s Food Bank claimed "Assorted Pastries & Bread" from Morning Bloom Bakery',
    'Open Door Outreach claimed "Mixed Salad Boxes" from Fresh & Co',
    'Hope House Shelter claimed "Yogurt & Milk Cartons" from Sunrise Cafe',
  ];
  pastClaims.reverse().forEach((text) => logActivity({ type: 'claimed', text }));

  markSeeded();
}
