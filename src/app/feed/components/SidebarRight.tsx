"use client";
import Image from "next/image";

const friendsData = [
  {
    name: "Steve Jobs",
    title: "CEO of Apple",
    time: "5 minute ago",
    avatar: "/images/f1.png",
  },
  {
    name: "Ryan Roslansky",
    title: "CEO of Linkedin",
    time: "",
    avatar: "/images/f2.png",
  },
  {
    name: "Dylan Field",
    title: "CEO of Figma",
    time: "",
    avatar: "/images/f3.png",
  },
  {
    name: "Steve Jobs",
    title: "CEO of Apple",
    time: "8 minute ago",
    avatar: "/images/f4.png",
  },
  {
    name: "Ryan Roslansky",
    title: "CEO of Linkedin",
    time: "",
    avatar: "/images/f5.png",
  },
  {
    name: "Dylan Field",
    title: "CEO of Figma",
    time: "",
    avatar: "/images/f6.png",
  },
  {
    name: "Dylan Field",
    title: "CEO of Figma",
    time: "",
    avatar: "/images/f7.png",
  },
  {
    name: "Steve Jobs",
    title: "CEO of Apple",
    time: "6 minute ago",
    avatar: "/images/f8.png",
  },
];

const suggestionsData = [
  {
    name: "Radovan SkillArena",
    title: "Founder & CEO at Trophy",
    avatar: "/images/f9.png",
  },
];

const SidebarRight = () => {
  return (
    <aside className="space-y-5">
      <div className="bg-white shadow-sm rounded-lg p-5 space-y-6">
        {/* Section 1: Friend Suggestion */}
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center border-b pb-2">
            <h3 className="font-normal text-black text-xl">You Might Like</h3>
            <button className="text-sm text-blue-500 font-medium cursor-pointer">
              See All
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {suggestionsData.map((person, idx) => (
            <div key={idx} className="">
              <div className="flex items-center gap-5 ml-3">
                <Image
                  src={person.avatar}
                  width={50}
                  height={50}
                  alt={person.name}
                  className="rounded-full"
                />
                <div className="space-y-1">
                  <p className="font-medium text-base text-black">
                    {person.name}
                  </p>
                  <p className="text-xs text-gray-600">{person.title}</p>
                </div>
              </div>
              <div className="flex gap-2 mt-4 justify-center">
                <button className="text-base font-medium text-gray-500 hover:bg-blue-600 hover:text-white px-4 py-1 border border-gray-200 cursor-pointer rounded-sm">
                  Ignore
                </button>
                <button className="text-base font-medium bg-blue-500 text-white hover:bg-blue-600 px-4 py-1 border border-gray-200 cursor-pointer rounded-sm">
                  Follow
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white shadow-sm rounded-lg p-5 space-y-6">
        {/* Section 2: Header + Search */}
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-black text-lg">Your Friends</h3>
            <button className="text-sm text-blue-500 font-medium cursor-pointer">
              See All
            </button>
          </div>
          <input
            type="text"
            placeholder="Search friends..."
            className="bg-gray-100 rounded-full px-4 py-1.5 text-sm outline-none focus:ring-1 focus:ring-blue-400 w-full text-gray-400"
          />
        </div>

        {/* Friends List */}
        <div className="flex flex-col gap-4">
          {friendsData.map((friend, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-3 space-y-3">
                <Image
                  src={friend.avatar}
                  width={40}
                  height={40}
                  alt={friend.name}
                  className="rounded-full"
                />
                <div className="space-y-2">
                  <p className="font-medium text-sm text-black tracking-wide">
                    {friend.name}
                  </p>
                  <p className="text-[11px] text-gray-600">{friend.title}</p>
                </div>
              </div>

              {/* Right side: online dot or time */}
              <div className="flex flex-col items-end">
                {!friend.time ? (
                  <span className="text-green-500 text-3xl">•</span>
                ) : (
                  <p className="text-xs text-gray-400">{friend.time}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default SidebarRight;
