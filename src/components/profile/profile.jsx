// import React, { useEffect, useState } from "react";

// const Profile = () => {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
//     }
//   }, []);

//   if (!user) {
//     return <p className="text-gray-500">No user data found.</p>;
//   }

//   return (
//     <div>
//       <h2 className="text-2xl font-semibold mb-6">Profile</h2>

//       <div className="space-y-4">
//         <div>
//           <p className="text-sm text-gray-500">Full Name</p>
//           <p className="font-medium">{user.name}</p>
//         </div>

//         <div>
//           <p className="text-sm text-gray-500">Email</p>
//           <p className="font-medium">{user.email}</p>
//         </div>

//         <div>
//           <p className="text-sm text-gray-500">Phone</p>
//           <p className="font-medium">{user.phone}</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Profile;

import React from "react";
import { useNavigate } from "react-router-dom";
import profileImg from "../../assets/sus.png"; // your profile image

const Profile = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="w-[360px] bg-white rounded-[16px] shadow-lg border border-[#4B39EF] flex flex-col items-center py-8 px-6">
      
      {/* Title */}
      <h2 className="text-2xl font-semibold mb-6">Profile</h2>

      {/* Profile Image */}
      <div className="w-24 h-24 rounded-full overflow-hidden mb-6 border">
        <img
          src={profileImg}
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="w-full space-y-4 text-center">
        <p className="text-gray-700">
          <span className="font-medium">Full Name:</span> Susmita Rana
        </p>

        <p className="text-gray-700">
          <span className="font-medium">Email:</span> susmita12@gmail.com
        </p>

        <p className="text-gray-700">
          <span className="font-medium">Phone:</span> 9822184863
        </p>
      </div>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="mt-8 bg-[#4B39EF] text-white px-10 py-2 rounded-xl text-lg hover:opacity-90 transition"
      >
        Logout
      </button>
    </div>
  );
};

export default Profile;
