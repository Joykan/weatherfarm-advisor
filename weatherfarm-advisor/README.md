# 🌾 ShambaSmart — Farm Weather Advisor

> AI-Powered weather intelligence for Kenyan farmers. Built for the Weather-AI Labs Technical Assessment.

**Live Demo:** [weatherfarm-advisor.vercel.app](https://weatherfarm-advisor.vercel.app)  
**Backend API:** [weatherfarm-advisor-api.onrender.com](https://weatherfarm-advisor-api.onrender.com)

---

## 🌟 Features

- **Real-time weather** — current conditions + 7-day forecast by location
- **AI weather summaries** — Gemini-powered plain-language summaries from WeatherAI
- **Farm Advisory** — context-aware crop tips based on current conditions
- **Bilingual UI** — full English / Kiswahili toggle (matching WeatherAI's `lang` param)
- **Tree & Canopy Analysis** — upload drone/aerial/satellite images for AI tree counting, health scoring, and agronomic recommendations
- **Kenya location shortcuts** — quick access to major farming regions (Nakuru, Kericho, Meru, etc.)
- **GPS support** — "Use My Location" via browser geolocation

---

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18 + Vite |
| Backend | Node.js + Express |
| Weather Data | [WeatherAI API](https://weather-ai.co/docs) |
| Geocoding | OpenStreetMap Nominatim (free, no key) |
| Deployment | Vercel (client) + Render (server) |

---

## 📁 Project Structure

```
weatherfarm-advisor/
├── client/                  # React/Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx        # Nav + language toggle
│   │   │   ├── SearchBar.jsx     # Location search + GPS
│   │   │   ├── WeatherCard.jsx   # Current weather display
│   │   │   ├── ForecastStrip.jsx # 7-day forecast grid
│   │   │   └── TreeAnalysis.jsx  # Image upload + results
│   │   ├── App.jsx               # Main app + state
│   │   ├── api.js                # API utility functions
│   │   ├── i18n.js               # EN/SW translations
│   │   └── index.css             # Design system + global styles
│   ├── vercel.json
│   └── .env.example
├── server/
│   ├── index.js             # Express proxy API
│   ├── package.json
│   └── .env.example
├── render.yaml              # Render deployment config
├── .gitignore
└── README.md
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js v18+
- A WeatherAI API key from [weather-ai.co](https://weather-ai.co) → Dashboard → API Keys

### 1. Clone the repo

```bash
git clone https://github.com/Joykan/weatherfarm-advisor.git
cd weatherfarm-advisor
```

### 2. Set up the backend

```bash
cd server
cp .env.example .env
# Edit .env — add your WEATHER_AI_API_KEY
npm install
npm run dev   # runs on http://localhost:4000
```

### 3. Set up the frontend

```bash
cd ../client
cp .env.example .env
# .env already points to http://localhost:4000 — no changes needed locally
npm install
npm run dev   # runs on http://localhost:5173
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🌐 Deployment

### Backend → Render

1. Push repo to GitHub
2. Go to [render.com](https://render.com) → New Web Service → connect your repo
3. Set root directory to `weatherfarm-advisor/server`
4. Add environment variable: `WEATHER_AI_API_KEY=wai_your_key`
5. Add `CLIENT_URL=https://weatherfarm-advisor.vercel.app`
6. Deploy — copy your Render URL

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) → New Project → import repo
2. Set root directory to `weatherfarm-advisor/client`
3. Add environment variable: `VITE_API_URL=https://weatherfarm-advisor-api.onrender.com`
4. Deploy

---

## 🔌 WeatherAI API Endpoints Used

| Endpoint | Purpose |
|----------|---------|
| `GET /v1/weather` | Current weather + AI summary |
| `GET /v1/daily` | 7-day forecast breakdown |
| `POST /v1/trees/analyze` | Tree counting + canopy health from image |

All API calls are proxied through the Express backend — the API key is never exposed to the client.

---

## 🗺️ Architecture

```
Browser (React) → Express Proxy (Node.js) → WeatherAI API
                                          → Nominatim (geocoding)
```

The Express server acts as a secure proxy: it injects the `Authorization` header server-side, applies rate limiting (100 req / 15 min per IP), and handles CORS.

---

## 👩‍💻 Author

**Kandie Joy Jepkorir**  
[github.com/Joykan](https://github.com/Joykan) · joykandie07@gmail.com
