// Thin localStorage wrapper — the app's "database".
// Key prefix is versioned so a schema change wipes stale demo data cleanly.

// Bump V when the seed-data shape changes — forces a clean reseed.
const V = 'pf_v3_';

const KEYS = {
  donations: V + 'donations',
  shelters: V + 'shelters',
  shelterProfile: V + 'shelter_profile',
  activity: V + 'activity',
  baseStats: V + 'base_stats',
  seeded: V + 'seeded',
  // Account + city are kept stable across data versions so users stay signed in.
  user: 'pf_user',
  city: 'pf_city',
};

function read(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

function remove(key) {
  window.localStorage.removeItem(key);
}

export function isSeeded() {
  return read(KEYS.seeded, false);
}

export function markSeeded() {
  write(KEYS.seeded, true);
}

/* ---------- Account / session ---------- */

export function getUser() {
  return read(KEYS.user, null);
}

export function saveUser(user) {
  write(KEYS.user, user);
}

export function clearUser() {
  remove(KEYS.user);
}

export function getActiveCity() {
  return read(KEYS.city, null);
}

export function setActiveCity(cityId) {
  write(KEYS.city, cityId);
}

/* ---------- Donations ---------- */

export function getDonations() {
  return read(KEYS.donations, []);
}

export function getDonationsByCity(cityId) {
  return getDonations().filter((d) => d.city === cityId);
}

export function saveDonations(donations) {
  write(KEYS.donations, donations);
}

export function addDonation(donation) {
  const donations = getDonations();
  donations.unshift(donation);
  saveDonations(donations);
  logActivity({
    type: 'posted',
    text: `${donation.donorName} posted "${donation.foodName}" (${donation.quantity} ${donation.unit})`,
    city: donation.city,
  });
  return donation;
}

export function claimDonation(donationId, shelterName) {
  const donations = getDonations();
  const donation = donations.find((d) => d.id === donationId);
  if (!donation || donation.claimedBy) return null;
  donation.claimedBy = shelterName;
  donation.claimedAt = new Date().toISOString();
  saveDonations(donations);
  logActivity({
    type: 'claimed',
    text: `${shelterName} claimed "${donation.foodName}" from ${donation.donorName}`,
    city: donation.city,
  });
  return donation;
}

/* ---------- Shelters ---------- */

export function getShelters() {
  return read(KEYS.shelters, []);
}

export function getSheltersByCity(cityId) {
  return getShelters().filter((s) => s.city === cityId);
}

export function saveShelters(shelters) {
  write(KEYS.shelters, shelters);
}

export function getShelterProfile() {
  return read(KEYS.shelterProfile, null);
}

export function saveShelterProfile(profile) {
  write(KEYS.shelterProfile, profile);
}

/* ---------- Activity ---------- */

export function getActivity() {
  return read(KEYS.activity, []);
}

export function logActivity(event) {
  const activity = getActivity();
  activity.unshift({ ...event, at: new Date().toISOString() });
  write(KEYS.activity, activity.slice(0, 80));
}

/* ---------- Base stats ---------- */

export function getBaseStats() {
  return read(KEYS.baseStats, {
    mealsRescued: 0,
    poundsSaved: 0,
    donationsPosted: 0,
  });
}

export function saveBaseStats(stats) {
  write(KEYS.baseStats, stats);
}
