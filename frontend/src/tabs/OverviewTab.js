import React, { useEffect, useState } from "react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { fetchMonthly, fetchCategories } from "../api";
import { SectionTitle, ChartTooltip, CAT_COLORS, LegendDot, Skeleton, ErrorBanner } from "../components";

export default function OverviewTab({ selectedCats }) {
  const [monthly, setMonthly] = useState([]);
  const [pie, setPie] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const cats = Array.from(selectedCats);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [m, p] = await Promise.all([
        fetchMonthly(cats),
        fetchCategories(cats),
      ]);
      setMonthly(m.data);
      setPie(p.data);
    } catch (e) {
      setError("Failed to load chart data. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [selectedCats]);

  if (loading) return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Skeleton height={260} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Skeleton height={240} /><Skeleton height={240} />
      </div>
    </div>
  );
  if (error) return <ErrorBanner message={error} onRetry={load} />;

  return (
    <div className="fade-in">
      <SectionTitle>Revenue by Category — Monthly Trend</SectionTitle>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 14px", marginBottom: 10 }}>
        {cats.map(c => <LegendDot key={c} color={CAT_COLORS[c]} label={c} />)}
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={monthly} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--muted)" }} />
          <YAxis tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11, fill: "var(--muted)" }} width={52} />
          <Tooltip content={<ChartTooltip formatter={(v) => `$${(v / 1000).toFixed(1)}k`} />} />
          {cats.map(cat => (
            <Line key={cat} type="monotone" dataKey={cat} stroke={CAT_COLORS[cat]} strokeWidth={2.5} dot={false} />
          ))}
        </LineChart>
      </ResponsiveContainer>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: "1.5rem" }}>
        <div>
          <SectionTitle>Revenue Share by Category</SectionTitle>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pie} dataKey="value" cx="50%" cy="50%"
                outerRadius={85} innerRadius={40} paddingAngle={3}>
                {pie.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => [`$${(v / 1000).toFixed(0)}k`, "Revenue"]} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 14px", justifyContent: "center" }}>
            {pie.map(c => <LegendDot key={c.name} color={c.color} label={c.name} />)}
          </div>
        </div>

        <div>
          <SectionTitle>Monthly Total Revenue</SectionTitle>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthly} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "var(--muted)" }} />
              <YAxis tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 10, fill: "var(--muted)" }} width={50} />
              <Tooltip formatter={(v) => [`$${(v / 1000).toFixed(1)}k`, "Revenue"]} />
              <Bar dataKey="total" fill="#4f46e5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
