"use client";

import { fetcher } from "@/lib/fetcher";
import { Calendar, Camera, FileText, User } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import toast from "react-hot-toast";

export default function CreatePostBox() {
  const [text, setText] = useState("");
  const [visibility, setVisibility] = useState<"public" | "private">("public");
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handlePost = async () => {
    if (!text.trim() && !image) return;

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("content", text);
      formData.append("visibility", visibility);
      if (image) formData.append("image", image);

      await fetcher("/posts", {
        method: "POST",
        body: formData,
        isFormData: true,
      });

      toast.success("Post Successful");
      setText("");
      setImage(null);
    } catch (err) {
      toast.error("Post Failed");
      console.error("Post Failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm mb-6">
      {/* Input Area */}
      <div className="flex items-center gap-3 mb-3">
        <User className="w-6 h-6 text-gray-600" />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write something ..."
          className="w-full outline-none resize-none bg-gray-50 p-3 rounded-lg text-gray-700"
        />
      </div>

      {/* Image Preview */}
      {image && (
        <div className="mb-3">
          <Image
            src={URL.createObjectURL(image)}
            width={300}
            height={200}
            alt="preview"
            className="rounded-lg"
          />
        </div>
      )}

      {/* Bottom Actions */}
      <div className="flex items-center justify-between bg-[#F3F9FF] rounded-xs p-3 text-sm text-gray-600">
        <div className="flex items-center gap-6">
          {/* Photo */}
          <label className="flex items-center gap-1 cursor-pointer hover:text-blue-600">
            <Camera className="w-4 h-4" />
            <span>Photo</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => e.target.files && setImage(e.target.files[0])}
            />
          </label>

          {/* Event */}
          <PostIcon icon={<Calendar className="w-4 h-4" />} label="Event" />

          {/* Article */}
          <PostIcon icon={<FileText className="w-4 h-4" />} label="Article" />
        </div>

        {/* Post Button */}
        <button
          onClick={handlePost}
          disabled={loading}
          className="bg-blue-500 text-white px-5 py-2 rounded-sm disabled:bg-blue-300"
        >
          {loading ? "Posting..." : "Post"}
        </button>
      </div>
    </div>
  );
}

interface PostIconProps {
  icon: React.ReactNode;
  label: string;
}

const PostIcon = ({ icon, label }: PostIconProps) => (
  <button className="flex items-center gap-1 hover:text-blue-600">
    {icon}
    <span>{label}</span>
  </button>
);
