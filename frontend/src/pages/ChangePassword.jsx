import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Key, Lock, ArrowLeft, CheckCircle, AlertCircle } from "lucide-react";
import { useTheme } from "../ThemeProvider";
import API from "../api/useApi";

export default function ChangePassword() {
  const navigate = useNavigate();
  const { darkMode } = useTheme();
  const [form, setForm] = useState({
    old_password: "",
    new_password: "",
  });
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState({
    old: false,
    new: false
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const togglePassword = (type) => {
    setShowPassword(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMsg("");

    try {
      const res = await API.post("change-password/", form);
      setMsg(res.data.message || "Password updated successfully!");
      
      setTimeout(() => {
        navigate("/profile");
      }, 2000);

    } catch (err) {
      setError(err.response?.data?.error || "Error updating password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`min-h-screen flex items-center justify-center p-4 ${darkMode ? 'bg-gradient-to-br from-slate-900/95 via-purple-900/60 to-slate-900/95' : 'bg-gradient-to-br from-white/90 via-gray-50 to-white/90 backdrop-blur-xl'}`}
    >
      <div className={`w-full max-w-md ${darkMode ? 'shadow-2xl shadow-purple-500/25' : 'shadow-2xl shadow-gray-400/20'}`}>
        
        {/* Card */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`backdrop-blur-3xl rounded-3xl p-8 border shadow-2xl transition-all ${darkMode ? 'bg-gradient-to-br from-slate-900/95 via-purple-900/60 to-slate-900/95 border-white/20 shadow-purple-500/25 hover:shadow-purple-500/40' : 'bg-gradient-to-br from-white/95 via-gray-50/80 to-white/95 border-gray-200/50 shadow-gray-400/20 hover:shadow-gray-500/30'}`}
        >
          
          {/* Header */}
          <div className="flex items-center gap-3 mb-8">
            <div className={`p-3 rounded-2xl ${darkMode ? 'bg-purple-500/90 shadow-purple-500/40 border border-purple-400/50' : 'bg-purple-500/90 shadow-purple-400/40 border border-purple-300/50'}`}>
              <Key className="w-6 h-6 text-white drop-shadow-lg" />
            </div>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'bg-gradient-to-r from-white via-purple-100 to-indigo-200 bg-clip-text text-transparent drop-shadow-lg' : 'text-gray-900 drop-shadow-md'}`}>
                Change Password
              </h1>
              <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Update your account password securely
              </p>
            </div>
          </div>

          {/* Success/Error Messages */}
          {msg && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-2xl mb-6 flex items-center gap-3 ${darkMode ? 'bg-emerald-500/20 border border-emerald-400/40 shadow-emerald-500/25' : 'bg-emerald-500/10 border border-emerald-400/40 shadow-emerald-300/30'}`}
            >
              <CheckCircle className="w-6 h-6 text-emerald-400 flex-shrink-0" />
              <span className="font-medium text-emerald-300">{msg}</span>
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-2xl mb-6 flex items-center gap-3 ${darkMode ? 'bg-red-500/20 border border-red-400/40 shadow-red-500/25' : 'bg-red-500/10 border border-red-400/40 shadow-red-300/30'}`}
            >
              <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0" />
              <span className="font-medium text-red-300">{error}</span>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Old Password */}
            <div>
              <label className={`block text-sm font-medium mb-2 flex items-center gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                <Lock className="w-4 h-4" />
                Current Password
              </label>
              <div className="relative">
                <Input
                  type={showPassword.old ? "text" : "password"}
                  name="old_password"
                  placeholder="Enter your current password"
                  value={form.old_password}
                  onChange={handleChange}
                  darkMode={darkMode}
                />
                <button
                  type="button"
                  onClick={() => togglePassword('old')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-white/20 transition-colors"
                >
                  <svg className={`w-5 h-5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {showPassword.old ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L19 19" />
                    )}
                  </svg>
                </button>
              </div>
            </div>

            {/* New Password */}
            <div>
              <label className={`block text-sm font-medium mb-2 flex items-center gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                <Key className="w-4 h-4" />
                New Password
              </label>
              <div className="relative">
                <Input
                  type={showPassword.new ? "text" : "password"}
                  name="new_password"
                  placeholder="Enter your new password"
                  value={form.new_password}
                  onChange={handleChange}
                  darkMode={darkMode}
                />
                <button
                  type="button"
                  onClick={() => togglePassword('new')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-white/20 transition-colors"
                >
                  <svg className={`w-5 h-5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {showPassword.new ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L19 19" />
                    )}
                  </svg>
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={loading}
              className={`w-full py-4 px-6 rounded-2xl font-bold text-lg shadow-2xl border transition-all flex items-center justify-center gap-3 backdrop-blur-xl ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-3xl hover:-translate-y-1 hover:scale-[1.02]'}`}
              whileHover={!loading ? { scale: 1.02 } : {}}
              whileTap={!loading ? { scale: 0.98 } : {}}
            >
              {loading ? (
                <>
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Key className="w-5 h-5" />
                  Update Password
                </>
              )}
            </motion.button>
          </form>

          {/* Back Button */}
          <motion.button
            onClick={() => navigate(-1)}
            className={`w-full mt-6 p-3 rounded-2xl font-medium transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl border backdrop-blur-xl ${darkMode ? 'bg-slate-800/80 hover:bg-slate-700/80 text-gray-200 hover:text-white border-white/20 hover:shadow-purple-500/25' : 'bg-white/80 hover:bg-gray-50 text-gray-700 hover:text-gray-900 border-gray-200/50 hover:shadow-indigo-300/30'}`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};

// Reusable Input Component (matches your src/Input.jsx)
const Input = ({ type, name, placeholder, value, onChange, darkMode }) => (
  <input
    type={type}
    name={name}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    className={`w-full p-4 pr-12 rounded-2xl border-2 font-medium text-lg transition-all focus:outline-none focus:ring-4 min-h-[56px] ${
      darkMode
        ? 'bg-slate-800/50 border-slate-600/50 text-white placeholder-slate-400 hover:border-slate-500/70 focus:border-purple-400/70 focus:ring-purple-400/30 shadow-lg hover:shadow-purple-500/20'
        : 'bg-white/70 border-gray-200/50 text-gray-900 placeholder-gray-500 hover:border-purple-400/50 focus:border-purple-400 focus:ring-purple-300/40 shadow-lg hover:shadow-purple-200/50'
    }`}
  />
);