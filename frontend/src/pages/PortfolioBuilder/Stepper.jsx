import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../ThemeProvider";
import { Check } from "lucide-react";

export default function Stepper({ step, totalSteps, titles }) {
  const { darkMode } = useTheme();

  return (
    <div className={`p-8 rounded-2xl shadow-lg border max-w-5xl mx-auto ${
      darkMode 
        ? 'bg-gray-900 border-gray-700 backdrop-blur-md' 
        : 'bg-white border-gray-200 backdrop-blur-md'
    }`}>
      <div className="flex items-center justify-between relative">
        {/* Steps */}
        {titles.map((title, index) => {
          const current = index + 1;
          const isActive = current === step;
          const isCompleted = current < step;

          return (
            <motion.div
              key={index}
              className="flex flex-col items-center flex-1 px-4 z-10"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              {/* Static Clean Circle - NO ROTATION */}
              <motion.div
                className={`w-12 h-12 rounded-full flex items-center justify-center shadow-md border-3 transition-all duration-400 font-bold text-sm relative overflow-hidden group ${
                  isCompleted
                    ? 'bg-emerald-500 border-emerald-400 text-white shadow-emerald-400/50 hover:shadow-emerald-500/60'
                    : isActive
                      ? 'bg-blue-500 border-blue-400 text-white shadow-blue-400/60 hover:shadow-blue-500/70 scale-110'
                      : darkMode
                        ? 'bg-gray-700 border-gray-600 text-gray-200 shadow-gray-600/30 hover:bg-gray-600 hover:border-gray-500 hover:shadow-gray-500/40 hover:scale-105'
                        : 'bg-gray-100 border-gray-300 text-gray-700 shadow-sm hover:bg-blue-50 hover:border-blue-300 hover:shadow-blue-200/40 hover:scale-105'
                }`}
                whileHover={!isActive && !isCompleted ? { scale: 1.03 } : {}}
                whileTap={{ scale: 0.95 }}
                // ✅ REMOVED ROTATION - Only subtle scale pulse
                animate={isActive ? { 
                  scale: [1, 1.05, 1]
                } : {}}
                transition={isActive ? { 
                  scale: { duration: 2, repeat: Infinity }
                } : {}}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5" />
                ) : (
                  current
                )}
              </motion.div>

              {/* Clean Label */}
              <p className={`mt-3 text-xs md:text-sm font-medium text-center px-2 transition-colors duration-200 ${
                isCompleted
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : isActive
                    ? 'text-blue-600 dark:text-blue-400 font-bold'
                    : darkMode
                      ? 'text-gray-400 hover:text-gray-200'
                      : 'text-gray-600 hover:text-gray-800'
              }`}>
                {title}
              </p>
            </motion.div>
          );
        })}

        {/* Simple Progress Line */}
        <div className="absolute top-6 left-16 right-16 h-1 bg-gray-200/50 dark:bg-gray-700/50 rounded-full" />
        <motion.div 
          className="absolute top-6 left-16 h-1 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full shadow-sm"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{
            transformOrigin: "left center",
            scaleX: Math.max(0, (step - 1) / (totalSteps - 1))
          }}
        />
      </div>

      {/* Minimal Step Counter */}
      <div className={`mt-8 pt-6 border-t border-gray-200/50 dark:border-gray-700/50 text-center ${
        darkMode ? 'text-gray-400' : 'text-gray-500'
      }`}>
        <span className="px-4 py-1.5 bg-gray-100/50 dark:bg-gray-800/50 rounded-full text-sm font-medium border border-gray-200/30 dark:border-gray-600/50">
          Step {step} of {totalSteps}
        </span>
      </div>
    </div>
  );
}