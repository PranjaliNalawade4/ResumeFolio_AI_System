import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../ThemeProvider";
import Input from "../../Input";

export default function Experience({ data, updateData }) {
  const { darkMode } = useTheme();
  const [exp, setExp] = useState([]);

  useEffect(() => {
    if (data) setExp(data);
  }, [data]);

  const handleChange = (index, e) => {
    const updated = [...exp];
    updated[index][e.target.name] = e.target.value;
    setExp(updated);
    updateData(updated);
  };

  const handleCheckbox = (index, e) => {
    const updated = [...exp];
    updated[index].isCurrent = e.target.checked;

    // optional smart behavior
    if (e.target.checked) {
      updated[index].duration = "Present";
    }

    setExp(updated);
    updateData(updated);
  };

  const addExp = () => {
    setExp([
      ...exp,
      {
        company: "",
        role: "",
        duration: "",
        location: "",
        description: "",
        isCurrent: false,
        tech: "" // ✅ added
      }
    ]);
  };

  const removeExp = (index) => {
    const updated = exp.filter((_, i) => i !== index);
    setExp(updated);
    updateData(updated);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className={`max-w-4xl mx-auto ${darkMode ? 'bg-gradient-to-br from-slate-900/95 via-orange-900/60 to-slate-900/95 backdrop-blur-3xl p-8 rounded-3xl shadow-2xl border border-white/20 shadow-orange-500/25' : 'bg-gradient-to-br from-white/90 via-gray-50 to-white/90 backdrop-blur-3xl p-8 rounded-3xl shadow-xl border border-gray-200/50 shadow-orange-300/20'}`}>
        
        <h2 className={`text-2xl ${darkMode ? 'text-white' : 'text-gray-900'} mb-6 font-semibold`}>
          Experience
        </h2>

        {exp.map((item, index) => (
          <div key={index} className="grid md:grid-cols-3 gap-4 mb-6">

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
              placeholder="Duration (e.g., 2022 - Present)"
              value={item.duration}
              onChange={(e) => handleChange(index, e)}
              darkMode={darkMode}
            />

            {/* Location */}
            <Input 
              name="location"
              placeholder="Location"
              value={item.location}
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

            {/* Currently Working */}
            <div className="flex items-center gap-2 col-span-3">
              <input
                type="checkbox"
                checked={item.isCurrent || false}
                onChange={(e) => handleCheckbox(index, e)}
              />
              <label className={darkMode ? "text-gray-200" : "text-gray-700"}>
                Currently Working
              </label>
            </div>

            {/* Description */}
            <div className="col-span-3">
              <textarea
                name="description"
                placeholder="Describe your work (e.g., Developed features, improved performance...)"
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

            {/* Remove */}
            <motion.button
              onClick={() => removeExp(index)}
              className={`col-span-3 ${darkMode ? 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/30' : 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/50'} text-sm font-medium py-2 px-4 rounded-xl transition-all`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Remove Experience
            </motion.button>
          </div>
        ))}

        <motion.button
          onClick={addExp}
          className={`w-full md:w-auto mt-4 ${darkMode ? 'bg-orange-500/90 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl border border-orange-400/30' : 'bg-orange-500/90 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl border border-orange-400/50'} text-sm font-medium py-3 px-6 rounded-xl transition-all`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          + Add Experience
        </motion.button>
      </div>
    </motion.div>
  );
}

// import { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { useTheme } from "../../ThemeProvider";
// import Input from "../../Input"; // Import from src/

// export default function Experience({ data, updateData }) {
//   const { darkMode } = useTheme();
//   const [exp, setExp] = useState([]);

//   useEffect(() => {
//     if (data) setExp(data);
//   }, [data]); // ✅ Fixed: added data dependency

//   const handleChange = (index, e) => {
//     const updated = [...exp];
//     updated[index][e.target.name] = e.target.value;
//     setExp(updated);
//     updateData(updated);
//   };

//   const addExp = () => {
//     setExp([...exp, { company: "", role: "", duration: "" }]); // ✅ SAME logic
//   };

//   const removeExp = (index) => {
//     const updated = exp.filter((_, i) => i !== index);
//     setExp(updated);
//     updateData(updated);
//   };

//   return (
//     <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
//       <div className={`max-w-4xl mx-auto ${darkMode ? 'bg-gradient-to-br from-slate-900/95 via-orange-900/60 to-slate-900/95 backdrop-blur-3xl p-8 rounded-3xl shadow-2xl border border-white/20 shadow-orange-500/25' : 'bg-gradient-to-br from-white/90 via-gray-50 to-white/90 backdrop-blur-3xl p-8 rounded-3xl shadow-xl border border-gray-200/50 shadow-orange-300/20'}`}>
        
//         <h2 className={`text-2xl ${darkMode ? 'text-white' : 'text-gray-900'} mb-6 font-semibold`}>
//           Experience
//         </h2>

//         {/* EXACT 3-column grid like Education */}
//         {exp.map((item, index) => (
//           <div key={index} className="grid md:grid-cols-3 gap-4 mb-6">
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
//             <Input 
//               name="duration" 
//               placeholder="Duration (e.g., 2022 - Present)" 
//               value={item.duration} 
//               onChange={(e) => handleChange(index, e)} 
//               darkMode={darkMode} 
//             />

//             <motion.button
//               onClick={() => removeExp(index)}
//               className={`col-span-3 ${darkMode ? 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/30' : 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/50'} text-sm font-medium py-2 px-4 rounded-xl transition-all`}
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//             >
//               Remove Experience
//             </motion.button>
//           </div>
//         ))}

//         {/* Add Button - IDENTICAL to all others */}
//         <motion.button
//           onClick={addExp}
//           className={`w-full md:w-auto mt-4 ${darkMode ? 'bg-orange-500/90 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl border border-orange-400/30' : 'bg-orange-500/90 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl border border-orange-400/50'} text-sm font-medium py-3 px-6 rounded-xl transition-all`}
//           whileHover={{ scale: 1.02 }}
//           whileTap={{ scale: 0.98 }}
//         >
//           + Add Experience
//         </motion.button>
//       </div>
//     </motion.div>
//   );
// }