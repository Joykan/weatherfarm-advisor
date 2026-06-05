require("dotenv").config();
const express = require("express");
const axios = require("axios");
const cors = require("cors");
const multer = require("multer");
const FormData = require("form-data");
const rateLimit = require("express-rate-limit");

const app = express();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 20 * 1024 * 1024 } });

app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use(limiter);

const WAI_BASE = "https://api.weather-ai.co/v1";
const headers = () => ({ Authorization: `Bearer ${process.env.WEATHER_AI_API_KEY}` });

// GET /api/weather?lat=&lon=&days=&lang=
app.get("/api/weather", async (req, res) => {
  try {
    const { lat, lon, days = 7, lang = "en", units = "metric" } = req.query;
    if (!lat || !lon) return res.status(400).json({ error: "lat and lon are required" });

    const { data } = await axios.get(`${WAI_BASE}/weather`, {
      headers: headers(),
      params: { lat, lon, days, lang, units, ai: true },
    });
    res.json(data);
  } catch (err) {
    const status = err.response?.status || 500;
    res.status(status).json({ error: err.response?.data || err.message });
  }
});

// GET /api/forecast?lat=&lon=&days=&lang=
app.get("/api/forecast", async (req, res) => {
  try {
    const { lat, lon, days = 7, lang = "en", units = "metric" } = req.query;
    if (!lat || !lon) return res.status(400).json({ error: "lat and lon are required" });

    const { data } = await axios.get(`${WAI_BASE}/daily`, {
      headers: headers(),
      params: { lat, lon, days, lang, units, ai: true },
    });
    res.json(data);
  } catch (err) {
    const status = err.response?.status || 500;
    res.status(status).json({ error: err.response?.data || err.message });
  }
});

// GET /api/usage
app.get("/api/usage", async (req, res) => {
  try {
    const { data } = await axios.get(`${WAI_BASE}/usage`, { headers: headers() });
    res.json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json({ error: err.response?.data || err.message });
  }
});

// POST /api/trees/analyze
app.post("/api/trees/analyze", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "Image file required" });

    const form = new FormData();
    form.append("image", req.file.buffer, {
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });
    if (req.body.farmerId) form.append("farmerId", req.body.farmerId);
    if (req.body.county) form.append("county", req.body.county);
    if (req.body.landAcres) form.append("landAcres", req.body.landAcres);
    if (req.body.location) form.append("location", req.body.location);
    if (req.body.notes) form.append("notes", req.body.notes);

    const { data } = await axios.post(`${WAI_BASE}/trees/analyze`, form, {
      headers: { ...headers(), ...form.getHeaders() },
    });
    res.json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json({ error: err.response?.data || err.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`WeatherFarm Advisor API running on port ${PORT}`));
