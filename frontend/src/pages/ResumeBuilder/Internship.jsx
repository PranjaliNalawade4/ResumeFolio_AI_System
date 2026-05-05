import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../ThemeProvider";
import Input from "../../Input"; // Import from src/

export default function Internship({ data, updateData }) {
  const { darkMode } = useTheme();
  const [intern, setIntern] = useState([]);

  useEffect(() => {
    if (data) setIntern(data);
  }, [data]); // ✅ Fixed: added data dependency

  const handleChange = (index, e) => {
    const updated = [...intern];
    updated[index][e.target.name] = e.target.value;
    setIntern(updated);
    updateData(updated);
  };

  const addIntern = () => {
    setIntern([
      ...intern,
      {
        company: "",
        role: "",
        duration: "",
        description: "",
        tech: ""
      }
    ]);
  };

  const removeIntern = (index) => {
    const updated = intern.filter((_, i) => i !== index);
    setIntern(updated);
    updateData(updated);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className={`max-w-4xl mx-auto ${darkMode ? 'bg-gradient-to-br from-slate-900/95 via-cyan-900/60 to-slate-900/95 backdrop-blur-3xl p-8 rounded-3xl shadow-2xl border border-white/20 shadow-cyan-500/25' : 'bg-gradient-to-br from-white/90 via-gray-50 to-white/90 backdrop-blur-3xl p-8 rounded-3xl shadow-xl border border-gray-200/50 shadow-cyan-300/20'}`}>
        
        <h2 className={`text-2xl ${darkMode ? 'text-white' : 'text-gray-900'} mb-6 font-semibold`}>
          Internships
        </h2>

        {/* EXACT 2-column grid */}
        {intern.map((item, index) => (
          <div key={index} className="grid md:grid-cols-2 gap-4 mb-6">

            {/* Company */}
            <Input 
              name="company" 
              placeholder="Company" 
              value={item.company} 
              onChange={(e) => handleChange(index, e)} 
              darkMode={darkMode} 
            />

            {/* Role */}
            <Input 
              name="role" 
              placeholder="Role" 
              value={item.role} 
              onChange={(e) => handleChange(index, e)} 
              darkMode={darkMode} 
            />

            {/* Duration */}
            <Input 
              name="duration" 
              placeholder="Duration (e.g., Jun 2023 - Aug 2023)" 
              value={item.duration} 
              onChange={(e) => handleChange(index, e)} 
              darkMode={darkMode} 
            />

            {/* Technologies */}
            <Input 
              name="tech" 
              placeholder="Technologies (React, Node.js...)" 
              value={item.tech} 
              onChange={(e) => handleChange(index, e)} 
              darkMode={darkMode} 
            />

            {/* Description */}
            <div className="col-span-2">
              <textarea
                name="description"
                placeholder="Describe your internship work (e.g., Built features, assisted backend...)"
                value={item.description}
                onChange={(e) => handleChange(index, e)}
                rows={4}
                className={`w-full p-3 rounded-xl border ${
                  darkMode
                    ? "bg-slate-800 text-white border-white/20"
                    : "bg-white text-gray-900 border-gray-300"
                }`}
              />
            </div>

            {/* Remove button */}
            <motion.button
              onClick={() => removeIntern(index)}
              className={`col-span-2 ${darkMode ? 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/30' : 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/50'} text-sm font-medium py-2 px-4 rounded-xl transition-all`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Remove Internship
            </motion.button>
          </div>
        ))}

        {/* Add Button */}
        <motion.button
          onClick={addIntern}
          className={`w-full md:w-auto mt-4 ${darkMode ? 'bg-cyan-500/90 hover:bg-cyan-600 text-white shadow-lg hover:shadow-xl border border-cyan-400/30' : 'bg-cyan-500/90 hover:bg-cyan-600 text-white shadow-lg hover:shadow-xl border border-cyan-400/50'} text-sm font-medium py-3 px-6 rounded-xl transition-all`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          + Add Internship
        </motion.button>
      </div>
    </motion.div>
  );
}

// import { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { useTheme } from "../../ThemeProvider";
// import Input from "../../Input"; // Import from src/

// export default function Internship({ data, updateData }) {
//   const { darkMode } = useTheme();
//   const [intern, setIntern] = useState([]);

//   useEffect(() => {
//     if (data) setIntern(data);
//   }, [data]); // ✅ Fixed: added data dependency

//   const handleChange = (index, e) => {
//     const updated = [...intern];
//     updated[index][e.target.name] = e.target.value;
//     setIntern(updated);
//     updateData(updated);
//   };

//   const addIntern = () => {
//     setIntern([...intern, { company: "", role: "" }]); // ✅ SAME logic
//   };

//   const removeIntern = (index) => {
//     const updated = intern.filter((_, i) => i !== index);
//     setIntern(updated);
//     updateData(updated);
//   };

//   return (
//     <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
//       <div className={`max-w-4xl mx-auto ${darkMode ? 'bg-gradient-to-br from-slate-900/95 via-cyan-900/60 to-slate-900/95 backdrop-blur-3xl p-8 rounded-3xl shadow-2xl border border-white/20 shadow-cyan-500/25' : 'bg-gradient-to-br from-white/90 via-gray-50 to-white/90 backdrop-blur-3xl p-8 rounded-3xl shadow-xl border border-gray-200/50 shadow-cyan-300/20'}`}>
        
//         <h2 className={`text-2xl ${darkMode ? 'text-white' : 'text-gray-900'} mb-6 font-semibold`}>
//           Internships
//         </h2>

//         {/* EXACT 2-column grid like Projects/Skills */}
//         {intern.map((item, index) => (
//           <div key={index} className="grid md:grid-cols-2 gap-4 mb-6">
//             <Input 
//               name="company" 
//               placeholder="Company" 
//               value={item.company} 
//               onChange={(e) => handleChange(index, e)} 
//               darkMode={darkMode} 
//             />
//             <Input 
//               name="role" 
//               placeholder="Role" 
//               value={item.role} 
//               onChange={(e) => handleChange(index, e)} 
//               darkMode={darkMode} 
//             />

//             <motion.button
//               onClick={() => removeIntern(index)}
//               className={`col-span-2 ${darkMode ? 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/30' : 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/50'} text-sm font-medium py-2 px-4 rounded-xl transition-all`}
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//             >
//               Remove Internship
//             </motion.button>
//           </div>
//         ))}

//         {/* Add Button - IDENTICAL to all others */}
//         <motion.button
//           onClick={addIntern}
//           className={`w-full md:w-auto mt-4 ${darkMode ? 'bg-cyan-500/90 hover:bg-cyan-600 text-white shadow-lg hover:shadow-xl border border-cyan-400/30' : 'bg-cyan-500/90 hover:bg-cyan-600 text-white shadow-lg hover:shadow-xl border border-cyan-400/50'} text-sm font-medium py-3 px-6 rounded-xl transition-all`}
//           whileHover={{ scale: 1.02 }}
//           whileTap={{ scale: 0.98 }}
//         >
//           + Add Internship
//         </motion.button>
//       </div>
//     </motion.div>
//   );
// }