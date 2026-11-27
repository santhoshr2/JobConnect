import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { BriefcaseBusiness, Mail, Lock } from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        },
      );

      const { token, user } = response.data;

      localStorage.setItem("jobconnect_token", token);
      localStorage.setItem("jobconnect_user", JSON.stringify(user));
      window.dispatchEvent(new Event("auth-change"));

      alert("Login successful!");

      navigate("/");
    } catch (error) {
      setError(
        error.response?.data?.message || "Login failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-5 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-6 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white">
            <BriefcaseBusiness size={32} />
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-slate-900">
            Welcome Back!
          </h1>

          <p className="mt-2 text-slate-500">
            Login to your JobConnect account
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div className="mb-5">
            <label className="mb-2 block font-semibold text-slate-700">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 py-3">
              <Mail className="text-blue-600" size={20} />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full outline-none"
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="mb-2 block font-semibold text-slate-700">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 py-3">
              <Lock className="text-blue-600" size={20} />

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full outline-none"
                required
              />
            </div>
          </div>

          <div className="mb-6 text-right">
            <Link
              to="/forgot-password"
              className="text-sm font-semibold text-blue-600 hover:text-blue-800 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 py-4 font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-slate-600">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-bold text-blue-600 hover:underline"
          >
            Register
          </Link>
        </p>

        <Link
          to="/"
          className="mt-5 block text-center text-sm font-semibold text-slate-500 hover:text-blue-600"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Login;
