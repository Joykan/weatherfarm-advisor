import React, { useState, useRef } from "react";
import { analyzeTrees } from "../api";

export default function TreeAnalysis({ t }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [county, setCounty] = useState("");
  const [landAcres, setLandAcres] = useState("");
  const [notes, setNotes] = useState("");
  const [location, setLocation] = useState("");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef();

  function handleFile(f) {
    if (!f) return;
    setFile(f);
    setResult(null);
    setError(null);
    const reader = new FileReader();
    reader.onload = e => setPreview(e.target.result);
    reader.readAsDataURL(f);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }

  async function handleAnalyze() {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("image", file);
      if (county) fd.append("county", county);
      if (landAcres) fd.append("landAcres", landAcres);
      if (notes) fd.append("notes", notes);
      if (location) fd.append("location", location);
      const data = await analyzeTrees(fd);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = {
    width: "100%", padding: "10px 12px",
    background: "var(--white)", border: "1.5px solid var(--straw)",
    borderRadius: 8, fontSize: 13, color: "var(--soil)",
  };

  return (
    <div className="fade-up-2" style={{ marginTop: 16 }}>
      <h2 style={{
        fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18,
        color: "var(--soil)", marginBottom: 12,
      }}>
        🌳 {t.treeAnalysis}
      </h2>

      <div style={{
        background: "var(--white)", borderRadius: "var(--radius-lg)",
        padding: 20, boxShadow: "var(--shadow)",
      }}>
        {/* Drop zone */}
        <div
          onClick={() => inputRef.current.click()}
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          style={{
            border: `2px dashed ${dragging ? "var(--leaf)" : "var(--savanna)"}`,
            borderRadius: "var(--radius)",
            padding: preview ? 0 : "32px 20px",
            textAlign: "center",
            cursor: "pointer",
            background: dragging ? "rgba(74,124,89,0.05)" : "var(--cream)",
            transition: "all 0.2s",
            overflow: "hidden",
            marginBottom: 16,
          }}
        >
          {preview ? (
            <div style={{ position: "relative" }}>
              <img src={preview} alt="farm" style={{ width: "100%", maxHeight: 220, objectFit: "cover", borderRadius: 10 }} />
              <div style={{
                position: "absolute", top: 8, right: 8,
                background: "rgba(0,0,0,0.5)", borderRadius: 20, padding: "4px 10px",
                color: "white", fontSize: 12,
              }}>
                {file?.name}
              </div>
            </div>
          ) : (
            <>
              <div style={{ fontSize: 40, marginBottom: 8 }}>🛰️</div>
              <div style={{ fontWeight: 600, color: "var(--earth)", marginBottom: 4 }}>{t.uploadImage}</div>
              <div style={{ fontSize: 12, color: "var(--savanna)" }}>{t.uploadHint}</div>
            </>
          )}
        </div>
        <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" style={{ display: "none" }}
          onChange={e => handleFile(e.target.files[0])} />

        {/* Optional fields */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: "var(--earth)", display: "block", marginBottom: 4 }}>{t.county}</label>
            <input value={county} onChange={e => setCounty(e.target.value)} placeholder="e.g. Bomet" style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: "var(--earth)", display: "block", marginBottom: 4 }}>{t.landAcres}</label>
            <input value={landAcres} onChange={e => setLandAcres(e.target.value)} placeholder="e.g. 2.5" type="number" style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: "var(--earth)", display: "block", marginBottom: 4 }}>{t.locationLabel}</label>
            <input value={location} onChange={e => setLocation(e.target.value)} placeholder="Farm name or GPS" style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: "var(--earth)", display: "block", marginBottom: 4 }}>{t.farmNotes}</label>
            <input value={notes} onChange={e => setNotes(e.target.value)} placeholder="e.g. Tea plantation" style={inputStyle} />
          </div>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={!file || loading}
          style={{
            width: "100%", padding: "13px",
            background: !file || loading ? "var(--savanna)" : "var(--leaf)",
            color: "var(--white)", borderRadius: "var(--radius)",
            fontWeight: 700, fontSize: 15,
            opacity: !file || loading ? 0.7 : 1,
            fontFamily: "var(--font-display)",
          }}
        >
          {loading ? `⏳ ${t.analyzing}` : `🌳 ${t.analyze}`}
        </button>

        {error && (
          <div style={{ marginTop: 12, padding: "10px 14px", background: "#fde8e8", borderRadius: 8, color: "var(--red)", fontSize: 13 }}>
            ⚠️ {error}
          </div>
        )}

        {result && <TreeResult result={result} t={t} />}
      </div>
    </div>
  );
}

function TreeResult({ result, t }) {
  const health = result.tree_health || {};
  const total = health.healthy + health.needs_care + health.needs_replacement || 1;

  return (
    <div style={{ marginTop: 20, animation: "fadeUp 0.4s ease" }}>
      {result.overlay_image_url && (
        <img src={result.overlay_image_url} alt="overlay"
          style={{ width: "100%", borderRadius: "var(--radius)", marginBottom: 16, boxShadow: "var(--shadow)" }} />
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 16 }}>
        {[
          { label: t.totalTrees, value: result.total_tree_count ?? "--", icon: "🌳" },
          { label: t.treeDensity, value: result.tree_density_per_acre ? result.tree_density_per_acre.toFixed(1) : "--", icon: "📐" },
          { label: t.canopyCoverage, value: result.canopy_coverage_pct ? `${result.canopy_coverage_pct}%` : "--", icon: "🍃" },
        ].map(s => (
          <div key={s.label} style={{
            background: "var(--cream)", borderRadius: "var(--radius)", padding: "14px 10px", textAlign: "center",
          }}>
            <div style={{ fontSize: 24, marginBottom: 4 }}>{s.icon}</div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, color: "var(--soil)" }}>{s.value}</div>
            <div style={{ fontSize: 11, color: "var(--earth)", fontWeight: 500 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Health bar */}
      {(health.healthy || health.needs_care || health.needs_replacement) && (
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--soil)", marginBottom: 8 }}>{t.treeHealth}</div>
          <div style={{ display: "flex", borderRadius: 8, overflow: "hidden", height: 20 }}>
            <div style={{ width: `${(health.healthy / total) * 100}%`, background: "var(--leaf-light)" }} title={`${t.healthy}: ${health.healthy}`} />
            <div style={{ width: `${(health.needs_care / total) * 100}%`, background: "var(--sun)" }} title={`${t.needsCare}: ${health.needs_care}`} />
            <div style={{ width: `${(health.needs_replacement / total) * 100}%`, background: "var(--red)" }} title={`${t.needsReplacement}: ${health.needs_replacement}`} />
          </div>
          <div style={{ display: "flex", gap: 14, marginTop: 6, fontSize: 12 }}>
            <span style={{ color: "var(--leaf)" }}>● {t.healthy}: {health.healthy}</span>
            <span style={{ color: "var(--sun)" }}>● {t.needsCare}: {health.needs_care}</span>
            <span style={{ color: "var(--red)" }}>● {t.needsReplacement}: {health.needs_replacement}</span>
          </div>
        </div>
      )}

      {result.confidence_score && (
        <div style={{ fontSize: 12, color: "var(--earth)", marginBottom: 12 }}>
          {t.confidence}: <strong>{(result.confidence_score * 100).toFixed(0)}%</strong>
          {result.tree_species_guess && ` · ${result.tree_species_guess}`}
        </div>
      )}

      {result.observations?.length > 0 && (
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--soil)", marginBottom: 6 }}>🔍 {t.observations}</div>
          {result.observations.map((o, i) => (
            <div key={i} style={{ fontSize: 13, color: "var(--earth)", padding: "4px 0", borderBottom: "1px solid var(--straw)" }}>• {o}</div>
          ))}
        </div>
      )}

      {result.recommendations?.length > 0 && (
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--soil)", marginBottom: 6 }}>✅ {t.recommendations}</div>
          {result.recommendations.map((r, i) => (
            <div key={i} style={{
              fontSize: 13, color: "var(--leaf)", padding: "6px 10px", marginBottom: 6,
              background: "rgba(74,124,89,0.08)", borderRadius: 8,
            }}>→ {r}</div>
          ))}
        </div>
      )}
    </div>
  );
}
