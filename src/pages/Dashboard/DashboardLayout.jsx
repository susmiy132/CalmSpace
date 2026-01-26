
import { Outlet } from "react-router-dom";
import Sidebar from "../../components/Dashboard/Sidebar";
import DashboardNavbar from "../../components/Dashboard/DashboardNavbar";

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen">

      {/* Sidebar */}
      <Sidebar />

      {/* Right Side */}
      <div className="flex-1 flex flex-col">

        {/* Navbar attached to top */}
        <div className="sticky top-0 z-30">
          <DashboardNavbar />
        </div>

        {/* Page Content */}
        <div className="p-6 bg-gray-100 flex-1">
          <div className="bg-white rounded-xl p-6 min-h-full">
            <Outlet />
          </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardLayout;


