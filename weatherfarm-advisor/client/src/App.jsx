import React, { useState, useCallback } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastStrip from "./components/ForecastStrip";
import TreeAnalysis from "./components/TreeAnalysis";
import { translations } from "./i18n";
import { fetchWeather, fetchForecast, geocodeLocation } from "./api";

export default function App() {
  const [lang, setLang] = useState("en");
  const t = translations[lang];

  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [locationName, setLocationName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = useCallback(async (query, knownLat, knownLon) => {
    setLoading(true);
    setError(null);
    try {
      let lat = knownLat, lon = knownLon;
      let display = query;

      if (!lat || !lon) {
        const geo = await geocodeLocation(query);
        lat = geo.lat;
        lon = geo.lon;
        display = geo.display.split(",").slice(0, 2).join(", ");
      }

      setLocationName(display);

      const [w, f] = await Promise.all([
        fetchWeather({ lat, lon, lang }),
        fetchForecast({ lat, lon, lang }),
      ]);
      setWeather(w);
      setForecast(f);
    } catch (err) {
      setError(t.errorFetch + " (" + err.message + ")");
    } finally {
      setLoading(false);
    }
  }, [lang, t]);

  const handleUseLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos => handleSearch("My Location", pos.coords.latitude, pos.coords.longitude),
      () => setError("Could not get your location.")
    );
  }, [handleSearch]);

  const toggleLang = () => {
    const next = lang === "en" ? "sw" : "en";
    setLang(next);
    // Re-fetch with new language if we have a location
    if (weather && locationName) {
      handleSearch(locationName);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)" }}>
      <Header lang={lang} onToggleLang={toggleLang} t={t} />

      <main style={{ maxWidth: 600, margin: "0 auto", padding: "24px 16px 60px" }}>

        {/* Hero text - only when no weather loaded */}
        {!weather && !loading && (
          <div className="fade-up" style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ fontSize: 60, marginBottom: 12 }}>🌾</div>
            <h1 style={{
              fontFamily: "var(--font-display)", fontWeight: 800,
              fontSize: 28, color: "var(--soil)", marginBottom: 8, lineHeight: 1.2,
            }}>
              {t.appName}
            </h1>
            <p style={{ color: "var(--earth)", fontSize: 15 }}>{t.tagline}</p>
          </div>
        )}

        <SearchBar
          onSearch={handleSearch}
          onUseLocation={handleUseLocation}
          loading={loading}
          t={t}
        />

        {loading && (
          <div style={{ marginTop: 24 }}>
            <div className="skeleton" style={{ height: 240, marginBottom: 16 }} />
            <div className="skeleton" style={{ height: 100 }} />
          </div>
        )}

        {error && (
          <div className="fade-up" style={{
            marginTop: 16, padding: "14px 16px",
            background: "#fde8e8", borderRadius: "var(--radius)",
            color: "var(--red)", fontSize: 14,
            display: "flex", alignItems: "center", gap: 8,
          }}>
            ⚠️ {error}
          </div>
        )}

        {weather && !loading && (
          <>
            <div style={{ marginTop: 20 }}>
              <WeatherCard data={weather} locationName={locationName} t={t} />
            </div>
            <ForecastStrip data={forecast || weather} t={t} lang={lang} />
            <TreeAnalysis t={t} />
          </>
        )}

        {/* Quick location chips */}
        {!weather && !loading && (
          <div className="fade-up-2" style={{ marginTop: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--earth)", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.5px" }}>
              🇰🇪 Quick Locations
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {["Nairobi", "Nakuru", "Kisumu", "Eldoret", "Kericho", "Meru"].map(name => (
                <button
                  key={name}
                  onClick={() => handleSearch(name)}
                  style={{
                    padding: "7px 14px",
                    background: "var(--white)",
                    border: "1.5px solid var(--straw)",
                    borderRadius: 20,
                    fontSize: 13, color: "var(--soil)",
                    fontWeight: 500,
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--leaf)"; e.currentTarget.style.background = "rgba(74,124,89,0.05)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--straw)"; e.currentTarget.style.background = "var(--white)"; }}
                >
                  📍 {name}
                </button>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer style={{
        textAlign: "center", padding: "20px 16px",
        background: "var(--soil)", color: "var(--savanna)",
        fontSize: 12,
      }}>
        {t.footerNote}
      </footer>
    </div>
  );
}
