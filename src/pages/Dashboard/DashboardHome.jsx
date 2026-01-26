import React from "react";
import DashboardLayout from "./DashboardLayout";

const DashboardHome = () => {
  return (
    <DashboardLayout>
      <h2 className="text-2xl font-semibold mb-4">
        Welcome to CalmSpace Dashboard 🌿
      </h2>
      <p className="text-gray-600">
        Track your mood, meditate, journal, and visualize your progress here.
      </p>
    </DashboardLayout>
  );
};

export default DashboardHome;
