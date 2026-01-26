// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";

// const API_URL = "http://localhost:5050/api/meditations";

// const MeditationDetails = () => {
//   const { id } = useParams(); // get id from URL
//   const navigate = useNavigate();
//   const [meditation, setMeditation] = useState(null);

//   useEffect(() => {
//     fetchMeditation();
//   }, [id]);

//   const fetchMeditation = async () => {
//     try {
//       const res = await fetch(`${API_URL}/${id}`);
//       const data = await res.json();
//       if (data.success) {
//         setMeditation(data.data);
//       } else {
//         toast.error("Meditation not found");
//       }
//     } catch (err) {
//       console.error(err);
//       toast.error("Error fetching meditation");
//     }
//   };

//   if (!meditation) return <p>Loading...</p>;

//   return (
//     <div className="p-6 bg-white rounded-xl shadow max-w-3xl mx-auto mt-8">
//       <button
//         onClick={() => navigate(-1)}
//         className="mb-4 text-blue-600 hover:underline"
//       >
//         ← Back
//       </button>

//       <h2 className="text-3xl font-bold mb-4">{meditation.title}</h2>
//       <p className="mb-4">{meditation.description}</p>
//       {meditation.image && (
//         <img
//           src={`http://localhost:5050/uploads/${meditation.image}`}
//           alt={meditation.title}
//           className="max-w-full rounded"
//         />
//       )}
//     </div>
//   );
// };

// export default MeditationDetails;




import { useParams, useNavigate } from "react-router-dom";

const MeditationDetails = () => {
  const { type } = useParams();
  const navigate = useNavigate();

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">
        {type === "video" ? "Video Meditation" : "Audio Meditation"}
      </h2>

      {type === "video" ? (
        <video controls className="w-full max-w-xl">
          <source src="/sample-video.mp4" type="video/mp4" />
        </video>
      ) : (
        <audio controls className="w-full">
          <source src="/sample-audio.mp3" type="audio/mp3" />
        </audio>
      )}

      <p className="mt-4 text-gray-600">
        Sit comfortably and follow the guidance...
      </p>

      <button
        onClick={() => navigate(`/dashboard/meditation/${type}/save`)}
        className="mt-6 bg-[#44329E] text-white px-6 py-2 rounded"
      >
        Save
      </button>
    </div>
  );
};

export default MeditationDetails;
