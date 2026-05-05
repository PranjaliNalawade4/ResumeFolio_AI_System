import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../ThemeProvider";
import { Plus, Trash2, Code, ChevronDown } from "lucide-react";
import Input from "../../Input";

export default function Skills({ data, updateData }) {
  const { darkMode } = useTheme();
  const [skills, setSkills] = useState([]);
  const [openCategoryMenus, setOpenCategoryMenus] = useState({});

  // ✅ Skill Categories
  const categories = ["Frontend", "Backend", "DevOps", "Database", "Other"];

  // ✅ Load initial data ONCE
  useEffect(() => {
    if (data && Array.isArray(data) && data.length > 0) {
      setSkills(data);
    } else {
      const initial = [
        { id: Date.now(), name: "", category: "Frontend", level: "" },
      ];
      setSkills(initial);
      updateData(initial);
    }
  }, []);

  // ✅ Common update function
  const updateState = (updated) => {
    setSkills(updated);
    updateData(updated);
  };

  // ✅ Add skill
  const addSkill = () => {
    const updated = [
      ...skills,
      { id: Date.now(), name: "", category: "Frontend", level: "" },
    ];
    updateState(updated);
  };

  // ✅ Update skill
  const updateSkill = (id, field, value) => {
    const updated = skills.map((s) =>
      s.id === id ? { ...s, [field]: value } : s
    );
    updateState(updated);
  };

  // ✅ Remove skill
  const removeSkill = (id) => {
    let updated = skills.filter((s) => s.id !== id);

    // ✅ Always keep at least one form
    if (updated.length === 0) {
      updated = [
        { id: Date.now(), name: "", category: "Frontend", level: "" },
      ];
    }

    updateState(updated);
  };

  // ✅ Toggle category menu
  const toggleCategoryMenu = (skillId) => {
    setOpenCategoryMenus(prev => ({
      ...prev,
      [skillId]: !prev[skillId]
    }));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="max-w-4xl mx-auto space-y-8"
    >
      {/* Header Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} 
        animate={{ opacity: 1, scale: 1 }}
        className={`p-8 rounded-3xl shadow-2xl border relative overflow-hidden ${
          darkMode 
            ? 'bg-gradient-to-br from-slate-900/95 to-slate-800/95 border-slate-700/50 shadow-slate-900/50' 
            : 'bg-gradient-to-br from-white to-gray-50 border-gray-200/50 shadow-lg'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/5 via-transparent to-purple-400/5" />
        <div className="relative z-10">
          <h2 className={`text-3xl font-bold mb-2 flex items-center gap-3 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            <Code className="w-8 h-8" />
            Technical Skills
          </h2>
          <p className={`text-lg ${
            darkMode ? 'text-slate-400' : 'text-gray-600'
          }`}>
            Showcase your expertise with categories and proficiency levels
          </p>
        </div>
      </motion.div>

      {/* Skills Forms */}
      <div className="space-y-6">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-8 rounded-3xl shadow-xl border transition-all hover:shadow-2xl group ${
              darkMode 
                ? 'bg-gradient-to-br from-slate-800/80 to-slate-700/80 border-slate-600/50 hover:border-slate-500/70 hover:shadow-slate-800/50' 
                : 'bg-gradient-to-br from-white/90 to-gray-50/90 border-gray-200/50 hover:border-gray-300/70 hover:shadow-gray-300/40'
            }`}
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className={`text-2xl font-bold ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Skill #{index + 1}
              </h3>
              {skills.length > 1 && (
                <motion.button
                  whileHover={{ scale: 0.95, rotate: -5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => removeSkill(skill.id)}
                  className="p-3 rounded-2xl bg-red-500/90 hover:bg-red-600/90 text-white shadow-lg hover:shadow-red-500/25 transition-all group-hover:scale-105"
                >
                  <Trash2 className="w-5 h-5" />
                </motion.button>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Skill Name */}
              <div>
                <label className={`block mb-2 text-sm font-semibold uppercase tracking-wide ${
                  darkMode ? 'text-slate-400' : 'text-gray-600'
                }`}>
                  Skill Name
                </label>
                <Input
                  placeholder="React, Node.js, Docker, PostgreSQL, etc."
                  value={skill.name}
                  onChange={(e) =>
                    updateSkill(skill.id, "name", e.target.value)
                  }
                  className="!font-semibold"
                />
              </div>

              {/* Category Dropdown */}
              <div>
                <label className={`block mb-2 text-sm font-semibold uppercase tracking-wide ${
                  darkMode ? 'text-slate-400' : 'text-gray-600'
                }`}>
                  Category
                </label>
                <div className="relative">
                  {/* Selected Value Button */}
                  <motion.button
                    onClick={() => toggleCategoryMenu(skill.id)}
                    className={`w-full p-4 rounded-2xl border-2 text-left font-semibold text-lg flex items-center justify-between transition-all focus:outline-none focus:ring-4 ${
                      darkMode
                        ? 'bg-slate-800/50 border-slate-600/50 text-white hover:border-slate-500/70 focus:border-emerald-400/70 focus:ring-emerald-400/30 hover:shadow-emerald-500/20 shadow-lg'
                        : 'bg-white/70 border-gray-200/50 text-gray-900 hover:border-emerald-400/50 focus:border-emerald-400 focus:ring-emerald-300/40 hover:shadow-emerald-200/50 shadow-lg'
                    }`}
                  >
                    <span>{skill.category || "Select category"}</span>
                    <ChevronDown className={`w-5 h-5 transition-transform ${openCategoryMenus[skill.id] ? 'rotate-180' : ''}`} />
                  </motion.button>

                  {/* Dropdown Menu */}
                  {openCategoryMenus[skill.id] && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      className={`absolute w-full mt-2 rounded-2xl border-2 shadow-2xl z-20 overflow-hidden ${
                        darkMode
                          ? 'bg-slate-800/95 border-slate-600/50 backdrop-blur-xl shadow-slate-900/50'
                          : 'bg-white/95 border-gray-200/50 backdrop-blur-xl shadow-lg'
                      }`}
                    >
                      {categories.map((category) => (
                        <motion.button
                          key={category}
                          onClick={() => {
                            updateSkill(skill.id, "category", category);
                            setOpenCategoryMenus(prev => ({ ...prev, [skill.id]: false }));
                          }}
                          className={`w-full p-4 text-left hover:bg-opacity-100 transition-all first:rounded-t-2xl last:rounded-b-2xl ${
                            darkMode
                              ? 'text-slate-200 hover:bg-slate-700/50'
                              : 'text-gray-800 hover:bg-gray-100/80'
                          }`}
                          whileHover={{ x: 4 }}
                        >
                          {category}
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Proficiency Level */}
              <div className="md:col-span-2">
                <label className={`block mb-2 text-sm font-semibold uppercase tracking-wide ${
                  darkMode ? 'text-slate-400' : 'text-gray-600'
                }`}>
                  Proficiency Level
                </label>
                <Input
                  placeholder="Beginner / Intermediate / Advanced / Expert"
                  value={skill.level}
                  onChange={(e) =>
                    updateSkill(skill.id, "level", e.target.value)
                  }
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Button Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} 
        animate={{ opacity: 1, scale: 1 }}
      >
        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={addSkill}
          className="group flex items-center justify-center gap-3 w-full p-8 rounded-3xl font-bold text-lg bg-gradient-to-r from-emerald-500/90 via-emerald-600/90 to-blue-600/90 hover:from-emerald-600 hover:via-emerald-700 hover:to-blue-700 text-white shadow-2xl hover:shadow-emerald-500/40 transition-all border-2 border-transparent hover:border-emerald-400/50"
        >
          <Plus className="w-6 h-6 group-hover:rotate-12 transition-transform" />
          Add Another Skill
        </motion.button>
      </motion.div>
    </motion.div>
  );
}