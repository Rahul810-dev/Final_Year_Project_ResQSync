import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import AuthShell, { inputCls } from "../components/AuthShell";

const ROLES = [
  { value: "citizen", label: "Citizen" },
  { value: "rescue_team", label: "Rescue Team" },
];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "", email: "", password: "", confirm: "", role: "citizen",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) return setError("Passwords do not match");
    setBusy(true);
    try {
      const { confirm, ...payload } = form;
      await register(payload);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell title="Create Account" subtitle="Join ResQSync to help and be helped">
      <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1 mb-4">
        {ROLES.map((r) => (
          <button key={r.value} type="button"
            onClick={() => setForm({ ...form, role: r.value })}
            className={`rounded-md py-2 text-sm font-medium ${
              form.role === r.value ? "bg-white shadow text-brand-600" : "text-slate-500"
            }`}>
            {r.label}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="space-y-4">
        <input className={inputCls} placeholder="Full Name"
          value={form.fullName} onChange={set("fullName")} required />
        <input className={inputCls} type="email" placeholder="Email Address"
          value={form.email} onChange={set("email")} required />
        <input className={inputCls} type="password" placeholder="Password (min 8 characters)"
          value={form.password} onChange={set("password")} required />
        <input className={inputCls} type="password" placeholder="Confirm Password"
          value={form.confirm} onChange={set("confirm")} required />

        {error && <p className="text-sm text-danger-500">{error}</p>}

        <button disabled={busy}
          className="w-full rounded-lg bg-brand-600 hover:bg-brand-500 text-white py-3 font-medium disabled:opacity-60">
          {busy ? "Creating..." : "Create Account"}
        </button>
      </form>

      <p className="text-sm text-center mt-6 text-slate-600">
        Already have an account?{" "}
        <Link to="/login" className="text-brand-600 font-medium">Sign In</Link>
      </p>
    </AuthShell>
  );
}