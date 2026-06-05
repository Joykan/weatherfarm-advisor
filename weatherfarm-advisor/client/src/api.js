const BASE = import.meta.env.VITE_API_URL || "";

export async function fetchWeather({ lat, lon, days = 7, lang = "en" }) {
  const res = await fetch(
    `${BASE}/api/weather?lat=${lat}&lon=${lon}&days=${days}&lang=${lang}&units=metric`
  );
  if (!res.ok) throw new Error(`Weather API error ${res.status}`);
  return res.json();
}

export async function fetchForecast({ lat, lon, days = 7, lang = "en" }) {
  const res = await fetch(
    `${BASE}/api/forecast?lat=${lat}&lon=${lon}&days=${days}&lang=${lang}&units=metric`
  );
  if (!res.ok) throw new Error(`Forecast API error ${res.status}`);
  return res.json();
}

export async function geocodeLocation(query) {
  // Use OpenStreetMap Nominatim (free, no key needed)
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1`,
    { headers: { "Accept-Language": "en" } }
  );
  const data = await res.json();
  if (!data.length) throw new Error("Location not found");
  return { lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon), display: data[0].display_name };
}

export async function analyzeTrees(formData) {
  const res = await fetch(`${BASE}/api/trees/analyze`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error(`Tree analysis error ${res.status}`);
  return res.json();
}

export function getFarmTip(weatherData, t) {
  if (!weatherData) return null;
  const temp = weatherData.current?.temp ?? weatherData.temperature;
  const desc = (weatherData.current?.description || weatherData.description || "").toLowerCase();
  const wind = weatherData.current?.wind_speed ?? 0;

  if (wind > 30) return t.cropTips.windy;
  if (desc.includes("rain") || desc.includes("mvua") || desc.includes("storm")) return t.cropTips.rain;
  if (temp > 32) return t.cropTips.hot;
  if (temp < 12) return t.cropTips.cold;
  if (desc.includes("clear") || desc.includes("sunny")) return t.cropTips.dry;
  return t.cropTips.ideal;
}

export function getWeatherIcon(description = "") {
  const d = description.toLowerCase();
  if (d.includes("thunder") || d.includes("storm")) return "⛈️";
  if (d.includes("drizzle")) return "🌦️";
  if (d.includes("rain") || d.includes("shower")) return "🌧️";
  if (d.includes("snow") || d.includes("sleet")) return "🌨️";
  if (d.includes("fog") || d.includes("mist") || d.includes("haze")) return "🌫️";
  if (d.includes("cloud") || d.includes("overcast")) return "☁️";
  if (d.includes("partly") || d.includes("scattered")) return "⛅";
  return "☀️";
}
