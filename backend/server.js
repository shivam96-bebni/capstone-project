const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// ─── PLACES DATA ──────────────────────────────────────────────
const PLACES = [
  {
    id: 1,
    name: "Robber's Cave",
    subtitle: "Guchhupani",
    emoji: "🕳️",
    category: "nature",
    lat: 30.3753,
    lon: 78.0322,
    openHour: 7,
    closeHour: 18,
    entryFee: "₹30/person",
    distance: "8 km from city",
    rating: 4.4,
    tags: ["Cave", "Stream", "Photography"],
    desc: "Natural cave formation with a stream flowing through limestone rocks. Popular for its unique geology and cool microclimate.",
    tips: "Bring water shoes. Most magical on foggy mornings. Very crowded on weekends — visit Tuesday to Thursday.",
    crowd_base: {
      sunny:  [10,8,15,30,55,70,80,90,85,75,60,50,45,40,35,30,20,15],
      cloudy: [8,6,12,22,40,58,68,75,70,60,48,38,35,30,25,22,14,10],
      rainy:  [5,5,8,15,25,35,40,45,40,35,25,20,15,12,10,8,5,5],
      foggy:  [4,4,7,14,28,40,50,55,50,42,32,24,20,17,13,9,6,4]
    }
  },
  {
    id: 2,
    name: "Sahastradhara",
    subtitle: "Thousand-Fold Spring",
    emoji: "💧",
    category: "waterfall",
    lat: 30.3847,
    lon: 78.1048,
    openHour: 6,
    closeHour: 18,
    entryFee: "₹20/person",
    distance: "14 km from city",
    rating: 4.2,
    tags: ["Waterfall", "Sulphur Springs", "Picnic"],
    desc: "Breathtaking sulphur springs and natural waterfalls on the Baldi river. The sulphur water is known for medicinal properties.",
    tips: "Best after monsoon. Sulphur water is great for skin. Extremely crowded on Sundays — avoid if possible.",
    crowd_base: {
      sunny:  [5,5,10,20,40,60,75,85,90,88,80,70,60,55,50,45,30,15],
      cloudy: [4,4,8,16,32,50,62,72,75,70,62,52,44,38,32,28,18,10],
      rainy:  [3,3,6,12,22,35,50,58,55,50,40,32,25,20,16,12,8,4],
      foggy:  [3,3,5,10,18,30,42,50,48,42,33,25,20,16,12,10,6,3]
    }
  },
  {
    id: 3,
    name: "Tapkeshwar Temple",
    subtitle: "Ancient Shiva Cave Temple",
    emoji: "🛕",
    category: "temple",
    lat: 30.3456,
    lon: 77.9908,
    openHour: 5,
    closeHour: 20,
    entryFee: "Free",
    distance: "5 km from city",
    rating: 4.6,
    tags: ["Temple", "Cave", "Heritage", "Spiritual"],
    desc: "Ancient Shiva temple inside a natural cave with water dripping on the Shivalingam. One of Dehradun's most sacred sites.",
    tips: "Monday is very crowded. Dress modestly, remove footwear. Photography restricted inside the cave.",
    crowd_base: {
      sunny:  [20,30,50,70,80,75,70,65,60,55,50,45,50,55,60,55,45,30],
      cloudy: [15,22,38,55,65,60,55,50,46,42,38,34,38,42,46,42,34,20],
      rainy:  [10,15,25,40,50,45,40,35,32,28,25,22,25,28,30,28,20,12],
      foggy:  [12,18,30,45,55,50,46,42,38,34,30,26,30,34,38,34,26,15]
    }
  },
  {
    id: 4,
    name: "Malsi Deer Park",
    subtitle: "Mini Zoo & Nature Reserve",
    emoji: "🦌",
    category: "wildlife",
    lat: 30.3961,
    lon: 78.0242,
    openHour: 8,
    closeHour: 17,
    entryFee: "₹15/person",
    distance: "9 km from city",
    rating: 4.0,
    tags: ["Wildlife", "Zoo", "Family", "Kids"],
    desc: "A mini zoo spread across 25 acres at the foothills of Shivalik range with deer, leopard, and various birds.",
    tips: "Animals most active in morning. Carry snacks. Avoid peak summer afternoons — animals hide in shade.",
    crowd_base: {
      sunny:  [5,5,8,20,40,60,72,80,78,70,62,55,48,42,38,30,18,8],
      cloudy: [4,4,6,16,30,50,60,68,65,58,50,44,38,32,28,22,14,6],
      rainy:  [3,3,5,10,18,28,38,44,42,36,30,24,20,16,12,10,6,3],
      foggy:  [3,3,5,12,22,36,46,52,50,44,36,30,25,20,16,12,8,4]
    }
  },
  {
    id: 5,
    name: "Paltan Bazaar",
    subtitle: "Heart of Dehradun",
    emoji: "🛍️",
    category: "market",
    lat: 30.3242,
    lon: 78.0437,
    openHour: 9,
    closeHour: 22,
    entryFee: "Free",
    distance: "City Centre",
    rating: 4.3,
    tags: ["Shopping", "Food", "Street Life", "Culture"],
    desc: "The main commercial hub of Dehradun with local food, handicrafts, books, and street culture.",
    tips: "Sunday evenings are busiest. Try Natraj Sweets. Take a cycle rickshaw for the authentic experience.",
    crowd_base: {
      sunny:  [5,3,5,15,30,50,65,75,80,82,80,75,70,75,80,82,78,60],
      cloudy: [4,3,4,12,24,42,55,64,68,68,65,60,55,60,65,68,62,46],
      rainy:  [3,2,3,8,18,30,42,50,52,50,46,42,38,40,45,46,40,28],
      foggy:  [3,2,3,10,20,35,46,55,58,58,55,50,46,50,55,56,50,36]
    }
  },
  {
    id: 6,
    name: "Forest Research Institute",
    subtitle: "UNESCO Heritage Building",
    emoji: "🏛️",
    category: "heritage",
    lat: 30.3478,
    lon: 77.9998,
    openHour: 9,
    closeHour: 17,
    entryFee: "₹40/person",
    distance: "4 km from city",
    rating: 4.5,
    tags: ["Heritage", "Architecture", "Museum", "Colonial"],
    desc: "Magnificent colonial Greco-Roman building set in 450 acres of forest, housing 6 museums on forestry and biodiversity.",
    tips: "Closed on Mondays. Plan at least 3 hours. Cycle hire available inside campus.",
    crowd_base: {
      sunny:  [0,0,0,0,20,40,55,65,68,70,65,60,55,50,45,35,15,0],
      cloudy: [0,0,0,0,15,30,44,52,55,56,52,46,42,38,33,26,10,0],
      rainy:  [0,0,0,0,10,20,30,36,38,35,30,26,22,18,15,12,5,0],
      foggy:  [0,0,0,0,12,25,36,44,46,48,44,38,34,30,26,20,8,0]
    }
  },
  {
    id: 7,
    name: "Mindrolling Monastery",
    subtitle: "Largest Buddhist Monastery in India",
    emoji: "☸️",
    category: "temple",
    lat: 30.3148,
    lon: 78.0423,
    openHour: 6,
    closeHour: 18,
    entryFee: "Free",
    distance: "2 km from city",
    rating: 4.7,
    tags: ["Buddhist", "Architecture", "Peace", "Spiritual"],
    desc: "Stunning Tibetan Buddhist monastery with the Great Stupa — one of the tallest in the world at 185 feet.",
    tips: "Dress modestly. No leather inside. Prayer sessions at 7 AM and 5 PM are meditative experiences.",
    crowd_base: {
      sunny:  [5,5,10,22,40,55,60,65,62,58,52,48,44,42,40,35,25,10],
      cloudy: [4,4,8,17,30,44,50,55,52,48,43,38,34,32,30,25,18,7],
      rainy:  [3,3,6,12,22,30,35,38,36,32,28,24,20,18,16,13,8,4],
      foggy:  [3,3,6,14,25,36,42,46,44,40,35,30,27,25,23,19,12,5]
    }
  },
  {
    id: 8,
    name: "Lacchiwala Nature Park",
    subtitle: "Riverbank Forest Escape",
    emoji: "🌲",
    category: "nature",
    lat: 30.2832,
    lon: 78.0156,
    openHour: 7,
    closeHour: 18,
    entryFee: "₹25/person",
    distance: "22 km from city",
    rating: 4.1,
    tags: ["Nature", "Picnic", "Swimming", "Forest"],
    desc: "Lush picnic spot on the Suswa river with natural pools, forest canopy, and pristine wilderness.",
    tips: "Swimming allowed in designated areas. Famous for family picnics — carry food. Forest sounds are magical at dawn.",
    crowd_base: {
      sunny:  [3,2,4,10,25,45,60,72,75,72,65,58,50,55,60,58,40,15],
      cloudy: [2,2,3,8,18,34,48,58,62,58,52,46,40,44,48,46,30,10],
      rainy:  [2,1,2,5,12,20,30,36,38,35,30,25,20,22,25,24,15,6],
      foggy:  [2,1,2,6,14,26,38,46,48,45,40,34,28,32,36,34,22,7]
    }
  }
];

// ─── WEATHER API ──────────────────────────────────────────────
// Uses Open-Meteo (free, no API key needed)
app.get('/api/weather', async (req, res) => {
  try {
    const { default: fetch } = await import('node-fetch');
    const url = `https://api.open-meteo.com/v1/forecast?latitude=30.3165&longitude=78.0322&current=temperature_2m,weathercode,windspeed_10m,relativehumidity_2m&hourly=temperature_2m,precipitation_probability,weathercode&timezone=Asia%2FKolkata&forecast_days=1`;
    const response = await fetch(url);
    const data = await response.json();

    const wc = data.current?.weathercode ?? 0;
    let condition = 'sunny';
    if (wc >= 71) condition = 'rainy';
    else if (wc >= 51) condition = 'rainy';
    else if (wc >= 45) condition = 'foggy';
    else if (wc >= 2) condition = 'cloudy';

    res.json({
      temperature: data.current?.temperature_2m,
      humidity: data.current?.relativehumidity_2m,
      windspeed: data.current?.windspeed_10m,
      weathercode: wc,
      condition,
      hourly: data.hourly
    });
  } catch (err) {
    res.json({ condition: 'sunny', temperature: 22, humidity: 60, windspeed: 10, error: 'Live data unavailable, using defaults' });
  }
});

// ─── PLACES ENDPOINTS ─────────────────────────────────────────
app.get('/api/places', (req, res) => {
  const { category, hour, weather } = req.query;
  let places = PLACES;
  if (category && category !== 'all') {
    places = places.filter(p => p.category === category);
  }
  const h = parseInt(hour) || new Date().getHours();
  const hourIndex = Math.max(0, Math.min(h - 6, 17));
  const w = weather || 'sunny';

  const result = places.map(p => {
    const crowdData = p.crowd_base[w] || p.crowd_base.sunny;
    const currentCrowd = crowdData[hourIndex] ?? 0;
    const isOpen = h >= p.openHour && h < p.closeHour;
    const max = Math.max(...crowdData);
    const peakIdx = crowdData.indexOf(max);
    return {
      ...p,
      crowd_base: undefined,
      currentCrowd,
      isOpen,
      crowdData,
      peakHour: peakIdx + 6,
      peakCrowd: max,
      avgCrowd: Math.round(crowdData.reduce((a,b)=>a+b,0)/crowdData.length)
    };
  });

  res.json(result);
});

app.get('/api/places/:id', (req, res) => {
  const place = PLACES.find(p => p.id === parseInt(req.params.id));
  if (!place) return res.status(404).json({ error: 'Place not found' });
  const { hour, weather } = req.query;
  const h = parseInt(hour) || new Date().getHours();
  const hourIndex = Math.max(0, Math.min(h - 6, 17));
  const w = weather || 'sunny';
  const crowdData = place.crowd_base[w] || place.crowd_base.sunny;
  res.json({ ...place, crowdData, currentCrowd: crowdData[hourIndex], isOpen: h >= place.openHour && h < place.closeHour });
});

// ─── FORECAST ENDPOINT ────────────────────────────────────────
app.get('/api/forecast/:id', (req, res) => {
  const place = PLACES.find(p => p.id === parseInt(req.params.id));
  if (!place) return res.status(404).json({ error: 'Not found' });
  const { weather } = req.query;
  const w = weather || 'sunny';
  const crowdData = place.crowd_base[w] || place.crowd_base.sunny;
  const hours = Array.from({length: 18}, (_, i) => i + 6);
  res.json({
    placeId: place.id,
    name: place.name,
    weather: w,
    forecast: hours.map((h, i) => ({
      hour: h,
      label: h < 12 ? `${h}:00 AM` : h === 12 ? '12:00 PM' : `${h-12}:00 PM`,
      crowd: crowdData[i],
      isOpen: h >= place.openHour && h < place.closeHour
    }))
  });
});

// ─── SUMMARY STATS ────────────────────────────────────────────
app.get('/api/stats', (req, res) => {
  const { weather } = req.query;
  const w = weather || 'sunny';
  const h = new Date().getHours();
  const idx = Math.max(0, Math.min(h - 6, 17));

  const openCount = PLACES.filter(p => h >= p.openHour && h < p.closeHour).length;
  const avgCrowd = Math.round(PLACES.reduce((sum, p) => {
    const d = p.crowd_base[w] || p.crowd_base.sunny;
    return sum + (d[idx] ?? 0);
  }, 0) / PLACES.length);

  const leastCrowded = [...PLACES]
    .filter(p => h >= p.openHour && h < p.closeHour)
    .sort((a, b) => {
      const ai = (a.crowd_base[w] || a.crowd_base.sunny)[idx] || 0;
      const bi = (b.crowd_base[w] || b.crowd_base.sunny)[idx] || 0;
      return ai - bi;
    })[0];

  res.json({ openCount, totalPlaces: PLACES.length, avgCrowd, leastCrowded: leastCrowded?.name });
});

app.listen(PORT, () => console.log(`🏔️  Dehradun Server running at http://localhost:${PORT}`));
