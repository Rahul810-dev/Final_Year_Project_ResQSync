import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const NAV = [
  { to: "/", label: "Home", end: true },
  { to: "/report", label: "Report Emergency" },
  { to: "/track", label: "Track Requests" },
  { to: "/shelters", label: "Shelters & Resources" },
  { to: "/notifications", label: "Notifications" },
  { to: "/profile", label: "Profile" },
];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-navy-900 text-white flex flex-col p-4">
        <h1 className="text-xl font-bold px-3 py-4">ResQSync</h1>
        <nav className="flex-1 space-y-1">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2.5 text-sm ${
                  isActive ? "bg-brand-600" : "text-blue-100 hover:bg-navy-800"
                }`
              }>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button onClick={() => { logout(); navigate("/login"); }}
          className="text-left rounded-lg px-3 py-2.5 text-sm text-blue-100 hover:bg-navy-800">
          Logout
        </button>
      </aside>

      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}