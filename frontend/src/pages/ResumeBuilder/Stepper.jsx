export default function Stepper({ step }) {
  const steps = [
    "Personal",
    "Education",
    "Skills",
    "Projects",
    "Experience",
    "Internship",
    "Certifications",
    "Template"
  ];

  return (
    <div className="flex items-center justify-between mb-10 relative">

      {/* Progress Line */}
      <div className="absolute top-5 left-0 w-full h-1 bg-gray-300">
        <div
          className="h-1 bg-blue-600 transition-all duration-300"
          style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
        />
      </div>

      {/* Steps */}
      {steps.map((label, index) => {
        const stepNumber = index + 1;

        return (
          <div key={index} className="flex flex-col items-center z-10">

            {/* Circle */}
            <div
              className={`w-10 h-10 flex items-center justify-center rounded-full font-bold transition
              ${
                step >= stepNumber
                  ? "bg-blue-600 text-white"
                  : "bg-gray-300 text-gray-600"
              }`}
            >
              {stepNumber}
            </div>

            {/* Label */}
            <span className="text-xs mt-2 text-center w-20 dark:text-white">
              {label}
            </span>

          </div>
        );
      })}
    </div>
  );
}