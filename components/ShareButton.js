"use client";

import { useState } from "react";

export default function ShareButton({ title, price }) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = `💻 ${title} going for KSh ${price.toLocaleString("en-KE")} on LaptopSoko (DeKUT)! Check it out: ${url}`;

    // Try the native share sheet (works great on phones)
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: "LaptopSoko", text, url });
        return;
      } catch {
        // user cancelled — do nothing
      }
    }

    // Fallback: copy link and confirm
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
    }
  }

  return (
    <button
      onClick={handleShare}
      className="rounded-xl bg-zinc-100 py-3 text-center font-semibold text-zinc-800 transition hover:bg-zinc-200"
    >
      {copied ? "✅ Link copied!" : "📤 Share this ad"}
    </button>
  );
}