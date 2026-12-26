"use client";
import { useRouter } from "next/navigation";

export default function BackButton({ fallback = "/croakerverse" }: { fallback?: string }) {
  const router = useRouter();

  return (
    <button
      type="button"
      className="site-link site-button inline-block text-sm md:text-lg px-3 md:px-4"
      onClick={() => {
        if (window.history.length > 1) router.back();
        else router.push(fallback); // opened in a new tab, so there's nothing to go back to
      }}
    >
      ← Back
    </button>
  );
}
