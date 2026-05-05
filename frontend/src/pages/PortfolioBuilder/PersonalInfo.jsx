import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../ThemeProvider";
import { Plus, Trash2, Upload, Image, Mail, User } from "lucide-react";
import Input from "../../Input";

export default function PersonalInfo({ data, updateData }) {
  const { darkMode } = useTheme();
  const [info, setInfo] = useState({
    fullName: "",
    titles: [""],
    bio: "",
    email: "",
    profilePic: "",
  });

  // ✅ Load initial data ONCE
  useEffect(() => {
    if (data && typeof data === "object") {
      setInfo({
        fullName: data.fullName || "",
        titles: data.titles?.length ? data.titles : [""],
        bio: data.bio || "",
        email: data.email || "",
        // profilePic: data.profilePic || "",
      });
    }
  }, []);

  // ✅ Common updater
  const updateInfo = (updated) => {
    setInfo(updated);
    updateData(updated);
  };

  // ✅ Field change
  const handleChange = (field, value) => {
    updateInfo({
      ...info,
      [field]: value,
    });
  };

  // ✅ Title handlers
  const updateTitle = (index, value) => {
    const newTitles = [...info.titles];
    newTitles[index] = value;
    updateInfo({ ...info, titles: newTitles });
  };

  const addTitle = () => {
    updateInfo({
      ...info,
      titles: [...info.titles, ""],
    });
  };

  const removeTitle = (index) => {
    const newTitles = info.titles.filter((_, i) => i !== index);
    updateInfo({
      ...info,
      titles: newTitles.length ? newTitles : [""],
    });
  };

  // ✅ Image Upload
// const handleImageUpload = (e) => {
//   const file = e.target.files[0];
//   if (!file) return;

//   const reader = new FileReader();

//   reader.onloadend = () => {
//     const updated = {
//       ...info, // ✅ use info NOT data
//       profilePic: reader.result,
//     };

//     setInfo(updated);      // ✅ update UI instantly
//     updateData(updated);   // ✅ save to parent
//   };

//   reader.readAsDataURL(file);
// };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="max-w-4xl mx-auto space-y-8"
    >
      {/* Profile Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} 
        animate={{ opacity: 1, scale: 1 }}
        className={`p-8 rounded-3xl shadow-2xl border relative overflow-hidden ${
          darkMode 
            ? 'bg-gradient-to-br from-slate-900/95 to-slate-800/95 border-slate-700/50 shadow-slate-900/50' 
            : 'bg-gradient-to-br from-white to-gray-50 border-gray-200/50 shadow-lg'
        }`}
      >
        {/* Decorative gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/5 via-transparent to-blue-400/5" />
        
        <div className="relative z-10">
          <h2 className={`text-3xl font-bold mb-8 flex items-center gap-3 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            <User className="w-8 h-8" />
            Profile Details
          </h2>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            
            {/* Profile Image */}
            {/* <div className="flex flex-col items-center md:items-start space-y-4">
              <div className={`p-4 rounded-2xl border-2 transition-all cursor-pointer group hover:scale-105 ${
                darkMode 
                  ? 'bg-slate-800/50 border-slate-600/50 hover:border-emerald-400/70' 
                  : 'bg-white/70 border-gray-200/50 hover:border-emerald-400/70'
              }`}>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="profile-upload"
                />
                <label htmlFor="profile-upload" className="cursor-pointer flex flex-col items-center gap-3">
                  <div className={`w-28 h-28 rounded-full border-4 p-2 flex items-center justify-center shadow-2xl transition-all group-hover:shadow-emerald-500/30 ${
                    info.profilePic 
                      ? 'border-emerald-400/70 bg-gradient-to-br from-emerald-500/10 to-blue-500/10' 
                      : darkMode 
                        ? 'border-slate-600/50 bg-slate-800/70' 
                        : 'border-gray-300/50 bg-gray-100'
                  }`}>
                    {info.profilePic ? (
                      <img
                        src={info.profilePic}
                        alt="Profile"
                        className="w-full h-full object-cover rounded-full ring-2 ring-white/50"
                      />
                    ) : (
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        darkMode ? 'bg-slate-700 text-slate-400' : 'bg-gray-200 text-gray-500'
                      }`}>
                        <Image className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                  <span className={`text-sm font-medium transition-colors ${
                    darkMode ? 'text-slate-400 group-hover:text-emerald-400' : 'text-gray-600 group-hover:text-emerald-600'
                  }`}>
                    {info.profilePic ? "Change Photo" : "Add Photo"}
                  </span>
                </label>
              </div>
            </div> */}

            {/* Name & Email */}
            <div className="space-y-6">
              <div>
                <label className={`block mb-2 text-sm font-semibold uppercase tracking-wide ${
                  darkMode ? 'text-slate-400' : 'text-gray-600'
                }`}>
                  Full Name
                </label>
                <Input
                  placeholder="John Doe"
                  value={info.fullName}
                  onChange={(e) => handleChange("fullName", e.target.value)}
                  className="!text-xl !font-bold"
                />
              </div>

              <div>
                <label className={`block mb-2 text-sm font-semibold uppercase tracking-wide flex items-center gap-2 ${
                  darkMode ? 'text-slate-400' : 'text-gray-600'
                }`}>
                  <Mail className="w-4 h-4" />
                  Email
                </label>
                <Input
                  type="email"
                  placeholder="john@example.com"
                  value={info.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Titles Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }}
        className={`p-8 rounded-3xl shadow-2xl border ${
          darkMode 
            ? 'bg-gradient-to-br from-slate-900/95 to-slate-800/95 border-slate-700/50 shadow-slate-900/50' 
            : 'bg-gradient-to-br from-white to-gray-50 border-gray-200/50 shadow-lg'
        }`}
      >
        <h3 className={`text-2xl font-bold mb-8 flex items-center gap-2 ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Professional Titles
        </h3>
        
        <div className="space-y-4">
          {info.titles.map((title, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-end gap-3"
            >
              <Input
                placeholder={`e.g. Full Stack Developer, UI/UX Designer`}
                value={title}
                onChange={(e) => updateTitle(index, e.target.value)}
                className="!flex-1"
              />
              {info.titles.length > 1 && (
                <motion.button
                  whileHover={{ scale: 0.95, rotate: -5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => removeTitle(index)}
                  className="p-3 rounded-2xl bg-red-500/90 hover:bg-red-600/90 text-white shadow-lg hover:shadow-red-500/25 transition-all"
                >
                  <Trash2 className="w-5 h-5" />
                </motion.button>
              )}
            </motion.div>
          ))}
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={addTitle}
            className="group flex items-center justify-center gap-2 w-full p-4 rounded-2xl font-semibold bg-gradient-to-r from-emerald-500/90 to-blue-500/90 hover:from-emerald-600 hover:to-blue-600 text-white shadow-xl hover:shadow-emerald-500/30 transition-all"
          >
            <Plus className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Add Title
          </motion.button>
        </div>
      </motion.div>

      {/* Bio Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }}
        className={`p-8 rounded-3xl shadow-2xl border ${
          darkMode 
            ? 'bg-gradient-to-br from-slate-900/95 to-slate-800/95 border-slate-700/50 shadow-slate-900/50' 
            : 'bg-gradient-to-br from-white to-gray-50 border-gray-200/50 shadow-lg'
        }`}
      >
        <h3 className={`text-2xl font-bold mb-6 ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Short Bio
        </h3>
        
        <textarea
          value={info.bio}
          placeholder="Tell us about yourself in 2-3 sentences. Highlight your passion, experience, and what makes you unique..."
          onChange={(e) => handleChange("bio", e.target.value)}
          rows={5}
          className={`w-full p-6 rounded-2xl border-2 font-medium text-lg resize-vertical transition-all focus:outline-none focus:ring-4 min-h-[140px] ${
            darkMode
              ? 'bg-slate-800/50 border-slate-600/50 text-white placeholder-slate-400 hover:border-slate-500/70 focus:border-emerald-400/70 focus:ring-emerald-400/30 shadow-lg hover:shadow-emerald-500/20'
              : 'bg-white/70 border-gray-200/50 text-gray-900 placeholder-gray-500 hover:border-emerald-400/50 focus:border-emerald-400 focus:ring-emerald-300/40 shadow-lg hover:shadow-emerald-200/50'
          }`}
        />
      </motion.div>
    </motion.div>
  );
}