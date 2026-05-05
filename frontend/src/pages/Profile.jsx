import React, { useEffect, useState } from "react";
import { getCurrentUser } from "../api/userApi";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  User, 
  Mail, 
  Lock, 
  FileText, 
  Briefcase,
  ArrowLeft 
} from "lucide-react";
import { useTheme } from "../ThemeProvider";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { darkMode } = useTheme();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getCurrentUser();
        setUser(data);
      } catch (err) {
        setError("Failed to load profile");
        if(err.response?.status===401)
        {localStorage.clear();
            navigate("/login");
        }
      }
    };

    fetchUser();
  },[navigate]); 

  if (error) {
    return (
      <div className={`flex justify-center items-center min-h-screen ${darkMode ? 'text-red-400' : 'text-red-500'}`}>
        {error}
      </div>
    );
  }

  if (!user) {
    return (
      <div className={`flex justify-center items-center min-h-screen ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
        Loading Profile...
      </div>
    );
  }

  const initial = user.username.charAt(0).toUpperCase();

  return (
    <div className={`min-h-screen p-8 ${darkMode ? 'bg-gradient-to-br from-slate-900/95 via-gray-900/90 to-slate-900/95' : 'bg-gradient-to-br from-gray-50 via-white to-gray-50'}`}>
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <motion.div 
          className="flex justify-between items-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-6">
            <motion.div 
              className="w-24 h-24 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-3xl font-black shadow-2xl border-4 border-white/20"
              whileHover={{ scale: 1.05 }}
            >
              {initial}
            </motion.div>

            <div>
              <h1 className={`text-4xl font-black ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {user.username}
              </h1>
              <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {user.email}
              </p>
            </div>
          </div>

          <motion.button
            onClick={() => navigate("/dashboard")}
            className={`flex items-center gap-2 p-3 rounded-2xl ${darkMode ? 'bg-slate-800/50 border border-white/20 text-gray-300 hover:bg-slate-700/50' : 'bg-white/50 border border-gray-200/50 text-gray-700 hover:bg-white hover:border-gray-300'} transition-all duration-200`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="w-5 h-5" />
            Dashboard
          </motion.button>
        </motion.div>

        {/* Info Card */}
        <motion.div
          className={`backdrop-blur-xl p-8 rounded-2xl shadow-2xl border mb-10 transition-all duration-300 ${
            darkMode 
              ? 'bg-white/10 border-white/20 hover:bg-white/15 hover:shadow-3xl hover:border-white/30' 
              : 'bg-white/80 border-gray-200/50 hover:shadow-2xl hover:border-gray-300'
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${darkMode ? 'bg-indigo-500/20' : 'bg-indigo-500/10'}`}>
              <User className={`w-5 h-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
            </div>
            <h2 className={`text-2xl font-black ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Account Information
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <p className={`text-sm font-medium uppercase tracking-wide ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                Username
              </p>
              <p className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {user.username}
              </p>
            </div>

            <div className="space-y-2">
              <p className={`text-sm font-medium uppercase tracking-wide ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                Email
              </p>
              <p className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {user.email}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <motion.button
            onClick={() => navigate("/change-password")}
            className={`group relative overflow-hidden rounded-2xl p-8 shadow-xl border backdrop-blur-xl transition-all duration-300 ${
              darkMode 
                ? 'bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-400/30 hover:from-purple-500/20 hover:shadow-2xl hover:border-purple-400/50 hover:-translate-y-2' 
                : 'bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200/50 hover:shadow-2xl hover:border-purple-300 hover:-translate-y-2'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="relative z-10 flex flex-col items-center gap-3 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-500 to-purple-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                <Lock className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className={`font-black text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>Change Password</h3>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Update your security</p>
              </div>
            </div>
            <div className={`absolute inset-0 bg-gradient-to-t from-purple-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${darkMode ? 'from-purple-400/20' : ''}`} />
          </motion.button>

          <motion.button
            onClick={() => navigate("/resume-builder")}
            className={`group relative overflow-hidden rounded-2xl p-8 shadow-xl border backdrop-blur-xl transition-all duration-300 ${
              darkMode 
                ? 'bg-gradient-to-br from-indigo-500/10 to-indigo-600/10 border-indigo-400/30 hover:from-indigo-500/20 hover:shadow-2xl hover:border-indigo-400/50 hover:-translate-y-2' 
                : 'bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200/50 hover:shadow-2xl hover:border-indigo-300 hover:-translate-y-2'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="relative z-10 flex flex-col items-center gap-3 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                <FileText className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className={`font-black text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>Build Resume</h3>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Create professional CV</p>
              </div>
            </div>
            <div className={`absolute inset-0 bg-gradient-to-t from-indigo-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${darkMode ? 'from-indigo-400/20' : ''}`} />
          </motion.button>

          <motion.button
            onClick={() => navigate("/portfolio/templates")}
            className={`group relative overflow-hidden rounded-2xl p-8 shadow-xl border backdrop-blur-xl transition-all duration-300 ${
              darkMode 
                ? 'bg-gradient-to-br from-pink-500/10 to-rose-600/10 border-pink-400/30 hover:from-pink-500/20 hover:shadow-2xl hover:border-pink-400/50 hover:-translate-y-2' 
                : 'bg-gradient-to-br from-pink-50 to-rose-100 border-pink-200/50 hover:shadow-2xl hover:border-pink-300 hover:-translate-y-2'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="relative z-10 flex flex-col items-center gap-3 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                <Briefcase className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className={`font-black text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>Build Portfolio</h3>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Showcase your work</p>
              </div>
            </div>
            <div className={`absolute inset-0 bg-gradient-to-t from-pink-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${darkMode ? 'from-pink-400/20' : ''}`} />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default Profile;