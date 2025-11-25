"use client";
import { Bell, Home, MessageCircle, User, Users } from "lucide-react";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    // Remove token cookie
    Cookies.remove("token");
    // Redirect to login page
    router.push("/login");
  };

  return (
    <nav className="bg-white h-18 flex items-center shadow-sm">
      {/* Container */}
      <div className="container mx-auto max-w-7xl px-6 flex items-center justify-between">
        {/* Section 1: Logo */}
        <div className="flex items-center tracking-wide">
          <Image src="/images/logo.svg" width={130} height={40} alt="logo" />
        </div>

        {/* Section 2: Search Box */}
        <div className="flex-1 px-6 text-center">
          <input
            type="text"
            placeholder="Search..."
            className="bg-gray-100 rounded-full px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-400 w-1/2 text-gray-400"
          />
        </div>

        {/* Section 3: Nav Items & Profile */}
        <div className="flex items-center gap-10 mr-12 relative">
          <Home className="w-6 h-6 text-gray-600 hover:text-blue-500 cursor-pointer" />
          <Users className="w-6 h-6 text-gray-600 hover:text-blue-500 cursor-pointer" />
          <MessageCircle className="w-6 h-6 text-gray-600 hover:text-blue-500 cursor-pointer" />
          <Bell className="w-6 h-6 text-gray-600 hover:text-blue-500 cursor-pointer" />

          {/* User Icon */}
          <div ref={dropdownRef} className="relative">
            <User
              className="w-6 h-6 text-gray-600 hover:text-blue-500 cursor-pointer"
              onClick={() => setDropdownOpen((prev) => !prev)}
            />

            {/* Dropdown */}
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded shadow-lg z-50">
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
