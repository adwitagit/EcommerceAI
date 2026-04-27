import axios from "axios";

const BASE = process.env.REACT_APP_API_URL || "";

const api = axios.create({ baseURL: BASE });

export const fetchSummary = (categories = []) =>
  api.get("/api/summary", { params: categories.length ? { categories: categories.join(",") } : {} })
     .then(r => r.data);

export const fetchMonthly = (categories = []) =>
  api.get("/api/revenue/monthly", { params: categories.length ? { categories: categories.join(",") } : {} })
     .then(r => r.data);

export const fetchCategories = (filter = []) =>
  api.get("/api/revenue/categories", { params: filter.length ? { categories: filter.join(",") } : {} })
     .then(r => r.data);

export const fetchGrowth = () =>
  api.get("/api/revenue/growth").then(r => r.data);

export const fetchTopCustomers = (limit = 10) =>
  api.get("/api/customers/top", { params: { limit } }).then(r => r.data);

export const fetchScatter = () =>
  api.get("/api/customers/scatter").then(r => r.data);

export const fetchInsights = () =>
  api.get("/api/insights").then(r => r.data);

export const fetchAllCategories = () =>
  api.get("/api/categories").then(r => r.data);
