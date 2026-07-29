import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Navbar } from "../components/common/Navbar.jsx";
import { Sidebar } from "../components/common/Sidebar.jsx";

export const DashboardLayout = () => {
  const navigate = useNavigate();

  const handleOpenAIChat = () => {
    navigate("/ai-assistant");
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] flex flex-col">
      <Navbar onOpenAIChat={handleOpenAIChat} />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
