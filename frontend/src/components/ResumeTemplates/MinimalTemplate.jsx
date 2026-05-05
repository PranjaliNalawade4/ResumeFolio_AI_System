import React from "react";
import { useTheme } from "../../ThemeProvider";

export default function MinimalTemplate({ data }) {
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
    <div className="flex justify-center bg-gray-50 print:bg-white p-4 print:p-0">

      {/* ✅ A4 CONTAINER */}
      <div
        id="resume"
        className="w-[210mm] min-h-[297mm] bg-white text-gray-900 print:shadow-none shadow-lg border"
        style={{ fontFamily: "Georgia, 'Times New Roman', Times, serif", lineHeight: "1.6", fontSize: "13px" }}
      >

        {/* HEADER */}
        <div className="pt-8 pb-6 px-8 text-center border-b-2 border-gray-300">
          {personalInfo?.name && (
            <h1 className="text-2xl font-bold uppercase tracking-wide text-gray-900 mb-2">
              {personalInfo.name}
            </h1>
          )}
          
          {personalInfo?.professional_title && (
            <h2 className="text-lg font-semibold text-gray-700 uppercase tracking-wide mb-4">
              {personalInfo.professional_title}
            </h2>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-gray-600 mb-4 max-w-lg mx-auto">
            {personalInfo?.phone && <div>📞 {personalInfo.phone}</div>}
            {personalInfo?.email && <div>📧 {personalInfo.email}</div>}
            {personalInfo?.location && <div>📍 {personalInfo.location}</div>}
          </div>

          {personalInfo?.linkedin && (
            <div className="text-sm text-gray-600 mb-2">💼 {personalInfo.linkedin}</div>
          )}
          {personalInfo?.github && (
            <div className="text-sm text-gray-600">🐙 {personalInfo.github}</div>
          )}

          {personalInfo?.summary && (
            <div className="mt-6 italic text-sm text-gray-700 border-t pt-4 max-w-2xl mx-auto">
              {personalInfo.summary}
            </div>
          )}
        </div>

        {/* CONTENT GRID */}
        <div className={`grid gap-0 px-8 py-8 ${hasData(experience) && hasData(skills) ? "md:grid-cols-2" : "grid-cols-1"}`}>
          
          {/* LEFT COLUMN */}
          <div className="space-y-8 pr-8 md:pr-12">

            {/* EDUCATION - Top priority for students */}
            {hasData(education) && (
              <section aria-labelledby="education-title">
                <h2 id="education-title" className="text-xl font-bold uppercase border-b pb-3 mb-6 tracking-wide">
                  Education
                </h2>
                {education.map((edu, i) => (
                  <div key={i} className="mb-5 pb-3 border-b last:border-b-0 last:mb-0">
                    <h2 className="font-bold text-lg mb-1">{edu.degree}</h2>
                    <p className="text-gray-700 font-medium">{edu.school}</p>
                    <p className="text-sm text-gray-600 mt-1">{edu.year}{edu.field && ` • ${edu.field}`}</p>
                  </div>
                ))}
              </section>
            )}

            {/* EXPERIENCE / INTERNSHIP */}
            {hasData(experience) && (
              <section aria-labelledby="experience-title">
                <h2 id="experience-title" className="text-xl font-bold uppercase border-b pb-3 mb-6 tracking-wide">
                  Experience
                </h2>
                {experience.map((exp, i) => (
                  <div key={i} className="mb-6 pb-4 border-b last:border-b-0 last:mb-0">
                    <div className="flex justify-between mb-1">
                      <h2 className="font-bold text-lg">{exp.role}</h2>
                      <span className="text-sm text-gray-600">{exp.duration}</span>
                    </div>
                    <p className="font-semibold text-gray-800 mb-2">{exp.company}</p>
                    {exp.tech && <p className="text-sm italic text-gray-600 mb-3">{exp.tech}</p>}
                    {exp.description && (
                      <ul className="list-disc ml-6 text-sm space-y-1">
                        {exp.description.split("\n").filter(Boolean).map((d, idx) => (
                          <li key={idx}>{d}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </section>
            )}

            {hasData(internship) && !hasData(experience) && (
              <section aria-labelledby="internship-title">
                <h2 id="internship-title" className="text-xl font-bold uppercase border-b pb-3 mb-6 tracking-wide">
                  Internships
                </h2>
                {internship.map((intern, i) => (
                  <div key={i} className="mb-4 pb-3 border-b last:border-b-0 last:mb-0">
                    <h3 className="font-bold text-lg mb-1">{intern.role}</h3>
                    <p className="font-semibold text-gray-800">{intern.company}</p>
                  </div>
                ))}
              </section>
            )}

          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-8 pl-8 md:pl-12">

            {/* SKILLS */}
            {hasData(skills) && (
              <section aria-labelledby="skills-title">
                <h2 id="skills-title" className="text-xl font-bold uppercase border-b pb-3 mb-6 tracking-wide">
                  Skills
                </h2>
                <div className="columns-2 gap-3">
                  {skills.map((s, i) => (
                    <div key={i} className="mb-2">
                      <span className="inline-block bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-800 border border-gray-300">
                        {s.name}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* PROJECTS */}
            {hasData(projects) && (
              <section aria-labelledby="projects-title">
                <h2 id="projects-title" className="text-xl font-bold uppercase border-b pb-3 mb-6 tracking-wide">
                  Projects
                </h2>
                {projects.map((proj, i) => (
                  <div key={i} className="mb-6 pb-4 border-b last:border-b-0 last:mb-0">
                    <h3 className="font-bold text-lg mb-1">{proj.title}</h3>
                    <p className="text-sm font-medium text-gray-600 italic mb-2">{proj.tech}</p>
                    <p className="text-sm leading-relaxed">{proj.description}</p>
                  </div>
                ))}
              </section>
            )}

            {/* CERTIFICATIONS */}
            {hasData(certifications) && (
              <section aria-labelledby="certifications-title">
                <h2 id="certifications-title" className="text-xl font-bold uppercase border-b pb-3 mb-6 tracking-wide">
                  Certifications
                </h2>
                <div className="space-y-3">
                  {certifications.map((c, i) => (
                    <div key={i} className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
                      <span className="font-medium text-sm">{c.name}</span>
                      <span className="text-xs font-semibold text-gray-600">{c.issuer}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

          </div>
        </div>

      </div>

      {/* PRINT STYLES */}
      <style jsx>{`
        @media print {
          body { margin: 0 !important; padding: 0 !important; }
          #resume { 
            box-shadow: none !important; 
            margin: 0 !important; 
            border: 1px solid #ccc !important;
          }
          section { page-break-inside: avoid !important; }
        }
      `}</style>
    </div>
  );
}