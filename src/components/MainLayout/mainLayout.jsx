import React from "react";

const MainLayout = ({ children }) => {
  return (
    <main className="flex justify-center items-center flex-1 p-10 bg-gray-100 rounded-[20px] m-4">
      {children}
    </main>
  );
};

export default MainLayout;
