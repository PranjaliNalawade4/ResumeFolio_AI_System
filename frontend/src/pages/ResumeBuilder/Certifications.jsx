import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../ThemeProvider";
import Input from "../../Input"; // Import from src/

export default function Certifications({ data, updateData }) {
  const { darkMode } = useTheme();
  const [certs, setCerts] = useState([]);

  useEffect(() => {
    if (data) setCerts(data);
  }, [data]); // ✅ Fixed: added data dependency

  const handleChange = (index, e) => {
    const updated = [...certs];
    updated[index][e.target.name] = e.target.value;
    setCerts(updated);
    updateData(updated);
  };

  const addCert = () => {
    setCerts([...certs, { name: "", issuer: "" }]); // ✅ SAME logic
  };

  const removeCert = (index) => {
    const updated = certs.filter((_, i) => i !== index);
    setCerts(updated);
    updateData(updated);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className={`max-w-4xl mx-auto ${darkMode ? 'bg-gradient-to-br from-slate-900/95 via-indigo-900/60 to-slate-900/95 backdrop-blur-3xl p-8 rounded-3xl shadow-2xl border border-white/20 shadow-indigo-500/25' : 'bg-gradient-to-br from-white/90 via-gray-50 to-white/90 backdrop-blur-3xl p-8 rounded-3xl shadow-xl border border-gray-200/50 shadow-indigo-300/20'}`}>
        
        <h2 className={`text-2xl ${darkMode ? 'text-white' : 'text-gray-900'} mb-6 font-semibold`}>
          Certifications
        </h2>

        {/* EXACT 2-column grid like Projects/Internship */}
        {certs.map((item, index) => (
          <div key={index} className="grid md:grid-cols-2 gap-4 mb-6">
            <Input 
              name="name" 
              placeholder="Certificate Name" 
              value={item.name} 
              onChange={(e) => handleChange(index, e)} 
              darkMode={darkMode} 
            />
            <Input 
              name="issuer" 
              placeholder="Issuer (e.g., Coursera, Udemy)" 
              value={item.issuer} 
              onChange={(e) => handleChange(index, e)} 
              darkMode={darkMode} 
            />

            <motion.button
              onClick={() => removeCert(index)}
              className={`col-span-2 ${darkMode ? 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/30' : 'bg-red-500/90 hover:bg-red-600 text-white shadow-lg hover:shadow-xl border border-red-400/50'} text-sm font-medium py-2 px-4 rounded-xl transition-all`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Remove Certification
            </motion.button>
          </div>
        ))}

        {/* Add Button - IDENTICAL to all others */}
        <motion.button
          onClick={addCert}
          className={`w-full md:w-auto mt-4 ${darkMode ? 'bg-indigo-500/90 hover:bg-indigo-600 text-white shadow-lg hover:shadow-xl border border-indigo-400/30' : 'bg-indigo-500/90 hover:bg-indigo-600 text-white shadow-lg hover:shadow-xl border border-indigo-400/50'} text-sm font-medium py-3 px-6 rounded-xl transition-all`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          + Add Certification
        </motion.button>
      </div>
    </motion.div>
  );
}