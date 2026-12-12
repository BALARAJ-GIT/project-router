    import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <div className="h-screen p-2 flex grid grid-cols-[1fr_7fr]">
      <Navbar />

      <main className="h-full p-2">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;  