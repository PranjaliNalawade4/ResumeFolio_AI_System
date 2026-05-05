import React, { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import html2pdf from "html2pdf.js";
import { motion } from "framer-motion";
import LZString from "lz-string"; // ✅ NEW

import Classic from "../../components/ResumeTemplates/ClassicTemplate";
import Modern from "../../components/ResumeTemplates/ModernTemplate";
import Minimal from "../../components/ResumeTemplates/MinimalTemplate";
import Professional from "../../components/ResumeTemplates/ProfessionalTemplate";

export default function ResumePreview() {
  const navigate = useNavigate();
  const { state, search } = useLocation();

  // ✅ DECOMPRESS DATA
  const urlData = useMemo(() => {
    try {
      const params = new URLSearchParams(search);
      const encoded = params.get("data");

      if (!encoded) return null;

      const decompressed =
        LZString.decompressFromEncodedURIComponent(encoded);

      return JSON.parse(decompressed);
    } catch (err) {
      console.error("Invalid resume data", err);
      return null;
    }
  }, [search]);

  const resume = state || urlData;

  if (!resume) {
    return (
      <div className="text-center mt-20">
        <p className="text-lg mb-4">No Resume Data Found ❌</p>
        <button
          onClick={() => navigate("/resume-builder")}
          className="bg-blue-600 text-white px-6 py-2 rounded"
        >
          Go Back
        </button>
      </div>
    );
  }

  // ✅ PDF Download
  const downloadResume = () => {
    const element = document.getElementById("resume-preview");

    html2pdf()
      .from(element)
      .set({
        margin: 0.3,
        filename: `${resume.personalInfo?.fullName || "resume"}.pdf`,
        html2canvas: { scale: 3 },
        jsPDF: { unit: "in", format: "a4" },
      })
      .save();
  };

  const templates = {
    classic: <Classic data={resume} />,
    minimal: <Minimal data={resume} />,
    professional: <Professional data={resume} />,
    modern: <Modern data={resume} />,
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gray-100 dark:bg-gray-900 p-8 text-center"
    >
      <h1 className="text-3xl font-bold mb-6 dark:text-white">
        Preview Your Resume 👀
      </h1>

      <div
        id="resume-preview"
        className="max-w-4xl mx-auto bg-white rounded-xl shadow-xl p-10"
      >
        {templates[resume.template] || templates.modern}
      </div>

      <div className="mt-8 flex justify-center gap-4">

        <button
          onClick={() => navigate("/resume-builder")}
          className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-xl"
        >
          Edit Resume
        </button>

        <button
          onClick={downloadResume}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl shadow"
        >
          Download PDF
        </button>

      </div>
    </motion.div>
  );
}