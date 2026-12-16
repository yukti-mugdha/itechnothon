"use client";

import React, { useState } from "react";
import {
  MapPin,
  ArrowRight,
  Compass,
  Sparkles,
  Cpu,
  Gamepad2,
  Scale,
  GraduationCap,
  Users,
  Radio,
  Info,
} from "lucide-react";
import { useViceAudio } from "./ViceAudioEngine";

interface District {
  id: string;
  code: string;
  name: string;
  sectionTitle: string;
  href: string;
  summary: string;
  accent: string;
  x: number;
  y: number;
  icon: React.ComponentType<{ className?: string }>;
}

const DISTRICTS: District[] = [
  {
    id: "overview",
    code: "D-01",
    name: "Downtown HQ",
    sectionTitle: "About I-Technothon",
    href: "#about",
    summary:
      "Annual intercollegiate tech fest of the Department of BSc-IT, Sophia College for Women (Autonomous).",
    accent: "#00e5ff",
    x: 20,
    y: 26,
    icon: Info,
  },
  {
    id: "theme",
    code: "D-02",
    name: "Ocean Drive",
    sectionTitle: "The Vice City Theme",
    href: "#theme",
    summary:
      "An interactive digital metropolis where high-stakes street energy meets next-generation engineering.",
    accent: "#ff2e93",
    x: 48,
    y: 18,
    icon: Compass,
  },
  {
    id: "cultural",
    code: "D-03",
    name: "Neon Boulevard",
    sectionTitle: "Cultural Events (6)",
    href: "#cultural",
    summary:
      "House of Vogue, The Beatdown, Cut to Create, Wildcard Arena, Dot and Destiny, and Class of Conviction.",
    accent: "#ff2e93",
    x: 78,
    y: 28,
    icon: Sparkles,
  },
  {
    id: "technical",
    code: "D-04",
    name: "Cyber Grid",
    sectionTitle: "Technical Events (6)",
    href: "#technical",
    summary:
      "City Lockdown, Miniverse, Webscape, Pixelverse, Innovate X, and Cipher City.",
    accent: "#00e5ff",
    x: 30,
    y: 54,
    icon: Cpu,
  },
  {
    id: "non-technical",
    code: "D-05",
    name: "Underground Alley",
    sectionTitle: "Non-Technical Events (3)",
    href: "#non-technical",
    summary: "Who's the Snitch?, The Outlaw Escape, and Lenscape.",
    accent: "#ffd166",
    x: 62,
    y: 52,
    icon: Gamepad2,
  },
  {
    id: "rules",
    code: "D-06",
    name: "City Law",
    sectionTitle: "General Rules & Regulations",
    href: "#rules",
    summary:
      "ID proof, entry gate rules, prohibited items, dress code, eligibility, reporting, and fair play.",
    accent: "#ff9e2c",
    x: 84,
    y: 62,
    icon: Scale,
  },
  {
    id: "faculty",
    code: "D-07",
    name: "Command Tower",
    sectionTitle: "Faculty (5)",
    href: "#faculty",
    summary:
      "Meet the BSc-IT Co-ordinator and faculty mentors powering I-TECHNOTHON207.",
    accent: "#00e5ff",
    x: 18,
    y: 80,
    icon: GraduationCap,
  },
  {
    id: "core-team",
    code: "D-08",
    name: "Syndicate Ops",
    sectionTitle: "Core Team (7 Squads)",
    href: "#core-team",
    summary:
      "Events, Marketing, Graphics, Decor, PR, Finance, and Class CR & ACR leads.",
    accent: "#ff2e93",
    x: 50,
    y: 82,
    icon: Users,
  },
  {
    id: "register",
    code: "D-09",
    name: "Safehouse & Comms",
    sectionTitle: "Register & Contact",
    href: "#register",
    summary:
      "Check registration status, submit your mission entry when open, or contact the organising team.",
    accent: "#ffd166",
    x: 80,
    y: 84,
    icon: Radio,
  },
];

export function DistrictMap() {
  const [selectedId, setSelectedId] = useState<string>("cultural");
  const { playClickChime } = useViceAudio();
  const activeDistrict =
    DISTRICTS.find((d) => d.id === selectedId) ?? DISTRICTS[0];

  const handleSelect = (d: District) => {
    playClickChime();
    setSelectedId(d.id);
  };

  return (
    <section
      id="district-map"
      aria-labelledby="district-map-heading"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#00e5ff]">
            Interactive Open-World Navigation
          </p>
          <h2
            id="district-map-heading"
            className="mt-1 font-display text-4xl tracking-wider text-white sm:text-5xl"
          >
            VICE CITY DISTRICT MAP
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#c5cde8]">
          Select any district on the city radar to preview its mission dossier, or
          fast-travel directly to that section.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Stylized Interactive Radar Map */}
        <div className="vice-panel relative overflow-hidden rounded-2xl p-4 sm:p-6 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between font-mono-code text-xs text-[#939ec4]">
            <span>GRID: I-TECHNOTHON207 // SECTOR RADAR</span>
            <span className="text-[#00e5ff]">9 DISTRICTS ONLINE</span>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#00e5ff]/25 bg-[#070a1a]">
            {/* Map Streets & Coastal Contour SVG */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {/* City blocks grid */}
              <defs>
                <pattern
                  id="mapGrid"
                  width="10"
                  height="10"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 10 0 L 0 0 0 10"
                    fill="none"
                    stroke="rgba(0, 229, 255, 0.08)"
                    strokeWidth="0.3"
                  />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#mapGrid)" />

              {/* Coastline curve */}
              <path
                d="M 0 65 Q 25 60 45 72 T 100 70 L 100 100 L 0 100 Z"
                fill="rgba(0, 229, 255, 0.05)"
              />

              {/* Transit arteries connecting districts */}
              <g
                stroke="rgba(255, 46, 147, 0.32)"
                strokeWidth="0.55"
                strokeDasharray="1.5 1.2"
                fill="none"
              >
                <line x1="20" y1="26" x2="48" y2="18" />
                <line x1="48" y1="18" x2="78" y2="28" />
                <line x1="20" y1="26" x2="30" y2="54" />
                <line x1="48" y1="18" x2="62" y2="52" />
                <line x1="30" y1="54" x2="62" y2="52" />
                <line x1="62" y1="52" x2="84" y2="62" />
                <line x1="30" y1="54" x2="18" y2="80" />
                <line x1="18" y1="80" x2="50" y2="82" />
                <line x1="50" y1="82" x2="80" y2="84" />
                <line x1="84" y1="62" x2="80" y2="84" />
              </g>
            </svg>

            {/* District Pins */}
            {DISTRICTS.map((d) => {
              const isSelected = d.id === activeDistrict.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => handleSelect(d)}
                  style={{ left: `${d.x}%`, top: `${d.y}%` }}
                  aria-label={`${d.code} ${d.name}: ${d.sectionTitle}`}
                  aria-pressed={isSelected}
                  className={`vice-btn group absolute -translate-x-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-left transition-all ${
                    isSelected
                      ? "z-20 scale-105 border border-white bg-[#131a42] shadow-[0_0_24px_rgba(0,229,255,0.55)]"
                      : "z-10 border border-white/20 bg-[#0b0f26]/90 hover:z-20 hover:border-[#00e5ff]"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{
                        backgroundColor: d.accent,
                        boxShadow: `0 0 8px ${d.accent}`,
                      }}
                    />
                    <span className="font-mono-code text-[10px] font-bold text-white whitespace-nowrap sm:text-xs">
                      {d.name}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile-friendly Quick District Pills */}
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {DISTRICTS.map((d) => {
              const isSelected = d.id === activeDistrict.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => handleSelect(d)}
                  className={`vice-btn flex min-h-[40px] items-center justify-between rounded-lg border px-2.5 py-1.5 text-left font-hud text-xs font-semibold ${
                    isSelected
                      ? "border-[#00e5ff] bg-[#00e5ff]/15 text-white"
                      : "border-white/10 bg-white/5 text-[#c5cde8] hover:border-white/30"
                  }`}
                >
                  <span className="truncate">{d.sectionTitle}</span>
                  <span className="ml-1 font-mono-code text-[10px] text-[#00e5ff]">
                    {d.code}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected District Briefing Panel */}
        <div className="vice-panel-pink flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff2e93]/45 bg-[#ff2e93]/15 px-3 py-1 font-mono-code text-xs font-semibold text-[#ffd6ec]">
                <MapPin className="h-3.5 w-3.5 text-[#ff2e93]" aria-hidden="true" />
                {activeDistrict.code} · {activeDistrict.name}
              </span>
              <activeDistrict.icon
                className="h-6 w-6 text-[#00e5ff]"
                aria-hidden="true"
              />
            </div>

            <h3 className="mt-5 font-display text-4xl tracking-wider text-white">
              {activeDistrict.sectionTitle}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#d7def5]">
              {activeDistrict.summary}
            </p>
          </div>

          <div className="mt-8 border-t border-white/10 pt-5">
            <a
              href={activeDistrict.href}
              onClick={playClickChime}
              className="vice-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#d91b79] px-5 py-3 font-hud text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_24px_rgba(255,46,147,0.35)] hover:bg-[#ff2e93]"
            >
              <span>Fast-Travel to {activeDistrict.sectionTitle}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
