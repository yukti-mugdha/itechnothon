"use client";

import React, { useState } from "react";
import {
  Play,
  Compass,
  SkipForward,
  Volume2,
  VolumeX,
  CalendarClock,
  Mail,
  Sparkles,
} from "lucide-react";
import { BRAND } from "@/lib/content";
import { CollegeLogo } from "./CollegeLogo";
import { useViceAudio } from "./ViceAudioEngine";

interface HeroStartScreenProps {
  logoPath?: string;
  registrationOpen: boolean;
  festDateNote: string;
}

export function HeroStartScreen({
  logoPath,
  registrationOpen,
  festDateNote,
}: HeroStartScreenProps) {
  const [enteredCity, setEnteredCity] = useState(false);
  const { soundEnabled, toggleSound, playClickChime } = useViceAudio();

  const handleEnterCity = () => {
    playClickChime();
    setEnteredCity(true);
    const el = document.getElementById("district-map");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="top"
      aria-label="Start Screen — I-TECHNOTHON207: The Vice City"
      className="relative flex min-h-[calc(100vh-68px)] flex-col justify-between px-4 pb-12 pt-8 sm:px-6 sm:pt-12"
    >
      {/* Top HUD Telemetry Strip */}
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#00e5ff]/35 bg-[#0d122d]/85 px-3.5 py-1.5 font-mono-code text-xs text-[#00e5ff]">
          <span
            className="h-2 w-2 rounded-full bg-[#00e5ff] animate-pulse-slow"
            aria-hidden="true"
          />
          <span>SECTOR: MUMBAI · OPEN-WORLD TECH BROCHURE</span>
        </div>

        <a
          href="#about"
          onClick={() => {
            setEnteredCity(true);
            playClickChime();
          }}
          className="vice-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/20 bg-[#0d122d]/80 px-4 py-1.5 font-hud text-xs font-semibold uppercase tracking-wider text-[#f4f7ff] hover:border-[#ff2e93] hover:text-[#ff2e93]"
        >
          <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Skip Intro</span>
        </a>
      </div>

      {/* Main Cinematic Centerpiece */}
      <div className="mx-auto my-auto flex w-full max-w-5xl flex-col items-center py-8 text-center">
        {/* College Lockup */}
        <div className="mb-6 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          <CollegeLogo logoPath={logoPath} size="lg" />
          <div className="text-center sm:text-left">
            <p className="font-hud text-base font-bold tracking-[0.14em] text-white sm:text-xl">
              {BRAND.collegeName}
            </p>
            <p className="font-hud text-sm font-medium tracking-wider text-[#00e5ff] sm:text-base">
              {BRAND.collegeSubtitle}
            </p>
            <p className="mt-1 font-mono-code text-xs uppercase tracking-[0.16em] text-[#ffd166]">
              Presented by the {BRAND.presentedBy}
            </p>
          </div>
        </div>

        {/* Theme Banner */}
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#ff2e93]/50 bg-[#ff2e93]/15 px-4 py-1.5 font-hud text-xs font-bold uppercase tracking-[0.22em] text-[#ffd6ec] shadow-[0_0_24px_rgba(255,46,147,0.28)]">
          <Sparkles className="h-3.5 w-3.5 text-[#ff2e93]" aria-hidden="true" />
          <span>Annual Intercollegiate Technology Fest · {BRAND.themeName}</span>
        </div>

        {/* Display Title */}
        <h1 className="font-display text-6xl leading-[0.92] tracking-wider text-white neon-text-pink sm:text-8xl lg:text-9xl">
          {BRAND.festName}
        </h1>
        <p className="mt-2 font-display text-3xl tracking-[0.18em] text-[#00e5ff] neon-text-cyan sm:text-5xl">
          THE VICE CITY
        </p>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#d7def5] sm:text-lg">
          Step into an interactive digital metropolis of 15 cultural, technical,
          and non-technical missions presented by the{" "}
          <span className="font-semibold text-white">{BRAND.presentedBy}</span>.
        </p>

        {/* Primary Game Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={handleEnterCity}
            className="vice-btn inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#d91b79] to-[#ff4d6d] px-7 py-3.5 font-hud text-sm font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_30px_rgba(255,46,147,0.45)] hover:from-[#ff2e93] hover:to-[#ff6b6b]"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            <span>{enteredCity ? "Resume City Tour" : "Enter the City"}</span>
          </button>

          <a
            href="#cultural"
            onClick={playClickChime}
            className="vice-btn inline-flex min-h-[48px] items-center gap-2.5 rounded-xl border border-[#00e5ff]/60 bg-[#0d122d]/85 px-6 py-3.5 font-hud text-sm font-bold uppercase tracking-[0.14em] text-[#00e5ff] shadow-[0_0_24px_rgba(0,229,255,0.2)] hover:bg-[#00e5ff]/15 hover:text-white"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Explore the Fest</span>
          </a>

          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            className="vice-btn inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3.5 font-mono-code text-xs font-semibold uppercase tracking-wider text-[#f4f7ff] hover:border-[#ffd166]/60 hover:text-[#ffd166]"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-[#00e5ff]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 text-[#c5cde8]" aria-hidden="true" />
            )}
            <span>{soundEnabled ? "City Radio: ON" : "Enable City Radio"}</span>
          </button>
        </div>

        <p className="mt-3 font-mono-code text-[11px] text-[#9aa5cc]">
          Press Start to roam the city map · Ambient audio stays muted unless you enable it
        </p>
      </div>

      {/* Bottom HUD Status Cards */}
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="vice-panel rounded-xl px-4 py-3.5">
          <div className="flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-wider text-[#00e5ff]">
            <CalendarClock className="h-4 w-4" aria-hidden="true" />
            <span>Fest Dates &amp; Schedule</span>
          </div>
          <p className="mt-1 text-sm font-medium text-white">{festDateNote}</p>
        </div>

        <div className="vice-panel-pink rounded-xl px-4 py-3.5">
          <div className="flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-wider text-[#ff8ac6]">
            <span
              className={`h-2 w-2 rounded-full ${
                registrationOpen ? "bg-emerald-400" : "bg-[#ffd166]"
              }`}
              aria-hidden="true"
            />
            <span>Registration Status</span>
          </div>
          <p className="mt-1 text-sm font-medium text-white">
            {registrationOpen
              ? "Online registration is OPEN"
              : "Online registration closed · On-the-spot allowed"}
          </p>
        </div>

        <div className="vice-panel rounded-xl px-4 py-3.5">
          <div className="flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-wider text-[#ffd166]">
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Official Queries</span>
          </div>
          <a
            href={`mailto:${BRAND.contactEmail}`}
            className="mt-1 block truncate text-sm font-medium text-white underline decoration-[#00e5ff]/50 underline-offset-4 hover:text-[#00e5ff]"
          >
            {BRAND.contactEmail}
          </a>
        </div>
      </div>
    </section>
  );
}
