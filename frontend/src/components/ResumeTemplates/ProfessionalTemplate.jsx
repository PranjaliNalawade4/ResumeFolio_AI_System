import React from "react";
import { useTheme } from "../../ThemeProvider";

export default function ProfessionalTemplate({ data }) {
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
        <div className="text-center border-b pb-6 mb-6 break-inside-avoid">
          <h1 className="text-3xl md:text-2xl font-bold tracking-wide uppercase">
            {personalInfo?.name}
          </h1>

          {personalInfo?.professional_title && (
            <p className="text-lg text-gray-500 mt-1">
              {personalInfo.professional_title}
            </p>
          )}

          <div className="flex flex-wrap justify-center gap-4 text-sm mt-3">
            {personalInfo?.email && <span>📧 {personalInfo.email}</span>}
            {personalInfo?.phone && <span>📞 {personalInfo.phone}</span>}
            {personalInfo?.linkedin && <span>💼 {personalInfo.linkedin}</span>}
            {personalInfo?.github && <span>🐙 {personalInfo.github}</span>}
            {personalInfo?.location && <span>📍 {personalInfo.location}</span>}
          </div>

          {personalInfo?.summary && (
            <p className="mt-4 max-w-2xl mx-auto text-sm italic">
              {personalInfo.summary}
            </p>
          )}
        </div>

        {/* 🔥 GRID AUTO ADJUST */}
        <div className={`grid gap-6 ${hasData(experience) && hasData(skills) ? "md:grid-cols-2" : "grid-cols-1"}`}>

          {/* LEFT SIDE */}
          <div className="space-y-6">

            {/* EXPERIENCE */}
            {hasData(experience) && (
              <section className="break-inside-avoid">
                <h2 className="text-xl font-bold border-b pb-2 mb-3">
                  Experience
                </h2>

                {experience.map((exp, i) => (
                  <div key={i} className="mb-4">
                    <div className="flex justify-between">
                      <h3 className="font-semibold text-lg">{exp.role}</h3>
                      <span className="text-sm text-gray-500">
                        {exp.duration}
                      </span>
                    </div>

                    <p className="text-gray-600">
                      {exp.company} {exp.location && `• ${exp.location}`}
                    </p>

                    {exp.tech && (
                      <p className="text-sm text-blue-500">
                        Tech: {exp.tech}
                      </p>
                    )}

                    {exp.description && (
                      <ul className="list-disc ml-5 text-sm mt-2">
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
                <h2 className="text-xl font-bold border-b pb-2 mb-3">
                  Education
                </h2>

                {education.map((edu, i) => (
                  <div key={i} className="mb-3">
                    <p className="font-semibold">
                      {edu.degree} 
                      {/* ({edu.field}) */}
                    </p>
                    <p className="text-sm text-gray-600">
                      {edu.school} • {edu.year}
                    </p>
                  </div>
                ))}
              </section>
            )}

          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-6">

            {/* SKILLS */}
            {hasData(skills) && (
              <section className="break-inside-avoid">
                <h2 className="text-xl font-bold border-b pb-2 mb-3">
                  Skills
                </h2>

                <div className="flex flex-wrap gap-2">
                  {skills.map((s, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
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
                <h2 className="text-xl font-bold border-b pb-2 mb-3">
                  Projects
                </h2>

                {projects.map((proj, i) => (
                  <div key={i} className="mb-3">
                    <p className="font-semibold">{proj.title}</p>
                    <p className="text-sm text-gray-500">{proj.tech}</p>
                    <p className="text-sm">{proj.description}</p>
                  </div>
                ))}
              </section>
            )}

            {/* CERTIFICATIONS */}
            {hasData(certifications) && (
              <section className="break-inside-avoid">
                <h2 className="text-xl font-bold border-b pb-2 mb-3">
                  Certifications
                </h2>

                {certifications.map((c, i) => (
                  <p key={i} className="text-sm">
                    {c.name} — {c.issuer}
                  </p>
                ))}
              </section>
            )}

            {/* INTERNSHIPS */}
            {hasData(internship) && (
              <section className="break-inside-avoid">
                <h2 className="text-xl font-bold border-b pb-2 mb-3">
                  Internships
                </h2>

                {internship.map((intern, i) => (
                  <div key={i} className="mb-2">
                    <p className="font-semibold">{intern.role}</p>
                    <p className="text-sm text-gray-500">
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