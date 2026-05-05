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
  ArrowUpRight
} from "lucide-react";

export default function Modern({ data }) {

  return (
    <div className="min-h-screen flex bg-gray-50 text-gray-900">

      {/* LEFT SIDEBAR */}
      <div className="w-full md:w-1/3 lg:w-1/4 bg-white shadow-xl p-8 flex flex-col justify-between">

        <div>
          {/* Name */}
          <h1 className="text-3xl font-black mb-4 leading-tight">
            {data.personalInfo?.fullName}
          </h1>

          {/* Titles */}
          {data.personalInfo?.titles && (
            <p className="text-sm text-gray-600 mb-6">
              {Array.isArray(data.personalInfo.titles)
                ? data.personalInfo.titles.join(" • ")
                : data.personalInfo.titles}
            </p>
          )}

          {/* Bio */}
          {data.personalInfo?.bio && (
            <p className="text-gray-700 text-sm leading-relaxed mb-8">
              {data.personalInfo.bio}
            </p>
          )}

          {/* Divider */}
          <div className="border-t my-6"></div>

          {/* Contact */}
          <div className="space-y-4 text-sm text-gray-700">
            {data.personalInfo?.phone && (
              <div className="flex items-center gap-2">
                <Phone size={16} /> {data.personalInfo.phone}
              </div>
            )}
            {data.personalInfo?.email && (
              <div className="flex items-center gap-2">
                <Mail size={16} /> {data.personalInfo.email}
              </div>
            )}
            {data.personalInfo?.location && (
              <div className="flex items-center gap-2">
                <MapPin size={16} /> {data.personalInfo.location}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <p className="text-xs text-gray-400 mt-10">
          © Portfolio
        </p>
      </div>

      {/* RIGHT CONTENT */}
      <div className="flex-1 p-8 md:p-12 space-y-12">

        {/* EDUCATION */}
        {data.education?.length > 0 && (
          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <GraduationCap /> Education
            </h2>

            <div className="space-y-6">
              {data.education.map((edu, i) => (
                <div key={i} className="border-l-4 border-indigo-500 pl-4">
                  <h3 className="font-semibold text-lg">{edu.degree}</h3>
                  <p className="text-sm text-gray-600">{edu.institution}</p>
                  <p className="text-sm text-gray-500">{edu.year}</p>
                  {edu.gpa && (
                    <p className="text-sm text-gray-500">GPA: {edu.gpa}</p>
                  )}
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* SKILLS */}
        {data.skills?.length > 0 && (
          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Code2 /> Skills
            </h2>

            <div className="flex flex-wrap gap-3">
              {data.skills.map((s, i) => (
                <span 
                  key={i} 
                  className="px-4 py-2 bg-gray-200 rounded-full text-sm font-medium hover:bg-gray-300 transition"
                >
                  {s.name}
                </span>
              ))}
            </div>
          </motion.section>
        )}

        {/* PROJECTS */}
        {data.projects?.length > 0 && (
          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <FolderKanban /> Projects
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {data.projects.map((p, i) => (
                <div key={i} className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
                  <h3 className="font-bold text-lg mb-2">{p.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{p.description}</p>

                  <p className="text-xs text-gray-500">
                    {p.startDate} - {p.endDate}
                  </p>

                  {p.techInput && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.techInput.split(",").map((tech, idx) => (
                        <span key={idx} className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {tech.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* ACTIVITIES */}
        {data.activities?.length > 0 && (
          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Users /> Activities
            </h2>

            <div className="space-y-6">
              {data.activities.map((a, i) => (
                <div key={i} className="border p-4 rounded-lg bg-white hover:shadow transition">
                  <h3 className="font-semibold">{a.name}</h3>
                  <p className="text-sm text-gray-600">{a.organization}</p>
                  <p className="text-xs text-gray-500">{a.timeline}</p>
                  <p className="text-sm text-gray-700 mt-2">{a.description}</p>
                </div>
              ))}
            </div>
          </motion.section>
        )}

      </div>
    </div>
  );
}