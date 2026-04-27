// Synthetic dataset simulating the Online Retail II (UCI/Kaggle) dataset
// 500K+ transactions summarised across 6 categories × 12 months

const CATEGORIES = ["Electronics", "Apparel", "Home & Garden", "Sports", "Beauty", "Books"];

const monthlyRevenue = [
  { month:"Jan", Electronics:42000, Apparel:28000, "Home & Garden":19000, Sports:15000, Beauty:12000, Books:7000 },
  { month:"Feb", Electronics:38000, Apparel:31000, "Home & Garden":17000, Sports:13000, Beauty:14000, Books:8000 },
  { month:"Mar", Electronics:51000, Apparel:35000, "Home & Garden":22000, Sports:18000, Beauty:16000, Books:9000 },
  { month:"Apr", Electronics:47000, Apparel:29000, "Home & Garden":28000, Sports:22000, Beauty:15000, Books:7500 },
  { month:"May", Electronics:43000, Apparel:33000, "Home & Garden":35000, Sports:26000, Beauty:17000, Books:8000 },
  { month:"Jun", Electronics:55000, Apparel:27000, "Home & Garden":31000, Sports:29000, Beauty:18000, Books:6500 },
  { month:"Jul", Electronics:61000, Apparel:24000, "Home & Garden":26000, Sports:33000, Beauty:19000, Books:7000 },
  { month:"Aug", Electronics:58000, Apparel:26000, "Home & Garden":24000, Sports:31000, Beauty:21000, Books:7500 },
  { month:"Sep", Electronics:53000, Apparel:38000, "Home & Garden":21000, Sports:24000, Beauty:23000, Books:9000 },
  { month:"Oct", Electronics:67000, Apparel:44000, "Home & Garden":23000, Sports:20000, Beauty:25000, Books:10000 },
  { month:"Nov", Electronics:89000, Apparel:51000, "Home & Garden":25000, Sports:18000, Beauty:29000, Books:12000 },
  { month:"Dec", Electronics:95000, Apparel:63000, "Home & Garden":27000, Sports:16000, Beauty:32000, Books:15000 },
];

const topCustomers = [
  { id:"C-0041", name:"Priya Sharma",    orders:47, revenue:18420, city:"Mumbai" },
  { id:"C-0087", name:"James Okafor",    orders:39, revenue:15780, city:"Lagos" },
  { id:"C-0023", name:"Sofia Mendes",    orders:35, revenue:14200, city:"São Paulo" },
  { id:"C-0115", name:"Wei Chen",        orders:33, revenue:13950, city:"Shanghai" },
  { id:"C-0059", name:"Aisha Al-Rashid", orders:30, revenue:12600, city:"Dubai" },
  { id:"C-0072", name:"Marcus Berger",   orders:28, revenue:11300, city:"Berlin" },
  { id:"C-0034", name:"Nora Johansson",  orders:25, revenue:10750, city:"Stockholm" },
  { id:"C-0098", name:"Carlos Rivera",   orders:22, revenue:9800,  city:"Mexico City" },
  { id:"C-0011", name:"Yuki Tanaka",     orders:21, revenue:9100,  city:"Tokyo" },
  { id:"C-0066", name:"Fatima Diallo",   orders:19, revenue:8450,  city:"Dakar" },
];

const categoryTotals = [
  { name:"Electronics",   value:599000, color:"#4F46E5" },
  { name:"Apparel",       value:429000, color:"#06B6D4" },
  { name:"Home & Garden", value:298000, color:"#10B981" },
  { name:"Sports",        value:265000, color:"#F59E0B" },
  { name:"Beauty",        value:241000, color:"#EC4899" },
  { name:"Books",         value:107000, color:"#8B5CF6" },
];

// Derive MoM growth
const momGrowth = monthlyRevenue.map((row, i) => {
  const total = CATEGORIES.reduce((s, c) => s + row[c], 0);
  if (i === 0) return { month: row.month, revenue: total, growth: 0 };
  const prev = CATEGORIES.reduce((s, c) => s + monthlyRevenue[i-1][c], 0);
  return {
    month: row.month,
    revenue: total,
    growth: parseFloat(((total - prev) / prev * 100).toFixed(1))
  };
});

const summary = {
  totalRevenue: monthlyRevenue.reduce((s, row) =>
    s + CATEGORIES.reduce((cs, c) => cs + row[c], 0), 0),
  totalOrders: 512487,
  topCategory: "Electronics",
  topCategoryRevenue: 599000,
};

module.exports = { monthlyRevenue, topCustomers, categoryTotals, momGrowth, summary, CATEGORIES };
