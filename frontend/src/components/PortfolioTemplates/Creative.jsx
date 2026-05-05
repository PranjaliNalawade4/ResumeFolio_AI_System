import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  FolderKanban,
  Users,
  ExternalLink,
} from "lucide-react";

export default function Creative({ data }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black text-white">

      {/* ================= HERO SECTION ================= */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-24 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
        >
          {data.personalInfo?.fullName || "Your Name"}
        </motion.h1>

        {/* Titles */}
        {data.personalInfo?.titles && (
          <p className="text-xl text-gray-300 mb-6">
            {Array.isArray(data.personalInfo.titles)
              ? data.personalInfo.titles.join(" • ")
              : data.personalInfo.titles}
          </p>
        )}

        {/* Bio */}
        {data.personalInfo?.bio && (
          <p className="max-w-2xl mx-auto text-gray-400 text-lg leading-relaxed">
            {data.personalInfo.bio}
          </p>
        )}
      </section>

      {/* ================= SKILLS ================= */}
      {data.skills?.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 md:px-12 py-16">
          <h2 className="text-3xl font-bold mb-10 flex items-center gap-2">
            <Code2 /> Skills
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {data.skills.map((skill, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="p-6 bg-white/5 border border-white/10 rounded-xl text-center hover:bg-white/10 transition"
              >
                <p className="font-semibold">{skill.name}</p>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* ================= PROJECTS ================= */}
      {data.projects?.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 md:px-12 py-16">
          <h2 className="text-3xl font-bold mb-10 flex items-center gap-2">
            <FolderKanban /> Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {data.projects.map((proj, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition shadow-lg"
              >
                <h3 className="text-xl font-bold mb-2">{proj.name}</h3>

                <p className="text-gray-400 mb-4">
                  {proj.description}
                </p>

                <p className="text-sm text-gray-500 mb-4">
                  {proj.startDate} - {proj.endDate}
                </p>

                {proj.techInput && (
                  <p className="text-sm text-gray-400 italic mb-4">
                    {proj.techInput}
                  </p>
                )}

                <button className="flex items-center gap-2 text-blue-400 hover:underline">
                  View Project <ExternalLink size={16} />
                </button>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* ================= EDUCATION ================= */}
      {data.education?.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 md:px-12 py-16">
          <h2 className="text-3xl font-bold mb-10 flex items-center gap-2">
            <GraduationCap /> Education
          </h2>

          <div className="space-y-6">
            {data.education.map((edu, i) => (
              <div
                key={i}
                className="p-6 bg-white/5 border border-white/10 rounded-xl"
              >
                <h3 className="text-lg font-bold">{edu.degree}</h3>
                <p className="text-gray-400">{edu.institution}</p>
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
        <section className="max-w-6xl mx-auto px-6 md:px-12 py-16">
          <h2 className="text-3xl font-bold mb-10 flex items-center gap-2">
            <Users /> Activities
          </h2>

          <div className="space-y-6">
            {data.activities.map((act, i) => (
              <div
                key={i}
                className="p-6 bg-white/5 border border-white/10 rounded-xl"
              >
                <h3 className="text-lg font-bold">{act.name}</h3>
                <p className="text-gray-400">{act.organization}</p>
                <p className="text-sm text-gray-500 mb-2">
                  {act.timeline}
                </p>
                <p className="text-gray-400">{act.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ================= FOOTER ================= */}
      <footer className="text-center py-12 border-t border-white/10 text-gray-500 text-sm">
        © {new Date().getFullYear()} {data.personalInfo?.fullName}
      </footer>
    </div>
  );
}