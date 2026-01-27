

// import React, { useEffect, useState } from "react";
// import { fetchAllJournals, deleteJournal } from "../../services/journalServices";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";

// const SaveJournalPage = () => {
//   const [journals, setJournals] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const token = localStorage.getItem("token");

//   const loadJournals = async () => {
//     try {
//       const response = await fetchAllJournals(token);
//       if (Array.isArray(response)) {
//         setJournals(response);
//       } else {
//         throw new Error("Invalid data format from server");
//       }
//     } catch (err) {
//       console.error("Failed to fetch journals:", err);
//       setError("Failed to fetch journal entries.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadJournals();
//   }, [token]);

//   const handleDelete = async (id) => {
//     try {
//       await deleteJournal(id, token);
//       toast.success("Journal deleted successfully!");
//       loadJournals(); // Reload list
//     } catch (err) {
//       console.error("Delete failed:", err);
//       toast.error("Failed to delete journal.");
//     }
//   };

//   if (loading) return <p className="text-center">Loading...</p>;
//   if (error) return <p className="text-center text-red-500">{error}</p>;

//   return (
//     <div className="bg-white p-6 rounded-xl shadow mb-10">
//       <h2 className="text-2xl font-semibold text-green-600 mb-6">
//         Your Journal Entries
//       </h2>

//       {journals.length === 0 ? (
//         <p>No journals found.</p>
//       ) : (
//         journals.map((entry) => (
//           <div key={entry._id} className="border-b pb-4 mb-6">
//             <p><strong>Title:</strong> {entry.title}</p>
//             <p><strong>Content:</strong> {entry.content}</p>
//             {entry.mood && <p><strong>Mood:</strong> {entry.mood}</p>}
//             {entry.image && (
//               <img
//                 src={`http://localhost:3000/uploads/${entry.image}`}
//                 alt="Journal"
//                 className="rounded mt-2 max-h-48 object-cover"
//               />
//             )}

//             <div className="mt-4 flex gap-3">
//               <button
//                 onClick={() => navigate(`/update-journal/${entry._id}`)}
//                 className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
//               >
//                 ✏️ Update
//               </button>
//               <button
//                 onClick={() => handleDelete(entry._id)}
//                 className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
//               >
//                 🗑️ Delete
//               </button>
//             </div>
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default SaveJournalPage;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SaveJournalPage = () => {
  const navigate = useNavigate();

  // Dummy frontend-only journal data
  const [journals, setJournals] = useState([
    {
      id: 1,
      title: "A Calm Morning",
      content: "Today I felt peaceful and relaxed after meditation.",
      mood: "😊 Happy",
      image:
        "https://images.unsplash.com/photo-1506126613408-eca07ce68773",
    },
    {
      id: 2,
      title: "Stressful Day",
      content: "Work was stressful but journaling helped me feel better.",
      mood: "😐 Neutral",
      image: null,
    },
  ]);

  const handleDelete = (id) => {
    setJournals(journals.filter((journal) => journal.id !== id));
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-semibold text-[#44329E] mb-6">
        Your Journals
      </h2>

      {journals.length === 0 ? (
        <p className="text-gray-500">No journals saved yet.</p>
      ) : (
        journals.map((entry) => (
          <div
            key={entry.id}
            className="border-b border-gray-200 pb-4 mb-6"
          >
            <h3 className="text-lg font-medium">{entry.title}</h3>
            <p className="text-gray-600 mt-1">{entry.content}</p>

            {entry.mood && (
              <p className="mt-2 text-sm">
                <strong>Mood:</strong> {entry.mood}
              </p>
            )}

            {entry.image && (
              <img
                src={entry.image}
                alt="Journal"
                className="mt-3 rounded-lg w-[220px]"
              />
            )}

            <div className="mt-4 flex gap-3">
              <button
                onClick={() => navigate("/dashboard/journaling/write")}
                className="px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                ✏️ Edit
              </button>

              <button
                onClick={() => handleDelete(entry.id)}
                className="px-4 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default SaveJournalPage;
