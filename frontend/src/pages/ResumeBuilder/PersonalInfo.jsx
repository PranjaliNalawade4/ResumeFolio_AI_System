import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../ThemeProvider";
import Input from "../../Input";

export default function PersonalInfo({ data, updateData }) {
  const { darkMode } = useTheme();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    summary: "",        // ✅ NEW
   // profileImage: null  // ✅ NEW
  });

  useEffect(() => {
    if (data) setForm(data);
  }, [data]);

  const handleChange = (e) => {
    const newForm = { ...form, [e.target.name]: e.target.value };
    setForm(newForm);
    updateData(newForm);
  };

  // ✅ Handle image upload separately
  // const handleImageUpload = (e) => {
  //   const file = e.target.files[0];
  //   if (file) {
  //     const newForm = { ...form, profileImage: file };
  //     setForm(newForm);
  //     updateData(newForm);
  //   }
  // };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto"
    >
      <div
        className={`p-8 rounded-3xl shadow-2xl border ${
          darkMode
            ? "bg-gradient-to-br from-slate-900/95 via-purple-900/60 to-slate-900/95 backdrop-blur-3xl border-white/20 shadow-purple-500/25"
            : "bg-gradient-to-br from-white/90 via-gray-50 to-white/90 backdrop-blur-3xl border-gray-200/50 shadow-gray-400/20"
        }`}
      >
        <h2
          className={`text-3xl font-bold mb-8 ${
            darkMode
              ? "bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent"
              : "text-gray-900"
          }`}
        >
          Personal Information
        </h2>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-6">
          <Input name="name" placeholder="Full Name *" value={form.name} onChange={handleChange} darkMode={darkMode} type="text" />
          <Input name="email" placeholder="Email *" value={form.email} onChange={handleChange} darkMode={darkMode} type="email" />
          <Input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} darkMode={darkMode} type="tel" />
          <Input name="location" placeholder="Location" value={form.location} onChange={handleChange} darkMode={darkMode} />
          <Input name="linkedin" placeholder="LinkedIn URL" value={form.linkedin} onChange={handleChange} darkMode={darkMode} />
          <Input name="github" placeholder="GitHub URL" value={form.github} onChange={handleChange} darkMode={darkMode} />
        </div>

        {/* ✅ Profile Image Upload */}
        {/* <div className="mt-6">
          <label className={`block mb-2 font-medium ${darkMode ? "text-gray-200" : "text-gray-700"}`}>
            Profile Image
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="w-full p-2 rounded-xl border"
          />
        </div> */}

        {/* ✅ Professional Summary */}
        <div className="mt-6">
          <label className={`block mb-2 font-medium ${darkMode ? "text-gray-200" : "text-gray-700"}`}>
            Professional Summary
          </label>
          <textarea
            name="summary"
            placeholder="Write a short professional summary..."
            value={form.summary}
            onChange={handleChange}
            rows={4}
            className={`w-full p-3 rounded-xl border focus:outline-none ${
              darkMode
                ? "bg-slate-800 text-white border-white/20"
                : "bg-white text-gray-900 border-gray-300"
            }`}
          />
        </div>
      </div>
    </motion.div>
  );
}







// import { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { useTheme } from "../../ThemeProvider";  // Fixed path for src/ structure
// import Input from "../../Input";  // Import reusable Input from src/

// export default function PersonalInfo({ data, updateData }) {
//   const { darkMode } = useTheme();
//   const [form, setForm] = useState({
//     name: "", email: "", phone: "", location: "", linkedin: "", github: ""
//   });

//   useEffect(() => {
//     if (data) setForm(data);
//   }, [data]);

//   const handleChange = (e) => {
//     const newForm = { ...form, [e.target.name]: e.target.value };
//     setForm(newForm);
//     updateData(newForm);  // Fixed: pass complete form object
//   };

//   return (
//     <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto">
//       <div className={`p-8 rounded-3xl shadow-2xl border ${darkMode ? 'bg-gradient-to-br from-slate-900/95 via-purple-900/60 to-slate-900/95 backdrop-blur-3xl border-white/20 shadow-purple-500/25' : 'bg-gradient-to-br from-white/90 via-gray-50 to-white/90 backdrop-blur-3xl border-gray-200/50 shadow-gray-400/20'}`}>
        
//         <h2 className={`text-3xl font-bold mb-8 ${darkMode ? 'bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent' : 'text-gray-900'}`}>
//           Personal Information
//         </h2>

//         {/* SAME exact grid structure */}
//         <div className="grid md:grid-cols-2 gap-6">
//           <Input 
//             name="name" 
//             placeholder="Full Name *" 
//             value={form.name} 
//             onChange={handleChange} 
//             darkMode={darkMode} 
//             type="text"
//           />
//           <Input 
//             name="email" 
//             placeholder="Email *" 
//             value={form.email} 
//             onChange={handleChange} 
//             darkMode={darkMode} 
//             type="email"
//           />
//           <Input 
//             name="phone" 
//             placeholder="Phone Number" 
//             value={form.phone} 
//             onChange={handleChange} 
//             darkMode={darkMode} 
//             type="tel"
//           />
//           <Input 
//             name="location" 
//             placeholder="Location" 
//             value={form.location} 
//             onChange={handleChange} 
//             darkMode={darkMode} 
//           />
//           <Input 
//             name="linkedin" 
//             placeholder="LinkedIn URL" 
//             value={form.linkedin} 
//             onChange={handleChange} 
//             darkMode={darkMode} 
//           />
//           <Input 
//             name="github" 
//             placeholder="GitHub URL" 
//             value={form.github} 
//             onChange={handleChange} 
//             darkMode={darkMode} 
//           />
//         </div>
//       </div>
//     </motion.div>
//   );
// }