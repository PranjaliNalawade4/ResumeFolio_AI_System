import { motion } from "framer-motion";
import { useTheme } from "../../ThemeProvider";

export default function TemplateSelector({ selected, setSelected }) {
  const { darkMode } = useTheme();

  const templates = [
    { id: "modern", name: "Modern" },
    { id: "classic", name: "Classic" },
    { id: "minimal", name: "Minimal" },
    { id: "professional", name: "Professional" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`min-h-screen ${darkMode ? 'bg-gradient-to-br from-slate-900/95 via-indigo-900/60 to-slate-900/95' : 'bg-gradient-to-br from-gray-50 via-white to-gray-50'}`}
    >
      <div className="max-w-6xl mx-auto p-8 md:p-12">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-16"
        >
          <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white drop-shadow-lg' : 'text-gray-900 drop-shadow-md'}`}>
            Choose Your Template 🎨
          </h1>
          <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Select a design that fits your professional style
          </p>
        </motion.div>

        {/* Template Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {templates.map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              onClick={() => setSelected(template.id)}
              className={`group cursor-pointer rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border-4 ${
                selected === template.id
                  ? 'border-indigo-400 ring-4 ring-indigo-500/30 scale-105'
                  : darkMode 
                    ? 'border-transparent hover:border-white/20 bg-gradient-to-b from-slate-800/80 to-gray-900/80 hover:bg-white/5'
                    : 'border-transparent hover:border-indigo-200/50 bg-white/90 hover:bg-white shadow-lg'
              }`}
              whileHover={{ y: -10 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Template Preview - New design */}
              <div className={`relative h-64 md:h-72 p-5 flex flex-col ${getTemplateBg(template.id)} overflow-hidden`}>
                
                {/* Name Header */}
                <div className="mb-6">
                  <div className={`h-10 w-3/4 rounded-xl mb-2 ${getTemplateNameStyle(template.id)}`}></div>
                  <div className="flex gap-2">
                    <div className="h-2 w-20 bg-gray-300 dark:bg-gray-500 rounded-full"></div>
                    <div className="h-2 w-16 bg-gray-300 dark:bg-gray-500 rounded-full"></div>
                    <div className="h-2 w-12 bg-gray-300 dark:bg-gray-500 rounded-full"></div>
                  </div>
                </div>

                {/* Two-column layout */}
                <div className="flex gap-4 flex-1">
                  
                  {/* Left Column - Main content */}
                  <div className="w-2/3 space-y-3">
                    
                    {/* Experience/Job Title */}
                    <div className="space-y-1">
                      <div className={`h-3 w-full rounded ${template.id === 'professional' ? 'bg-gradient-to-r from-gray-700 to-gray-500' : 'bg-gray-200 dark:bg-gray-500'}`}></div>
                      <div className="h-2.5 w-5/6 rounded bg-gray-200 dark:bg-gray-500"></div>
                      <div className="flex gap-1">
                        <div className="h-1.5 w-8 bg-emerald-400 rounded"></div>
                        <div className="h-1.5 w-10 bg-blue-400 rounded"></div>
                        <div className="h-1.5 w-6 bg-purple-400 rounded"></div>
                      </div>
                    </div>

                    {/* Skills/Another section */}
                    <div className="space-y-1.5">
                      <div className={`h-2.5 w-1/2 rounded-lg ${template.id === 'modern' ? 'bg-gradient-to-r from-indigo-400 to-purple-500' : 'bg-gray-300 dark:bg-gray-600'}`}></div>
                      <div className="flex flex-wrap gap-1.5">
                        {[...Array(5)].map((_, i) => (
                          <div key={i} className={`h-2.5 w-12 rounded-full ${template.id === 'minimal' ? 'bg-gray-400' : 'bg-gradient-to-r from-gray-400 to-gray-300'}`}></div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Right Column - Sidebar */}
                  <div className="w-1/3 space-y-3 pr-2">
                    
                    {/* Photo/Profile */}
                    <div className={`h-12 w-12 rounded-2xl mx-auto ${template.id === 'modern' ? 'bg-gradient-to-br from-orange-400 to-red-500 shadow-lg' : template.id === 'classic' ? 'bg-gradient-to-br from-blue-400 to-indigo-500' : 'bg-gray-300 dark:bg-gray-600 shadow-md'}`}></div>
                    
                    {/* Stats/Bars */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-indigo-400 rounded-full"></div>
                        <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${template.id === 'professional' ? 'bg-gradient-to-r from-green-500 to-emerald-600 w-4/5' : 'bg-indigo-400 w-3/4'}`}></div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                        <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${template.id === 'classic' ? 'bg-gradient-to-r from-blue-500 to-cyan-500 w-2/3' : 'bg-emerald-400 w-5/6'}`}></div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Selected overlay */}
                {selected === template.id && (
                  <div className="absolute inset-0 bg-indigo-500/20 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-white text-2xl font-bold drop-shadow-lg">✓ SELECTED</div>
                  </div>
                )}
              </div>

              {/* Template Info */}
              <div className={`p-6 ${darkMode ? 'bg-slate-800/80 backdrop-blur-xl' : 'bg-white/90 backdrop-blur-xl'}`}>
                <h3 className={`text-xl font-bold mb-2 ${
                  selected === template.id 
                    ? 'text-indigo-400' 
                    : darkMode 
                      ? 'text-white' 
                      : 'text-gray-900'
                }`}>
                  {template.name}
                </h3>
                <p className={`text-sm ${
                  selected === template.id 
                    ? 'text-indigo-300' 
                    : darkMode 
                      ? 'text-gray-400' 
                      : 'text-gray-600'
                }`}>
                  {template.name.toLowerCase()} resume design
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-20"
        >
          <p className={`text-lg mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Ready to customize your selected template?
          </p>
          {selected && (
            <div className={`inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-lg transition-all ${
              darkMode 
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg hover:shadow-indigo-500/25' 
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg hover:shadow-indigo-500/25'
            }`}>
              <span>✅ {selected.charAt(0).toUpperCase() + selected.slice(1)} Template Selected</span>
            </div>
          )}
        </motion.div>

      </div>
    </motion.div>
  );
}

// Helper functions for template-specific styling
function getTemplateBg(id) {
  switch(id) {
    case 'modern': return 'bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-slate-800/50 dark:via-indigo-900/30 dark:to-purple-900/30';
    case 'classic': return 'bg-gradient-to-b from-white to-gray-50 dark:from-slate-800 dark:to-slate-900';
    case 'minimal': return 'bg-white/70 dark:bg-slate-900/50 backdrop-blur-sm';
    case 'professional': return 'bg-gradient-to-r from-blue-50 to-emerald-50 dark:from-slate-800/70 dark:to-emerald-900/30';
    default: return 'bg-white';
  }
}

function getTemplateNameStyle(id) {
  switch(id) {
    case 'modern': return 'bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400';
    case 'classic': return 'bg-gradient-to-r from-gray-700 to-gray-500 dark:bg-gray-300';
    case 'minimal': return 'bg-gray-900 dark:bg-white';
    case 'professional': return 'bg-gradient-to-r from-blue-600 to-emerald-600 dark:from-blue-400 dark:to-emerald-400';
    default: return 'bg-gray-800';
  }
}