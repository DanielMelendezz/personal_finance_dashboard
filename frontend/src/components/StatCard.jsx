export default function StatCard({ label, value, sub, icon, accent }) {
  const accentMap = {
    indigo: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    cyan:   "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    amber:  "bg-amber-500/10 text-amber-400 border-amber-500/20",
    green:  "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  };

  return (
    <div className="bg-gray-900 rounded-2xl p-5 border border-gray-800 flex items-start gap-4">
      <div className={`p-2.5 rounded-xl border text-xl ${accentMap[accent] || accentMap.indigo}`}>
        {icon}
      </div>
      <div>
        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">{label}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
        {sub && <p className="text-xs text-gray-500 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}
