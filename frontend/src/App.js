import React, { useEffect, useState, useCallback } from "react";
import { fetchSummary, fetchAllCategories } from "./api";
import { KPICard, CategoryFilters, TabBar, Skeleton, ErrorBanner } from "./components";
import OverviewTab from "./tabs/OverviewTab";
import CustomersTab from "./tabs/CustomersTab";
import TrendsTab from "./tabs/TrendsTab";
import "./App.css";

const TABS = [
  { id: "overview",   label: "Overview" },
  { id: "customers",  label: "Customers" },
  { id: "trends",     label: "Trends" },
];

export default function App() {
  const [allCats, setAllCats]     = useState([]);
  const [selectedCats, setSelected] = useState(new Set());
  const [summary, setSummary]     = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [loadingKPI, setLoadingKPI] = useState(true);
  const [kpiError, setKpiError]   = useState(null);

  // Load category list once
  useEffect(() => {
    fetchAllCategories().then(d => {
      setAllCats(d.categories);
      setSelected(new Set(d.categories));
    }).catch(() => {
      // fallback
      const fallback = ["Electronics","Apparel","Home & Garden","Sports","Beauty","Books"];
      setAllCats(fallback);
      setSelected(new Set(fallback));
    });
  }, []);

  // Load KPIs whenever selected cats change
  const loadSummary = useCallback(async () => {
    if (!selectedCats.size) return;
    setLoadingKPI(true); setKpiError(null);
    try {
      const data = await fetchSummary(Array.from(selectedCats));
      setSummary(data);
    } catch {
      setKpiError("Backend not reachable. Start the server with: cd backend && npm start");
    } finally {
      setLoadingKPI(false);
    }
  }, [selectedCats]);

  useEffect(() => { loadSummary(); }, [loadSummary]);

  const toggleCat = cat => {
    setSelected(prev => {
      const n = new Set(prev);
      n.has(cat) ? n.delete(cat) : n.add(cat);
      return n;
    });
  };

  const fmt = (n) => n >= 1_000_000
    ? `$${(n / 1_000_000).toFixed(2)}M`
    : `$${(n / 1_000).toFixed(1)}k`;

  return (
    <div className="app-shell">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <span className="logo-icon">📊</span>
          <div>
            <p className="logo-title">SalesIQ</p>
            <p className="logo-sub">Analytics Dashboard</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {TABS.map(t => (
            <button key={t.id}
              className={`nav-item ${activeTab === t.id ? "nav-item--active" : ""}`}
              onClick={() => setActiveTab(t.id)}>
              <span className="nav-icon">
                {t.id === "overview" ? "▦" : t.id === "customers" ? "◉" : "↗"}
              </span>
              {t.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p>Online Retail II</p>
          <p>UCI / Kaggle · 500K+ rows</p>
          <p style={{ marginTop: 6 }}>FY 2024</p>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">
        {/* Top bar */}
        <header className="topbar">
          <div>
            <h1 className="page-title">
              {TABS.find(t => t.id === activeTab)?.label}
            </h1>
            <p className="page-sub">E-Commerce Sales Analytics · Real-time from API</p>
          </div>
          <span className="status-badge">● Live</span>
        </header>

        {/* Category Filters */}
        {allCats.length > 0 && (
          <CategoryFilters
            categories={allCats}
            selected={selectedCats}
            onToggle={toggleCat}
          />
        )}

        {/* KPI Cards */}
        {kpiError ? (
          <ErrorBanner message={kpiError} onRetry={loadSummary} />
        ) : loadingKPI ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: "1.5rem" }}>
            {[1,2,3,4].map(i => <Skeleton key={i} height={96} />)}
          </div>
        ) : summary ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))", gap: 12, marginBottom: "1.5rem" }}>
            <KPICard label="Total Revenue"    value={fmt(summary.totalRevenue)}  sub="selected categories"   accent="#4f46e5" />
            <KPICard label="Total Orders"     value="512,487"                    sub="FY 2024"               accent="#06b6d4" />
            <KPICard label="Avg Order Value"  value={`$${summary.avgOrderValue}`} sub="per transaction"      accent="#10b981" />
            <KPICard label="Top Category"     value={summary.topCategory}        sub={fmt(summary.topCategoryRevenue) + " revenue"} accent="#f59e0b" />
          </div>
        ) : null}

        {/* Tabs content */}
        <div>
          {activeTab === "overview"  && <OverviewTab selectedCats={selectedCats} />}
          {activeTab === "customers" && <CustomersTab />}
          {activeTab === "trends"    && <TrendsTab />}
        </div>
      </main>
    </div>
  );
}
