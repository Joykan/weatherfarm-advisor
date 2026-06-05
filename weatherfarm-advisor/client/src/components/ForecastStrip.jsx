import React from "react";
import { getWeatherIcon } from "../api";

export default function ForecastStrip({ data, t, lang }) {
  if (!data) return null;

  const days = data.forecast || data.daily || data.days || [];
  if (!days.length) return null;

  const dayNames = t.days;

  return (
    <div className="fade-up-1" style={{ marginTop: 16 }}>
      <h2 style={{
        fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18,
        color: "var(--soil)", marginBottom: 12,
      }}>
        {t.forecast}
      </h2>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(7, 1fr)",
        gap: 8,
      }}>
        {days.slice(0, 7).map((day, i) => {
          const date = day.date ? new Date(day.date) : new Date(Date.now() + i * 86400000);
          const dayName = i === 0 ? (lang === "en" ? "Today" : "Leo") : dayNames[date.getDay()];
          const high = day.temp_max ?? day.high ?? day.max ?? "--";
          const low = day.temp_min ?? day.low ?? day.min ?? "--";
          const desc = day.description ?? day.weather?.[0]?.description ?? "";
          const icon = getWeatherIcon(desc);

          return (
            <div key={i} style={{
              background: i === 0 ? "var(--leaf)" : "var(--white)",
              borderRadius: "var(--radius)",
              padding: "12px 6px",
              textAlign: "center",
              boxShadow: "var(--shadow)",
              transition: "transform 0.2s",
              cursor: "default",
            }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              <div style={{
                fontSize: 11, fontWeight: 600,
                color: i === 0 ? "rgba(255,255,255,0.8)" : "var(--clay)",
                marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px",
              }}>
                {dayName}
              </div>
              <div style={{ fontSize: 24, marginBottom: 6 }}>{icon}</div>
              <div style={{
                fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15,
                color: i === 0 ? "var(--white)" : "var(--soil)",
              }}>
                {typeof high === "number" ? `${Math.round(high)}°` : high}
              </div>
              <div style={{
                fontSize: 12, color: i === 0 ? "rgba(255,255,255,0.6)" : "var(--savanna)",
              }}>
                {typeof low === "number" ? `${Math.round(low)}°` : low}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
