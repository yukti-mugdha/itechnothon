"use client";

import React from "react";
import { Shield } from "lucide-react";

interface CollegeLogoProps {
  logoPath?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function CollegeLogo({
  logoPath,
  size = "md",
  className = "",
}: CollegeLogoProps) {
  const sizeClasses =
    size === "sm"
      ? "h-10 w-10"
      : size === "lg"
      ? "h-20 w-20 sm:h-24 sm:w-24"
      : "h-12 w-12 sm:h-14 sm:w-14";

  if (logoPath) {
    return (
      <div
        className={`relative flex shrink-0 items-center justify-center rounded-xl bg-white/95 p-1.5 shadow-[0_0_20px_rgba(0,229,255,0.22)] ring-1 ring-white/30 ${sizeClasses} ${className}`}
      >
        {/* Preserves original proportions with object-contain; never distorts or redraws */}
        <img
          src={logoPath}
          alt="Sophia College for Women official logo"
          className="max-h-full max-w-full h-auto w-auto object-contain"
        />
      </div>
    );
  }

  return (
    <div
      title="Sophia College Logo Slot — upload via Admin Console or place public/assets/college-logo.png"
      className={`relative flex shrink-0 flex-col items-center justify-center rounded-xl border border-dashed border-[#00e5ff]/45 bg-[#0d122d]/90 px-1 text-center shadow-[0_0_16px_rgba(0,229,255,0.15)] ${sizeClasses} ${className}`}
    >
      <Shield className="h-4 w-4 text-[#00e5ff]" aria-hidden="true" />
      <span className="mt-0.5 font-mono-code text-[8px] leading-tight tracking-wider text-[#c5cde8]">
        LOGO
      </span>
    </div>
  );
}
