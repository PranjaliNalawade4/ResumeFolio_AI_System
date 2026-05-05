import { motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";

const Input = ({ 
  name, 
  placeholder, 
  value, 
  onChange, 
  darkMode, 
  type = "text",
  className = "" 
}) => {
  const { darkMode: themeDarkMode } = useTheme();

  const isDark = darkMode !== undefined ? darkMode : themeDarkMode;

  return (
    <motion.input
      name={name}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`p-4 rounded-2xl border-2 font-medium text-lg transition-all focus:outline-none focus:ring-4 min-h-[56px] ${className} ${
        isDark
          ? 'bg-slate-800/50 border-slate-600/50 text-white placeholder-slate-400 hover:border-slate-500/70 focus:border-emerald-400/70 focus:ring-emerald-400/30 shadow-lg hover:shadow-emerald-500/20'
          : 'bg-white/70 border-gray-200/50 text-gray-900 placeholder-gray-500 hover:border-emerald-400/50 focus:border-emerald-400 focus:ring-emerald-300/40 shadow-lg hover:shadow-emerald-200/50'
      }`}
      whileFocus={{ scale: 1.02 }}
      whileHover={{ scale: 1.005 }}
    />
  );
};

export default Input;