import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  ArrowLeft,
  BarChart3,
  Brain,
  Upload,
  FileText,
  Zap
} from "lucide-react";
import { useTheme } from "../../ThemeProvider";
import { analyzeResume } from "../../api/resumeAnalyzerApi";

// ✅ Reusable count
const incrementCount = (key) => {
  let count = parseInt(localStorage.getItem(key) || "0");
  count++;
  localStorage.setItem(key, count);
};

export default function Analyzer() {
  const [file, setFile] = useState(null);
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { darkMode } = useTheme();

  const handleAnalyze = async () => {
    if (!file || !role) {
      return alert("Select role & upload resume");
    }

    // ✅ File validation
    if (!file.name.endsWith(".pdf") && !file.name.endsWith(".docx")) {
      return alert("Only PDF or DOCX files allowed");
    }

    setLoading(true);

    try {
      const result = await analyzeResume(role, file);

      // ✅ Count
      incrementCount("analyzerCount");

      // ✅ Safe encoding
      const encoded = btoa(
        unescape(encodeURIComponent(JSON.stringify(result)))
      );

      navigate(`/analyzer-preview?data=${encoded}`);

    } catch (err) {
      console.error(err);
      alert("Error analyzing resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen p-8 ${darkMode ? 'bg-gradient-to-br from-slate-900/95 via-gray-900/90 to-slate-900/95' : 'bg-gradient-to-br from-gray-50 via-white to-gray-50'}`}>
      <div className="max-w-2xl mx-auto">
        
        {/* Header */}
        <motion.div 
          className="flex items-center gap-4 mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link to="/dashboard" className={`p-3 rounded-2xl ${darkMode ? 'bg-slate-800/50 hover:bg-slate-700/50' : 'bg-white/50 hover:bg-white'} border transition-all duration-200 shadow-sm`}>
            <ArrowLeft className={`w-5 h-5 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`} />
          </Link>
          
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg ${darkMode ? 'bg-indigo-500/20 border border-indigo-500/30' : 'bg-indigo-500/10 border border-indigo-200/50'}`}>
                <BarChart3 className={`w-5 h-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
              </div>
              <h1 className={`text-3xl font-black ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Resume Analyzer
              </h1>
            </div>
            <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
              Upload your resume and get AI-powered insights for your target role
            </p>
          </div>
        </motion.div>

        {/* Main Form Card */}
        <motion.div
          className={`backdrop-blur-xl p-8 rounded-2xl shadow-2xl border w-full transition-all duration-300 ${
            darkMode 
              ? 'bg-white/10 border-white/20 hover:bg-white/15 hover:shadow-3xl hover:border-white/30' 
              : 'bg-white/80 border-gray-200/50 hover:shadow-2xl hover:border-gray-300'
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -2 }}
        >
          
          {/* Role Selection */}
          <motion.div 
            className="space-y-3 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <label className={`flex items-center gap-3 text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              <Brain className={`w-6 h-6 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
              Target Role
            </label>
           <select
  value={role}
  onChange={(e) => setRole(e.target.value)}
  disabled={loading}
  className={`w-full p-4 rounded-2xl border-2 transition-all duration-200 focus:outline-none focus:ring-4 appearance-none bg-no-repeat bg-right ${
    darkMode
      ? 'bg-slate-800/80 border-white/20 text-white placeholder-gray-300 focus:border-indigo-400/50 focus:ring-indigo-500/20 hover:border-white/30'
      : 'bg-white/50 border-gray-200/50 text-gray-900 placeholder-gray-500 focus:border-indigo-500/50 focus:ring-indigo-500/20 hover:border-gray-300/50 shadow-sm'
  }`}
>
              <option value="">Select Role</option>
              <option value="fresher">Fresher</option>
              <option value="software engineer">Software Engineer</option>
              <option value="frontend developer">Frontend Developer</option>
              <option value="backend developer">Backend Developer</option>
              <option value="full stack developer">Full Stack Developer</option>
              <option value="python developer">Python Developer</option>
              <option value="java developer">Java Developer</option>
            </select>
          </motion.div>

          {/* File Upload */}
          <motion.div 
            className="space-y-3 mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <label className={`flex items-center gap-3 text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              <Upload className={`w-6 h-6 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
              Upload Resume
            </label>
            <div className={`relative`}>
              <input
                type="file"
                accept=".pdf,.docx"
                onChange={(e) => setFile(e.target.files[0])}
                disabled={loading}
                className="w-full p-6 rounded-2xl border-2 transition-all duration-200 cursor-pointer file:mr-4 file:py-3 file:px-6 file:rounded-xl file:border-0 file:font-semibold file:transition-colors absolute inset-0 opacity-0 cursor-pointer z-10"
              />
              <div className={`p-6 rounded-2xl border-2 transition-all duration-200 flex items-center justify-center text-center min-h-[100px] w-full ${
                file 
                  ? (darkMode ? 'bg-emerald-500/10 border-emerald-400/30' : 'bg-emerald-50 border-emerald-200') 
                  : (darkMode ? 'bg-white/5 border-white/20 hover:border-white/30' : 'bg-white/50 border-gray-200/50 hover:border-gray-300 shadow-sm')
              }`}>
                {file ? (
                  <>
                    <FileText className={`w-12 h-12 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'} mb-3`} />
                    <div>
                      <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{file.name}</p>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {((file.size / 1024 / 1024).toFixed(2))} MB - Ready to analyze
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <Upload className={`w-16 h-16 ${darkMode ? 'text-gray-400' : 'text-gray-500'} mb-4 transition-colors`} />
                    <div>
                      <p className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        Click to upload
                      </p>
                      <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
                        PDF, DOCX files only
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </motion.div>

          {/* Analyze Button */}
          <motion.button
            onClick={handleAnalyze}
            disabled={loading}
            className={`group relative overflow-hidden w-full p-6 rounded-2xl shadow-xl border backdrop-blur-xl font-black text-xl transition-all duration-300 flex items-center justify-center gap-3 ${
              loading
                ? (darkMode ? 'bg-slate-800/50 border-white/10 text-gray-500 cursor-not-allowed' : 'bg-gray-100 border-gray-200 text-gray-500 cursor-not-allowed')
                : (darkMode 
                    ? 'bg-gradient-to-r from-indigo-500/90 to-purple-600/90 border-indigo-400/30 hover:from-indigo-500 hover:to-purple-600 hover:shadow-2xl hover:border-indigo-400/50 hover:-translate-y-1 text-white shadow-lg'
                    : 'bg-gradient-to-r from-indigo-500 to-purple-600 border-indigo-400/50 hover:shadow-2xl hover:border-indigo-500/50 hover:-translate-y-1 text-white shadow-lg'
                  )
            }`}
            whileHover={loading ? {} : { scale: 1.02 }}
            whileTap={loading ? {} : { scale: 0.98 }}
          >
            {loading ? (
              <>
                <Zap className="w-6 h-6 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Zap className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
                Analyze Resume
              </>
            )}
            <div className={`absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-2xl -skew-x-12 opacity-0 group-hover:opacity-100 group-hover:translate-x-4 transition-all duration-500 ${loading && 'hidden'}`} />
          </motion.button>
        </motion.div>

        {/* Features */}
        <motion.div 
          className="grid md:grid-cols-3 gap-6 mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className={`p-6 rounded-2xl text-center group hover:-translate-y-2 transition-all duration-300 ${darkMode ? 'bg-white/5 border border-white/10 hover:bg-white/10' : 'bg-white/50 border border-gray-200/50 shadow-sm hover:shadow-lg'}`}>
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-indigo-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Brain className="w-8 h-8 text-indigo-400" />
            </div>
            <h3 className={`font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>AI Analysis</h3>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Advanced NLP analyzes your skills match</p>
          </div>
          
          <div className={`p-6 rounded-2xl text-center group hover:-translate-y-2 transition-all duration-300 ${darkMode ? 'bg-white/5 border border-white/10 hover:bg-white/10' : 'bg-white/50 border border-gray-200/50 shadow-sm hover:shadow-lg'}`}>
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-emerald-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Zap className="w-8 h-8 text-emerald-400" />
            </div>
            <h3 className={`font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Instant Results</h3>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Get insights in seconds</p>
          </div>
          
          <div className={`p-6 rounded-2xl text-center group hover:-translate-y-2 transition-all duration-300 ${darkMode ? 'bg-white/5 border border-white/10 hover:bg-white/10' : 'bg-white/50 border border-gray-200/50 shadow-sm hover:shadow-lg'}`}>
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <FileText className="w-8 h-8 text-purple-400" />
            </div>
            <h3 className={`font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>ATS Friendly</h3>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Optimized for applicant tracking systems</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}