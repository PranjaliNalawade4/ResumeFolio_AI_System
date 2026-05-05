import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Key, 
  Sun, 
  Moon, 
  LogOut, 
  UserCog 
} from "lucide-react";
import { useTheme } from "../ThemeProvider";

export default function Settings() {
  const navigate = useNavigate();
  const { darkMode, toggleTheme } = useTheme();

  const logout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.clear();
      navigate("/login");
    }
  };

  const settings = [
    {
      title: "Change Password",
      subtitle: "Update your account password",
      icon: Key,
      onClick: () => navigate("/change-password"),
    },
    {
      title: "Theme Preference",
      subtitle: darkMode ? "Switch to Light Mode" : "Switch to Dark Mode",
      icon: darkMode ? Sun : Moon,
      onClick: toggleTheme,
    },
    {
      title: "Account Settings",
      subtitle: "Manage profile and preferences",
      icon: UserCog,
      onClick: () => navigate("/profile"),
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`min-h-screen p-6 md:p-8 ${
        darkMode 
          ? 'bg-gradient-to-br from-slate-900/95 via-indigo-900/60 to-slate-900/95' 
          : 'bg-gradient-to-br from-gray-50 via-white to-gray-50'
      }`}
    >
      <div className="max-w-lg mx-auto">
        
        {/* Header - Smaller */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h1 className={`text-3xl md:text-4xl font-bold mb-3 ${
            darkMode 
              ? 'bg-gradient-to-r from-indigo-300 via-white to-purple-200 bg-clip-text text-transparent' 
              : 'text-gray-900'
          }`}>
            Settings
          </h1>
          <p className={`text-lg ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Manage your preferences
          </p>
        </motion.div>

        {/* Settings Cards - Medium Size */}
        <div className="space-y-3 mb-10">
          {settings.map((setting, index) => (
            <motion.div
              key={setting.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <motion.button
                onClick={setting.onClick}
                className={`group w-full p-6 rounded-2xl backdrop-blur-xl border transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 overflow-hidden relative ${
                  darkMode 
                    ? 'bg-slate-800/70 hover:bg-slate-700/70 border-white/20 hover:border-white/30' 
                    : 'bg-white hover:bg-gray-50 border-gray-200 hover:border-indigo-300/50 shadow-md hover:shadow-lg'
                }`}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex items-center gap-4">
                  {/* Smaller Icon */}
                  <div className={`p-3 rounded-xl flex-shrink-0 shadow-md transition-all group-hover:scale-105 ${
                    darkMode 
                      ? 'bg-gradient-to-r from-indigo-600/70 to-purple-600/70 shadow-indigo-500/20' 
                      : 'bg-gradient-to-r from-indigo-500/80 to-purple-500/80 shadow-indigo-400/30'
                  }`}>
                    <setting.icon className="w-5 h-5 text-white drop-shadow-md" />
                  </div>

                  {/* Compact Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-semibold text-lg mb-1 ${
                      darkMode 
                        ? 'text-white group-hover:text-indigo-100' 
                        : 'text-gray-900 group-hover:text-indigo-700'
                    }`}>
                      {setting.title}
                    </h3>
                    <p className={`text-sm leading-tight ${
                      darkMode 
                        ? 'text-gray-300 group-hover:text-gray-200' 
                        : 'text-gray-600 group-hover:text-gray-700'
                    }`}>
                      {setting.subtitle}
                    </p>
                  </div>

                  {/* Subtle Arrow */}
                  <motion.div
                    className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                      darkMode 
                        ? 'text-indigo-400 group-hover:text-white' 
                        : 'text-indigo-500 group-hover:text-indigo-600'
                    }`}
                    initial={{ rotate: 0 }}
                    whileHover={{ rotate: 45 }}
                  >
                    →
                  </motion.div>
                </div>
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Logout - Medium Size */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <motion.button
            onClick={logout}
            className={`w-full p-6 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all border group backdrop-blur-xl relative ${
              darkMode 
                ? 'bg-gradient-to-r from-rose-600/80 to-red-600/80 border-rose-500/40 hover:border-rose-400/60 hover:shadow-rose-400/20' 
                : 'bg-gradient-to-r from-rose-500/90 to-red-500/90 border-rose-400/50 hover:border-rose-500/60 hover:shadow-rose-300/20 shadow-lg'
            }`}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-xl shadow-lg shadow-rose-500/30 border border-white/20 ${
                darkMode ? 'bg-white/20' : 'bg-white/30'
              }`}>
                <LogOut className="w-5 h-5 text-white drop-shadow-md" />
              </div>
              <div>
                <h3 className={`font-bold text-lg ${
                  darkMode ? 'text-white' : 'text-white'
                }`}>
                  Sign Out
                </h3>
                <p className={`text-sm ${
                  darkMode ? 'text-red-100/90' : 'text-red-50/90'
                }`}>
                  Log out of account
                </p>
              </div>
            </div>
          </motion.button>
        </motion.div>

        {/* Back Button - Compact */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <motion.button
            onClick={() => navigate("/dashboard")}
            className={`w-full p-4 rounded-2xl font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 border backdrop-blur-xl flex items-center justify-center gap-2 ${
              darkMode 
                ? 'bg-slate-800/70 hover:bg-slate-700/70 text-gray-200 hover:text-white border-white/20 hover:border-white/30' 
                : 'bg-white hover:bg-gray-50 text-gray-800 hover:text-gray-900 border-gray-200 hover:border-indigo-300/50 shadow-md'
            }`}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            ← Dashboard
          </motion.button>
        </motion.div>

      </div>
    </motion.div>
  );
}