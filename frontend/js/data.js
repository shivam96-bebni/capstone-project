/**
 * data.js — Places data + crowd utilities
 * Used when backend is unavailable (standalone mode)
 */

export const HOURS = [6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23];
export const HOUR_LABELS = ['6AM','7AM','8AM','9AM','10AM','11AM','12PM','1PM','2PM','3PM','4PM','5PM','6PM','7PM','8PM','9PM','10PM','11PM'];

export const PLACES = [
  {
    id: 1, name: "Robber's Cave", subtitle: "Guchhupani",
    emoji: "🕳️", category: "nature",
    openHour: 7, closeHour: 18,
    entryFee: "₹30/person", distance: "8 km from city", rating: 4.4,
    tags: ["Cave", "Stream", "Photography"],
    desc: "Natural cave formation with a stream flowing through limestone rocks. Popular for its unique geology and cool microclimate.",
    tips: "Bring water shoes. Most magical on foggy mornings. Very crowded on weekends — visit Tuesday to Thursday.",
    bestTime: "7:00 AM – 9:00 AM or after 5:00 PM on weekdays",
    bgGrad: "linear-gradient(135deg, #1a3a2a, #2d6a4f)",
    crowd: { sunny: [10,8,15,30,55,70,80,90,85,75,60,50,45,40,35,30,20,15], cloudy:[8,6,12,22,40,58,68,75,70,60,48,38,35,30,25,22,14,10], rainy:[5,5,8,15,25,35,40,45,40,35,25,20,15,12,10,8,5,5], foggy:[4,4,7,14,28,40,50,55,50,42,32,24,20,17,13,9,6,4] }
  },
  {
    id: 2, name: "Sahastradhara", subtitle: "Thousand-Fold Spring",
    emoji: "💧", category: "waterfall",
    openHour: 6, closeHour: 18,
    entryFee: "₹20/person", distance: "14 km from city", rating: 4.2,
    tags: ["Waterfall", "Sulphur Springs", "Picnic"],
    desc: "Breathtaking sulphur springs and natural waterfalls on the Baldi river. Sulphur water is renowned for its medicinal properties.",
    tips: "Best after monsoon season. Extremely crowded on Sundays — plan for a weekday if possible.",
    bestTime: "6:00 AM – 9:00 AM on weekdays",
    bgGrad: "linear-gradient(135deg, #0d2137, #1a5276)",
    crowd: { sunny:[5,5,10,20,40,60,75,85,90,88,80,70,60,55,50,45,30,15], cloudy:[4,4,8,16,32,50,62,72,75,70,62,52,44,38,32,28,18,10], rainy:[3,3,6,12,22,35,50,58,55,50,40,32,25,20,16,12,8,4], foggy:[3,3,5,10,18,30,42,50,48,42,33,25,20,16,12,10,6,3] }
  },
  {
    id: 3, name: "Tapkeshwar Temple", subtitle: "Ancient Shiva Cave",
    emoji: "🛕", category: "temple",
    openHour: 5, closeHour: 20,
    entryFee: "Free", distance: "5 km from city", rating: 4.6,
    tags: ["Temple", "Cave", "Heritage", "Spiritual"],
    desc: "Ancient Shiva temple inside a natural cave with water dripping on the Shivalingam. One of Dehradun's most sacred pilgrimage sites.",
    tips: "Monday is extremely crowded. Dress modestly, remove footwear. Photography restricted inside the cave.",
    bestTime: "Early morning 6–8 AM for puja, or evening 4–5:30 PM",
    bgGrad: "linear-gradient(135deg, #2c1a0e, #6b3a1f)",
    crowd: { sunny:[20,30,50,70,80,75,70,65,60,55,50,45,50,55,60,55,45,30], cloudy:[15,22,38,55,65,60,55,50,46,42,38,34,38,42,46,42,34,20], rainy:[10,15,25,40,50,45,40,35,32,28,25,22,25,28,30,28,20,12], foggy:[12,18,30,45,55,50,46,42,38,34,30,26,30,34,38,34,26,15] }
  },
  {
    id: 4, name: "Malsi Deer Park", subtitle: "Mini Zoo & Nature Reserve",
    emoji: "🦌", category: "wildlife",
    openHour: 8, closeHour: 17,
    entryFee: "₹15/person", distance: "9 km from city", rating: 4.0,
    tags: ["Wildlife", "Zoo", "Family", "Kids"],
    desc: "A mini zoo spread across 25 acres at the foothills of the Shivalik range with deer, leopard, and various bird species.",
    tips: "Animals most active in the morning. Avoid peak summer afternoons — animals hide in shade.",
    bestTime: "9:00 AM – 11:00 AM for active animals",
    bgGrad: "linear-gradient(135deg, #1a2e0d, #3d5a1c)",
    crowd: { sunny:[5,5,8,20,40,60,72,80,78,70,62,55,48,42,38,30,18,8], cloudy:[4,4,6,16,30,50,60,68,65,58,50,44,38,32,28,22,14,6], rainy:[3,3,5,10,18,28,38,44,42,36,30,24,20,16,12,10,6,3], foggy:[3,3,5,12,22,36,46,52,50,44,36,30,25,20,16,12,8,4] }
  },
  {
    id: 5, name: "Paltan Bazaar", subtitle: "Heart of Dehradun",
    emoji: "🛍️", category: "market",
    openHour: 9, closeHour: 22,
    entryFee: "Free", distance: "City Centre", rating: 4.3,
    tags: ["Shopping", "Street Food", "Culture"],
    desc: "The main commercial hub of Dehradun with local food, handicrafts, and vibrant street culture.",
    tips: "Sunday evenings are the busiest. Try Natraj Sweets. Take a cycle rickshaw for the authentic experience.",
    bestTime: "Weekday mornings 10 AM–12 PM or after 6 PM",
    bgGrad: "linear-gradient(135deg, #2a1a0a, #6b4226)",
    crowd: { sunny:[5,3,5,15,30,50,65,75,80,82,80,75,70,75,80,82,78,60], cloudy:[4,3,4,12,24,42,55,64,68,68,65,60,55,60,65,68,62,46], rainy:[3,2,3,8,18,30,42,50,52,50,46,42,38,40,45,46,40,28], foggy:[3,2,3,10,20,35,46,55,58,58,55,50,46,50,55,56,50,36] }
  },
  {
    id: 6, name: "Forest Research Institute", subtitle: "UNESCO Heritage Building",
    emoji: "🏛️", category: "heritage",
    openHour: 9, closeHour: 17,
    entryFee: "₹40/person", distance: "4 km from city", rating: 4.5,
    tags: ["Heritage", "Architecture", "Museum", "Colonial"],
    desc: "Magnificent Greco-Roman colonial building set in 450 acres of forest, housing 6 museums on forestry and biodiversity.",
    tips: "Closed on Mondays. Plan at least 3 hours. Cycle hire available inside the campus.",
    bestTime: "Tuesday–Friday, 9:00–11:00 AM",
    bgGrad: "linear-gradient(135deg, #1a1a2e, #3a3a5c)",
    crowd: { sunny:[0,0,0,0,20,40,55,65,68,70,65,60,55,50,45,35,15,0], cloudy:[0,0,0,0,15,30,44,52,55,56,52,46,42,38,33,26,10,0], rainy:[0,0,0,0,10,20,30,36,38,35,30,26,22,18,15,12,5,0], foggy:[0,0,0,0,12,25,36,44,46,48,44,38,34,30,26,20,8,0] }
  },
  {
    id: 7, name: "Mindrolling Monastery", subtitle: "Largest Buddhist Temple in India",
    emoji: "☸️", category: "temple",
    openHour: 6, closeHour: 18,
    entryFee: "Free", distance: "2 km from city", rating: 4.7,
    tags: ["Buddhist", "Architecture", "Peace", "Spiritual"],
    desc: "Stunning Tibetan Buddhist monastery with the Great Stupa — one of the tallest in the world at 185 feet.",
    tips: "Dress modestly. No leather inside. Prayer sessions at 7 AM and 5 PM are truly meditative.",
    bestTime: "Early morning 6–8 AM or during evening prayers at 5 PM",
    bgGrad: "linear-gradient(135deg, #1a0a2e, #4a1a6b)",
    crowd: { sunny:[5,5,10,22,40,55,60,65,62,58,52,48,44,42,40,35,25,10], cloudy:[4,4,8,17,30,44,50,55,52,48,43,38,34,32,30,25,18,7], rainy:[3,3,6,12,22,30,35,38,36,32,28,24,20,18,16,13,8,4], foggy:[3,3,6,14,25,36,42,46,44,40,35,30,27,25,23,19,12,5] }
  },
  {
    id: 8, name: "Lacchiwala Nature Park", subtitle: "Riverbank Forest Escape",
    emoji: "🌲", category: "nature",
    openHour: 7, closeHour: 18,
    entryFee: "₹25/person", distance: "22 km from city", rating: 4.1,
    tags: ["Nature", "Picnic", "Swimming", "Forest"],
    desc: "Lush picnic spot on the Suswa river with natural pools, forest canopy, and pristine wilderness.",
    tips: "Swimming allowed in designated areas. Forest sounds are most vibrant at dawn. Carry your own food.",
    bestTime: "Weekday mornings 8–10 AM. Avoid Sunday afternoons.",
    bgGrad: "linear-gradient(135deg, #0d2a0d, #1f5c1f)",
    crowd: { sunny:[3,2,4,10,25,45,60,72,75,72,65,58,50,55,60,58,40,15], cloudy:[2,2,3,8,18,34,48,58,62,58,52,46,40,44,48,46,30,10], rainy:[2,1,2,5,12,20,30,36,38,35,30,25,20,22,25,24,15,6], foggy:[2,1,2,6,14,26,38,46,48,45,40,34,28,32,36,34,22,7] }
  }
];

// ─── CROWD UTILITIES ──────────────────────────
export function getCrowdLevel(val) {
  if (val <= 0)  return { label: 'Closed',       cls: 'closed',   color: '#888' };
  if (val <= 30) return { label: 'Comfortable',  cls: 'low',      color: 'var(--crowd-low)' };
  if (val <= 55) return { label: 'Moderate',     cls: 'moderate', color: 'var(--crowd-moderate)' };
  if (val <= 75) return { label: 'Crowded',      cls: 'high',     color: 'var(--crowd-high)' };
  return             { label: 'Very Crowded',  cls: 'peak',     color: 'var(--crowd-peak)' };
}

export function getBarColor(val) {
  if (val <= 0)  return '#e8e8e8';
  if (val <= 30) return 'var(--crowd-low)';
  if (val <= 55) return 'var(--crowd-moderate)';
  if (val <= 75) return 'var(--crowd-high)';
  return 'var(--crowd-peak)';
}

export function getHourIndex(hour) {
  return Math.max(0, Math.min(hour - 6, HOURS.length - 1));
}

export function formatHour(h) {
  if (h < 12) return `${h}:00 AM`;
  if (h === 12) return '12:00 PM';
  return `${h-12}:00 PM`;
}

export function getPlaceData(place, weather, hourIndex) {
  const crowdData = place.crowd[weather] || place.crowd.sunny;
  const currentCrowd = crowdData[hourIndex] ?? 0;
  const hour = HOURS[hourIndex];
  const isOpen = hour >= place.openHour && hour < place.closeHour;
  const openData = crowdData.filter((_, i) => HOURS[i] >= place.openHour && HOURS[i] < place.closeHour);
  const avgCrowd = openData.length ? Math.round(openData.reduce((a,b)=>a+b,0)/openData.length) : 0;
  const peakCrowd = openData.length ? Math.max(...openData) : 0;
  const peakHourIndex = crowdData.indexOf(peakCrowd);
  return { crowdData, currentCrowd, isOpen, avgCrowd, peakCrowd, peakHourIndex };
}
