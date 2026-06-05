import React from "react";

export default function Header({ lang, onToggleLang, t }) {
  return (
    <header style={{
      background: "var(--soil)",
      padding: "16px 24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      position: "sticky",
      top: 0,
      zIndex: 100,
      boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: "50%",
          background: "linear-gradient(135deg, var(--leaf-light), var(--sun))",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18,
        }}>🌿</div>
        <div>
          <div style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800, fontSize: 20,
            color: "var(--cream)",
            letterSpacing: "-0.5px",
          }}>{t.appName}</div>
          <div style={{ fontSize: 10, color: "var(--savanna)", letterSpacing: "0.5px", marginTop: -2 }}>
            {t.tagline}
          </div>
        </div>
      </div>

      <button
        onClick={onToggleLang}
        style={{
          background: "rgba(255,255,255,0.1)",
          border: "1px solid rgba(255,255,255,0.2)",
          borderRadius: 20,
          padding: "6px 14px",
          color: "var(--cream)",
          fontSize: 13,
          fontWeight: 500,
          display: "flex", alignItems: "center", gap: 6,
        }}
      >
        <span style={{ fontSize: 16 }}>{lang === "en" ? "🇰🇪" : "🇬🇧"}</span>
        {t.switchLang}
      </button>
    </header>
  );
}
