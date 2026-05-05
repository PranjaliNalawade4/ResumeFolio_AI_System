import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/authApi";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Register() {
  const navigate = useNavigate();

  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // ✅ Validation
  const validate = () => {
    let err = {};

    if (!formData.username.trim()) {
      err.username = "Username is required";
    }

    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      err.email = "Enter a valid email";
    }

    if (formData.password.length < 8) {
      err.password = "Password must be at least 8 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      err.confirmPassword = "Passwords do not match";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // ✅ Handle Input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      general: "",
    }));
  };

  // ✅ Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setLoading(true);

      const data = await registerUser({
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });

      console.log("REGISTER SUCCESS:", data);

      setSuccess("Registration Successful ✅");

      setFormData({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      console.error("REGISTER ERROR:", err);

      const apiError = err.response?.data || {};

      setErrors({
        general:
          apiError.username?.[0] ||
          apiError.email?.[0] ||
          apiError.password?.[0] ||
          "Registration failed ❌",
      });

      setSuccess("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen flex items-center justify-center bg-black px-4"
    >
      <div className="w-full max-w-md p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-lg">

        <h2 className="text-3xl text-white text-center mb-6 font-semibold">
          Create Account
        </h2>

        {/* General Error */}
        {errors.general && (
          <p className="text-red-400 text-center mb-3">
            {errors.general}
          </p>
        )}

        {/* Success */}
        {success && (
          <p className="text-green-400 text-center mb-3">
            {success}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Username */}
          <div>
            <label className="block text-gray-300 text-sm mb-1">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              placeholder="Enter username"
              onChange={handleChange}
              className="w-full p-2 rounded bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              autoComplete="username"
            />
            <p className="text-red-400 text-sm">{errors.username}</p>
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-300 text-sm mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              placeholder="Enter email"
              onChange={handleChange}
              className="w-full p-2 rounded bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              autoComplete="email"
            />
            <p className="text-red-400 text-sm">{errors.email}</p>
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-300 text-sm mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                placeholder="Enter password"
                onChange={handleChange}
                className="w-full p-2 rounded bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                autoComplete="new-password"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 cursor-pointer text-gray-400 hover:text-white"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            <p className="text-red-400 text-sm">{errors.password}</p>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-gray-300 text-sm mb-1">
              Confirm Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              placeholder="Confirm password"
              onChange={handleChange}
              className="w-full p-2 rounded bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <p className="text-red-400 text-sm">
              {errors.confirmPassword}
            </p>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-purple-600 rounded hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium"
          >
            {loading ? "Registering..." : "Register"}
          </button>

        </form>

        <p className="text-gray-300 text-center mt-5 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-400 hover:underline">
            Login
          </Link>
        </p>

      </div>
    </motion.div>
  );
}