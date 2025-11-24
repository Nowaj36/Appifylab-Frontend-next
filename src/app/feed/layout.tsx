"use client";
import Navbar from "./components/Navbar";
import SidebarLeft from "./components/SidebarLeft";
import SidebarRight from "./components/SidebarRight";

const FeedLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <Navbar />

      {/* Main Container */}
      <div className="container mx-auto max-w-7xl px-4 lg:px-6 pt-4 flex gap-6">
        {/* Left Sidebar */}
        <div className="hidden lg:block w-[300px] h-[calc(100vh-80px)] sticky top-20 overflow-y-auto no-scrollbar">
          <SidebarLeft />
        </div>

        {/* Middle Section */}
        <div className="flex-1 max-w-[620px] mx-auto h-[calc(100vh-80px)] overflow-y-auto no-scrollbar">
          {children}
        </div>

        {/* Right Sidebar */}
        <div className="hidden xl:block w-[300px] h-[calc(100vh-80px)] sticky top-20 overflow-y-auto no-scrollbar">
          <SidebarRight />
        </div>
      </div>
    </div>
  );
};

export default FeedLayout;
