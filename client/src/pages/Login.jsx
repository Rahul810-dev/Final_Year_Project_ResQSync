import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import AuthShell, { inputCls } from "../components/AuthShell";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell title="Welcome Back" subtitle="Sign in to continue to ResQSync">
      <form onSubmit={submit} className="space-y-4">
        <input className={inputCls} type="email" placeholder="Email Address"
          value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className={inputCls} type="password" placeholder="Password"
          value={password} onChange={(e) => setPassword(e.target.value)} required />

        {error && <p className="text-sm text-danger-500">{error}</p>}

        <button disabled={busy}
          className="w-full rounded-lg bg-brand-600 hover:bg-brand-500 text-white py-3 font-medium disabled:opacity-60">
          {busy ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <p className="text-sm text-center mt-6 text-slate-600">
        Don't have an account?{" "}
        <Link to="/register" className="text-brand-600 font-medium">Sign Up</Link>
      </p>
    </AuthShell>
  );
}