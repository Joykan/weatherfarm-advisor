import React from "react";
import { getWeatherIcon, getFarmTip } from "../api";

function StatBox({ icon, label, value }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.5)",
      borderRadius: 10,
      padding: "12px 14px",
      display: "flex", flexDirection: "column", gap: 4,
    }}>
      <span style={{ fontSize: 20 }}>{icon}</span>
      <span style={{ fontSize: 11, color: "var(--earth)", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.5px" }}>{label}</span>
      <span style={{ fontSize: 16, fontWeight: 700, fontFamily: "var(--font-display)", color: "var(--soil)" }}>{value}</span>
    </div>
  );
}

export default function WeatherCard({ data, locationName, t }) {
  if (!data) return null;

  const current = data.current || data;
  const temp = current.temp ?? current.temperature ?? "--";
  const feelsLike = current.feels_like ?? current.feelsLike ?? "--";
  const humidity = current.humidity ?? "--";
  const windSpeed = current.wind_speed ?? current.windSpeed ?? "--";
  const description = current.description ?? current.weather?.[0]?.description ?? "";
  const visibility = current.visibility ? `${(current.visibility / 1000).toFixed(1)} km` : "--";
  const pressure = current.pressure ? `${current.pressure} hPa` : "--";
  const icon = getWeatherIcon(description);
  const farmTip = getFarmTip(data, t);

  return (
    <div className="fade-up" style={{
      background: "linear-gradient(135deg, var(--soil) 0%, var(--earth) 100%)",
      borderRadius: "var(--radius-lg)",
      padding: 24,
      color: "var(--cream)",
      boxShadow: "var(--shadow-lg)",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 13, color: "var(--savanna)", fontWeight: 500, marginBottom: 4 }}>
            📍 {locationName}
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 52, lineHeight: 1 }}>
            {typeof temp === "number" ? `${Math.round(temp)}°` : temp}
            <span style={{ fontSize: 20, fontWeight: 400, color: "var(--savanna)" }}>C</span>
          </div>
          <div style={{ fontSize: 16, color: "var(--straw)", marginTop: 6, textTransform: "capitalize" }}>
            {description || t.currentWeather}
          </div>
        </div>
        <div style={{ fontSize: 64, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))" }}>{icon}</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, marginBottom: 16 }}>
        <StatBox icon="🌡️" label={t.feels} value={typeof feelsLike === "number" ? `${Math.round(feelsLike)}°C` : feelsLike} />
        <StatBox icon="💧" label={t.humidity} value={typeof humidity === "number" ? `${humidity}%` : humidity} />
        <StatBox icon="💨" label={t.wind} value={typeof windSpeed === "number" ? `${windSpeed} km/h` : windSpeed} />
        <StatBox icon="👁️" label={t.visibility} value={visibility} />
      </div>

      {data.ai_summary && (
        <div style={{
          background: "rgba(255,255,255,0.1)",
          borderRadius: 10,
          padding: "12px 14px",
          borderLeft: "3px solid var(--sun)",
          marginBottom: farmTip ? 12 : 0,
        }}>
          <div style={{ fontSize: 11, color: "var(--sun-light)", fontWeight: 600, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.5px" }}>
            ⚡ {t.aiSummary}
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--straw)" }}>{data.ai_summary}</p>
        </div>
      )}

      {farmTip && (
        <div style={{
          background: "rgba(74,124,89,0.3)",
          borderRadius: 10,
          padding: "12px 14px",
          borderLeft: "3px solid var(--leaf-light)",
        }}>
          <div style={{ fontSize: 11, color: "var(--leaf-light)", fontWeight: 600, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.5px" }}>
            🌱 {t.farmAdvisory}
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--straw)" }}>{farmTip}</p>
        </div>
      )}
    </div>
  );
}
