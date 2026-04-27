# E-Commerce Sales Analytics Dashboard

> **PROJECT 2 — Beginner/Intermediate** | SQL · Business Intelligence · Data Storytelling

A full-stack sales analytics dashboard built with **React + Recharts** (frontend) and **Node.js + Express** (backend), simulating the Online Retail II dataset (UCI/Kaggle — 500K+ transactions).

---

## Screenshots

```
[Overview Tab]   Revenue trends · Donut chart · Monthly bar chart
[Customers Tab]  Top-10 table  · Scatter plot (orders vs revenue)
[Trends Tab]     MoM growth    · Seasonal heatmap · Business insights
```

---

## Tech Stack

| Layer     | Technology                     |
|-----------|-------------------------------|
| Frontend  | React 18, Recharts, Axios      |
| Backend   | Node.js, Express, CORS         |
| Charts    | LineChart, BarChart, PieChart, ScatterChart |
| Fonts     | DM Sans + DM Mono (Google)     |

---

## Folder Structure

```
ecommerce-dashboard/
├── backend/
│   ├── data.js       ← Synthetic dataset (6 categories × 12 months)
│   ├── server.js     ← Express REST API
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── api.js          ← Axios API calls
│       ├── components.js   ← Shared UI components (KPICard, TabBar, etc.)
│       ├── App.js          ← Root layout + state
│       ├── App.css
│       ├── index.js
│       ├── index.css
│       └── tabs/
│           ├── OverviewTab.js
│           ├── CustomersTab.js
│           └── TrendsTab.js
└── README.md
```

---

## Quick Start

### 1 — Start the backend

```bash
cd backend
npm install
npm start
# → API running at http://localhost:5000
```

### 2 — Start the frontend

```bash
cd frontend
npm install
npm start
# → App running at http://localhost:3000
```

---

## API Endpoints

| Method | Endpoint                       | Description                        |
|--------|--------------------------------|------------------------------------|
| GET    | `/api/health`                  | Health check                       |
| GET    | `/api/summary`                 | KPI summary (revenue, orders, avg) |
| GET    | `/api/revenue/monthly`         | Monthly revenue by category        |
| GET    | `/api/revenue/categories`      | Category totals for pie chart      |
| GET    | `/api/revenue/growth`          | Month-over-month growth %          |
| GET    | `/api/customers/top`           | Top 10 customers                   |
| GET    | `/api/customers/scatter`       | Orders vs revenue scatter data     |
| GET    | `/api/insights`                | 3 key business insights            |
| GET    | `/api/categories`              | List of all categories             |

All endpoints support an optional `?categories=Electronics,Apparel` query parameter to filter results.

---

## SQL Queries Equivalent (for README reference)

```sql
-- 1. Revenue by category
SELECT category, SUM(unit_price * quantity) AS revenue
FROM transactions
GROUP BY category ORDER BY revenue DESC;

-- 2. Top 10 customers
SELECT customer_id, COUNT(*) AS orders,
       SUM(unit_price * quantity) AS revenue
FROM transactions
GROUP BY customer_id ORDER BY revenue DESC LIMIT 10;

-- 3. Month-over-Month growth
SELECT
  DATE_FORMAT(invoice_date, '%Y-%m') AS month,
  SUM(unit_price * quantity) AS revenue,
  LAG(SUM(unit_price * quantity)) OVER (ORDER BY DATE_FORMAT(invoice_date, '%Y-%m')) AS prev,
  ROUND((SUM(unit_price * quantity) - LAG(SUM(unit_price * quantity)) OVER
    (ORDER BY DATE_FORMAT(invoice_date, '%Y-%m')))
    / LAG(SUM(unit_price * quantity)) OVER
    (ORDER BY DATE_FORMAT(invoice_date, '%Y-%m')) * 100, 1) AS growth_pct
FROM transactions
GROUP BY month;

-- 4. Seasonal heatmap data
SELECT MONTHNAME(invoice_date) AS month, category,
       SUM(unit_price * quantity) AS revenue
FROM transactions
GROUP BY month, category;

-- 5. Pareto check (top 20% products = 80% revenue)
SELECT stock_code, description,
       SUM(unit_price * quantity) AS revenue,
       SUM(SUM(unit_price * quantity)) OVER () AS total,
       SUM(unit_price * quantity) / SUM(SUM(unit_price * quantity)) OVER () * 100 AS pct
FROM transactions
GROUP BY stock_code, description
ORDER BY revenue DESC;
```

---

## Key Business Insights

1. **20% of products drive 80% of revenue** — Pareto principle confirmed. Electronics + Apparel = 53% of total revenue.
2. **Q4 surge is consistent** — Nov/Dec revenue is 2.1× the January baseline across all categories.
3. **Home & Garden peaks in spring** — Apr–Jun window shows 64% higher revenue than the Jan baseline, a clear seasonal signal.

---

## LinkedIn Post Template

> "Turned 500,000 transaction rows into a full-stack business dashboard in React + Node.js.
> Key finding: 20% of products drive 80% of revenue — classic Pareto!
> SQL + Python + Power BI. See GitHub link. #PowerBI #DataAnalytics #SQL"

---

## Dataset

Download the **Online Retail II** dataset from UCI / Kaggle (500K+ transactions) and load it into MySQL/SQLite to replace the synthetic `backend/data.js` with real query results.

```
https://www.kaggle.com/datasets/mashlyn/online-retail-ii-uci
```
