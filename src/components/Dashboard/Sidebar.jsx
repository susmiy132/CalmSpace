// import React from "react";
// import logo from "../../assets/logo.png";

// const Sidebar = () => {
//   const menuItems = [
//     "Dashboard",
//     "Meditation",
//     "Mood Tracking",
//     "Journaling",
//     "Progress Visualization",
//     "Doctor Appointment",
//     "Logout",
//   ];

//   return (
//     <aside className="w-[260px] min-h-screen bg-[#44329E] text-white px-4 py-6">
      
//       {/* Logo */}
//       <div className="flex items-center gap-3 mb-10 px-2">
//         <img src={logo} alt="CalmSpace" className="w-10 h-10" />
//         <h2 className="text-xl font-semibold">CalmSpace</h2>
//       </div>

//       {/* Menu */}
//       <nav className="flex flex-col">
//         {menuItems.map((item, index) => (
//           <button
//             key={index}
//             className="
//               text-left
//               px-4
//               py-3
//               bg-transparent
//               hover:bg-white/10
//               transition
//               duration-200
//             "
//           >
//             {item}
//           </button>
//         ))}
//       </nav>
//     </aside>
//   );
// };

// export default Sidebar;

import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";

const Sidebar = () => {
  const navigate = useNavigate();

  const menuItems = [
    // { name: "Dashboard", path: "/dashboard" },
    { name: "Dashboard", path: "/dashboard/dashboardHome" },
    { name: "Meditation", path: "/dashboard/meditation" },
    { name: "Mood Tracking", path: "/dashboard/mood-tracking" },
    { name: "Journaling", path: "/dashboard/journaling" },
    { name: "Progress Visualization", path: "/dashboard/progress" },
    { name: "Doctor Appointment", path: "/dashboard/appointment" },
    { name: "Logout", path: "/login" },
  ];

  return (
    <aside className="w-[260px] min-h-screen bg-[#44329E] text-white px-4 py-6">
      
      {/* Logo */}
      <div className="flex items-center gap-3 mb-10 px-2">
        <img src={logo} alt="CalmSpace" className="w-10 h-10" />
        <h2 className="text-xl font-semibold">CalmSpace</h2>
      </div>

      {/* Menu */}
      <nav className="flex flex-col">
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => navigate(item.path)}
            className="
              text-left
              px-4
              py-3
              bg-transparent
              hover:bg-white/10
              transition
              duration-200
            "
          >
            {item.name}
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
