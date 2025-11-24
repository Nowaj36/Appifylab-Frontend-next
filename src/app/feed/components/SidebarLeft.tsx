"use client";
import Image from "next/image";
import Link from "next/link";

const menu = [
  { title: "Learning", icon: "📘" },
  { title: "Insights", icon: "💡" },
  { title: "Find Friends", icon: "👥" },
  { title: "Bookmarks", icon: "👥" },
  { title: "Group", icon: "👨‍👩‍👧" },
  { title: "Gaming", icon: "🎮" },
  { title: "Settings", icon: "⚙️" },
  { title: "Save post", icon: "👥" },
];

const suggestionsPeople = [
  {
    name: "Hridoy",
    title: "Founder & CEO at Trophy",
    avatar: "/images/f4.png",
  },
  {
    name: "Jakir",
    title: "CTO at TechCorp",
    avatar: "/images/f2.png",
  },
  {
    name: "Masud",
    title: "CTO at Tech",
    avatar: "/images/f4.png",
  },
  {
    name: "Nobel",
    title: "Founder of Hamsfly",
    avatar: "/images/f7.png",
  },
];

const events = [
  {
    id: 1,
    title: "No more terrorism no more cry",
    date: { day: "10", month: "Jul" },
    peopleGoing: 17,
    image: "/images/feed_event1.png",
  },
  {
    id: 2,
    title: "No more terrorism no more cry",
    date: { day: "10", month: "Jul" },
    peopleGoing: 17,
    image: "/images/feed_event1.png",
  },
];

const SidebarLeft = () => {
  return (
    <aside className="space-y-4">
      {/* Explore Section */}
      <div className="bg-white shadow-sm rounded-lg p-5">
        <h3 className="text-lg text-[#212121] font-semibold mb-4 tracking-wide">
          Explore
        </h3>
        <ul className="space-y-6 py-1">
          {menu.map((item) => (
            <li
              key={item.title}
              className="flex items-center text-lg text-[#666666] gap-2 cursor-pointer hover:text-[#1890FF] tracking-wide"
            >
              <span>{item.icon}</span>
              <Link href="#">{item.title}</Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white shadow-sm rounded-lg p-5">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-normal text-black text-base">Suggested People</h3>
          <button className="text-sm text-blue-500 font-medium cursor-pointer">
            See All
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {suggestionsPeople.map((person, idx) => (
            <div key={idx} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Image
                  src={person.avatar}
                  width={30}
                  height={30}
                  alt={person.name}
                  className="rounded-full"
                />
                <div className="space-y-1">
                  <p className="font-medium text-sm text-black tracking-tight">
                    {person.name}
                  </p>
                  <p className="text-[11px] text-gray-500 tracking-tight">
                    {person.title}
                  </p>
                </div>
              </div>
              <div className="">
                <button className="text-xs border py-1 px-2 border-gray-200 rounded-sm text-gray-500 hover:text-white hover:bg-blue-500 cursor-pointer">
                  Connect
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Events */}
      <div className="bg-white shadow-sm rounded-lg p-5">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg text-[#212121] font-semibold tracking-wide">
            Events
          </h3>
          <Link href="#" className="text-sm text-[#1890FF] hover:underline">
            See All
          </Link>
        </div>

        {/* Two Event Cards */}
        {events.map((ev) => (
          <div key={ev.id} className="py-3 shadow-md rounded-md">
            {/* Image */}
            <div className="w-full h-40 rounded-lg overflow-hidden">
              <Image
                src={ev.image}
                alt="Event Banner"
                width={400}
                height={200}
                className="object-cover w-full h-full"
              />
            </div>

            {/* Info */}
            <div className="flex justify-between items-start mt-3">
              <div className="flex gap-3">
                {/* Date */}
                <div className="bg-[#00C853] text-white px-3 py-1 rounded-md flex flex-col items-center text-center">
                  <span className="text-lg font-semibold leading-none">
                    {ev.date.day}
                  </span>
                  <span className="text-sm leading-none">{ev.date.month}</span>
                </div>

                {/* Title */}
                <p className="text-[#212121] font-medium">{ev.title}</p>
              </div>
            </div>

            <div className="flex items-center justify-between mt-2 px-2 border-t">
              <p className="text-xs text-[#999999] mt-2">
                {ev.peopleGoing} People Going
              </p>
               <button className="border text-sm border-blue-400 text-blue-400 mt-2 rounded px-4 py-1 hover:bg-[#1890FF] hover:text-white transition cursor-pointer">
                Going
              </button>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default SidebarLeft;
