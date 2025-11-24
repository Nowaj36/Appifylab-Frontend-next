"use client";
import Image from "next/image";

const Navbar = () => {
  return (
    <nav className="bg-white h-18 flex items-center">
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
        <div className="flex items-center gap-6">
          <button className="text-xl">🏠</button>
          <button className="text-xl">💬</button>
          <button className="text-xl">🔔</button>
          <Image
            src="/images/user-avatar.png"
            width={40}
            height={40}
            className="rounded-full"
            alt="profile"
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
