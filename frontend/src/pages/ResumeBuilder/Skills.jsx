import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../ThemeProvider";
import Input from "../../Input"; // Import from src/

export default function Skills({ data, updateData }) {
  const { darkMode } = useTheme();
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    if (data) setSkills(data);
  }, [data]);

  const handleChange = (index, e) => {
    const updated = [...skills];
    updated[index][e.target.name] = e.target.value;
    setSkills(updated);
    updateData(updated);
  };

  const addSkill = () => {
    setSkills([...skills, { name: "", category: "" }]);
  };

  const removeSkill = (index) => {
    const updated = skills.filter((_, i) => i !== index);
    setSkills(updated);
    updateData(updated);
  };

  const categories = ["Frontend", "Backend", "Database", "Tools", "DevOps", "Others"];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className={`max-w-4xl mx-auto ${darkMode ? 'bg-gradient-to-br from-slate-900/95 via-blue-900/60 to-slate-900/95 backdrop-blur-3xl p-8 rounded-3xl shadow-2xl border border-white/20 shadow-blue-500/25' : 'bg-gradient-to-br from-white/90 via-gray-50 to-white/90 backdrop-blur-3xl p-8 rounded-3xl shadow-xl border border-gray-200/50 shadow-blue-300/20'}`}>
        
        <h2 className={`text-2xl ${darkMode ? 'text-white' : 'text-gray-900'} mb-6 font-semibold`}>
          Skills
        </h2>

        {skills.map((skill, index) => (
          <div key={index} className="flex gap-4 mb-6 items-end">

            {/* Skill Name */}
            <div className="flex-1">
              <Input 
                name="name" 
                placeholder="Enter skill (e.g., JavaScript, React, Python)" 
                value={skill.name} 
                onChange={(e) => handleChange(index, e)} 
                darkMode={darkMode} 
              />
            </div>

            {/* Skill Category Dropdown */}
            <div>
              <select
                name="category"
                value={skill.category}
                onChange={(e) => handleChange(index, e)}
                className={`p-3 rounded-xl border ${
                  darkMode
                    ? "bg-slate-800 text-white border-white/20"
                    : "bg-white text-gray-900 border-gray-300"
                }`}
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Remove Button */}
            <motion.button
              onClick={() => removeSkill(index)}
              className={`text-sm font-medium py-2 px-4 rounded-xl transition-all ${darkMode ? 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/30' : 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/50'}`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Remove
            </motion.button>
          </div>
        ))}

        {/* Add Skill Button */}
        <motion.button
          onClick={addSkill}
          className={`w-full md:w-auto mt-4 ${darkMode ? 'bg-blue-500/90 hover:bg-blue-600 text-white shadow-lg hover:shadow-xl border border-blue-400/30' : 'bg-blue-500/90 hover:bg-blue-600 text-white shadow-lg hover:shadow-xl border border-blue-400/50'} text-sm font-medium py-3 px-6 rounded-xl transition-all`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          + Add Skill
        </motion.button>
      </div>
    </motion.div>
  );
}









// import { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { useTheme } from "../../ThemeProvider";
// import Input from "../../Input"; // Import from src/

// export default function Skills({ data, updateData }) {
//   const { darkMode } = useTheme();
//   const [skills, setSkills] = useState([]);

//   useEffect(() => {
//     if (data) setSkills(data);
//   }, [data]); // ✅ Fixed: added data dependency like Education

//   const handleChange = (index, e) => {
//     const updated = [...skills];
//     updated[index] = e.target.value;
//     setSkills(updated);
//     updateData(updated);
//   };

//   const addSkill = () => {
//     setSkills([...skills, ""]); // ✅ SAME logic
//   };

//   const removeSkill = (index) => {
//     const updated = skills.filter((_, i) => i !== index);
//     setSkills(updated);
//     updateData(updated);
//   };

//   return (
//     <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
//       <div className={`max-w-4xl mx-auto ${darkMode ? 'bg-gradient-to-br from-slate-900/95 via-blue-900/60 to-slate-900/95 backdrop-blur-3xl p-8 rounded-3xl shadow-2xl border border-white/20 shadow-blue-500/25' : 'bg-gradient-to-br from-white/90 via-gray-50 to-white/90 backdrop-blur-3xl p-8 rounded-3xl shadow-xl border border-gray-200/50 shadow-blue-300/20'}`}>
        
//         <h2 className={`text-2xl ${darkMode ? 'text-white' : 'text-gray-900'} mb-6 font-semibold`}>
//           Skills
//         </h2>

//         {/* SAME exact list.map structure as Education */}
//         {skills.map((skill, index) => (
//           <div key={index} className="flex gap-4 mb-6 items-end">
//             <div className="flex-1">
//               <Input 
//                 name={`skill-${index}`} 
//                 placeholder="Enter skill (e.g., JavaScript, React, Python)" 
//                 value={skill} 
//                 onChange={(e) => handleChange(index, e)} 
//                 darkMode={darkMode} 
//               />
//             </div>
            
//             <motion.button
//               onClick={() => removeSkill(index)}
//               className={`text-sm font-medium py-2 px-4 rounded-xl transition-all ${darkMode ? 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/30' : 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/50'}`}
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//             >
//               Remove
//             </motion.button>
//           </div>
//         ))}

//         {/* Add Item Button - EXACT same as Education */}
//         <motion.button
//           onClick={addSkill}
//           className={`w-full md:w-auto mt-4 ${darkMode ? 'bg-blue-500/90 hover:bg-blue-600 text-white shadow-lg hover:shadow-xl border border-blue-400/30' : 'bg-blue-500/90 hover:bg-blue-600 text-white shadow-lg hover:shadow-xl border border-blue-400/50'} text-sm font-medium py-3 px-6 rounded-xl transition-all`}
//           whileHover={{ scale: 1.02 }}
//           whileTap={{ scale: 0.98 }}
//         >
//           + Add Skill
//         </motion.button>
//       </div>
//     </motion.div>
//   );
// }