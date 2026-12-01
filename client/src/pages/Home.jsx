import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const STATS = [
  { label: "Active Emergencies", value: 12, color: "text-danger-500" },
  { label: "Rescue Teams Deployed", value: 8, color: "text-brand-600" },
  { label: "People Safe", value: 24, color: "text-success-500" },
];

export default function Home() {
  const { user } = useAuth();
  const firstName = user.fullName.split(" ")[0];

  return (
    <div>
      <h2 className="text-2xl font-bold">Hello, {firstName}!</h2>
      <p className="text-slate-500 mb-6">
        Stay informed. Stay prepared. ({user.role.replace("_", " ")})
      </p>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        {STATS.map((s) => (
          <div key={s.label} className="rounded-xl bg-white p-5 shadow-sm">
            <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-sm text-slate-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-gradient-to-r from-navy-900 to-navy-800 text-white p-8">
        <h3 className="text-2xl font-bold">Stronger Together</h3>
        <p className="text-blue-100 mt-1 mb-4">In times of disaster, every second counts.</p>
        <Link to="/report" className="inline-block rounded-lg bg-brand-600 hover:bg-brand-500 px-5 py-2.5 font-medium">
          Report Emergency
        </Link>
      </div>
    </div>
  );
}