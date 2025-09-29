import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { miniCMSFetch } from "@/utils";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.password ||
      !form.password_confirmation
    ) {
      setError("Please fill in all fields.");
      return;
    }
    if (form.password !== form.password_confirmation) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      await miniCMSFetch.post("/users", {
        name: form.name,
        email: form.email,
        password: form.password,
        password_confirmation: form.password_confirmation,
      });
      setSuccess("Account created successfully!");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err: unknown) {
      console.error(err);
      if (err instanceof axios.AxiosError)
        setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fffbf9] px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
        <h2 className="text-3xl font-bold text-center text-[#232528] mb-2">
          Create <span className="text-[#e82c3a]">Account</span>
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Join us and explore amazing articles.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="border border-gray-300 bg-white p-4 w-full rounded-full focus:outline-none focus:ring-2 focus:ring-[#e82c3a] placeholder:text-gray-400"
            />
          </div>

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

          <div>
            <input
              type="password"
              name="password_confirmation"
              value={form.password_confirmation}
              onChange={handleChange}
              placeholder="Confirm Password"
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
            {loading ? "Registering..." : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6 text-sm">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-[#e82c3a] font-medium hover:underline cursor-pointer"
          >
            Log in
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;
