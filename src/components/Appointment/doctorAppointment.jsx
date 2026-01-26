// // DoctorBooking.jsx
// import React, { useState } from "react";

// const doctors = [
//   {
//     name: "Dr. Samir Shrestha",
//     experience: 9,
//     img: "/doctor1.jpg", // replace with your image path
//   },
//   {
//     name: "Dr. Zara Rawal",
//     experience: 7,
//     img: "/doctor2.jpg", // replace with your image path
//   },
// ];

// const DoctorBooking = () => {
//   const [appointments, setAppointments] = useState({});

//   const handleChange = (doctorName, field, value) => {
//     setAppointments((prev) => ({
//       ...prev,
//       [doctorName]: {
//         ...prev[doctorName],
//         [field]: value,
//       },
//     }));
//   };

//   const handleSave = (doctorName) => {
//     console.log("Saved Appointment for", doctorName, appointments[doctorName]);
//     alert(`Appointment saved for ${doctorName}`);
//   };

//   return (
//     <div className="max-w-4xl mx-auto p-6 bg-gray-100 border border-blue-400 rounded-md">
//       <h1 className="text-2xl font-bold text-purple-700 mb-6">
//         Doctor Appointment Booking
//       </h1>

//       {doctors.map((doctor, index) => (
//         <div
//           key={doctor.name}
//           className={`flex flex-col md:flex-row items-center bg-gray-50 p-4 mb-6 border rounded-md ${
//             index === 0 ? "mb-8" : ""
//           }`}
//         >
//           {/* Doctor Image */}
//           <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-6">
//             <img
//               src={doctor.img}
//               alt={doctor.name}
//               className="w-32 h-32 object-cover rounded-md"
//             />
//             <p className="mt-2 text-center font-semibold">{doctor.experience} year experience</p>
//           </div>

//           {/* Form */}
//           <div className="flex-1 w-full">
//             <h2 className="font-semibold mb-4">{doctor.name}</h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block mb-1 font-medium">Name:</label>
//                 <input
//                   type="text"
//                   value={appointments[doctor.name]?.name || ""}
//                   onChange={(e) =>
//                     handleChange(doctor.name, "name", e.target.value)
//                   }
//                   className="w-full border border-gray-300 rounded px-2 py-1"
//                 />
//               </div>
//               <div>
//                 <label className="block mb-1 font-medium">Date:</label>
//                 <input
//                   type="date"
//                   value={appointments[doctor.name]?.date || ""}
//                   onChange={(e) =>
//                     handleChange(doctor.name, "date", e.target.value)
//                   }
//                   className="w-full border border-gray-300 rounded px-2 py-1"
//                 />
//               </div>
//               <div>
//                 <label className="block mb-1 font-medium">Time:</label>
//                 <input
//                   type="time"
//                   value={appointments[doctor.name]?.time || ""}
//                   onChange={(e) =>
//                     handleChange(doctor.name, "time", e.target.value)
//                   }
//                   className="w-full border border-gray-300 rounded px-2 py-1"
//                 />
//               </div>
//               <div>
//                 <label className="block mb-1 font-medium">Hospital:</label>
//                 <input
//                   type="text"
//                   value={appointments[doctor.name]?.hospital || ""}
//                   onChange={(e) =>
//                     handleChange(doctor.name, "hospital", e.target.value)
//                   }
//                   className="w-full border border-gray-300 rounded px-2 py-1"
//                 />
//               </div>
//             </div>
//             <div className="mt-4">
//               <label className="block mb-1 font-medium">Problem:</label>
//               <textarea
//                 value={appointments[doctor.name]?.problem || ""}
//                 onChange={(e) =>
//                   handleChange(doctor.name, "problem", e.target.value)
//                 }
//                 className="w-full border border-gray-300 rounded px-2 py-1"
//               />
//             </div>
//             <button
//               onClick={() => handleSave(doctor.name)}
//               className="mt-4 bg-white border border-gray-300 rounded px-4 py-2 hover:bg-gray-200"
//             >
//               Save
//             </button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default DoctorBooking;


import React, { useState } from "react";

const doctors = [
  {
    name: "Dr. Samir Shrestha",
    experience: 9,
    img: "/doctor1.jpg", // public folder path
  },
  {
    name: "Dr. Zara Rawal",
    experience: 7,
    img: "/doctor2.jpg",
  },
];

const DoctorBooking = () => {
  const [appointments, setAppointments] = useState({});

  const handleChange = (doctorName, field, value) => {
    setAppointments((prev) => ({
      ...prev,
      [doctorName]: {
        ...prev[doctorName],
        [field]: value,
      },
    }));
  };

  const handleSave = (doctorName) => {
    console.log("Saved Appointment for", doctorName, appointments[doctorName]);
    alert(`Appointment saved for ${doctorName}`);
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-purple-700 mb-8 text-center">
        Doctor Appointment Booking
      </h1>

      {doctors.map((doctor) => (
        <div
          key={doctor.name}
          className="flex flex-col md:flex-row items-center bg-white shadow-md rounded-lg p-6 mb-6 border-l-4 border-purple-650"
        >
          {/* Doctor Image */}
          <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-6">
            <img
              src={doctor.img}
              alt={doctor.name}
              className="w-32 h-32 object-cover rounded-md shadow"
            />
            <p className="mt-2 text-center font-semibold text-gray-600">
              {doctor.experience} years experience
            </p>
          </div>

          {/* Form */}
          <div className="flex-1 w-full">
            <h2 className="font-semibold mb-4 text-lg">{doctor.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 font-medium">Name:</label>
                <input
                  type="text"
                  value={appointments[doctor.name]?.name || ""}
                  onChange={(e) =>
                    handleChange(doctor.name, "name", e.target.value)
                  }
                  className="w-full border border-gray-300 rounded px-2 py-1"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Date:</label>
                <input
                  type="date"
                  value={appointments[doctor.name]?.date || ""}
                  onChange={(e) =>
                    handleChange(doctor.name, "date", e.target.value)
                  }
                  className="w-full border border-gray-300 rounded px-2 py-1"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Time:</label>
                <input
                  type="time"
                  value={appointments[doctor.name]?.time || ""}
                  onChange={(e) =>
                    handleChange(doctor.name, "time", e.target.value)
                  }
                  className="w-full border border-gray-300 rounded px-2 py-1"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Hospital/Clinic:</label>
                <input
                  type="text"
                  value={appointments[doctor.name]?.hospital || ""}
                  onChange={(e) =>
                    handleChange(doctor.name, "hospital", e.target.value)
                  }
                  className="w-full border border-gray-300 rounded px-2 py-1"
                  placeholder="Clinic Name"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block mb-1 font-medium">Problem / Concern:</label>
              <textarea
                value={appointments[doctor.name]?.problem || ""}
                onChange={(e) =>
                  handleChange(doctor.name, "problem", e.target.value)
                }
                className="w-full border border-gray-300 rounded px-2 py-1"
                placeholder="Describe your problem"
              />
            </div>
            <button
              onClick={() => handleSave(doctor.name)}
              className="mt-4 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-600 transition-colors"
            >
              Save Appointment
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DoctorBooking;
