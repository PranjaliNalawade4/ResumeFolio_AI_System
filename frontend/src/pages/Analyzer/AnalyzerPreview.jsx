import React, { useMemo, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { useTheme } from "../../ThemeProvider";

export default function AnalyzerPreview() {
  const { search } = useLocation();
  const navigate = useNavigate();
  const reportRef = useRef();
  const { darkMode } = useTheme();

  // Decode data safely (UNCHANGED)
  const data = useMemo(() => {
    try {
      const params = new URLSearchParams(search);
      const encoded = params.get("data");
      if (!encoded) return null;
      return JSON.parse(decodeURIComponent(escape(atob(encoded))));
    } catch {
      return null;
    }
  }, [search]);

  // PERFECT PDF - 100% screen match
  const downloadPDF = async () => {
    const element = reportRef.current;
    
    const buttons = element.querySelectorAll('button');
    buttons.forEach(btn => btn.style.display = 'none');

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
      width: element.scrollWidth,
      height: element.scrollHeight
    });

    buttons.forEach(btn => btn.style.display = '');

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const imgWidth = 210;
    const pageHeight = 295;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save("Resume_Analysis_Report.pdf");
  };

  if (!data) {
    return (
      <div className={`min-h-screen flex items-center justify-center p-8 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
        <div className={`p-12 rounded-2xl shadow-xl max-w-md mx-auto text-center border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <span className="text-6xl mb-6 block">📊</span>
          <h1 className="text-2xl font-bold mb-4">No Analysis Data</h1>
          <button
            onClick={() => navigate('/dashboard')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all w-full ${
              darkMode 
                ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen p-8 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* HEADER - NO THEME TOGGLE */}
      <div className="max-w-4xl mx-auto mb-12">
          {/* LEFT: BUTTONS + TITLE */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center">
            {/* DASHBOARD BUTTON */}
            <button
              onClick={() => navigate('/dashboard')}
              className={`px-6 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all border flex items-center gap-2 flex-shrink-0 ${
                darkMode 
                  ? 'bg-gray-800 hover:bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white hover:bg-gray-50 border-gray-200 text-gray-900'
              }`}
            >
              <span>🏠</span> Dashboard
            </button>
            
            {/* ANALYZE ANOTHER BUTTON */}
            <button
              onClick={() => navigate('/analyzer')}
              className={`px-6 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all border flex items-center gap-2 flex-shrink-0 ${
                darkMode 
                  ? 'bg-gray-800 hover:bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white hover:bg-gray-50 border-gray-200 text-gray-900'
              }`}
            >
              <span>📄</span> Analyze Another Resume
            </button>
          </div>
     <div className="flex flex-col lg:flex-row text-center lg:items-center lg:justify-between gap-6 lg:gap-0 mb-8">
          {/* TITLE - CENTERED ON MOBILE */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Resume Analysis Report
            </h1>
            <p className="text-xl opacity-80">ATS Score & Optimization</p>
          </div>
        </div>

        {/* DOWNLOAD BUTTON */}
        <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto justify-center">
          <button
            onClick={downloadPDF}
            className={`flex-1 py-4 px-8 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-2xl transition-all flex items-center justify-center gap-3 ${
              darkMode 
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-500' 
                : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/25'
            }`}
          >
            <span className="text-xl">📥</span>
            Download PDF Report
          </button>
        </div>
      </div>

      {/* REPORT - PDF PERFECT MATCH */}
      <div className="max-w-3xl mx-auto">
        <div 
          ref={reportRef}
          className={`p-10 rounded-3xl shadow-2xl border ${
            darkMode 
              ? 'bg-gray-800 border-gray-700' 
              : 'bg-white border-gray-200'
          }`}
        >
          {/* SCORE CARD */}
          <div className={`p-8 rounded-2xl text-center mb-10 shadow-xl ${
            darkMode 
              ? 'bg-blue-900/50 border border-blue-500/30' 
              : 'bg-blue-500/10 border border-blue-200'
          }`}>
            <div className="mb-6">
              <div className="text-5xl font-black mb-4 inline-block px-8 py-4 rounded-2xl bg-white/20 border-white/30">
                {data.ats_score}%
              </div>
              <p className="text-2xl font-bold opacity-90 mb-2">ATS Score</p>
              <p className="text-lg opacity-80">Job Match: {data.match_percent}%</p>
            </div>
          </div>

          {/* SKILLS */}
          {data.skill_breakdown && (
            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span>🧠</span> Skill Breakdown
              </h2>
              {Object.entries(data.skill_breakdown).map(([category, skills]) => (
                <div key={category} className="mb-6">
                  <h3 className={`font-semibold mb-4 text-lg capitalize ${
                    darkMode ? 'text-gray-200' : 'text-gray-800'
                  }`}>
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, i) => (
                      <span
                        key={i}
                        className={`px-4 py-2 rounded-full text-sm font-medium shadow-sm ${
                          darkMode 
                            ? 'bg-gray-700 text-gray-200' 
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* MISSING SKILLS */}
          {data.missing_skills?.length > 0 && (
            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-red-600 dark:text-red-400">
                <span>❌</span> Missing Skills
              </h2>
              <div className="flex flex-wrap gap-3 p-6 rounded-2xl border-2 border-red-200/50 dark:border-red-800/50 bg-red-50/50 dark:bg-red-900/20">
                {data.missing_skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-6 py-3 rounded-2xl font-semibold text-red-800 dark:text-red-200 bg-red-100/80 dark:bg-red-900/60 border border-red-200/50 dark:border-red-800/50"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* SUGGESTIONS */}
          <div>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <span>💡</span> Suggestions
            </h2>
            <div className="space-y-4">
              {data.suggestions.map((suggestion, i) => (
                <div key={i} className={`p-6 rounded-2xl border shadow-md ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600' 
                    : 'bg-gray-50 border-gray-200'
                }`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                      darkMode 
                        ? 'bg-yellow-600 text-yellow-200' 
                        : 'bg-yellow-400 text-yellow-900'
                    }`}>
                      {i + 1}
                    </div>
                    <p className={`font-semibold leading-relaxed ${
                      darkMode ? 'text-gray-200' : 'text-gray-800'
                    }`}>
                      {suggestion}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="max-w-3xl mx-auto mt-12 text-center">
        <div className={`p-6 rounded-2xl border ${
          darkMode 
            ? 'bg-gray-800 border-gray-700' 
            : 'bg-white border-gray-200'
        }`}>
          <p className={`text-sm ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Generated by AI Resume Analyzer
          </p>
        </div>
      </div>
    </div>
  );
}