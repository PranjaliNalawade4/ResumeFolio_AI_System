import { Link } from "react-router-dom";
 import { motion } from "framer-motion";

export default function Index() {
  return (
      <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
  transition={{ duration: 0.3 }}
>
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 text-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-6">
        <h1 className="text-2xl font-bold tracking-wide">
          ResumeFolio <span className="text-indigo-400">AI</span>
        </h1>

        <div className="space-x-4">
          <Link
            to="/login"
            className="px-4 py-2 border border-indigo-400 rounded-lg hover:bg-indigo-500 transition"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-500 transition"
          >
            Register
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center mt-20 px-6">
        <h2 className="text-5xl font-bold leading-tight">
          Build Your Career Identity <br />
          <span className="text-indigo-400">with AI</span>
        </h2>

        <p className="mt-6 text-gray-300 max-w-2xl mx-auto">
          Create professional resumes, stunning portfolios, and analyze
          your resume performance with intelligent insights.
        </p>

        <div className="mt-8 space-x-4">
          <Link
            to="/login"
            className="px-6 py-3 bg-indigo-600 rounded-xl text-lg hover:bg-indigo-500 transition"
          >
            Get Started
          </Link>
          <Link
            to="/login"
            className="px-6 py-3 border border-indigo-400 rounded-xl text-lg hover:bg-indigo-600 transition"
          >
            View Templates
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="mt-28 px-10 grid md:grid-cols-3 gap-8">

        <Link to="/login">
          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-semibold text-indigo-300 mb-3">
              Resume Builder
            </h3>
            <p className="text-gray-300">
              Create ATS-optimized resumes with modern templates.
            </p>
          </div>
        </Link>

        <Link to="/login">
          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-semibold text-indigo-300 mb-3">
              Portfolio Builder
            </h3>
            <p className="text-gray-300">
              Showcase your projects beautifully with AI-powered layouts.
            </p>
          </div>
        </Link>

        <Link to="/login">
          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-semibold text-indigo-300 mb-3">
              Resume Analyzer
            </h3>
            <p className="text-gray-300">
              Get instant feedback and improve your resume score.
            </p>
          </div>
        </Link>

      </section>

      {/* Why Choose Us */}
      <section className="mt-28 text-center px-6">
        <h2 className="text-3xl font-bold mb-8 text-indigo-400">
          Why Choose ResumeFolio AI?
        </h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto text-gray-300">
          <p>✔ ATS Optimized Templates</p>
          <p>✔ AI-Based Resume Analysis</p>
          <p>✔ Easy Profile Management</p>
          <p>✔ Clean & Professional Designs</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-28 py-8 text-center text-gray-400 border-t border-gray-700">
        <p>© 2026 ResumeFolio AI. All rights reserved.</p>
        <p className="mt-2">Made with ❤️ for career growth.</p>
      </footer>

    </div>
    </motion.div>
  );
}
