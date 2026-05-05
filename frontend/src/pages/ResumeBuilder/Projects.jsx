import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../ThemeProvider";
import Input from "../../Input"; // Import from src/

export default function Projects({ data, updateData }) {
  const { darkMode } = useTheme();
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    if (data) setProjects(data);
  }, [data]); // ✅ Fixed: added data dependency

  const handleChange = (index, e) => {
    const updated = [...projects];
    updated[index][e.target.name] = e.target.value;
    setProjects(updated);
    updateData(updated);
  };

  const addProject = () => {
    setProjects([...projects, { title: "", description: "", tech: "", duration: "" }]);
  };

  const removeProject = (index) => {
    const updated = projects.filter((_, i) => i !== index);
    setProjects(updated);
    updateData(updated);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className={`max-w-4xl mx-auto ${darkMode ? 'bg-gradient-to-br from-slate-900/95 via-purple-900/60 to-slate-900/95 backdrop-blur-3xl p-8 rounded-3xl shadow-2xl border border-white/20 shadow-purple-500/25' : 'bg-gradient-to-br from-white/90 via-gray-50 to-white/90 backdrop-blur-3xl p-8 rounded-3xl shadow-xl border border-gray-200/50 shadow-purple-300/20'}`}>
        
        <h2 className={`text-2xl ${darkMode ? 'text-white' : 'text-gray-900'} mb-6 font-semibold`}>
          Projects
        </h2>

        {projects.map((proj, index) => (
          <div key={index} className="space-y-4 mb-6">
            <div className="grid md:grid-cols-2 gap-4">

              {/* Title */}
              <Input 
                name="title" 
                placeholder="Project Title" 
                value={proj.title} 
                onChange={(e) => handleChange(index, e)} 
                darkMode={darkMode} 
              />

              {/* Tech */}
              <Input 
                name="tech" 
                placeholder="Technologies Used (React, Node.js...)" 
                value={proj.tech} 
                onChange={(e) => handleChange(index, e)} 
                darkMode={darkMode} 
              />

              {/* Duration */}
              <Input 
                name="duration" 
                placeholder="Duration (e.g., Jan 2023 - Mar 2023)" 
                value={proj.duration} 
                onChange={(e) => handleChange(index, e)} 
                darkMode={darkMode} 
              />

              {/* Description (full width) */}
              <div className="col-span-2">
                <textarea
                  name="description"
                  placeholder="Project Description (e.g., Built feature X using Y...)"
                  value={proj.description}
                  onChange={(e) => handleChange(index, e)}
                  rows={4}
                  className={`w-full p-3 rounded-xl border ${
                    darkMode
                      ? "bg-slate-800 text-white border-white/20"
                      : "bg-white text-gray-900 border-gray-300"
                  }`}
                />
              </div>

            </div>

            {/* Remove button */}
            <motion.button
              onClick={() => removeProject(index)}
              className={`w-full md:w-auto ${darkMode ? 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/30' : 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/50'} text-sm font-medium py-2 px-4 rounded-xl transition-all`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Remove Project
            </motion.button>
          </div>
        ))}

        {/* Add Project Button */}
        <motion.button
          onClick={addProject}
          className={`w-full md:w-auto mt-4 ${darkMode ? 'bg-purple-500/90 hover:bg-purple-600 text-white shadow-lg hover:shadow-xl border border-purple-400/30' : 'bg-purple-500/90 hover:bg-purple-600 text-white shadow-lg hover:shadow-xl border border-purple-400/50'} text-sm font-medium py-3 px-6 rounded-xl transition-all`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          + Add Project
        </motion.button>
      </div>
    </motion.div>
  );
}

// import { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { useTheme } from "../../ThemeProvider";
// import Input from "../../Input"; // Import from src/

// export default function Projects({ data, updateData }) {
//   const { darkMode } = useTheme();
//   const [projects, setProjects] = useState([]);

//   useEffect(() => {
//     if (data) setProjects(data);
//   }, [data]); // ✅ Fixed: added data dependency

//   const handleChange = (index, e) => {
//     const updated = [...projects];
//     updated[index][e.target.name] = e.target.value;
//     setProjects(updated);
//     updateData(updated);
//   };

//   const addProject = () => {
//     setProjects([...projects, { title: "", description: "" }]); // ✅ SAME logic
//   };

//   const removeProject = (index) => {
//     const updated = projects.filter((_, i) => i !== index);
//     setProjects(updated);
//     updateData(updated);
//   };

//   return (
//     <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
//       <div className={`max-w-4xl mx-auto ${darkMode ? 'bg-gradient-to-br from-slate-900/95 via-purple-900/60 to-slate-900/95 backdrop-blur-3xl p-8 rounded-3xl shadow-2xl border border-white/20 shadow-purple-500/25' : 'bg-gradient-to-br from-white/90 via-gray-50 to-white/90 backdrop-blur-3xl p-8 rounded-3xl shadow-xl border border-gray-200/50 shadow-purple-300/20'}`}>
        
//         <h2 className={`text-2xl ${darkMode ? 'text-white' : 'text-gray-900'} mb-6 font-semibold`}>
//           Projects
//         </h2>

//         {/* SAME exact structure as Education/Skills */}
//         {projects.map((proj, index) => (
//           <div key={index} className="space-y-4 mb-6">
//             <div className="grid md:grid-cols-2 gap-4">
//               <Input 
//                 name="title" 
//                 placeholder="Project Title" 
//                 value={proj.title} 
//                 onChange={(e) => handleChange(index, e)} 
//                 darkMode={darkMode} 
//               />
              
//               <Input 
//                 name="description" 
//                 placeholder="Project Description" 
//                 value={proj.description} 
//                 onChange={(e) => handleChange(index, e)} 
//                 darkMode={darkMode} 
//                 multiline 
//               />
//             </div>

//             <motion.button
//               onClick={() => removeProject(index)}
//               className={`w-full md:w-auto ${darkMode ? 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/30' : 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/50'} text-sm font-medium py-2 px-4 rounded-xl transition-all`}
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//             >
//               Remove Project
//             </motion.button>
//           </div>
//         ))}

//         {/* Add Item Button - IDENTICAL to Education/Skills */}
//         <motion.button
//           onClick={addProject}
//           className={`w-full md:w-auto mt-4 ${darkMode ? 'bg-purple-500/90 hover:bg-purple-600 text-white shadow-lg hover:shadow-xl border border-purple-400/30' : 'bg-purple-500/90 hover:bg-purple-600 text-white shadow-lg hover:shadow-xl border border-purple-400/50'} text-sm font-medium py-3 px-6 rounded-xl transition-all`}
//           whileHover={{ scale: 1.02 }}
//           whileTap={{ scale: 0.98 }}
//         >
//           + Add Project
//         </motion.button>
//       </div>
//     </motion.div>
//   );
// }