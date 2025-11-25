"use client";

import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import FeedLayout from "./feed/layout";
import FeedPage from "./feed/page";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const token = Cookies.get("token");
    if (!token) {
      router.push("/login");
    }
  }, [router]);

  return (
    <FeedLayout>
      <FeedPage />
    </FeedLayout>
  );
}
