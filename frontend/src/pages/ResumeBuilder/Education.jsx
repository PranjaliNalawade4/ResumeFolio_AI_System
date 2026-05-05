import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../ThemeProvider";
import Input from "../../Input";

export default function Education({ data, updateData }) {
  const { darkMode } = useTheme();
  const [list, setList] = useState([]);

  useEffect(() => {
    if (data) setList(data);
  }, [data]);

  const handleChange = (index, e) => {
    const updated = [...list];
    let value = e.target.value;

    // ✅ Auto-detect score format
    if (e.target.name === "score") {
      if (value && !value.includes("%") && !isNaN(value)) {
        if (Number(value) <= 10) value = value ;
        else value = value;
      }
    }

    updated[index][e.target.name] = value;

    // ✅ Smart Degree Detection
    if (e.target.name === "degree") {
      if (["10th", "12th"].includes(value)) {
        updated[index].field = ""; // clear field
      }

      if (value === "BSc IT") {
        updated[index].field = "Information Technology";
      }

      if (value === "BSc CS") {
        updated[index].field = "Computer Science";
      }
    }

    setList(updated);
    updateData(updated);
  };

  const handleCheckbox = (index, e) => {
    const updated = [...list];
    updated[index].isCurrent = e.target.checked;
    setList(updated);
    updateData(updated);
  };

  const addItem = () => {
    setList([
      ...list,
      {
        school: "",
        degree: "",
        field: "",
        year: "",
        score: "",
        isCurrent: false, 
      },
    ]);
  };

  const removeItem = (index) => {
    const updated = list.filter((_, i) => i !== index);
    setList(updated);
    updateData(updated);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className={`max-w-4xl mx-auto ${darkMode ? 'bg-gradient-to-br from-slate-900/95 via-emerald-900/60 to-slate-900/95 backdrop-blur-3xl p-8 rounded-3xl shadow-2xl border border-white/20 shadow-emerald-500/25' : 'bg-gradient-to-br from-white/90 via-gray-50 to-white/90 backdrop-blur-3xl p-8 rounded-3xl shadow-xl border border-gray-200/50 shadow-emerald-300/20'}`}>
        
        <h2 className={`text-2xl ${darkMode ? 'text-white' : 'text-gray-900'} mb-6 font-semibold`}>
          Education
        </h2>

        {list.map((item, index) => (
          <div key={index} className="grid md:grid-cols-3 gap-4 mb-4">

            {/* School */}
            <Input 
              name="school"
              placeholder="School/College"
              value={item.school}
              onChange={(e) => handleChange(index, e)}
              darkMode={darkMode}
            />

            {/* Degree Dropdown */}
            <select
              name="degree"
              value={item.degree}
              onChange={(e) => handleChange(index, e)}
              className={`p-3 rounded-xl border ${
                darkMode
                  ? "bg-slate-800 text-white border-white/20"
                  : "bg-white text-gray-900 border-gray-300"
              }`}
            >
              <option value="">Select Degree</option>
              <option>10th</option>
              <option>12th</option>
              <option>BCA</option>
              <option>BCS</option>
              <option>BSc CS</option>
              <option>BSc IT</option>
              <option>MCA</option>
              <option>MSc CS</option>
              <option>BTech</option>
              <option>BE</option>
              <option>Diploma</option>
              <option>Other</option>
            </select>

            {/* ✅ Field (hidden for 10th/12th) */}
            {!["10th", "12th"].includes(item.degree) && (
              <Input 
                name="field"
                placeholder="Field / Branch"
                value={item.field}
                onChange={(e) => handleChange(index, e)}
                darkMode={darkMode}
              />
            )}

            {/* Year */}
            <Input 
              name="year"
              placeholder="Year"
              value={item.year}
              onChange={(e) => handleChange(index, e)}
              darkMode={darkMode}
            />

            {/* Score */}
            <Input 
              name="score"
              placeholder="CGPA / Percentage"
              value={item.score}
              onChange={(e) => handleChange(index, e)}
              darkMode={darkMode}
            />

            {/* ✅ Currently Studying */}
            <div className="flex items-center gap-2 col-span-3">
              <input
                type="checkbox"
                checked={item.isCurrent || false}
                onChange={(e) => handleCheckbox(index, e)}
              />
              <label className={darkMode ? "text-gray-200" : "text-gray-700"}>
                Currently Studying
              </label>
            </div>

            {/* Remove */}
            <button
              onClick={() => removeItem(index)}
              className={`col-span-3 ${darkMode ? 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/30' : 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/50'} text-sm font-medium py-2 px-4 rounded-xl transition-all`}
            >
              Remove
            </button>
          </div>
        ))}

        <motion.button
          onClick={addItem}
          className={`w-full md:w-auto mt-4 ${darkMode ? 'bg-emerald-500/90 hover:bg-emerald-600 text-white shadow-lg hover:shadow-xl border border-emerald-400/30' : 'bg-emerald-500/90 hover:bg-emerald-600 text-white shadow-lg hover:shadow-xl border border-emerald-400/50'} text-sm font-medium py-3 px-6 rounded-xl transition-all`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          + Add Education
        </motion.button>
      </div>
    </motion.div>
  );
}






// import { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { useTheme } from "../../ThemeProvider";
// import Input from "../../Input"; // Import from src/

// export default function Education({ data, updateData }) {
//   const { darkMode } = useTheme();
//   const [list, setList] = useState([]);

//   useEffect(() => {
//     if (data) setList(data);
//   }, [data]);

//   const handleChange = (index, e) => {
//     const updated = [...list];
//     updated[index][e.target.name] = e.target.value;
//     setList(updated);
//     updateData(updated);
//   };

//   const addItem = () => {
//     setList([...list, { school: "", degree: "", year: "" }]);
//   };

//   const removeItem = (index) => {
//     const updated = list.filter((_, i) => i !== index);
//     setList(updated);
//     updateData(updated);
//   };

//   return (
//     <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
//       <div className={`max-w-4xl mx-auto ${darkMode ? 'bg-gradient-to-br from-slate-900/95 via-emerald-900/60 to-slate-900/95 backdrop-blur-3xl p-8 rounded-3xl shadow-2xl border border-white/20 shadow-emerald-500/25' : 'bg-gradient-to-br from-white/90 via-gray-50 to-white/90 backdrop-blur-3xl p-8 rounded-3xl shadow-xl border border-gray-200/50 shadow-emerald-300/20'}`}>
        
//         <h2 className={`text-2xl ${darkMode ? 'text-white' : 'text-gray-900'} mb-6 font-semibold`}>
//           Education
//         </h2>

//         {/* SAME exact list.map structure */}
//         {list.map((item, index) => (
//           <div key={index} className="grid md:grid-cols-3 gap-4 mb-4">
//             <Input 
//               name="school" 
//               placeholder="School/College" 
//               value={item.school} 
//               onChange={(e) => handleChange(index, e)} 
//               darkMode={darkMode} 
//             />
//             <Input 
//               name="degree" 
//               placeholder="Degree" 
//               value={item.degree} 
//               onChange={(e) => handleChange(index, e)} 
//               darkMode={darkMode} 
//             />
//             <Input 
//               name="year" 
//               placeholder="Year" 
//               value={item.year} 
//               onChange={(e) => handleChange(index, e)} 
//               darkMode={darkMode} 
//             />

//             <button
//               onClick={() => removeItem(index)}
//               className={`col-span-3 ${darkMode ? 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/30' : 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/50'} text-sm font-medium py-2 px-4 rounded-xl transition-all`}
//             >
//               Remove
//             </button>
//           </div>
//         ))}

//         {/* Add Item Button */}
//         <motion.button
//           onClick={addItem}
//           className={`w-full md:w-auto mt-4 ${darkMode ? 'bg-emerald-500/90 hover:bg-emerald-600 text-white shadow-lg hover:shadow-xl border border-emerald-400/30' : 'bg-emerald-500/90 hover:bg-emerald-600 text-white shadow-lg hover:shadow-xl border border-emerald-400/50'} text-sm font-medium py-3 px-6 rounded-xl transition-all`}
//           whileHover={{ scale: 1.02 }}
//           whileTap={{ scale: 0.98 }}
//         >
//           + Add Education
//         </motion.button>
//       </div>
//     </motion.div>
//   );
// }