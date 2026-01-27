
// import React, { useState } from "react";
// import { toast } from "react-toastify";
// import useJournals from "../../hooks/usejournals";
// import { createJournal } from "../../services/journalServices";
// import { useNavigate } from "react-router-dom";

// const Journaling = () => {
//   const { journals, loading, error, reload } = useJournals();
//   const [form, setForm] = useState({
//     title: "",
//     content: "",
//     mood: "",
//     image: null,
//   });

//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const navigate = useNavigate();
//   const token = localStorage.getItem("token");

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;
//     if (name === "image") {
//       setForm((f) => ({ ...f, image: files[0] }));
//     } else {
//       setForm((f) => ({ ...f, [name]: value }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!token) {
//       toast.error("You must be logged in");
//       return;
//     }

//     try {
//       await createJournal(form, token);
//       toast.success("Journal created successfully!");
//       setForm({ title: "", content: "", mood: "", image: null });
//       await reload();
//       navigate("/save-journal");
//     } catch (err) {
//       toast.error(err.message || "Failed to create journal");
//     }
//   };

//   return (
//     <div className="bg-white p-6 rounded-xl shadow mb-10">
      
//       <h2 className="text-2xl font-bold mb-4">Create Journal</h2>
//       <form onSubmit={handleSubmit} className="grid gap-4">
//         <input
//           name="title"
//           value={form.title}
//           onChange={handleChange}
//           placeholder="Title"
//           className="p-2 border rounded"
//           required
//         />
//         <textarea
//           name="content"
//           value={form.content}
//           onChange={handleChange}
//           placeholder="Content"
//           className="p-2 border rounded"
//           rows={4}
//           required
//         />
//         <input
//           name="mood"
//           value={form.mood}
//           onChange={handleChange}
//           placeholder="Mood (optional)"
//           className="p-2 border rounded"
//         />
//         <input
//           type="file"
//           name="image"
//           onChange={handleChange}
//           className="p-2"
//         />
//         <button
//           type="submit"
//           className="bg-purple-600 text-white py-2 rounded hover:bg-purple-700"
//         >
//           Create Journal
//         </button>
//       </form>
      
//       <div className="mt-6">
//         <button
//           className="text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded"
//           onClick={() => navigate("/save-journal")}  // or a general page showing saved journals
//         >
//   ✏️    Your Journals
//         </button>

//       </div>


//     </div>
//   );
// };

// export default Journaling;


import React from "react";
import journalImg1 from "../../assets/journalimg.png"; // optional local images
// import journalImg2 from "../../assets/journalimg.png";
import { useNavigate } from "react-router-dom";

const Journaling = () => {
  const navigate = useNavigate();
 return (
    <div className="relative bg-white rounded-xl p-8 min-h-[500px] overflow-hidden">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-[#44329E]">
          Journaling
        </h2>

        <button 
          onClick={() => navigate("/dashboard/journaling/saveJournal")}
          className="bg-[#44329E] text-white px-4 py-1 rounded-full text-sm"
        >
          Your Journal
        </button>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">

        {/* Left Text */}
        <div>
          <h3 className="text-xl font-semibold mb-3">
            The ultimate digital journal
          </h3>

          <p className="text-gray-600 mb-6 leading-relaxed">
            Write, draw and immortalize the things during your day-to-day
            life with the world's best-loved digital journal.
          </p>

          <button 
            onClick={() => navigate("/dashboard/journaling/write")}
            className="bg-[#44329E] text-white px-6 py-2 rounded-lg"
          >
            Get Started
          </button>
        </div>

        {/* Right Images */}
        <div className="relative flex justify-center">

          {/* Purple Circle */}
          <div className="absolute w-[260px] h-[260px] bg-[#44329E] rounded-full -z-10 right-6 top-6" />

          {/* Top Image */}
          <img
            src={journalImg1}
            alt="Journal writing"
            className="w-[300px] rounded-xl shadow-lg absolute top-0 left-40"
          />

          {/* Bottom Image */}
          {/* <img
            src={journalImg2}
            alt="Outdoor journaling"
            className="w-[200px] rounded-xl shadow-lg absolute bottom-0 right-0"
          /> */}
        </div>
      </div>
    </div>
  );
};

export default Journaling;

