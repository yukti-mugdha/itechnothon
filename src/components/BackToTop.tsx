"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="vice-btn fixed bottom-5 right-5 z-40 inline-flex min-h-[46px] min-w-[46px] items-center justify-center gap-1.5 rounded-full border border-[#00e5ff]/60 bg-[#0d122d]/95 px-3.5 py-2 font-hud text-xs font-bold uppercase tracking-wider text-[#00e5ff] shadow-[0_0_24px_rgba(0,229,255,0.35)] hover:bg-[#00e5ff] hover:text-[#070812]"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">Top</span>
    </button>
  );
}
