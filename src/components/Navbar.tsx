"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Volume2,
  VolumeX,
  Sparkles,
  PauseCircle,
  ShieldCheck,
} from "lucide-react";
import { BRAND } from "@/lib/content";
import { CollegeLogo } from "./CollegeLogo";
import { useViceAudio } from "./ViceAudioEngine";

interface NavbarProps {
  logoPath?: string;
  reducedMotion: boolean;
  onToggleMotion: () => void;
  registrationOpen: boolean;
}

const NAV_ITEMS = [
  { href: "#about", label: "Overview" },
  { href: "#theme", label: "Vice City" },
  { href: "#district-map", label: "City Map" },
  { href: "#cultural", label: "Cultural" },
  { href: "#technical", label: "Technical" },
  { href: "#non-technical", label: "Non-Tech" },
  { href: "#rules", label: "Rules" },
  { href: "#faculty", label: "Faculty" },
  { href: "#core-team", label: "Team" },
  { href: "#register", label: "Register" },
];

export function Navbar({
  logoPath,
  reducedMotion,
  onToggleMotion,
  registrationOpen,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { soundEnabled, toggleSound, playClickChime } = useViceAudio();

  return (
    <header className="sticky top-0 z-50 border-b border-[#00e5ff]/20 bg-[#070812]/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Brand Identity */}
        <a
          href="#top"
          className="flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-2"
          onClick={playClickChime}
        >
          <CollegeLogo logoPath={logoPath} size="sm" />
          <div className="min-w-0">
            <p className="truncate font-hud text-[11px] font-semibold tracking-wider text-[#00e5ff]">
              {BRAND.collegeName}{" "}
              <span className="text-[#c5cde8] font-normal">
                {BRAND.collegeSubtitle}
              </span>
            </p>
            <p className="font-display text-xl leading-none tracking-wider text-white sm:text-2xl">
              {BRAND.festName}
            </p>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 xl:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={playClickChime}
              className="rounded-md px-2.5 py-2 font-hud text-xs font-semibold uppercase tracking-wider text-[#c5cde8] transition-colors hover:bg-white/8 hover:text-[#00e5ff]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={
              soundEnabled
                ? "Mute ambient Vice City sound"
                : "Enable ambient Vice City sound"
            }
            className={`vice-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono-code text-xs font-medium ${
              soundEnabled
                ? "border-[#00e5ff]/60 bg-[#00e5ff]/15 text-[#00e5ff]"
                : "border-white/15 bg-white/5 text-[#c5cde8] hover:border-white/35 hover:text-white"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {soundEnabled ? "Sound ON" : "Sound OFF"}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleMotion}
            aria-pressed={reducedMotion}
            aria-label={
              reducedMotion
                ? "Enable ambient animations"
                : "Reduce ambient animations"
            }
            title={reducedMotion ? "Animations Reduced" : "Animations Active"}
            className={`vice-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono-code text-xs ${
              reducedMotion
                ? "border-[#ffd166]/55 bg-[#ffd166]/12 text-[#ffd166]"
                : "border-white/15 bg-white/5 text-[#c5cde8] hover:border-white/35 hover:text-white"
            }`}
          >
            {reducedMotion ? (
              <PauseCircle className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="hidden md:inline">
              {reducedMotion ? "Reduced" : "Motion"}
            </span>
          </button>

          <a
            href="#register"
            onClick={playClickChime}
            className="vice-btn hidden min-h-[40px] items-center rounded-lg bg-[#d91b79] px-3.5 py-2 font-hud text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(255,46,147,0.35)] hover:bg-[#ff2e93] sm:inline-flex"
          >
            {registrationOpen ? "Register Now" : "Reg. Status"}
          </a>

          <Link
            href="/admin"
            aria-label="Organiser Admin Console"
            className="vice-btn hidden min-h-[40px] items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono-code text-xs text-[#c5cde8] hover:border-[#00e5ff]/50 hover:text-[#00e5ff] sm:inline-flex"
          >
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span className="hidden lg:inline">Admin</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="vice-btn inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white xl:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#00e5ff]/20 bg-[#090b1a]/98 px-4 py-4 xl:hidden"
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  playClickChime();
                  setMobileOpen(false);
                }}
                className="flex min-h-[44px] items-center rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-hud text-sm font-semibold uppercase tracking-wide text-[#f4f7ff] hover:border-[#00e5ff]/50 hover:text-[#00e5ff]"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center gap-2 rounded-lg border border-[#ffd166]/30 bg-[#ffd166]/10 px-3 py-2 font-hud text-sm font-semibold uppercase tracking-wide text-[#ffd166]"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Admin Console
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
