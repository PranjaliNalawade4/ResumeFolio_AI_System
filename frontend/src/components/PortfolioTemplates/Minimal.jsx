import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  FolderKanban,
  Users,
  Mail,
  Phone,
  MapPin,
  ExternalLink
} from "lucide-react";

export default function Minimal({ data }) {
  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col md:flex-row">

      {/* ================= LEFT SIDEBAR ================= */}
      <aside className="md:w-1/3 lg:w-1/4 bg-gray-900 text-white p-10 flex flex-col justify-between">
        
        <div>
          {/* Name */}
          <h1 className="text-4xl font-black mb-4 leading-tight">
            {data.personalInfo?.fullName || "Your Name"}
          </h1>

          {/* Titles */}
          {data.personalInfo?.titles && (
            <p className="text-gray-400 mb-6">
              {Array.isArray(data.personalInfo.titles)
                ? data.personalInfo.titles.join(" • ")
                : data.personalInfo.titles}
            </p>
          )}

          {/* Bio */}
          {data.personalInfo?.bio && (
            <p className="text-gray-300 text-sm leading-relaxed">
              {data.personalInfo.bio}
            </p>
          )}
        </div>

        {/* Contact */}
        <div className="space-y-4 mt-10 text-sm text-gray-300">
          {data.personalInfo?.email && (
            <div className="flex items-center gap-2">
              <Mail size={16} /> {data.personalInfo.email}
            </div>
          )}
          {data.personalInfo?.phone && (
            <div className="flex items-center gap-2">
              <Phone size={16} /> {data.personalInfo.phone}
            </div>
          )}
          {data.personalInfo?.location && (
            <div className="flex items-center gap-2">
              <MapPin size={16} /> {data.personalInfo.location}
            </div>
          )}
        </div>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 p-8 md:p-12 space-y-16">

        {/* ================= SKILLS ================= */}
        {data.skills?.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Code2 /> Skills
            </h2>

            <div className="flex flex-wrap gap-3">
              {data.skills.map((skill, i) => (
                <motion.span
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium hover:bg-gray-200 transition"
                >
                  {skill.name}
                </motion.span>
              ))}
            </div>
          </section>
        )}

        {/* ================= PROJECTS ================= */}
        {data.projects?.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <FolderKanban /> Projects
            </h2>

            <div className="space-y-6">
              {data.projects.map((proj, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -4 }}
                  className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold">{proj.name}</h3>
                    <span className="text-sm text-gray-500">
                      {proj.startDate} - {proj.endDate}
                    </span>
                  </div>

                  <p className="text-gray-600 mb-3">
                    {proj.description}
                  </p>

                  {proj.techInput && (
                    <p className="text-sm text-gray-500 mb-3">
                      {proj.techInput}
                    </p>
                  )}

                  <button className="flex items-center gap-2 text-blue-600 text-sm hover:underline">
                    View Project <ExternalLink size={14} />
                  </button>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* ================= EDUCATION ================= */}
        {data.education?.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <GraduationCap /> Education
            </h2>

            <div className="space-y-4">
              {data.education.map((edu, i) => (
                <div key={i} className="border-l-4 border-gray-800 pl-4">
                  <h3 className="font-semibold">{edu.degree}</h3>
                  <p className="text-gray-600">{edu.institution}</p>
                  <p className="text-sm text-gray-500">
                    {edu.year} {edu.gpa && `• ${edu.gpa}`}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ================= ACTIVITIES ================= */}
        {data.activities?.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Users /> Activities
            </h2>

            <div className="space-y-4">
              {data.activities.map((act, i) => (
                <div key={i} className="border-l-4 border-gray-800 pl-4">
                  <h3 className="font-semibold">{act.name}</h3>
                  <p className="text-gray-600">{act.organization}</p>
                  <p className="text-sm text-gray-500">
                    {act.timeline}
                  </p>
                  <p className="text-gray-600 text-sm mt-1">
                    {act.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

      </main>
    </div>
  );
}