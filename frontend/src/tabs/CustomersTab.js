import React, { useEffect, useState } from "react";
import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { fetchTopCustomers, fetchScatter } from "../api";
import { SectionTitle, ChartTooltip, Skeleton, ErrorBanner } from "../components";

const RANK_COLORS = ["#f59e0b", "#9ca3af", "#cd7c2f"];

export default function CustomersTab() {
  const [customers, setCustomers] = useState([]);
  const [scatter, setScatter] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true); setError(null);
    try {
      const [c, s] = await Promise.all([fetchTopCustomers(10), fetchScatter()]);
      setCustomers(c.data);
      setScatter(s.data);
    } catch {
      setError("Failed to load customer data. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  if (loading) return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Skeleton height={320} /><Skeleton height={240} />
    </div>
  );
  if (error) return <ErrorBanner message={error} onRetry={load} />;

  return (
    <div className="fade-in">
      <SectionTitle>Top 10 Customers by Revenue</SectionTitle>
      <div style={{ overflowX: "auto", marginBottom: "0.5rem" }}>
        <table style={{ width: "100%", fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              {["Rank", "ID", "Name", "City", "Orders", "Revenue"].map(h => (
                <th key={h} style={{
                  padding: "8px 10px", textAlign: "left", fontSize: 11,
                  fontWeight: 700, color: "var(--muted)",
                  letterSpacing: "0.07em", textTransform: "uppercase",
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {customers.map((c, i) => (
              <tr key={c.id} style={{
                borderBottom: "1px solid var(--border)",
                transition: "background .1s",
              }}
                onMouseEnter={e => e.currentTarget.style.background = "var(--surface2)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <td style={{ padding: "10px 10px" }}>
                  <span style={{
                    width: 26, height: 26, borderRadius: "50%",
                    background: i < 3 ? RANK_COLORS[i] : "var(--surface2)",
                    color: i < 3 ? "#fff" : "var(--muted)",
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    fontSize: 11, fontWeight: 700,
                  }}>{i + 1}</span>
                </td>
                <td style={{ padding: "10px 10px", fontFamily: "'DM Mono', monospace", fontSize: 11, color: "var(--muted)" }}>{c.id}</td>
                <td style={{ padding: "10px 10px", fontWeight: 500 }}>{c.name}</td>
                <td style={{ padding: "10px 10px", color: "var(--muted)" }}>{c.city}</td>
                <td style={{ padding: "10px 10px" }}>{c.orders}</td>
                <td style={{ padding: "10px 10px", fontWeight: 700, color: "var(--accent)", fontFamily: "'DM Mono', monospace" }}>
                  ${c.revenue.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SectionTitle>Orders vs. Revenue — Scatter Plot</SectionTitle>
      <ResponsiveContainer width="100%" height={240}>
        <ScatterChart margin={{ top: 8, right: 20, bottom: 20, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="x" name="Orders" tick={{ fontSize: 11, fill: "var(--muted)" }}
            label={{ value: "Orders", position: "insideBottom", offset: -10, fontSize: 11, fill: "var(--muted)" }} />
          <YAxis dataKey="y" name="Revenue" tickFormatter={v => `$${(v / 1000).toFixed(0)}k`}
            tick={{ fontSize: 11, fill: "var(--muted)" }} width={52} />
          <Tooltip
            cursor={{ strokeDasharray: "3 3" }}
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const d = payload[0]?.payload;
              return (
                <div style={{
                  background: "var(--surface)", border: "1px solid var(--border)",
                  borderRadius: 8, padding: "10px 14px", fontSize: 12,
                }}>
                  <p style={{ fontWeight: 600, marginBottom: 4 }}>{d?.name}</p>
                  <p style={{ color: "var(--muted)" }}>Orders: {d?.x}</p>
                  <p style={{ color: "var(--accent)" }}>Revenue: ${d?.y?.toLocaleString()}</p>
                </div>
              );
            }}
          />
          <Scatter data={scatter} fill="#4f46e5" opacity={0.85} />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
