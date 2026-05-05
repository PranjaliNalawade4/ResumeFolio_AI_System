import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { ThemeProvider } from "./ThemeProvider"; // ← SAME FOLDER!

import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import ChangePassword from "./pages/ChangePassword";
// import History from "./pages/History";

import ProtectedRoute from "./components/ProtectedRoute";

import ResumeBuilder from "./pages/ResumeBuilder/ResumeBuilder";
import ResumePreview from "./pages/ResumeBuilder/ResumePreview";
import TemplateSelector from "./pages/ResumeBuilder/TemplateSelector";

import PortfolioBuilder from "./pages/PortfolioBuilder/PortfolioBuilder";
import PortfolioPreview from "./pages/PortfolioBuilder/PortfolioPreview";
import PortfolioTemplate from "./pages/PortfolioBuilder/PortfolioTemplate";

import Analyzer from "./pages/Analyzer/Analyzer";
import AnalyzerPreview from "./pages/Analyzer/AnalyzerPreview";

import Report from "./pages/Report";

function AnimatedRoutes() {
  const location = useLocation();
  

  return (
    <ThemeProvider> {/* ← WRAPS EVERYTHING */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/change-password" element={<ChangePassword />} />
          <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
          <Route path="/resume-builder" element={<ProtectedRoute><ResumeBuilder /></ProtectedRoute>} />
          <Route path="/templates-selector" element={<ProtectedRoute><TemplateSelector /></ProtectedRoute>} />
          <Route path="/resume-preview" element={<ProtectedRoute><ResumePreview /></ProtectedRoute>} />
          <Route path="/portfolio-builder"element={<ProtectedRoute><PortfolioBuilder /></ProtectedRoute>}/>
          <Route path="/portfolio/:id"element={<PortfolioPreview />}/>
          <Route path="/portfolio-templates" element={<ProtectedRoute><PortfolioTemplate/></ProtectedRoute>}/>
          <Route path="/analyzer" element={<ProtectedRoute><Analyzer/></ProtectedRoute>}/>
         <Route path="/analyzer-preview" element={<ProtectedRoute><AnalyzerPreview/></ProtectedRoute>}/>
         <Route path="/report" element={<Report/>}/>

        </Routes>
      </AnimatePresence>
    </ThemeProvider>
  );
}

export default function App() {
  return<AnimatedRoutes />;
}