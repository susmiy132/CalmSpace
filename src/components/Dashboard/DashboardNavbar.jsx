// import React from "react";
// import { Bell, MessageCircle, User } from "lucide-react";

// const DashboardNavbar = () => {
//   return (
//     <header className="h-[70px] bg-[#44329E] text-white flex items-center justify-between px-6 ">
      
//       {/* Left */}
//       <h1 className="text-lg font-semibold"></h1>

//       {/* Right Icons */}
//       <div className="flex items-center gap-6">
//         <MessageCircle className="cursor-pointer" />
//         <Bell className="cursor-pointer" />
//         <User className="cursor-pointer" />
//       </div>
//     </header>
//   );
// };

// export default DashboardNavbar;


import React from "react";
import { Bell, MessageCircle, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

const DashboardNavbar = () => {
  const navigate = useNavigate();

  return (
    <header className="h-[70px] bg-[#44329E] text-white flex items-center justify-between px-6">
      
      {/* Left */}
      <h1 className="text-lg font-semibold"></h1>

      {/* Right Icons */}
      <div className="flex items-center gap-6">
        <MessageCircle 
          className="cursor-pointer"
          onClick={() => navigate("/dashboard/chat")} 
        />

        {/* Notice Icon */}
        <Bell
          className="cursor-pointer"
          onClick={() => navigate("/dashboard/notice")}
        />

        <User 
          className="cursor-pointer" 
          onClick={() => navigate("/dashboard/profile")}
        />
      </div>
    </header>
  );
};

export default DashboardNavbar;
