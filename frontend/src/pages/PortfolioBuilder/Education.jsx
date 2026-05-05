import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../ThemeProvider";
import { Plus, Trash2, GraduationCap } from "lucide-react";
import Input from "../../Input";

export default function Education({ data, updateData }) {
  const { darkMode } = useTheme();
  const [education, setEducation] = useState([]);

  // ✅ Load initial data ONCE
  useEffect(() => {
    if (data && Array.isArray(data) && data.length > 0) {
      setEducation(data);
    } else {
      // ✅ Always start with one empty form
      const initial = [
        {
          id: Date.now(),
          degree: "",
          institution: "",
          year: "",
          gpa: "",
        },
      ];
      setEducation(initial);
      updateData(initial);
    }
  }, []);

  // ✅ Common update function
  const updateState = (updated) => {
    setEducation(updated);
    updateData(updated);
  };

  // ✅ Add education
  const addEducation = () => {
    const updated = [
      ...education,
      {
        id: Date.now(),
        degree: "",
        institution: "",
        year: "",
        gpa: "",
      },
    ];
    updateState(updated);
  };

  // ✅ Update entry
  const updateEntry = (id, field, value) => {
    const updated = education.map((e) =>
      e.id === id ? { ...e, [field]: value } : e
    );
    updateState(updated);
  };

  // ✅ Remove entry
  const removeEntry = (id) => {
    let updated = education.filter((e) => e.id !== id);

    // ✅ Always keep at least one form
    if (updated.length === 0) {
      updated = [
        {
          id: Date.now(),
          degree: "",
          institution: "",
          year: "",
          gpa: "",
        },
      ];
    }

    updateState(updated);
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
            <GraduationCap className="w-8 h-8" />
            Education
          </h2>
          <p className={`text-lg ${
            darkMode ? 'text-slate-400' : 'text-gray-600'
          }`}>
            Add your academic qualifications
          </p>
        </div>
      </motion.div>

      {/* Education Forms */}
      <div className="space-y-6">
        {education.map((entry, index) => (
          <motion.div
            key={entry.id}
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
                Education #{index + 1}
              </h3>
              {education.length > 1 && (
                <motion.button
                  whileHover={{ scale: 0.95, rotate: -5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => removeEntry(entry.id)}
                  className="p-3 rounded-2xl bg-red-500/90 hover:bg-red-600/90 text-white shadow-lg hover:shadow-red-500/25 transition-all group-hover:scale-105"
                >
                  <Trash2 className="w-5 h-5" />
                </motion.button>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className={`block mb-2 text-sm font-semibold uppercase tracking-wide ${
                  darkMode ? 'text-slate-400' : 'text-gray-600'
                }`}>
                  Degree
                </label>
                <Input
                  placeholder="BCA, B.Tech, MSc, etc."
                  value={entry.degree}
                  onChange={(e) =>
                    updateEntry(entry.id, "degree", e.target.value)
                  }
                  className="!font-semibold"
                />
              </div>

              <div>
                <label className={`block mb-2 text-sm font-semibold uppercase tracking-wide ${
                  darkMode ? 'text-slate-400' : 'text-gray-600'
                }`}>
                  Institution
                </label>
                <Input
                  placeholder="University / College name"
                  value={entry.institution}
                  onChange={(e) =>
                    updateEntry(entry.id, "institution", e.target.value)
                  }
                />
              </div>

              <div>
                <label className={`block mb-2 text-sm font-semibold uppercase tracking-wide ${
                  darkMode ? 'text-slate-400' : 'text-gray-600'
                }`}>
                  Year
                </label>
                <Input
                  placeholder="2020–2024"
                  value={entry.year}
                  onChange={(e) =>
                    updateEntry(entry.id, "year", e.target.value)
                  }
                />
              </div>

              <div>
                <label className={`block mb-2 text-sm font-semibold uppercase tracking-wide ${
                  darkMode ? 'text-slate-400' : 'text-gray-600'
                }`}>
                  GPA / Percentage
                </label>
                <Input
                  placeholder="3.8/4.0 or 85%"
                  value={entry.gpa}
                  onChange={(e) =>
                    updateEntry(entry.id, "gpa", e.target.value)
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
          onClick={addEducation}
          className="group flex items-center justify-center gap-3 w-full p-8 rounded-3xl font-bold text-lg bg-gradient-to-r from-emerald-500/90 via-emerald-600/90 to-blue-600/90 hover:from-emerald-600 hover:via-emerald-700 hover:to-blue-700 text-white shadow-2xl hover:shadow-emerald-500/40 transition-all border-2 border-transparent hover:border-emerald-400/50"
        >
          <Plus className="w-6 h-6 group-hover:rotate-12 transition-transform" />
          Add Another Education
        </motion.button>
      </motion.div>
    </motion.div>
  );
}