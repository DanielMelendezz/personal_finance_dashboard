import { useEffect, useState } from "react";
import SpendingDoughnut from "./components/SpendingDoughnut";
import MonthlyBarChart from "./components/MonthlyBarChart";
import TransactionTable from "./components/TransactionTable";
import StatCard from "./components/StatCard";

const API = "http://localhost:5000";

function App() {
  const [user, setUser]               = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories]   = useState([]);
  const [monthly, setMonthly]         = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [userRes, txRes, catRes, monthRes] = await Promise.all([
          fetch(`${API}/api/user`),
          fetch(`${API}/api/transactions`),
          fetch(`${API}/api/summary/categories`),
          fetch(`${API}/api/summary/monthly`),
        ]);

        if (!userRes.ok || !txRes.ok || !catRes.ok || !monthRes.ok) {
          throw new Error("One or more API requests failed");
        }

        const [userData, txData, catData, monthData] = await Promise.all([
          userRes.json(),
          txRes.json(),
          catRes.json(),
          monthRes.json(),
        ]);

        setUser(userData);
        setTransactions(txData);
        setCategories(catData);
        setMonthly(monthData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  const totalSpend = transactions.reduce((sum, tx) => sum + tx.amount, 0);
  const latestMonth = monthly[monthly.length - 1];
  const topCategory = [...categories].sort((a, b) => b.total - a.total)[0];
  const txThisMonth = transactions.filter((tx) =>
    tx.date.startsWith("2025-01")
  ).length;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-400 text-sm">Loading dashboard…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <div className="bg-red-950 border border-red-800 rounded-2xl p-8 max-w-md text-center">
          <div className="text-4xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-red-300 mb-2">
            Failed to connect to API
          </h2>
          <p className="text-red-400 text-sm mb-4">{error}</p>
          <p className="text-gray-500 text-xs">
            Make sure the backend is running:{" "}
            <code className="text-indigo-400">cd backend &amp;&amp; npm start</code>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Top Nav */}
      <header className="border-b border-gray-800 bg-gray-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">
              F
            </div>
            <span className="font-semibold text-white text-lg">FinanceIQ</span>
          </div>
          {user && (
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-400 hidden sm:block">
                {user.email}
              </span>
              <div className="w-9 h-9 rounded-full bg-indigo-700 flex items-center justify-center text-sm font-bold text-white">
                {user.avatar}
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Page title */}
        <div>
          <h1 className="text-2xl font-bold text-white">
            Welcome back, {user?.name?.split(" ")[0]} 👋
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Here's your financial overview — Oct 2024 through Jan 2025
          </p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Spent"
            value={`$${totalSpend.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            sub="Across all 4 months"
            icon="💸"
            accent="indigo"
          />
          <StatCard
            label="This Month"
            value={`$${latestMonth?.total.toLocaleString("en-US", { minimumFractionDigits: 2 }) ?? "—"}`}
            sub={latestMonth?.month ?? ""}
            icon="📅"
            accent="cyan"
          />
          <StatCard
            label="Top Category"
            value={topCategory?.category ?? "—"}
            sub={`$${topCategory?.total.toLocaleString("en-US", { minimumFractionDigits: 2 }) ?? "—"} total`}
            icon="🏆"
            accent="amber"
          />
          <StatCard
            label="Transactions"
            value={txThisMonth}
            sub="In January 2025"
            icon="🔁"
            accent="green"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <h2 className="text-base font-semibold text-white mb-1">
              Spending by Category
            </h2>
            <p className="text-xs text-gray-400 mb-6">All time breakdown</p>
            <SpendingDoughnut data={categories} />
          </div>

          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <h2 className="text-base font-semibold text-white mb-1">
              Monthly Spending
            </h2>
            <p className="text-xs text-gray-400 mb-6">Oct 2024 – Jan 2025</p>
            <MonthlyBarChart data={monthly} />
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-semibold text-white">
                Recent Transactions
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">
                Latest 10 transactions
              </p>
            </div>
            <span className="text-xs bg-indigo-900/60 text-indigo-300 border border-indigo-700/50 px-3 py-1 rounded-full">
              {transactions.length} total
            </span>
          </div>
          <TransactionTable transactions={transactions} />
        </div>
      </main>

      <footer className="text-center py-6 text-gray-600 text-xs border-t border-gray-800 mt-4">
        FinanceIQ — Mock data only · No real financial data used
      </footer>
    </div>
  );
}

export default App;
