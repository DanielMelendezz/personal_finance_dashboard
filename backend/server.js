const express = require("express");
const cors = require("cors");
const { user, transactions } = require("./data/mockData");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// GET /api/user
app.get("/api/user", (req, res) => {
  res.json(user);
});

// GET /api/transactions
app.get("/api/transactions", (req, res) => {
  res.json(transactions);
});

// GET /api/summary — spending totals by category
app.get("/api/summary/categories", (req, res) => {
  const totals = transactions.reduce((acc, tx) => {
    acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
    return acc;
  }, {});

  const result = Object.entries(totals).map(([category, total]) => ({
    category,
    total: parseFloat(total.toFixed(2)),
  }));

  res.json(result);
});

// GET /api/summary/monthly — total spending per month
app.get("/api/summary/monthly", (req, res) => {
  const monthNames = {
    "2024-10": "October",
    "2024-11": "November",
    "2024-12": "December",
    "2025-01": "January",
  };

  const totals = transactions.reduce((acc, tx) => {
    const month = tx.date.slice(0, 7); // "YYYY-MM"
    acc[month] = (acc[month] || 0) + tx.amount;
    return acc;
  }, {});

  const result = Object.entries(totals)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, total]) => ({
      month: monthNames[month] || month,
      total: parseFloat(total.toFixed(2)),
    }));

  res.json(result);
});

app.listen(PORT, () => {
  console.log(`Finance Dashboard API running at http://localhost:${PORT}`);
  console.log(`  GET /api/user`);
  console.log(`  GET /api/transactions`);
  console.log(`  GET /api/summary/categories`);
  console.log(`  GET /api/summary/monthly`);
});
