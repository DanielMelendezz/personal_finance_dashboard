<<<<<<< HEAD
# FinanceIQ — Full-Stack Financial Dashboard

A full-stack financial dashboard with mock data, built with **Node.js/Express** (backend) and **React + Tailwind CSS + Chart.js** (frontend).

## Project Structure

```
finance_dashboard/
├── backend/
│   ├── data/
│   │   └── mockData.js       # Hardcoded transactions & user
│   ├── server.js             # Express API server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── SpendingDoughnut.jsx   # Category doughnut chart
│   │   │   ├── MonthlyBarChart.jsx    # Monthly bar chart
│   │   │   ├── TransactionTable.jsx  # Recent transactions table
│   │   │   └── StatCard.jsx          # KPI stat cards
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css         # Tailwind directives
│   └── package.json
└── README.md
```

## API Endpoints

| Method | Endpoint                  | Description                        |
|--------|---------------------------|------------------------------------|
| GET    | `/api/user`               | Returns user profile object        |
| GET    | `/api/transactions`       | Returns all 40 mock transactions   |
| GET    | `/api/summary/categories` | Spending totals grouped by category|
| GET    | `/api/summary/monthly`    | Spending totals per month          |

## Running Locally

### 1. Start the Backend

```bash
cd backend
npm start
# API running at http://localhost:5000
```

### 2. Start the Frontend

Open a new terminal:

```bash
cd frontend
npm run dev
# App running at http://localhost:3000
```

Open your browser at **http://localhost:3000**

## Mock Data

- **40 transactions** spanning October 2024 – January 2025
- **6 categories**: Food, Transport, Rent, Entertainment, Shopping, Health
- No real API keys or credentials needed
=======
# personal_finance_dashboard
>>>>>>> 690c6613c2bed311961ab9a31fe1c912352370ec
