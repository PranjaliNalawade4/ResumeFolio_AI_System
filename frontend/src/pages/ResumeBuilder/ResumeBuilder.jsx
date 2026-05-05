import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "../../ThemeProvider";
import { ArrowLeft, Download } from "lucide-react";
import LZString from "lz-string"; // ✅ NEW

import PersonalInfo from "./PersonalInfo";
import Education from "./Education";
import Skills from "./Skills";
import Projects from "./Projects";
import Experience from "./Experience";
import Internship from "./Internship";
import Certifications from "./Certifications";
import Stepper from "./Stepper";
import TemplateSelector from "./TemplateSelector";

export default function ResumeBuilder() {
  const navigate = useNavigate();
  const { darkMode } = useTheme();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [resumeData, setResumeData] = useState({
    personalInfo: {},
    education: [],
    skills: [],
    projects: [],
    experience: [],
    internship: [],
    certifications: [],
    template: "classic",
  });

  // ✅ Load saved data
  useEffect(() => {
    const saved = localStorage.getItem("resumeData");
    if (saved) {
      const parsed = JSON.parse(saved);
      setResumeData(parsed);

      let detectedStep = 1;
      if (Object.keys(parsed.personalInfo || {}).length) detectedStep = 2;
      if ((parsed.education || []).length) detectedStep = 3;
      if ((parsed.skills || []).length) detectedStep = 4;
      if ((parsed.projects || []).length) detectedStep = 5;
      if ((parsed.experience || []).length) detectedStep = 6;
      if ((parsed.internship || []).length) detectedStep = 7;
      if ((parsed.certifications || []).length) detectedStep = 8;

      setStep(detectedStep);
    }
  }, []);

  // ✅ Auto-save
  useEffect(() => {
    localStorage.setItem("resumeData", JSON.stringify(resumeData));
  }, [resumeData]);

  // ✅ Update data
  const updateData = (section, newData) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: newData,
    }));
  };

  // ✅ Navigation
  const goPrevious = () => setStep((prev) => prev - 1);
  const goNext = () => setStep((prev) => prev + 1);

  const goToDashboard = () => {
    if (confirm("Save progress and return to dashboard?")) {
      navigate("/dashboard");
    }
  };

  // ===============================
  // ✅ COUNT LOGIC
  // ===============================
  const incrementResumeCount = () => {
    let count = parseInt(localStorage.getItem("resumeCount") || "0");
    count++;
    localStorage.setItem("resumeCount", count);
  };

  // ===============================
  // ✅ PREVIEW
  // ===============================
  const goToPreview = async () => {
    setLoading(true);

    try {
      // ✅ COMPRESS DATA
      const compressed = LZString.compressToEncodedURIComponent(
        JSON.stringify(resumeData)
      );

      // ✅ increment count
      incrementResumeCount();

      setTimeout(() => {
        navigate(`/resume-preview?data=${compressed}`);
        setLoading(false);
      }, 500);

    } catch (err) {
      console.error(err);
      alert("Error generating preview");
      setLoading(false);
    }
  };

  const stepTitles = [
    "Personal Info", "Education", "Skills", "Projects",
    "Experience", "Internships", "Certifications", "Template", "Preview"
  ];

  const renderStep = () => {
    const steps = [
      <PersonalInfo data={resumeData.personalInfo} updateData={(d) => updateData("personalInfo", d)} />,
      <Education data={resumeData.education} updateData={(d) => updateData("education", d)} />,
      <Skills data={resumeData.skills} updateData={(d) => updateData("skills", d)} />,
      <Projects data={resumeData.projects} updateData={(d) => updateData("projects", d)} />,
      <Experience data={resumeData.experience} updateData={(d) => updateData("experience", d)} />,
      <Internship data={resumeData.internship} updateData={(d) => updateData("internship", d)} />,
      <Certifications data={resumeData.certifications} updateData={(d) => updateData("certifications", d)} />,
      <TemplateSelector
        selected={resumeData.template}
        setSelected={(t) => updateData("template", t)}
      />,
    ];

    return steps[step - 1];
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`min-h-screen ${darkMode ? 'bg-gradient-to-br from-slate-900/95 via-indigo-900/60 to-slate-900/95' : 'bg-gradient-to-br from-gray-50 via-white to-gray-50'}`}
    >
      <div className="max-w-6xl mx-auto p-6 md:p-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button onClick={goToDashboard}>
            <ArrowLeft />
          </button>

          <h1 className="text-3xl font-bold">
            Resume Builder
          </h1>

          <div className="w-24" />
        </div>

        {/* Stepper */}
        <Stepper step={step} totalSteps={9} titles={stepTitles} />

        {/* Content */}
        <div className="my-8">{renderStep()}</div>

        {/* Footer */}
        {/* <div className="flex justify-between">
          {step > 1 && <button onClick={goPrevious}>Previous</button>}

          {step < 8 && <button onClick={goNext} className="">Next</button>}

          {step === 8 && (
            <button onClick={goToPreview}>
              {loading ? "Loading..." : "Preview & Download"}
            </button>
          )}
        </div> */}
       {/* Footer */}
<div className="flex justify-between">
  {step > 1 && (
    <button
      onClick={goPrevious}
      className={`px-6 py-2 rounded-2xl font-semibold transition-colors duration-200 ${
        darkMode 
          ? 'bg-gray-700 text-white hover:bg-gray-600'
          : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
      }`}
    >
      Previous
    </button>
  )}

  {step < 8 && (
    <button
      onClick={goNext}
      className={`px-6 py-2 rounded-2xl font-semibold transition-colors duration-200 ${
        darkMode
          ? 'bg-indigo-600 text-white hover:bg-indigo-500'
          : 'bg-indigo-500 text-white hover:bg-indigo-600'
      }`}
    >
      Next
    </button>
  )}

  {step === 8 && (
    <button
      onClick={goToPreview}
      className={`px-6 py-2 rounded-2xl font-semibold transition-colors duration-200 ${
        darkMode
          ? 'bg-green-600 text-white hover:bg-green-500'
          : 'bg-green-500 text-white hover:bg-green-600'
      }`}
    >
      {loading ? "Loading..." : "Preview & Download"}
    </button>
  )}
</div>

      </div>
    </motion.div>
  );
}