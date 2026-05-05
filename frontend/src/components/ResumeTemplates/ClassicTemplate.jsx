import React from "react";
import { useTheme } from "../../ThemeProvider";

export default function ClassicTemplate({ data }) {
  const { darkMode } = useTheme();

  const {
    personalInfo,
    education,
    skills,
    projects,
    experience,
    internship,
    certifications
  } = data || {};

  const hasData = (section) => Array.isArray(section) && section.length > 0;

  return (
    <div className="flex justify-center bg-gray-100 print:bg-white">

      {/* ✅ A4 CONTAINER */}
      <div
        id="resume"
        className={`w-[210mm] min-h-[297mm] p-[12mm] ${
          darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
        }`}
        style={{ fontFamily: "Arial, sans-serif" }}
      >

        {/* 🔹 HEADER */}
        <div className="text-center border-b pb-6 mb-6 break-inside-avoid border-black">
          <h1 className="text-3xl md:text-2xl font-bold tracking-wide uppercase ">
            {personalInfo?.name}
          </h1>

          {personalInfo?.professional_title && (
            <p className="text-lg font-medium mt-2">
              {personalInfo.professional_title}
            </p>
          )}

          <div className="flex flex-wrap justify-center gap-6 text-sm mt-4 border-t pt-3 border-black">
           {personalInfo?.email && <span>📧 {personalInfo.email}</span>}
            {personalInfo?.phone && <span>📞 {personalInfo.phone}</span>}
            {personalInfo?.linkedin && <span>💼 {personalInfo.linkedin}</span>}
            {personalInfo?.github && <span>🐙 {personalInfo.github}</span>}
            {personalInfo?.location && <span>📍 {personalInfo.location}</span>}
          </div>

          {personalInfo?.summary && (
            // <p className="mt-4 text-sm leading-relaxed max-w-2xl mx-auto border-l-4 border-black pl-4">
          <p className="mt-4 text-sm leading-relaxed max-w-2xl ">

              {personalInfo.summary}
            </p>
          )}
        </div>

        {/* 🔥 GRID AUTO ADJUST */}
        <div className={`grid gap-8 ${hasData(experience) && hasData(skills) ? "md:grid-cols-2" : "grid-cols-1"}`}>

          {/* LEFT SIDE */}
          <div className="space-y-8">

            {/* EXPERIENCE */}
            {hasData(experience) && (
              <section className="break-inside-avoid">
                <h2 className="text-xl font-bold  uppercase tracking-wide">
                  Experience
                </h2>

                {experience.map((exp, i) => (
                  <div key={i} className="mb-6 pb-4 border-b border-gray-300">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-lg">{exp.role}</h3>
                      <span className="text-sm font-medium">
                        {exp.duration}
                      </span>
                    </div>

                    <p className="font-semibold text-gray-800 mb-2">
                      {exp.company} {exp.location && `• ${exp.location}`}
                    </p>

                    {exp.tech && (
                      <p className="text-sm font-medium mb-2">
                        {exp.tech}
                      </p>
                    )}

                    {exp.description && (
                      <ul className="list-disc ml-6 text-sm leading-relaxed">
                        {exp.description.split("\n").map((d, idx) => (
                          <li key={idx}>{d}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </section>
            )}

            {/* EDUCATION */}
            {hasData(education) && (
              <section className="break-inside-avoid">
                <h2 className="text-xl font-bold uppercase tracking-wide">
                  Education
                </h2>

                {education.map((edu, i) => (
                  <div key={i} className="mb-4 pb-3 border-b border-gray-200">
                    <p className="font-bold text-lg">
                      {edu.degree} 
                    </p>
                    <p className="text-sm font-medium">
                      {edu.school} • {edu.year}
                    </p>
                  </div>
                ))}
              </section>
            )}

          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-8">

            {/* SKILLS */}
            {hasData(skills) && (
              <section className="break-inside-avoid">
                <h2 className="text-xl font-bold  uppercase tracking-wide mb-4">
                  Skills
                </h2>

                <div className="grid grid-cols-2 gap-2">
                  {skills.map((s, i) => (
                    <span
                      key={i}
                      className=" px-3 py-2 border border-black text-sm font-medium inline-block"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* PROJECTS */}
            {hasData(projects) && (
              <section className="break-inside-avoid">
                <h2 className="text-xl font-bold uppercase tracking-wide">
                  Projects
                </h2>

                {projects.map((proj, i) => (
                  <div key={i} className="mb-4 pb-3 border-b border-gray-200">
                    <p className="font-bold">{proj.title}</p>
                    <p className="text-sm font-medium">{proj.tech}</p>
                    <p className="text-sm leading-relaxed">{proj.description}</p>
                  </div>
                ))}
              </section>
            )}

            {/* CERTIFICATIONS */}
            {hasData(certifications) && (
              <section className="break-inside-avoid">
                <h2 className="text-xl font-bold uppercase tracking-wide">
                  Certifications
                </h2>

                {certifications.map((c, i) => (
                  <p key={i} className="text-sm font-medium mb-2 pb-1 border-b border-gray-200">
                    {c.name} — {c.issuer}
                  </p>
                ))}
              </section>
            )}

            {/* INTERNSHIPS */}
            {hasData(internship) && (
              <section className="break-inside-avoid">
                <h2 className="text-xl font-bold uppercase tracking-wide">
                  Internships
                </h2>

                {internship.map((intern, i) => (
                  <div key={i} className="mb-3 pb-2 border-b border-gray-200">
                    <p className="font-bold">{intern.role}</p>
                    <p className="text-sm font-medium">
                      {intern.company}
                    </p>
                  </div>
                ))}
              </section>
            )}

          </div>
        </div>

      </div>

      {/* PRINT FIX */}
      <style>
        {`
        @media print {
          body { margin: 0; }
          section { page-break-inside: avoid; }
        }
        `}
      </style>
    </div>
  );
}