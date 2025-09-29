import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";
import { miniCMSFetch } from "@/utils";
import type { User } from "@/providers/auth-context";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const { login } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await miniCMSFetch.post<{
        payload: {
          data: {
            access_token: string;
            user: User;
          };
        };
      }>("/auth/login", {
        email: form.email,
        password: form.password,
      });

      setSuccess("Login successful!");
      localStorage.setItem("token", res.payload.data.access_token || "token");
      login(res.payload.data.user, res?.payload?.data?.access_token || "token");
      setTimeout(() => navigate("/"), 1500);
    } catch (err: unknown) {
      console.error(err);
      if (err instanceof axios.AxiosError)
        setError(err.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fffbf9] px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
        <h2 className="text-3xl font-bold text-center text-[#232528] mb-2">
          Welcome <span className="text-[#e82c3a]">Back</span>
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Sign in to continue exploring.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email Address"
              className="border border-gray-300 bg-white p-4 w-full rounded-full focus:outline-none focus:ring-2 focus:ring-[#e82c3a] placeholder:text-gray-400"
            />
          </div>

          <div>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              className="border border-gray-300 bg-white p-4 w-full rounded-full focus:outline-none focus:ring-2 focus:ring-[#e82c3a] placeholder:text-gray-400"
            />
          </div>

          {error && <p className="text-red-500 text-center text-sm">{error}</p>}
          {success && (
            <p className="text-green-600 text-center text-sm">{success}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-full text-white font-medium transition ${
              loading
                ? "bg-[#e82c3a]/70 cursor-not-allowed"
                : "bg-[#e82c3a] hover:bg-[#e82c3a]/90"
            }`}
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6 text-sm">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-[#e82c3a] font-medium hover:underline cursor-pointer"
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
