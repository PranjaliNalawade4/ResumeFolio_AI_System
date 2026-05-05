import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  User,
  FileText,
  Briefcase,
  BarChart3,
  LogOut,
  Menu,
  Sun,
  Moon,
  Settings
} from "lucide-react";
import { useTheme } from "../ThemeProvider";

export default function Dashboard() {
  const navigate = useNavigate();
  const { darkMode, toggleTheme } = useTheme();

  const [collapsed, setCollapsed] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const [portfolioCount, setPortfolioCount] = useState(0);
  const [resumeCount, setResumeCount] = useState(0);
  const [analyzerCount, setAnalyzerCount] = useState(0);

  // Load counts
  useEffect(() => {
    const loadCounts = () => {
      setPortfolioCount(Number(localStorage.getItem("portfolioCount")) || 0);
      setResumeCount(Number(localStorage.getItem("resumeCount")) || 0);
      setAnalyzerCount(Number(localStorage.getItem("analyzerCount")) || 0);
    };

    loadCounts();
    window.addEventListener("storage", loadCounts);
    return () => window.removeEventListener("storage", loadCounts);
  }, []);

  // Close dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".profile-menu")) {
        setShowProfile(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const logout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  return (
    <div className={`flex min-h-screen ${
      darkMode
        ? "bg-gradient-to-br from-slate-900 via-gray-900 to-slate-900"
        : "bg-gradient-to-br from-gray-50 via-white to-gray-50"
    }`}>

      {/* Sidebar */}
      <motion.div
        animate={{ width: collapsed ? 80 : 260 }}
        className={`${collapsed ? "w-20" : "w-64"} p-5 transition-all ${
          darkMode
            ? "bg-slate-900 border-r border-white/10"
            : "bg-white border-r border-gray-200"
        }`}
      >
        <div className="flex justify-between items-center mb-8">
          {!collapsed && (
            <h1 className={`font-bold text-lg ${
              darkMode ? "text-indigo-400" : "text-indigo-600"
            }`}>
              ResumeFolio
            </h1>
          )}
          <button onClick={() => setCollapsed(!collapsed)}>
            <Menu />
          </button>
        </div>

        <nav className="flex flex-col gap-3">
          <SidebarItem icon={<LayoutDashboard />} text="Dashboard" active collapsed={collapsed} darkMode={darkMode} />
          
          <Link to="/profile">
            <SidebarItem icon={<User />} text="Profile" collapsed={collapsed} darkMode={darkMode} />
          </Link>

          <Link to="/resume-builder">
            <SidebarItem icon={<FileText />} text="Resume" collapsed={collapsed} darkMode={darkMode} />
          </Link>

          <Link to="/portfolio-builder">
            <SidebarItem icon={<Briefcase />} text="Portfolio" collapsed={collapsed} darkMode={darkMode} />
          </Link>

          <Link to="/analyzer">
            <SidebarItem icon={<BarChart3 />} text="Analyzer" collapsed={collapsed} darkMode={darkMode} />
          </Link>

          <Link to="/settings">
            <SidebarItem icon={<Settings />} text="Settings" collapsed={collapsed} darkMode={darkMode} />
          </Link>
        </nav>

        <button
          onClick={logout}
          className={`mt-10 flex gap-2 w-full p-3 rounded-xl ${
            darkMode
              ? "bg-red-500/10 text-red-400"
              : "bg-red-100 text-red-600"
          }`}
        >
          <LogOut /> {!collapsed && "Logout"}
        </button>
      </motion.div>

      {/* Main */}
      <div className="flex-1 p-8">

        {/* Header */}
        <div className="flex justify-between mb-8">
          <div>
            <h2 className={`text-2xl font-bold ${
              darkMode ? "text-white" : "text-gray-900"
            }`}>
              Dashboard
            </h2>
            <p className={darkMode ? "text-gray-400" : "text-gray-600"}>
              Welcome back!
            </p>
          </div>

          <div className="flex items-center gap-3">

            <button
              onClick={toggleTheme}
              className={`p-3 rounded-xl ${
                darkMode ? "bg-slate-800" : "bg-white shadow"
              }`}
            >
              {darkMode ? <Sun /> : <Moon />}
            </button>

            <div className="relative profile-menu">
              <button
                onClick={() => setShowProfile(!showProfile)}
                className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center"
              >
                <User className="text-white" />
              </button>

              {showProfile && (
                <div className={`absolute right-0 mt-2 w-40 rounded-xl shadow ${
                  darkMode ? "bg-slate-800 text-white" : "bg-white"
                }`}>
                  <Link to="/profile" className="block p-3 hover:bg-gray-100 dark:hover:bg-slate-700">
                    Profile
                  </Link>
                  <button onClick={logout} className="block w-full text-left p-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30">
                    Logout
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <Card title="Resumes" value={resumeCount} darkMode={darkMode} />
          <Card title="Portfolio" value={portfolioCount} darkMode={darkMode} />
          <Card title="Analyzer" value={analyzerCount} darkMode={darkMode} />
        </div>

        {/* Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <ActionCard title="Build Resume" subtitle="Create professional resume" link="/resume-builder" darkMode={darkMode} />
          <ActionCard title="Build Portfolio" subtitle="Showcase your work" link="/portfolio-builder" darkMode={darkMode} />
          <ActionCard title="Analyze Resume" subtitle="Get AI insights" link="/analyzer" darkMode={darkMode} />
        </div>

      </div>
    </div>
  );
}

// Sidebar Item
function SidebarItem({ icon, text, collapsed, darkMode, active }) {
  return (
    <div className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer ${
      active
        ? darkMode
          ? "bg-indigo-500/20 text-indigo-400"
          : "bg-indigo-100 text-indigo-600"
        : darkMode
          ? "text-gray-300 hover:bg-white/10"
          : "text-gray-700 hover:bg-gray-100"
    }`}>
      {icon}
      {!collapsed && <span>{text}</span>}
    </div>
  );
}

// Stats Card
function Card({ title, value, darkMode }) {
  return (
    <div className={`p-6 rounded-xl shadow ${
      darkMode
        ? "bg-slate-800 text-white border border-white/10"
        : "bg-white text-gray-900"
    }`}>
      <p className={darkMode ? "text-gray-400" : "text-gray-500"}>
        {title}
      </p>
      <h3 className="text-3xl font-bold">{value}</h3>
    </div>
  );
}

// Action Card
function ActionCard({ title, subtitle, link, darkMode }) {
  return (
    <Link to={link}>
      <div className={`p-6 rounded-xl shadow hover:shadow-lg ${
        darkMode
          ? "bg-slate-800 text-white border border-white/10"
          : "bg-white text-gray-900"
      }`}>
        <h3 className="font-bold">{title}</h3>
        <p className="text-sm opacity-70">{subtitle}</p>
      </div>
    </Link>
  );
}