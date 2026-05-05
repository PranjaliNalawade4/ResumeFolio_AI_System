// import React, { useEffect, useState } from "react";

// export default function History() {
//   const [history, setHistory] = useState([]);

//   useEffect(() => {
//     const saved = JSON.parse(localStorage.getItem("history")) || [];
//     setHistory(saved.reverse()); // latest first
//   }, []);

//   const deleteItem = (index) => {
//     const updated = [...history];
//     updated.splice(index, 1);
//     setHistory(updated);
//     localStorage.setItem("history", JSON.stringify(updated.reverse()));
//   };

//   if (history.length === 0) {
//     return <h2 className="text-center mt-10">No History Found</h2>;
//   }

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-6">History</h1>

//       {history.map((item, index) => (
//         <div
//           key={index}
//           className="border p-4 rounded-lg mb-4 flex justify-between items-center"
//         >
//           <div>
//             <p><b>Type:</b> {item.type}</p>
//             <p><b>Date:</b> {item.date}</p>
//             <p className="text-sm break-all">{item.link}</p>
//           </div>

//           <div className="flex gap-2">
//             <a
//               href={item.link}
//               target="_blank"
//               rel="noreferrer"
//               className="bg-blue-500 text-white px-3 py-1 rounded"
//             >
//               Open
//             </a>

//             <button
//               onClick={() => navigator.clipboard.writeText(item.link)}
//               className="bg-green-500 text-white px-3 py-1 rounded"
//             >
//               Copy
//             </button>

//             <button
//               onClick={() => deleteItem(index)}
//               className="bg-red-500 text-white px-3 py-1 rounded"
//             >
//               Delete
//             </button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }