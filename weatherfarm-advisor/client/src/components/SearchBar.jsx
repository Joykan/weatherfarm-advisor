import React, { useState } from "react";
import { KENYAN_LOCATIONS } from "../i18n";

export default function SearchBar({ onSearch, onUseLocation, loading, t }) {
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filtered = query.length > 1
    ? KENYAN_LOCATIONS.filter(l => l.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  function handleSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    setShowSuggestions(false);
    onSearch(query.trim());
  }

  function handleSelect(loc) {
    setQuery(loc.name);
    setShowSuggestions(false);
    onSearch(loc.name, loc.lat, loc.lon);
  }

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: 8 }}>
        <div style={{ flex: 1, position: "relative" }}>
          <span style={{
            position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
            fontSize: 18, pointerEvents: "none",
          }}>🔍</span>
          <input
            value={query}
            onChange={e => { setQuery(e.target.value); setShowSuggestions(true); }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            placeholder={t.searchPlaceholder}
            style={{
              width: "100%",
              padding: "14px 14px 14px 44px",
              background: "var(--white)",
              border: "2px solid var(--straw)",
              borderRadius: "var(--radius)",
              fontSize: 15,
              color: "var(--soil)",
              transition: "border-color 0.2s",
            }}
            onFocusCapture={e => e.target.style.borderColor = "var(--leaf)"}
            onBlurCapture={e => e.target.style.borderColor = "var(--straw)"}
          />
          {showSuggestions && filtered.length > 0 && (
            <div style={{
              position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0,
              background: "var(--white)", borderRadius: "var(--radius)",
              boxShadow: "var(--shadow-lg)", zIndex: 50,
              border: "1px solid var(--straw)", overflow: "hidden",
            }}>
              {filtered.map(loc => (
                <button
                  key={loc.name}
                  type="button"
                  onClick={() => handleSelect(loc)}
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    width: "100%", padding: "10px 16px",
                    background: "none", textAlign: "left",
                    fontSize: 14, color: "var(--soil)",
                    borderBottom: "1px solid var(--straw)",
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = "var(--cream)"}
                  onMouseLeave={e => e.currentTarget.style.background = "none"}
                >
                  <span>📍</span> {loc.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "14px 20px",
            background: loading ? "var(--savanna)" : "var(--leaf)",
            color: "var(--white)",
            borderRadius: "var(--radius)",
            fontWeight: 600,
            fontSize: 14,
            whiteSpace: "nowrap",
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? t.searching : t.search}
        </button>

        <button
          type="button"
          onClick={onUseLocation}
          title={t.useMyLocation}
          style={{
            padding: "14px",
            background: "var(--sky)",
            color: "var(--white)",
            borderRadius: "var(--radius)",
            fontSize: 18,
          }}
        >
          📡
        </button>
      </form>
    </div>
  );
}
