import React, { useMemo } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "../../ThemeProvider";
import { Eye, Monitor } from "lucide-react";

import Classic from "../../components/PortfolioTemplates/Classic";
import Modern from "../../components/PortfolioTemplates/Modern";
import Creative from "../../components/PortfolioTemplates/Creative";
import Minimal from "../../components/PortfolioTemplates/Minimal";

export default function PortfolioPreview({ data }) {
  const { darkMode } = useTheme();
  const { id } = useParams();

  // ✅ Load from localStorage
  const storedData = useMemo(() => {
    try {
      if (!id) return null;

      const saved = localStorage.getItem(`portfolio_${id}`);
      return saved ? JSON.parse(saved) : null;

    } catch (err) {
      console.error("Error loading portfolio:", err);
      return null;
    }
  }, [id]);

  const finalData =
    data && Object.keys(data).length > 0 ? data : storedData;

  const templateMap = {
    classic: Classic,
    modern: Modern,
    creative: Creative,
    minimal: Minimal,
  };

  const currentTemplate = finalData?.template || "classic";
  const TemplateComponent =
    templateMap[currentTemplate] || Classic;

  // ❌ No data
  if (!finalData) {
    return (
      <motion.div
        className={`flex flex-col items-center justify-center h-[500px] text-center p-10 rounded-3xl shadow-2xl border ${
          darkMode
            ? "bg-slate-900 text-white"
            : "bg-white text-gray-900"
        }`}
      >
        <Monitor className="w-16 h-16 mb-4 opacity-50" />
        <h3 className="text-xl font-bold mb-2">
          No Portfolio Found ❌
        </h3>
        <p className="text-sm opacity-70">
          Invalid or expired link.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="relative w-full max-w-5xl mx-auto py-8">

      {/* Portfolio */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`rounded-3xl overflow-hidden shadow-2xl border ${
          darkMode
            ? "bg-black border-gray-700"
            : "bg-white border-gray-200"
        }`}
      >
        <TemplateComponent data={finalData} />
      </motion.div>

      {/* Template badge */}
      <div
        className={`absolute top-5 right-5 px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 ${
          darkMode
            ? "bg-gray-900 text-white"
            : "bg-white text-gray-800 border"
        }`}
      >
        <span className="capitalize">{currentTemplate}</span>
        <Eye className="w-4 h-4" />
      </div>

    </div>
  );
}