

// import { useEffect, useState } from "react";
// import { fetchAllNotices } from "../../services/noticeServices"; // adjust path as needed

// const Notices = () => {
//   const [notices, setNotices] = useState([]);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(true);

//   // Assume token is stored in localStorage
//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     const loadNotices = async () => {
//       try {
//         const data = await fetchAllNotices(token);
//         setNotices(data);
//       } catch (err) {
//         setError(err.message || "Failed to load notices");
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadNotices();
//   }, [token]);

//   if (loading) return <div>Loading notices...</div>;
//   if (error) return <div>Error: {error}</div>;

//   return (
//     <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md space-y-6 text-center">
//       <h2>Notices</h2>
//       {notices.length === 0 ? (
//         <p>No notices found.</p>
//       ) : (
//         <ul>
//           {notices.map((notice) => (
//             <li key={notice._id}>
//               <strong>{notice.message}</strong>
//               <br />
//               <small>{new Date(notice.createdAt).toLocaleString()}</small>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default Notices;



const Notice = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6 text-[#44329E]">
        Notice
      </h2>

      <div className="grid grid-cols-2 gap-6">
        {/* Meditation */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold text-[#44329E] mb-2">
            Meditation
          </h3>
          <p className="text-gray-700 text-sm">
            “Your breathing meditation is complete. Take a moment to
            notice how you feel calm, centered, and refreshed.”
          </p>
        </div>

        {/* Journaling */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold text-[#44329E] mb-2">
            Journaling
          </h3>
          <p className="text-gray-700 text-sm">
            “Your journal entry has been saved successfully. Take a
            moment to reflect you’ve captured an important part of
            your journey today.”
          </p>
        </div>

        {/* Appointment */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold text-[#44329E] mb-2">
            Appointment Booking
          </h3>
          <p className="text-gray-700 text-sm">
            “Your doctor’s appointment has been booked successfully.
            You’re all set check your schedule for the details.”
          </p>
        </div>

        {/* Mood Tracking */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold text-[#44329E] mb-2">
            Mood Tracking
          </h3>
          <p className="text-gray-700 text-sm">
            “Your mood has been recorded. Thanks for checking in every
            reflection helps you understand yourself better.”
          </p>
        </div>
      </div>
    </div>
  );
};

export default Notice;
