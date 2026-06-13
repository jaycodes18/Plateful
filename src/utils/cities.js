// Supported metro areas. Each donation + shelter is tagged with a city id so the
// whole app can be scoped to wherever the user signs in.
//
// `spots` are hand-picked, real, on-land coordinates inside each metro so pins
// never land in the ocean / a lake / a river.

export const CITIES = [
  {
    id: 'nyc', name: 'New York', state: 'NY', center: [40.7549, -73.9840], zoom: 12,
    spots: [
      [40.7580, -73.9855], [40.7488, -73.9857], [40.7411, -73.9897], [40.7308, -73.9950],
      [40.7686, -73.9776], [40.7831, -73.9650], [40.7233, -73.9930], [40.7505, -73.9934],
    ],
  },
  {
    id: 'la', name: 'Los Angeles', state: 'CA', center: [34.0577, -118.3100], zoom: 11,
    spots: [
      [34.0522, -118.2437], [34.0928, -118.3287], [34.0689, -118.4100], [34.0407, -118.2700],
      [34.0577, -118.3500], [34.1016, -118.3100], [34.0211, -118.2870], [34.0780, -118.2900],
    ],
  },
  {
    id: 'chi', name: 'Chicago', state: 'IL', center: [41.8900, -87.6500], zoom: 12,
    spots: [
      [41.8781, -87.6298], [41.8950, -87.6378], [41.9250, -87.6550], [41.9100, -87.6700],
      [41.8580, -87.6600], [41.8350, -87.6480], [41.9450, -87.6600], [41.8850, -87.6500],
    ],
  },
  {
    id: 'sf', name: 'San Francisco', state: 'CA', center: [37.7770, -122.4290], zoom: 13,
    spots: [
      [37.7749, -122.4194], [37.7849, -122.4094], [37.7599, -122.4250], [37.7699, -122.4400],
      [37.7858, -122.4364], [37.7935, -122.4330], [37.7600, -122.4380], [37.7820, -122.4480],
    ],
  },
  {
    id: 'hou', name: 'Houston', state: 'TX', center: [29.7550, -95.3850], zoom: 12,
    spots: [
      [29.7604, -95.3698], [29.7370, -95.3850], [29.7250, -95.3970], [29.7450, -95.4100],
      [29.7850, -95.4000], [29.7600, -95.3500], [29.7300, -95.3700], [29.7700, -95.4250],
    ],
  },
  {
    id: 'sea', name: 'Seattle', state: 'WA', center: [47.6180, -122.3320], zoom: 12,
    spots: [
      [47.6062, -122.3321], [47.6145, -122.3190], [47.6097, -122.3422], [47.6205, -122.3470],
      [47.6253, -122.3370], [47.6587, -122.3138], [47.5990, -122.3300], [47.6230, -122.3520],
    ],
  },
];

export const DEFAULT_CITY = 'nyc';

export function getCity(id) {
  return CITIES.find((c) => c.id === id) || CITIES[0];
}

export function cityLabel(id) {
  const c = getCity(id);
  return `${c.name}, ${c.state}`;
}

// A real on-land coordinate near the city, with a tiny jitter so freshly posted
// donations don't stack exactly on a seeded pin.
export function randomSpot(id) {
  const c = getCity(id);
  const [lat, lng] = c.spots[Math.floor(Math.random() * c.spots.length)];
  const j = () => (Math.random() - 0.5) * 0.004;
  return { lat: lat + j(), lng: lng + j() };
}
