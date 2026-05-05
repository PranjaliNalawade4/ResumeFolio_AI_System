import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "../../ThemeProvider";
import { ArrowLeft, Share2, Copy, ExternalLink } from "lucide-react";

import PersonalInfo from "./PersonalInfo";
import Education from "./Education";
import Skills from "./Skills";
import Projects from "./Projects";
import Activities from "./Activities";
import Stepper from "./Stepper";
import PortfolioTemplate from "./PortfolioTemplate";
import PortfolioPreview from "./PortfolioPreview";

export default function PortfolioBuilder() {
  const navigate = useNavigate();
  const { darkMode } = useTheme();

  const [step, setStep] = useState(1);
  const [shareLink, setShareLink] = useState("");
  const [copied, setCopied] = useState(false);

  const [portfolioData, setPortfolioData] = useState({
    personalInfo: {},
    education: [],
    skills: [],
    projects: [],
    activities: [],
    template: "classic",
  });

  // ===============================
  // ✅ LOAD DATA
  // ===============================
  useEffect(() => {
    const saved = localStorage.getItem("portfolioData");
    if (saved) {
      try {
        setPortfolioData(JSON.parse(saved));
      } catch {}
    }
  }, []);

  // ===============================
  // ✅ AUTO SAVE
  // ===============================
  useEffect(() => {
    localStorage.setItem("portfolioData", JSON.stringify(portfolioData));
  }, [portfolioData]);

  const updateData = (section, newData) => {
    setPortfolioData((prev) => ({
      ...prev,
      [section]: newData,
    }));
  };

  const goNext = () => setStep((prev) => Math.min(prev + 1, 7));
  const goPrevious = () => setStep((prev) => Math.max(prev - 1, 1));

  const goToDashboard = () => {
    if (window.confirm("Save progress and return to dashboard?")) {
      navigate("/dashboard");
    }
  };

  // ===============================
  // ✅ COUNT LOGIC
  // ===============================
  const incrementPortfolioCount = () => {
    let count = parseInt(localStorage.getItem("portfolioCount") || "0");
    count++;
    localStorage.setItem("portfolioCount", count);
  };

  // ===============================
  // ✅ GENERATE SHARE LINK (FIXED)
  // ===============================
  const generateShareLink = () => {
    if (shareLink) return;

    const id = Date.now().toString();

    // 🔥 REMOVE IMAGE (fix storage issue)
    const optimizedData = {
      ...portfolioData,
      personalInfo: {
        ...portfolioData.personalInfo,
        profilePic: "", // important fix
      },
    };

    try {
      localStorage.setItem(
        `portfolio_${id}`,
        JSON.stringify(optimizedData)
      );

      const url = `${window.location.origin}/portfolio/${id}`;
      setShareLink(url);
      incrementPortfolioCount();
    } catch (e) {
      alert("Storage full ❌ Remove image or reduce data");
      console.error(e);
    }
  };

  // ===============================
  // ✅ COPY LINK
  // ===============================
  const copyLink = async () => {
    if (!shareLink) return;

    await navigator.clipboard.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // ===============================
  // STEP TITLES
  // ===============================
  const stepTitles = [
    "Personal Info",
    "Education",
    "Skills",
    "Projects",
    "Activities",
    "Template",
    "Preview & Share",
  ];

  // ===============================
  // RENDER STEP
  // ===============================
  const renderStep = () => {
    const steps = [
      <PersonalInfo
        data={portfolioData.personalInfo}
        updateData={(d) => updateData("personalInfo", d)}
      />,

      <Education
        data={portfolioData.education}
        updateData={(d) => updateData("education", d)}
      />,

      <Skills
        data={portfolioData.skills}
        updateData={(d) => updateData("skills", d)}
      />,

      <Projects
        data={portfolioData.projects}
        updateData={(d) => updateData("projects", d)}
      />,

      <Activities
        data={portfolioData.activities}
        updateData={(d) => updateData("activities", d)}
      />,

      <PortfolioTemplate
        selected={portfolioData.template}
        setSelected={(template) =>
          setPortfolioData((prev) => ({ ...prev, template }))
        }
      />,

      // ===============================
      // ✅ FINAL STEP (PREVIEW + SHARE)
      // ===============================
      <div className="space-y-8">
        <PortfolioPreview
          data={portfolioData}
          onTemplateChange={(template) =>
            setPortfolioData((prev) => ({
              ...prev,
              template,
            }))
          }
        />

        <div className="text-center space-y-6">

          {/* Generate Link */}
          <button
            onClick={generateShareLink}
            disabled={shareLink}
            className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold"
          >
            {shareLink ? "Link Generated" : "Generate Share Link"}
          </button>

          {/* Show Link */}
          {shareLink && (
            <>
              <p className="text-sm break-all">{shareLink}</p>

              <div className="flex justify-center gap-4">
                <button
                  onClick={copyLink}
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>

                <a
                  href={shareLink}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-purple-600 text-white px-4 py-2 rounded"
                >
                  Open
                </a>
              </div>
            </>
          )}
        </div>
      </div>,
    ];

    return steps[step - 1];
  };

  // ===============================
  // UI
  // ===============================
  return (
    <motion.div className="min-h-screen p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <button onClick={goToDashboard}>
          <ArrowLeft />
        </button>

        <h1 className="text-2xl font-bold">
          Portfolio Builder
        </h1>

        <div />
      </div>

      {/* Stepper */}
      <Stepper step={step} totalSteps={7} titles={stepTitles} />

      {/* Content */}
      <div className="my-8">{renderStep()}</div>

      {/* Navigation */}
      {/* <div className="flex justify-between">
        {step > 1 && (
          <button onClick={goPrevious}>Previous</button>
        )}

        {step < 7 && (
          <button onClick={goNext} className="">Next</button>
        )}
      </div> */}
       {/* Navigation */}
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

  {step < 7 && (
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
</div>
    </motion.div>
  );
}