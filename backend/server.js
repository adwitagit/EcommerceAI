const express = require("express");
const cors = require("cors");
const { monthlyRevenue, topCustomers, categoryTotals, momGrowth, summary, CATEGORIES } = require("./data");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ── Health check ───────────────────────────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ── KPI Summary ────────────────────────────────────────────────────────────
// GET /api/summary
// Returns: totalRevenue, totalOrders, avgOrderValue, topCategory
app.get("/api/summary", (req, res) => {
  const { categories } = req.query; // optional comma-separated filter
  let cats = categories ? categories.split(",") : CATEGORIES;
  cats = cats.filter(c => CATEGORIES.includes(c));

  const filteredRevenue = monthlyRevenue.reduce((s, row) =>
    s + cats.reduce((cs, c) => cs + (row[c] || 0), 0), 0);

  res.json({
    totalRevenue: filteredRevenue,
    totalOrders: summary.totalOrders,
    avgOrderValue: parseFloat((filteredRevenue / summary.totalOrders).toFixed(2)),
    topCategory: summary.topCategory,
    topCategoryRevenue: summary.topCategoryRevenue,
    categories: cats,
  });
});

// ── Monthly Revenue ────────────────────────────────────────────────────────
// GET /api/revenue/monthly?categories=Electronics,Apparel
app.get("/api/revenue/monthly", (req, res) => {
  const { categories } = req.query;
  let cats = categories ? categories.split(",") : CATEGORIES;
  cats = cats.filter(c => CATEGORIES.includes(c));

  const data = monthlyRevenue.map(row => {
    const filtered = { month: row.month };
    cats.forEach(c => { filtered[c] = row[c] || 0; });
    filtered.total = cats.reduce((s, c) => s + (row[c] || 0), 0);
    return filtered;
  });

  res.json({ data, categories: cats });
});

// ── Category Totals (Pie) ──────────────────────────────────────────────────
// GET /api/revenue/categories
app.get("/api/revenue/categories", (req, res) => {
  const { categories } = req.query;
  let cats = categories ? categories.split(",") : CATEGORIES;
  const data = categoryTotals.filter(c => cats.includes(c.name));
  res.json({ data });
});

// ── MoM Growth ────────────────────────────────────────────────────────────
// GET /api/revenue/growth
app.get("/api/revenue/growth", (req, res) => {
  res.json({ data: momGrowth });
});

// ── Top Customers ─────────────────────────────────────────────────────────
// GET /api/customers/top?limit=10
app.get("/api/customers/top", (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  res.json({ data: topCustomers.slice(0, limit) });
});

// ── Customer Scatter (orders vs revenue) ──────────────────────────────────
// GET /api/customers/scatter
app.get("/api/customers/scatter", (req, res) => {
  const data = topCustomers.map(c => ({ x: c.orders, y: c.revenue, name: c.name, id: c.id }));
  res.json({ data });
});

// ── Business Insights ─────────────────────────────────────────────────────
// GET /api/insights
app.get("/api/insights", (req, res) => {
  res.json({
    insights: [
      {
        id: 1,
        title: "Pareto Principle in Action",
        description: "20% of products drive 80% of revenue. Electronics + Apparel alone account for 53% of total revenue ($1.028M of $1.939M).",
        metric: "53% revenue share"
      },
      {
        id: 2,
        title: "Consistent Q4 Revenue Surge",
        description: "November and December revenue is consistently 2.1× the January baseline across all categories, signalling strong seasonal demand.",
        metric: "2.1× Nov vs Jan"
      },
      {
        id: 3,
        title: "Home & Garden Seasonal Peak",
        description: "Home & Garden revenue peaks in the Apr–Jun spring window ($28K–$35K/month), a clear signal for inventory planning and promotions.",
        metric: "Apr–Jun peak"
      }
    ]
  });
});

// ── Categories List ───────────────────────────────────────────────────────
app.get("/api/categories", (req, res) => {
  res.json({ categories: CATEGORIES });
});

// ── 404 fallback ──────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`\n🚀 E-Commerce Analytics API running at http://localhost:${PORT}`);
  console.log(`   Endpoints:`);
  console.log(`     GET /api/health`);
  console.log(`     GET /api/summary`);
  console.log(`     GET /api/revenue/monthly`);
  console.log(`     GET /api/revenue/categories`);
  console.log(`     GET /api/revenue/growth`);
  console.log(`     GET /api/customers/top`);
  console.log(`     GET /api/customers/scatter`);
  console.log(`     GET /api/insights\n`);
});

module.exports = app;
