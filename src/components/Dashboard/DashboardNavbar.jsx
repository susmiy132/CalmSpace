import React from "react";
import { Bell, MessageCircle, User } from "lucide-react";

const DashboardNavbar = () => {
  return (
    <header className="h-[70px] bg-[#44329E] text-white flex items-center justify-between px-6 ">
      
      {/* Left */}
      <h1 className="text-lg font-semibold"></h1>

      {/* Right Icons */}
      <div className="flex items-center gap-6">
        <MessageCircle className="cursor-pointer" />
        <Bell className="cursor-pointer" />
        <User className="cursor-pointer" />
      </div>
    </header>
  );
};

export default DashboardNavbar;
