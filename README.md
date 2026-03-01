# 🏔️ Dehradun Tourist Crowd Forecast

A premium interactive website showing real-time crowd forecasts for Dehradun's tourist spots — inspired by Kyoto's comfort guide.

---

## 📁 Project Structure

```
dehradun-app/
├── backend/
│   └── server.js          ← Express API server
├── frontend/
│   ├── index.html         ← Main HTML
│   ├── css/
│   │   └── styles.css     ← All styles (luxury mountain theme)
│   └── js/
│       ├── app.js         ← Main app controller
│       ├── api.js         ← All API calls
│       └── data.js        ← Places data & utilities
├── package.json
└── README.md
```

---

## 🚀 How to Run

### Option 1: Full Stack (Backend + Frontend)

```bash
# Install dependencies
npm install

# Start server
npm start
# → Opens at http://localhost:3000
```

### Option 2: Frontend Only (No Backend Needed)
Open `frontend/index.html` directly in a browser.
Uses **Open-Meteo free weather API** (no API key required).

---

## 🌐 Free APIs Used

| API | Use | Key Required |
|-----|-----|-------------|
| **Open-Meteo** | Live weather for Dehradun | ❌ None |

Open-Meteo provides: temperature, humidity, wind speed, weather condition, hourly & daily forecast.

---

## ✨ Features

- **Live Weather** — Real temperature & conditions from Open-Meteo API
- **Crowd Forecast** — Pattern-based predictions for 8 tourist spots
- **Time Slider** — 6 AM to 11 PM, hourly crowd bars
- **Weather Modes** — Sunny / Cloudy / Rainy / Foggy
- **Category Filter** — Nature, Temple, Wildlife, Waterfall, Market, Heritage
- **Smart Alerts** — "Great time!" or "Very crowded — try 8 AM"
- **Detailed Modal** — Full day chart, stats, best time & tips per place
- **Live Clock** — Updates every second
- **Loading Screen** — Smooth branded entry
- **Responsive** — Works on mobile & desktop

---

## 🏞️ Tourist Spots Covered

1. 🕳️ Robber's Cave (Guchhupani)
2. 💧 Sahastradhara
3. 🛕 Tapkeshwar Temple
4. 🦌 Malsi Deer Park
5. 🛍️ Paltan Bazaar
6. 🏛️ Forest Research Institute (FRI)
7. ☸️ Mindrolling Monastery
8. 🌲 Lacchiwala Nature Park

---

## 🎨 Design

**Theme:** Luxury Mountain Editorial  
**Fonts:** Cormorant Garamond (display) + Outfit (body)  
**Colors:** Deep forest greens, warm cream, sage accents
