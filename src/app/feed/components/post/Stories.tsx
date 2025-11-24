"use client";

import Image from "next/image";

interface Story {
  id: number;
  storyImage: string;
  avatar?: string;
  name: string;
  isYourStory?: boolean;
}

export default function Stories() {
  const stories: Story[] = [
    {
      id: 0,
      storyImage: "/images/recommend3.png",
      name: "Your Story",
      avatar: "/images/img6.png",
      isYourStory: true,
    },
    {
      id: 1,
      storyImage: "/images/recommend1.png",
      avatar: "/images/img11.png",
      name: "Ryan Roslansky",
    },
    {
      id: 2,
      storyImage: "/images/recommend2.png",
      avatar: "/images/img12.png",
      name: "Jane Doe",
    },
    {
      id: 3,
      storyImage: "/images/recommend3.png",
      avatar: "/images/img8.png",
      name: "John Smith",
    },
    {
      id: 3,
      storyImage: "/images/recommend1.png",
      avatar: "/images/img6.png",
      name: "John Smith",
    },
  ];

  return (
    <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-4">
      {stories.map((story) => (
        <div
          key={story.id}
          className="relative w-25 h-30 bg-gray-200 rounded-lg overflow-hidden shrink-0 cursor-pointer"
        >
          <Image
            src={story.storyImage}
            alt={story.name}
            fill
            className="object-cover"
          />

          {story.isYourStory && (
            <button className="absolute bottom-10 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center">
              +
            </button>
          )}

          {story.avatar && (
            <div className="absolute top-2 left-2 w-8 h-8 rounded-full border-2 border-white overflow-hidden">
              <Image
                src={story.avatar}
                alt={`${story.name} avatar`}
                width={32}
                height={32}
              />
            </div>
          )}

          <div className="absolute bottom-0 w-full text-center bg-linear-to-t from-black/70 p-2 text-white text-sm">
            {story.name}
          </div>
        </div>
      ))}
    </div>
  );
}
