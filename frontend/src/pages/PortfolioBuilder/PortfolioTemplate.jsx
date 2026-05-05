import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../ThemeProvider";
import { Palette, Layout, Sparkles, Minimize2, Star } from "lucide-react";

export default function PortfolioTemplate({ selected, setSelected }) {
  const { darkMode } = useTheme();

  const templates = [
    { id: "classic", name: "Classic", description: "Professional & timeless", icon: Palette },
    { id: "modern", name: "Modern", description: "Clean & contemporary", icon: Layout },
    { id: "creative", name: "Creative", description: "Bold & artistic", icon: Sparkles },
    { id: "minimal", name: "Minimal", description: "Simple & elegant", icon: Minimize2 },
  ];

  const colorMap = {
    classic: { text: "text-gray-600", heading: "text-gray-900", iconBg: "bg-gray-100" },
    modern: { text: "text-indigo-600", heading: "text-indigo-900", iconBg: "bg-indigo-100" },
    creative: { text: "text-rose-600", heading: "text-rose-900", iconBg: "bg-rose-100" },
    minimal: { text: "text-emerald-600", heading: "text-emerald-900", iconBg: "bg-emerald-100" },
  };

  // ✅ Handle selection (clean + smooth UX)
  const handleSelect = (id) => {
    if (!id || selected === id) return; // prevent unnecessary update

    setSelected(id);

    // 🔥 scroll to top (better UX)
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8 max-w-6xl mx-auto"
    >

      {/* Header */}
      <div
        className={`p-10 rounded-3xl text-center shadow-xl border ${
          darkMode
            ? "bg-white/10 border-white/20 text-white"
            : "bg-white border-gray-200 text-gray-900"
        }`}
      >
        <Palette className="w-16 h-16 mx-auto mb-4 opacity-80" />
        <h2 className="text-3xl font-bold mb-2">
          Choose Your Template
        </h2>
        <p className="text-lg opacity-70">
          Select a style for your portfolio
        </p>
      </div>

      {/* Templates */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {templates.map((template) => {
          const Icon = template.icon;
          const isSelected = selected === template.id;

          return (
            <motion.div
              key={template.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSelect(template.id)}
              className={`relative cursor-pointer p-6 rounded-2xl border transition-all ${
                isSelected
                  ? "border-purple-500 ring-2 ring-purple-400 shadow-lg shadow-purple-300/30"
                  : "border-gray-200 hover:border-purple-300"
              } ${
                darkMode
                  ? "bg-white/10 border-white/20 text-white"
                  : "bg-white text-gray-900"
              }`}
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 opacity-0 hover:opacity-100 bg-gradient-to-br from-purple-500/10 to-transparent rounded-2xl transition-all"></div>

              <div className="text-center space-y-4 relative z-10">

                {/* Icon */}
                <div
                  className={`w-14 h-14 flex items-center justify-center rounded-xl mx-auto ${colorMap[template.id].iconBg}`}
                >
                  <Icon
                    className={`w-6 h-6 ${colorMap[template.id].text}`}
                  />
                </div>

                {/* Name */}
                <h3
                  className={`text-xl font-bold ${
                    darkMode
                      ? "text-white"
                      : colorMap[template.id].heading
                  }`}
                >
                  {template.name}
                </h3>

                {/* Description */}
                <p className="text-sm opacity-70">
                  {template.description}
                </p>

                {/* Selected Badge */}
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex justify-center text-purple-600 text-sm font-semibold"
                  >
                    <Star className="w-4 h-4 mr-1" /> Selected
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom */}
      {selected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`text-center p-4 rounded-xl ${
            darkMode
              ? "bg-white/10 text-white"
              : "bg-purple-50 text-purple-700"
          }`}
        >
          Selected Template:{" "}
          <strong className="capitalize">{selected}</strong>
        </motion.div>
      )}
    </motion.div>
  );
}