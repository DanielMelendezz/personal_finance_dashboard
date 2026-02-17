const CATEGORY_BADGE = {
  Food:          "bg-indigo-900 text-indigo-300",
  Transport:     "bg-cyan-900 text-cyan-300",
  Rent:          "bg-amber-900 text-amber-300",
  Entertainment: "bg-pink-900 text-pink-300",
  Shopping:      "bg-emerald-900 text-emerald-300",
  Health:        "bg-red-900 text-red-300",
};

export default function TransactionTable({ transactions }) {
  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 10);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-400 border-b border-gray-800">
            <th className="pb-3 font-medium">Date</th>
            <th className="pb-3 font-medium">Merchant</th>
            <th className="pb-3 font-medium">Category</th>
            <th className="pb-3 font-medium text-right">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-800">
          {recent.map((tx) => (
            <tr key={tx.id} className="hover:bg-gray-800/40 transition-colors">
              <td className="py-3 text-gray-400">
                {new Date(tx.date + "T00:00:00").toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </td>
              <td className="py-3 text-gray-100 font-medium">{tx.merchant}</td>
              <td className="py-3">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    CATEGORY_BADGE[tx.category] || "bg-gray-800 text-gray-300"
                  }`}
                >
                  {tx.category}
                </span>
              </td>
              <td className="py-3 text-right font-semibold text-gray-100">
                −${tx.amount.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
