import React from "react";
import html2pdf from "html2pdf.js";

export default function SimpleReport() {

  // ✅ Fetch data safely
  // const user = JSON.parse(localStorage.getItem("user")) || {};

  // const username =
  //   user?.name ||
  //   user?.fullName ||
  //   user?.username ||
  //   "-";

  const resumeCount = localStorage.getItem("resumeCount") || 0;
  const portfolioCount = localStorage.getItem("portfolioCount") || 0;
  const analyzerCount = localStorage.getItem("analyzerCount") || 0;

  // ✅ Download PDF
  const downloadPDF = () => {
    const element = document.getElementById("report");

    html2pdf()
      .set({
        margin: 0.5,
        filename: "Simple_Report.pdf",
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "a4" }
      })
      .from(element)
      .save();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* HEADER */}
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">📊 Report</h1>

        <button
          onClick={downloadPDF}
          className="px-5 py-2 bg-indigo-600 text-white rounded-lg"
        >
          Download PDF
        </button>
      </div>

      {/* REPORT TABLE */}
      <div id="report" className="bg-white p-6 rounded-xl shadow-md">

        <table className="w-full border border-gray-300">

          {/* HEADER */}
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 border">Field</th>
              <th className="p-3 border">Value</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>

            {/* <tr>
              <td className="p-3 border font-semibold">Username</td>
              <td className="p-3 border">{username}</td>
            </tr> */}

            <tr>
              <td className="p-3 border font-semibold">Resumes Created</td>
              <td className="p-3 border">{resumeCount}</td>
            </tr>

            <tr>
              <td className="p-3 border font-semibold">Portfolios Created</td>
              <td className="p-3 border">{portfolioCount}</td>
            </tr>

            <tr>
              <td className="p-3 border font-semibold">Analyzer Used</td>
              <td className="p-3 border">{analyzerCount}</td>
            </tr>

          </tbody>
        </table>

      </div>
    </div>
  );
}