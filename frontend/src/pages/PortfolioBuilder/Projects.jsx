import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../ThemeProvider";
import { Plus, Trash2, X, Link2, Calendar, Code2 } from "lucide-react";
import Input from "../../Input";

export default function Projects({ data, updateData }) {
  const { darkMode } = useTheme();
  const [projects, setProjects] = useState([]);

  // ✅ Load initial data safely
  useEffect(() => {
    if (data && Array.isArray(data) && data.length > 0) {
      const safeData = data.map((p) => ({
        ...p,
        tech: Array.isArray(p.tech) ? p.tech : [],
        techInput: p.techInput || "",
      }));

      setProjects(safeData);
    } else {
      const initial = [
        {
          id: Date.now(),
          name: "",
          description: "",
          tech: [],
          techInput: "",
          startDate: "",
          endDate: "",
          link: "",
        },
      ];
      setProjects(initial);
      updateData(initial);
    }
  }, []);

  const updateState = (updated) => {
    setProjects(updated);
    updateData(updated);
  };

  const addProject = () => {
    updateState([
      ...projects,
      {
        id: Date.now(),
        name: "",
        description: "",
        tech: [],
        techInput: "",
        startDate: "",
        endDate: "",
        link: "",
      },
    ]);
  };

  const updateProject = (id, field, value) => {
    const updated = projects.map((p) =>
      p.id === id ? { ...p, [field]: value } : p
    );
    updateState(updated);
  };

  const addTech = (id) => {
    const updated = projects.map((p) => {
      if (p.id === id && p.techInput.trim()) {
        return {
          ...p,
          tech: [...(p.tech || []), p.techInput.trim()],
          techInput: "",
        };
      }
      return p;
    });

    updateState(updated);
  };

  const removeTech = (id, techName) => {
    const updated = projects.map((p) =>
      p.id === id
        ? { ...p, tech: (p.tech || []).filter((t) => t !== techName) }
        : p
    );

    updateState(updated);
  };

  const removeProject = (id) => {
    let updated = projects.filter((p) => p.id !== id);

    if (updated.length === 0) {
      updated = [
        {
          id: Date.now(),
          name: "",
          description: "",
          tech: [],
          techInput: "",
          startDate: "",
          endDate: "",
          link: "",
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
            <Code2 className="w-8 h-8" />
            Projects
          </h2>
          <p className={`text-lg ${
            darkMode ? 'text-slate-400' : 'text-gray-600'
          }`}>
            Showcase your best work with technologies and timelines
          </p>
        </div>
      </motion.div>

      {/* Projects Forms */}
      <div className="space-y-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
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
                Project #{index + 1}
              </h3>
              {projects.length > 1 && (
                <motion.button
                  whileHover={{ scale: 0.95, rotate: -5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => removeProject(project.id)}
                  className="p-3 rounded-2xl bg-red-500/90 hover:bg-red-600/90 text-white shadow-lg hover:shadow-red-500/25 transition-all group-hover:scale-105"
                >
                  <Trash2 className="w-5 h-5" />
                </motion.button>
              )}
            </div>

            <div className="space-y-6">
              {/* Project Name */}
              <div>
                <label className={`block mb-2 text-sm font-semibold uppercase tracking-wide flex items-center gap-2 ${
                  darkMode ? 'text-slate-400' : 'text-gray-600'
                }`}>
                  <Code2 className="w-4 h-4" />
                  Project Name
                </label>
                <Input
                  placeholder="e.g. E-Commerce Dashboard"
                  value={project.name}
                  onChange={(e) =>
                    updateProject(project.id, "name", e.target.value)
                  }
                  className="!font-bold !text-xl"
                />
              </div>

              {/* Tech Stack */}
              <div>
                <label className={`block mb-4 text-sm font-semibold uppercase tracking-wide flex items-center gap-2 ${
                  darkMode ? 'text-slate-400' : 'text-gray-600'
                }`}>
                  <Code2 className="w-4 h-4" />
                  Technologies
                </label>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type tech & press Enter (React, Node.js...)"
                      value={project.techInput || ""}
                      onChange={(e) =>
                        updateProject(project.id, "techInput", e.target.value)
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addTech(project.id);
                        }
                      }}
                      className="!flex-1"
                    />
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => addTech(project.id)}
                      className={`px-6 py-3 rounded-2xl font-semibold shadow-lg transition-all ${
                        darkMode
                          ? 'bg-emerald-600/90 hover:bg-emerald-500/90 text-white shadow-emerald-500/25'
                          : 'bg-emerald-500/90 hover:bg-emerald-400/90 text-white shadow-emerald-400/25'
                      }`}
                    >
                      Add
                    </motion.button>
                  </div>

                  {/* Tech Chips */}
                  {(project.tech || []).length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <motion.span
                          key={`${project.id}-${i}`}
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className={`px-4 py-2 rounded-full flex items-center gap-2 text-sm font-semibold shadow-lg transition-all cursor-pointer group hover:scale-105 ${
                            darkMode
                              ? 'bg-gradient-to-r from-blue-500/90 to-purple-500/90 text-white shadow-blue-500/25 group-hover:shadow-blue-400/40'
                              : 'bg-gradient-to-r from-blue-500/90 to-purple-500/90 text-white shadow-blue-400/25 group-hover:shadow-blue-300/40'
                          }`}
                          onClick={() => removeTech(project.id, tech)}
                        >
                          {tech}
                          <X className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        </motion.span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Dates & Link */}
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className={`block mb-2 text-sm font-semibold uppercase tracking-wide ${
                    darkMode ? 'text-slate-400' : 'text-gray-600'
                  }`}>
                    Start Date
                  </label>
                  <Input
                    type="month"
                    value={project.startDate}
                    onChange={(e) =>
                      updateProject(project.id, "startDate", e.target.value)
                    }
                  />
                </div>
                <div>
                  <label className={`block mb-2 text-sm font-semibold uppercase tracking-wide ${
                    darkMode ? 'text-slate-400' : 'text-gray-600'
                  }`}>
                    End Date
                  </label>
                  <Input
                    type="month"
                    value={project.endDate}
                    onChange={(e) =>
                      updateProject(project.id, "endDate", e.target.value)
                    }
                  />
                </div>
                <div>
                  <label className={`block mb-2 text-sm font-semibold uppercase tracking-wide flex items-center gap-2 ${
                    darkMode ? 'text-slate-400' : 'text-gray-600'
                  }`}>
                    <Link2 className="w-4 h-4" />
                    Live Link
                  </label>
                  <Input
                    placeholder="https://project-url.com"
                    value={project.link}
                    onChange={(e) =>
                      updateProject(project.id, "link", e.target.value)
                    }
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className={`block mb-2 text-sm font-semibold uppercase tracking-wide ${
                  darkMode ? 'text-slate-400' : 'text-gray-600'
                }`}>
                  Description
                </label>
                <textarea
                  placeholder="Briefly describe what you built, challenges faced, and key achievements..."
                  value={project.description}
                  onChange={(e) =>
                    updateProject(project.id, "description", e.target.value)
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
          onClick={addProject}
          className="group flex items-center justify-center gap-3 w-full p-8 rounded-3xl font-bold text-lg bg-gradient-to-r from-emerald-500/90 via-emerald-600/90 to-blue-600/90 hover:from-emerald-600 hover:via-emerald-700 hover:to-blue-700 text-white shadow-2xl hover:shadow-emerald-500/40 transition-all border-2 border-transparent hover:border-emerald-400/50"
        >
          <Plus className="w-6 h-6 group-hover:rotate-12 transition-transform" />
          Add Another Project
        </motion.button>
      </motion.div>
    </motion.div>
  );
}