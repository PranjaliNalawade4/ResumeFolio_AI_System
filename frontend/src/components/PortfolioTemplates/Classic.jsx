import React from "react";
import { motion } from "framer-motion";
import { 
  User, 
  Play,
  GraduationCap,
  Code2,
  FolderKanban,
  Users,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight 
} from "lucide-react";

const colorMap = {
  slate: {
    border: "border-slate-200",
    bg: "bg-slate-50",
    top: "bg-slate-800",
    accent: "text-slate-700",
    hover: "hover:text-slate-900 hover:bg-slate-100"
  },
  blue: {
    border: "border-blue-200",
    bg: "bg-blue-50",
    top: "bg-blue-800",
    accent: "text-blue-700",
    hover: "hover:text-blue-900 hover:bg-blue-100"
  },
  emerald: {
    border: "border-emerald-200",
    bg: "bg-emerald-50",
    top: "bg-emerald-800",
    accent: "text-emerald-700",
    hover: "hover:text-emerald-900 hover:bg-emerald-100"
  }
};

export default function Classic({ data }) {
  const ClassicCard = ({ children, accentColor = "slate" }) => {
    const c = colorMap[accentColor];
    return (
      <motion.div 
        className={`p-8 rounded-lg border-l-8 ${c.border} ${c.bg} shadow-sm hover:shadow-md transition-all duration-300`}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.02 }}
      >
        <div className={`w-1 h-full absolute left-0 top-0 bg-gradient-to-b ${c.top}`}></div>
        <div className="relative">{children}</div>
      </motion.div>
    );
  };

  const MetricCard = ({ icon: Icon, label, value, accentColor = "slate" }) => {
    const c = colorMap[accentColor];
    return (
      <motion.div 
        className={`p-6 rounded-lg border ${c.border} ${c.bg} text-center hover:shadow-lg transition-all`}
        whileHover={{ scale: 1.05 }}
      >
        <div className={`w-14 h-14 mx-auto mb-3 rounded-lg ${c.top} flex items-center justify-center shadow-lg`}>
          <Icon className="w-7 h-7 text-white font-bold" />
        </div>
        <div className="text-3xl font-black text-gray-900 mb-1">{value || "—"}</div>
        <div className="text-sm font-medium uppercase tracking-wide text-gray-600">{label}</div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen max-w-6xl mx-auto px-8 py-16 bg-gradient-to-br from-gray-50 to-slate-100 text-gray-900">

      {/* HEADER */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="text-center mb-20 max-w-4xl mx-auto"
      >
        {/* Profile */}
        {/* <div className="mb-10 relative">
          {data.personalInfo?.profilePic ? (
            <div className="w-40 h-40 bg-gradient-to-br from-slate-200 to-gray-300 rounded-2xl mx-auto p-1 shadow-2xl border-4 border-white">
              <img
                src={data.personalInfo.profilePic}
                alt="Profile"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          ) : (
            <div className="w-40 h-40 bg-gradient-to-br from-slate-700 to-gray-900 rounded-2xl mx-auto flex items-center justify-center shadow-2xl border-4 border-white">
              <User className="text-white w-16 h-16" />
            </div>
          )}
        </div> */}

        {/* Name & Title */}
        <div className="mb-8">
          <h1 className="text-6xl font-black tracking-tight bg-gradient-to-r from-gray-900 to-slate-800 bg-clip-text text-transparent mb-4">
            {data.personalInfo?.fullName}
          </h1>
          
          {data.personalInfo?.titles && (
            <div className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-slate-800 to-gray-900 text-white rounded-2xl shadow-xl mb-6 backdrop-blur-sm">
              <Play className="w-6 h-6" />
              <span className="text-lg font-semibold leading-tight">
                {Array.isArray(data.personalInfo.titles)
                  ? data.personalInfo.titles.join(' • ')
                  : data.personalInfo.titles
                }
              </span>
            </div>
          )}
        </div>

        {/* Bio */}
        {data.personalInfo?.bio && (
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed italic font-light">
            "{data.personalInfo.bio}"
          </p>
        )}
      </motion.section>

      {/* METRICS */}
      <motion.section 
        className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <MetricCard icon={GraduationCap} label="Education" value={data.education?.length} accentColor="blue" />
        <MetricCard icon={Code2} label="Skills" value={data.skills?.length} accentColor="emerald" />
        <MetricCard icon={FolderKanban} label="Projects" value={data.projects?.length} accentColor="slate" />
        <MetricCard icon={Users} label="Activities" value={data.activities?.length} />
      </motion.section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* EDUCATION */}
        {data.education?.length > 0 && (
          <ClassicCard accentColor="blue">
            <div className="flex items-center gap-4 mb-8 pb-6 border-b-2 border-blue-100">
              <GraduationCap className="w-8 h-8 text-blue-600" />
              <h2 className="text-3xl font-black uppercase tracking-wide text-gray-900">
                Education
              </h2>
            </div>

            <div className="space-y-6">
              {data.education.map((edu, i) => (
                <motion.div 
                  key={i} 
                  className="group p-6 bg-white/50 rounded-xl border border-gray-200 hover:border-blue-300 transition-all"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-1">
                        {edu.degree}
                      </h3>
                      <p className="font-semibold text-gray-800">{edu.institution}</p>
                    </div>
                    <div className="text-right text-sm text-gray-600 min-w-[80px]">
                      <div>{edu.year}</div>
                      {edu.gpa && <div className="font-medium">{edu.gpa}</div>}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </ClassicCard>
        )}

        {/* SKILLS */}
        {data.skills?.length > 0 && (
          <ClassicCard accentColor="emerald">
            <div className="flex items-center gap-4 mb-8 pb-6 border-b-2 border-emerald-100">
              <Code2 className="w-8 h-8 text-emerald-600" />
              <h2 className="text-3xl font-black uppercase tracking-wide text-gray-900">
                Technical Skills
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {data.skills.map((skill, i) => (
                <motion.div 
                  key={i}
                  className="group p-4 border border-gray-200 rounded-lg hover:border-emerald-300 hover:bg-emerald-50 transition-all cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                >
                  <span className="text-lg font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors block">
                    {skill.name}
                  </span>
                  {skill.level && (
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div 
                        className="bg-emerald-500 h-2 rounded-full transition-all"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </ClassicCard>
        )}

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">

        {/* PROJECTS */}
        {data.projects?.length > 0 && (
          <ClassicCard accentColor="slate">
            <div className="flex items-center gap-4 mb-8 pb-6 border-b-2 border-slate-100">
              <FolderKanban className="w-8 h-8 text-slate-700" />
              <h2 className="text-3xl font-black uppercase tracking-wide text-gray-900">
                Projects
              </h2>
            </div>

            <div className="space-y-6">
              {data.projects.map((proj, i) => (
                <motion.div 
                  key={i}
                  className="group p-6 bg-white rounded-lg border border-gray-200 hover:border-slate-300 shadow-sm hover:shadow-md transition-all"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-slate-700 transition-colors">
                      {proj.name}
                    </h3>
                    <span className="text-sm font-medium text-gray-500 whitespace-nowrap">
                      {proj.startDate} - {proj.endDate}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    {proj.description}
                  </p>
                  {proj.techInput && (
                    <p className="text-sm text-gray-600 italic font-medium">
                      {proj.techInput}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </ClassicCard>
        )}

        {/* ACTIVITIES */}
        {data.activities?.length > 0 && (
          <ClassicCard accentColor="blue">
            <div className="flex items-center gap-4 mb-8 pb-6 border-b-2 border-blue-100">
              <Users className="w-8 h-8 text-blue-600" />
              <h2 className="text-3xl font-black uppercase tracking-wide text-gray-900">
                Extracurricular Activities
              </h2>
            </div>

            <div className="space-y-6">
              {data.activities.map((activity, i) => (
                <motion.div 
                  key={i}
                  className="group p-6 bg-white/80 rounded-lg border border-gray-200 hover:border-blue-300 transition-all"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {activity.name}
                    </h3>
                    <span className="text-sm font-medium text-gray-500 whitespace-nowrap">
                      {activity.timeline}
                    </span>
                  </div>
                  <p className="text-base text-gray-700 mb-3 leading-relaxed">
                    {activity.organization}
                  </p>
                  <p className="text-sm text-gray-600">
                    {activity.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </ClassicCard>
        )}

      </div>

      {/* CONTACT FOOTER */}
{/* CONTACT FOOTER */}
<motion.footer 
  className="mt-20 pt-12 border-t-4 border-slate-200 text-center"
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
>
  <div className="max-w-2xl mx-auto space-y-4 text-sm text-gray-600">
    
    <div className="flex items-center justify-center gap-6">
      
      {data.personalInfo?.phone && (
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4" />
          {data.personalInfo.phone}
        </div>
      )}

      {data.personalInfo?.email && (
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4" />
          {data.personalInfo.email}
        </div>
      )}

    </div>

    {data.personalInfo?.location && (
      <div className="flex items-center justify-center gap-2">
        <MapPin className="w-4 h-4" />
        {data.personalInfo.location}
      </div>
    )}

  </div>
</motion.footer>

    </div>
  );
}