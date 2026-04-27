import React from "react";

// ── KPI Card ──────────────────────────────────────────────────────────────
export function KPICard({ label, value, sub, accent = "#4f46e5" }) {
  return (
    <div style={{
      background: "var(--surface)",
      border: "1px solid var(--border)",
      borderTop: `3px solid ${accent}`,
      borderRadius: "var(--radius)",
      padding: "1.1rem 1.25rem",
      display: "flex",
      flexDirection: "column",
      gap: 4,
    }}>
      <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.07em",
        textTransform: "uppercase", color: "var(--muted)" }}>{label}</span>
      <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em",
        fontFamily: "'DM Mono', monospace", color: "var(--text)" }}>{value}</span>
      {sub && <span style={{ fontSize: 12, color: "var(--muted)" }}>{sub}</span>}
    </div>
  );
}

// ── Section Title ─────────────────────────────────────────────────────────
export function SectionTitle({ children }) {
  return (
    <h2 style={{
      fontSize: 11, fontWeight: 700, letterSpacing: "0.09em",
      textTransform: "uppercase", color: "var(--muted)",
      borderBottom: "1px solid var(--border)",
      paddingBottom: "0.5rem", margin: "2rem 0 1rem",
    }}>{children}</h2>
  );
}

// ── Custom Recharts Tooltip ───────────────────────────────────────────────
export function ChartTooltip({ active, payload, label, formatter }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "var(--surface)", border: "1px solid var(--border)",
      borderRadius: 8, padding: "10px 14px", fontSize: 12, boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    }}>
      {label && <p style={{ fontWeight: 600, marginBottom: 6, color: "var(--text)" }}>{label}</p>}
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color || p.fill || "var(--text)", margin: "2px 0" }}>
          {p.name}: {formatter ? formatter(p.value, p.name) : p.value}
        </p>
      ))}
    </div>
  );
}

// ── Tab Bar ───────────────────────────────────────────────────────────────
export function TabBar({ tabs, active, onChange }) {
  return (
    <div style={{
      display: "flex", gap: 2,
      borderBottom: "1px solid var(--border)",
      marginBottom: "1.5rem",
    }}>
      {tabs.map(t => (
        <button key={t.id} onClick={() => onChange(t.id)} style={{
          padding: "9px 20px", fontSize: 13, fontWeight: active === t.id ? 600 : 400,
          color: active === t.id ? "var(--accent)" : "var(--muted)",
          background: "transparent", border: "none",
          borderBottom: active === t.id ? "2px solid var(--accent)" : "2px solid transparent",
          cursor: "pointer", marginBottom: -1, transition: "color .15s",
        }}>{t.label}</button>
      ))}
    </div>
  );
}

// ── Loading Skeleton ──────────────────────────────────────────────────────
export function Skeleton({ height = 200, style = {} }) {
  return (
    <div style={{
      height, borderRadius: "var(--radius-sm)",
      background: "linear-gradient(90deg, var(--surface2) 25%, var(--border) 50%, var(--surface2) 75%)",
      backgroundSize: "200% 100%",
      animation: "shimmer 1.4s infinite",
      ...style,
    }} />
  );
}

// ── Error Banner ──────────────────────────────────────────────────────────
export function ErrorBanner({ message, onRetry }) {
  return (
    <div style={{
      background: "#fef2f2", border: "1px solid #fecaca",
      borderRadius: "var(--radius-sm)", padding: "1rem 1.25rem",
      color: "#991b1b", fontSize: 13, display: "flex",
      justifyContent: "space-between", alignItems: "center",
    }}>
      <span>⚠ {message}</span>
      {onRetry && (
        <button onClick={onRetry} style={{
          background: "#ef4444", color: "#fff", border: "none",
          borderRadius: 6, padding: "4px 12px", fontSize: 12, cursor: "pointer",
        }}>Retry</button>
      )}
    </div>
  );
}

// ── Category Filter Pills ─────────────────────────────────────────────────
export const CAT_COLORS = {
  Electronics: "#4f46e5",
  Apparel: "#06b6d4",
  "Home & Garden": "#10b981",
  Sports: "#f59e0b",
  Beauty: "#ec4899",
  Books: "#8b5cf6",
};

export function CategoryFilters({ categories, selected, onToggle }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: "1.5rem" }}>
      {categories.map(cat => {
        const color = CAT_COLORS[cat] || "#888";
        const on = selected.has(cat);
        return (
          <button key={cat} onClick={() => onToggle(cat)} style={{
            padding: "5px 14px", borderRadius: 20, fontSize: 12, fontWeight: 500,
            border: `1.5px solid ${color}`,
            background: on ? color : "transparent",
            color: on ? "#fff" : color,
            transition: "all .15s",
          }}>{cat}</button>
        );
      })}
    </div>
  );
}

// ── Legend Item ───────────────────────────────────────────────────────────
export function LegendDot({ color, label }) {
  return (
    <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "var(--muted)" }}>
      <span style={{ width: 8, height: 8, borderRadius: 2, background: color, flexShrink: 0 }} />
      {label}
    </span>
  );
}
