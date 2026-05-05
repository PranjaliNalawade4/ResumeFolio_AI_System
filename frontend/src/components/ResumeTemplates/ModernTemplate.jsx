import React from "react";
import { useTheme } from "../../ThemeProvider";

export default function ModernTemplate({ data }) {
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
        // className="w-[210mm] min-h-[297mm] bg-white border-4 border-gray-200 shadow-xl print:shadow-none print:border print:bg-white"
        className="w-[210mm] min-h-[297mm] bg-white shadow-xl print:shadow-none"
        style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", lineHeight: "1.55", fontSize: "12px" }}
      >

        {/* 🔹 HEADER */}
        {/* <div className="pt-12 pb-8 px-12 text-center border-b-4 border-gray-300 bg-gray-50"> */}
        <div className="pt-12 pb-8 px-12 text-center border-b-4">

          {/* {personalInfo?.profilePic ? (
            <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 border-4 border-white shadow-lg flex items-center justify-center overflow-hidden">
              <img
                src={personalInfo.profilePic}
                alt="Profile"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          ) : (
            personalInfo?.name && (
              <div className="w-24 h-24 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full mx-auto mb-4 border-4 border-white shadow-lg flex items-center justify-center">
                <span className="text-2xl font-bold text-white">
                  {personalInfo.name.charAt(0).toUpperCase()}
                </span>
              </div>
            )
          )} */}

          {personalInfo?.name && (
            <h1 className="text-2xl font-bold tracking-wide uppercase text-gray-900 mb-2">
              {personalInfo.name}
            </h1>
          )}

          {personalInfo?.professional_title && (
            <h2 className="text-lg font-semibold text-gray-700 uppercase tracking-widest mb-6">
              {personalInfo.professional_title}
            </h2>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-6 max-w-lg mx-auto">
            {personalInfo?.phone && <div className="flex items-center justify-center gap-2"><span>📞</span>{personalInfo.phone}</div>}
            {personalInfo?.email && <div className="flex items-center justify-center gap-2"><span>📧</span>{personalInfo.email}</div>}
            {personalInfo?.location && <div className="flex items-center justify-center gap-2"><span>📍</span>{personalInfo.location}</div>}
          </div>

          {personalInfo?.linkedin && (
            <div className="border-t pt-4 text-sm text-gray-600">
              <span>LinkedIn:</span> {personalInfo.linkedin}
            </div>
          )}
          {personalInfo?.github && (
            <div className="text-sm text-gray-600">
              <span>GitHub:</span> {personalInfo.github}
            </div>
          )}

          {personalInfo?.summary && (
            <div className="mt-6 pt-4 border-t">
              <p className="text-sm italic text-gray-700 leading-relaxed max-w-xl mx-auto">
                {personalInfo.summary}
              </p>
            </div>
          )}
        </div>

        <div className="p-8 space-y-6">

          {/* 🔹 SKILLS */}
          {hasData(skills) && (
            <section className="break-inside-avoid">
              <h2 className="text-lg font-bold uppercase tracking-wide pb-2 border-b-2 mb-4">
                Skills
              </h2>
              <div className="flex flex-wrap gap-1">
                {skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-gray-100 border text-x font-medium rounded-full text-gray-800"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* 🔹 EXPERIENCE */}
          {hasData(experience) && (
            <section className="break-inside-avoid">
              <h2 className="text-lg font-bold uppercase tracking-wide pb-2 border-b-2 mb-4">
                Professional Experience
              </h2>

              {experience.map((exp, i) => (
                <div key={i} className="mb-6 pb-4 border-b border-gray-200 last:border-b-0 last:mb-0">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-base">{exp.role}</h3>
                    <span className="text-sm font-medium text-gray-600">{exp.duration}</span>
                  </div>
                  <p className="font-semibold text-gray-800 mb-2">{exp.company}</p>
                  
                  {exp.location && (
                    <p className="text-sm text-gray-600 italic mb-3">{exp.location}</p>
                  )}
                  
                  {exp.tech && (
                    <p className="text-sm font-medium text-blue-700 mb-3 bg-blue-50 px-2 py-1 rounded inline-block">
                      Technologies: {exp.tech}
                    </p>
                  )}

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

          {/* 🔹 INTERNSHIPS */}
          {hasData(internship) && (
            <section className="break-inside-avoid">
              <h2 className="text-lg font-bold uppercase tracking-wide pb-2 border-b-2 border-gray-300 mb-4">
                Internships
              </h2>

              {internship.map((intern, i) => (
                <div key={i} className="mb-4 pb-3 border-b border-gray-200 last:border-b-0 last:mb-0">
                  <div className="flex justify-between mb-1">
                    <h3 className="font-bold text-base">{intern.role}</h3>
                    {intern.duration && <span className="text-sm text-gray-600">{intern.duration}</span>}
                  </div>
                  <p className="font-semibold text-gray-800">{intern.company}</p>
                </div>
              ))}
            </section>
          )}

          {/* 🔹 EDUCATION */}
          {hasData(education) && (
            <section className="break-inside-avoid">
              <h2 className="text-lg font-bold uppercase tracking-wide pb-2 border-b-2 border-gray-300 mb-4">
                Education
              </h2>

              {education.map((edu, i) => (
                <div key={i} className="mb-4 pb-3 border-b border-gray-200 last:border-b-0 last:mb-0">
                  <h3 className="font-bold text-base mb-1">{edu.degree}</h3>
                  <p className="font-semibold text-gray-800">{edu.school}</p>
                  <p className="text-sm text-gray-600 mt-1">
                    {edu.year} {edu.field && `• ${edu.field}`}
                  </p>
                </div>
              ))}
            </section>
          )}

          {/* 🔹 PROJECTS */}
          {hasData(projects) && (
            <section className="break-inside-avoid">
              <h2 className="text-lg font-bold uppercase tracking-wide pb-2 border-b-2 border-gray-300 mb-4">
                Projects
              </h2>

              {projects.map((proj, i) => (
                <div key={i} className="mb-4 pb-3 border-b border-gray-200 last:border-b-0 last:mb-0">
                  <h3 className="font-bold text-base mb-1">{proj.title}</h3>
                  <p className="text-sm font-medium text-gray-700 mb-2 uppercase tracking-wide">
                    {proj.tech}
                  </p>
                  <p className="text-sm leading-relaxed text-gray-700">
                    {proj.description}
                  </p>
                </div>
              ))}
            </section>
          )}

          {/* 🔹 CERTIFICATIONS */}
          {hasData(certifications) && (
            <section className="break-inside-avoid">
              <h2 className="text-lg font-bold uppercase tracking-wide pb-2 border-b-2 border-gray-300 mb-4">
                Certifications
              </h2>

              <div className="space-y-2">
                {certifications.map((cert, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0 text-sm">
                    <span className="font-medium text-gray-800">{cert.name}</span>
                    <span className="font-semibold text-gray-600">{cert.issuer}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>

      </div>

      {/* ✅ PRINT STYLES */}
      {/* <style jsx>{`
        @media print {
          body { 
            margin: 0 !important; 
            padding: 0 !important; 
            background: white !important;
          }
          #resume { 
            box-shadow: none !important; 
            margin: 0 !important; 
            border: 1px solid #ddd !important;
            font-size: 11px !important;
          }
          section { 
            page-break-inside: avoid !important; 
          }
        }
          
      `}</style> */}
   <style>
  {`
    @media print {
      body { 
        margin: 0;
        background: white;
      }

      #resume {
        border: none !important;
        box-shadow: none !important;
      }

      section {
        page-break-inside: avoid;
      }
    }
  `}
</style>
    </div>
  );
}