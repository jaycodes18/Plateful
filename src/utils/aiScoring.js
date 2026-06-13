// AI scoring engine — ranks donations for shelters using urgency + dietary fit.

// Urgency Score: 1–10 based on hours until expiry
export function calcUrgencyScore(expiryDatetime) {
  const hoursLeft = (new Date(expiryDatetime) - new Date()) / (1000 * 60 * 60);
  if (hoursLeft <= 0) return 0;
  if (hoursLeft <= 2) return 10;
  if (hoursLeft <= 6) return 8;
  if (hoursLeft <= 12) return 7;
  if (hoursLeft <= 24) return 5;
  if (hoursLeft <= 72) return 3;
  return 1;
}

// Dietary Match Score: 0–100
export function calcDietaryMatch(donationTags, shelterTags) {
  if (!shelterTags || shelterTags.length === 0) return 100;
  const matches = shelterTags.filter((tag) => donationTags.includes(tag));
  return Math.round((matches.length / shelterTags.length) * 100);
}

// Combined Priority Score: 0–100
export function calcPriorityScore(urgency, dietaryMatch) {
  return Math.round(((urgency / 10) * 0.6 + (dietaryMatch / 100) * 0.4) * 100);
}

// Human-readable time remaining until expiry, e.g. "2h 14m left"
export function timeRemaining(expiryDatetime) {
  const ms = new Date(expiryDatetime) - new Date();
  if (ms <= 0) return 'Expired';
  const totalMinutes = Math.floor(ms / 60000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;
  if (days > 0) return `${days}d ${hours}h left`;
  if (hours > 0) return `${hours}h ${minutes}m left`;
  return `${minutes}m left`;
}

export function urgencyColor(score) {
  if (score >= 8) return 'red';
  if (score >= 5) return 'orange';
  return 'green';
}

// A donation is flagged URGENT when unclaimed for 30+ minutes with urgency > 7
export function isUrgentUnclaimed(donation) {
  if (donation.claimedBy) return false;
  const urgency = calcUrgencyScore(donation.expiry);
  if (urgency <= 7) return false;
  const minutesSincePosted = (Date.now() - new Date(donation.postedAt)) / 60000;
  return minutesSincePosted >= 30;
}

// Estimate meals from quantity + unit
export function estimateMeals(quantity, unit) {
  const q = Number(quantity) || 0;
  if (unit === 'lbs') return q * 2;
  return q; // servings and items ≈ 1 meal each
}

// Estimate pounds of food from quantity + unit
export function estimatePounds(quantity, unit) {
  const q = Number(quantity) || 0;
  if (unit === 'lbs') return q;
  return Math.round(q * 0.5); // ~0.5 lb per serving/item
}

// 1 lb of food waste avoided ≈ 3.8 lbs of CO2 avoided
export const CO2_PER_LB = 3.8;
