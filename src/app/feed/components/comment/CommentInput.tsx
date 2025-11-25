"use client";

import { useState } from "react";

type Props = {
  placeholder?: string;
  onSubmit: (content: string) => Promise<void>;
  initialValue?: string;
  submitLabel?: string;
  disabled?: boolean;
};

export default function CommentInput({
  placeholder = "Write a comment...",
  onSubmit,
  initialValue = "",
  submitLabel = "Send",
  disabled = false,
}: Props) {
  const [value, setValue] = useState(initialValue);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!value.trim()) return;
    setLoading(true);
    try {
      await onSubmit(value.trim());
      setValue("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-start gap-2">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="bg-gray-100 rounded-full px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-400 w-full text-gray-400"
        disabled={disabled || loading}
      />
      <button
        type="submit"
        disabled={loading || disabled}
        className="px-3 py-1 bg-blue-600 text-white rounded-md disabled:opacity-50"
      >
        {loading ? "..." : submitLabel}
      </button>
    </form>
  );
}
