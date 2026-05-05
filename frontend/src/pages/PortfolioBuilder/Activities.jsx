import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../ThemeProvider";
import { Plus, Trash2, X, Users, Calendar, Award } from "lucide-react";
import Input from "../../Input";

export default function Activities({ data, updateData }) {
  const { darkMode } = useTheme();
  const [activities, setActivities] = useState([]);

  // ✅ Load initial data
  useEffect(() => {
    if (data && Array.isArray(data) && data.length > 0) {
      const safeData = data.map((a) => ({
        ...a,
        skills: Array.isArray(a.skills) ? a.skills : [],
        skillInput: a.skillInput || "",
      }));

      setActivities(safeData);
    } else {
      const initial = [
        {
          id: Date.now(),
          name: "",
          organization: "",
          timeline: "",
          description: "",
          skills: [],
          skillInput: "",
        },
      ];
      setActivities(initial);
      updateData(initial);
    }
  }, []);

  // ✅ Common update
  const updateState = (updated) => {
    setActivities(updated);
    updateData(updated);
  };

  // ✅ Add activity
  const addActivity = () => {
    const updated = [
      ...activities,
      {
        id: Date.now(),
        name: "",
        organization: "",
        timeline: "",
        description: "",
        skills: [],
        skillInput: "",
      },
    ];
    updateState(updated);
  };

  // ✅ Update activity
  const updateActivity = (id, field, value) => {
    const updated = activities.map((a) =>
      a.id === id ? { ...a, [field]: value } : a
    );
    updateState(updated);
  };

  // ✅ Add skill (Enter)
  const addSkill = (id) => {
    const updated = activities.map((a) => {
      if (a.id === id && a.skillInput.trim()) {
        return {
          ...a,
          skills: [...a.skills, a.skillInput.trim()],
          skillInput: "",
        };
      }
      return a;
    });

    updateState(updated);
  };

  // ✅ Remove skill
  const removeSkill = (id, skill) => {
    const updated = activities.map((a) => {
      if (a.id === id) {
        return {
          ...a,
          skills: a.skills.filter((s) => s !== skill),
        };
      }
      return a;
    });

    updateState(updated);
  };

  // ✅ Remove activity
  const removeActivity = (id) => {
    let updated = activities.filter((a) => a.id !== id);

    if (updated.length === 0) {
      updated = [
        {
          id: Date.now(),
          name: "",
          organization: "",
          timeline: "",
          description: "",
          skills: [],
          skillInput: "",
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
            <Users className="w-8 h-8" />
            Extracurricular Activities
          </h2>
          <p className={`text-lg ${
            darkMode ? 'text-slate-400' : 'text-gray-600'
          }`}>
            Leadership roles, competitions, clubs, and volunteer work
          </p>
        </div>
      </motion.div>

      {/* Activities Forms */}
      <div className="space-y-6">
        {activities.map((activity, index) => (
          <motion.div
            key={activity.id}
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
                Activity #{index + 1}
              </h3>
              {activities.length > 1 && (
                <motion.button
                  whileHover={{ scale: 0.95, rotate: -5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => removeActivity(activity.id)}
                  className="p-3 rounded-2xl bg-red-500/90 hover:bg-red-600/90 text-white shadow-lg hover:shadow-red-500/25 transition-all group-hover:scale-105"
                >
                  <Trash2 className="w-5 h-5" />
                </motion.button>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Activity Name */}
              <div>
                <label className={`block mb-2 text-sm font-semibold uppercase tracking-wide flex items-center gap-2 ${
                  darkMode ? 'text-slate-400' : 'text-gray-600'
                }`}>
                  <Award className="w-4 h-4" />
                  Activity Name
                </label>
                <Input
                  placeholder="e.g. Google Developer Student Club Lead"
                  value={activity.name}
                  onChange={(e) =>
                    updateActivity(activity.id, "name", e.target.value)
                  }
                  className="!font-bold"
                />
              </div>

              {/* Organization */}
              <div>
                <label className={`block mb-2 text-sm font-semibold uppercase tracking-wide flex items-center gap-2 ${
                  darkMode ? 'text-slate-400' : 'text-gray-600'
                }`}>
                  <Users className="w-4 h-4" />
                  Organization
                </label>
                <Input
                  placeholder="e.g. Google DSC, IEEE Chapter"
                  value={activity.organization}
                  onChange={(e) =>
                    updateActivity(activity.id, "organization", e.target.value)
                  }
                />
              </div>

              {/* Timeline */}
              <div className="md:col-span-2">
                <label className={`block mb-2 text-sm font-semibold uppercase tracking-wide flex items-center gap-2 ${
                  darkMode ? 'text-slate-400' : 'text-gray-600'
                }`}>
                  <Calendar className="w-4 h-4" />
                  Timeline
                </label>
                <Input
                  placeholder="Jan 2023 - Mar 2024"
                  value={activity.timeline}
                  onChange={(e) =>
                    updateActivity(activity.id, "timeline", e.target.value)
                  }
                />
              </div>

              {/* Skills Section */}
              <div className="md:col-span-2">
                <label className={`block mb-4 text-sm font-semibold uppercase tracking-wide flex items-center gap-2 ${
                  darkMode ? 'text-slate-400' : 'text-gray-600'
                }`}>
                  <Award className="w-4 h-4" />
                  Skills Gained
                </label>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type skill & press Enter (Leadership, Public Speaking...)"
                      value={activity.skillInput}
                      onChange={(e) =>
                        updateActivity(activity.id, "skillInput", e.target.value)
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addSkill(activity.id);
                        }
                      }}
                      className="!flex-1"
                    />
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => addSkill(activity.id)}
                      className={`px-6 py-3 rounded-2xl font-semibold shadow-lg transition-all ${
                        darkMode
                          ? 'bg-emerald-600/90 hover:bg-emerald-500/90 text-white shadow-emerald-500/25'
                          : 'bg-emerald-500/90 hover:bg-emerald-400/90 text-white shadow-emerald-400/25'
                      }`}
                    >
                      Add
                    </motion.button>
                  </div>

                  {/* Skill Chips */}
                  {(activity.skills || []).length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {activity.skills.map((skill, i) => (
                        <motion.span
                          key={`${activity.id}-${i}`}
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className={`px-4 py-2 rounded-full flex items-center gap-2 text-sm font-semibold shadow-lg transition-all cursor-pointer group hover:scale-105 ${
                            darkMode
                              ? 'bg-gradient-to-r from-purple-500/90 to-pink-500/90 text-white shadow-purple-500/25 group-hover:shadow-purple-400/40'
                              : 'bg-gradient-to-r from-purple-500/90 to-pink-500/90 text-white shadow-purple-400/25 group-hover:shadow-purple-300/40'
                          }`}
                          onClick={() => removeSkill(activity.id, skill)}
                        >
                          {skill}
                          <X className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        </motion.span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className={`block mb-2 text-sm font-semibold uppercase tracking-wide ${
                  darkMode ? 'text-slate-400' : 'text-gray-600'
                }`}>
                  Description
                </label>
                <textarea
                  placeholder="Describe your role, achievements, and impact..."
                  value={activity.description}
                  onChange={(e) =>
                    updateActivity(activity.id, "description", e.target.value)
                  }
                  rows={4}
                  className={`w-full p-5 rounded-2xl border-2 font-medium text-lg resize-vertical transition-all focus:outline-none focus:ring-4 min-h-[120px] ${
                    darkMode
                      ? 'bg-slate-800/50 border-slate-600/50 text-white placeholder-slate-400 hover:border-slate-500/70 focus:border-emerald-400/70 focus:ring-emerald-400/30 shadow-lg hover:shadow-emerald-500/20'
                      : 'bg-white/70 border-gray-200/50 text-gray-900 placeholder-gray-500 hover:border-emerald-400/50 focus:border-emerald-400 focus:ring-emerald-300/40 shadow-lg hover:shadow-emerald-200/50'
                  }`}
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
          onClick={addActivity}
          className="group flex items-center justify-center gap-3 w-full p-8 rounded-3xl font-bold text-lg bg-gradient-to-r from-emerald-500/90 via-emerald-600/90 to-blue-600/90 hover:from-emerald-600 hover:via-emerald-700 hover:to-blue-700 text-white shadow-2xl hover:shadow-emerald-500/40 transition-all border-2 border-transparent hover:border-emerald-400/50"
        >
          <Plus className="w-6 h-6 group-hover:rotate-12 transition-transform" />
          Add Another Activity
        </motion.button>
      </motion.div>
    </motion.div>
  );
}