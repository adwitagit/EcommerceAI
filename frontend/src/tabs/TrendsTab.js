import React, { useEffect, useState } from "react";
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { fetchGrowth, fetchInsights, fetchMonthly } from "../api";
import { SectionTitle, Skeleton, ErrorBanner } from "../components";

const CATEGORIES = ["Electronics", "Apparel", "Home & Garden", "Sports", "Beauty", "Books"];
const CAT_COLORS = {
  Electronics: "#4f46e5", Apparel: "#06b6d4", "Home & Garden": "#10b981",
  Sports: "#f59e0b", Beauty: "#ec4899", Books: "#8b5cf6",
};

function heatColor(intensity) {
  return `rgba(79, 70, 229, ${(intensity * 0.75).toFixed(2)})`;
}

export default function TrendsTab() {
  const [growth, setGrowth] = useState([]);
  const [monthly, setMonthly] = useState([]);
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true); setError(null);
    try {
      const [g, m, ins] = await Promise.all([fetchGrowth(), fetchMonthly(), fetchInsights()]);
      setGrowth(g.data.slice(1)); // skip Jan (no MoM)
      setMonthly(m.data);
      setInsights(ins.insights);
    } catch {
      setError("Failed to load trend data. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  if (loading) return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Skeleton height={220} /><Skeleton height={240} /><Skeleton height={160} />
    </div>
  );
  if (error) return <ErrorBanner message={error} onRetry={load} />;

  return (
    <div className="fade-in">
      <SectionTitle>Month-over-Month Revenue Growth (%)</SectionTitle>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={growth} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--muted)" }} />
          <YAxis tickFormatter={v => `${v}%`} tick={{ fontSize: 11, fill: "var(--muted)" }} width={44} />
          <Tooltip formatter={v => [`${v}%`, "MoM Growth"]} />
          <Bar dataKey="growth" radius={[4, 4, 0, 0]}>
            {growth.map((entry, i) => (
              <Cell key={i} fill={entry.growth >= 0 ? "#10b981" : "#ef4444"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <SectionTitle>Seasonal Heatmap — Revenue by Category &amp; Month</SectionTitle>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", fontSize: 11, tableLayout: "fixed" }}>
          <thead>
            <tr>
              <th style={{ padding: "6px 8px", textAlign: "left", color: "var(--muted)",
                fontWeight: 700, width: 120, fontSize: 11 }}>Category</th>
              {monthly.map(r => (
                <th key={r.month} style={{ padding: "6px 3px", textAlign: "center",
                  color: "var(--muted)", fontWeight: 600, fontSize: 10 }}>{r.month}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CATEGORIES.map(cat => {
              const vals = monthly.map(r => r[cat] || 0);
              const maxVal = Math.max(...vals);
              return (
                <tr key={cat}>
                  <td style={{ padding: "5px 8px", fontWeight: 500, whiteSpace: "nowrap",
                    color: CAT_COLORS[cat], fontSize: 11 }}>{cat}</td>
                  {vals.map((v, i) => (
                    <td key={i} style={{
                      padding: "5px 3px", textAlign: "center",
                      background: heatColor(v / maxVal),
                      color: (v / maxVal) > 0.55 ? "#fff" : "var(--text)",
                      borderRadius: 3, fontSize: 10, fontFamily: "'DM Mono', monospace",
                    }}>{`$${(v / 1000).toFixed(0)}k`}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <SectionTitle>Key Business Insights</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {insights.map(ins => (
          <div key={ins.id} style={{
            background: "var(--surface)", border: "1px solid var(--border)",
            borderLeft: "3px solid var(--accent)", borderRadius: "var(--radius-sm)",
            padding: "1rem 1.25rem", display: "flex", gap: 14,
          }}>
            <span style={{
              background: "var(--accent-light)", color: "var(--accent)",
              borderRadius: "50%", width: 28, height: 28, display: "flex",
              alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 700, flexShrink: 0,
            }}>{ins.id}</span>
            <div>
              <p style={{ fontWeight: 600, fontSize: 13, marginBottom: 4, color: "var(--text)" }}>
                {ins.title}
                <span style={{
                  marginLeft: 8, background: "var(--accent-light)", color: "var(--accent)",
                  fontSize: 10, fontWeight: 600, padding: "2px 8px",
                  borderRadius: 10, verticalAlign: "middle",
                }}>{ins.metric}</span>
              </p>
              <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6 }}>{ins.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
