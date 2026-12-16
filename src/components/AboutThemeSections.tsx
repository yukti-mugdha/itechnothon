import React from "react";
import { ABOUT_SECTION, BRAND, THEME_SECTION } from "@/lib/content";
import { Cpu, Flame, ShieldAlert } from "lucide-react";

export function AboutThemeSections() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6">
      {/* ABOUT I-TECHNOTHON */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="scroll-mt-24"
      >
        <div className="vice-panel rounded-3xl p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#00e5ff]">
                DISTRICT 01 · DOWNTOWN HQ
              </p>
              <h2
                id="about-heading"
                className="mt-2 font-display text-4xl tracking-wider text-white sm:text-5xl"
              >
                {ABOUT_SECTION.heading}
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#d7def5] sm:text-lg">
                {ABOUT_SECTION.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
              <div className="rounded-2xl border border-[#00e5ff]/25 bg-[#080b1c]/90 p-4">
                <p className="font-mono-code text-xs uppercase tracking-wider text-[#00e5ff]">
                  Host Institution
                </p>
                <p className="mt-1 font-hud text-sm font-bold text-white">
                  {BRAND.collegeName}
                </p>
                <p className="text-xs text-[#c5cde8]">{BRAND.collegeSubtitle}</p>
              </div>
              <div className="rounded-2xl border border-[#ff2e93]/25 bg-[#080b1c]/90 p-4">
                <p className="font-mono-code text-xs uppercase tracking-wider text-[#ff8ac6]">
                  Presented By
                </p>
                <p className="mt-1 font-hud text-sm font-bold text-white">
                  {BRAND.presentedBy}
                </p>
              </div>
              <div className="rounded-2xl border border-[#ffd166]/25 bg-[#080b1c]/90 p-4">
                <p className="font-mono-code text-xs uppercase tracking-wider text-[#ffd166]">
                  Mission Count
                </p>
                <p className="mt-1 font-hud text-sm font-bold text-white">
                  15 Intercollegiate Events
                </p>
                <p className="text-xs text-[#c5cde8]">
                  6 Cultural · 6 Technical · 3 Non-Technical
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE VICE CITY THEME */}
      <section
        id="theme"
        aria-labelledby="theme-heading"
        className="scroll-mt-24"
      >
        <div className="vice-panel-pink relative overflow-hidden rounded-3xl p-6 sm:p-10">
          <div className="relative z-10">
            <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#ff8ac6]">
              DISTRICT 02 · OCEAN DRIVE · OFFICIAL THEME
            </p>
            <h2
              id="theme-heading"
              className="mt-2 font-display text-5xl tracking-wider text-white neon-text-pink sm:text-6xl"
            >
              {THEME_SECTION.heading}
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 text-base leading-relaxed text-[#e6ecff] sm:text-lg lg:col-span-8">
                {THEME_SECTION.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-white/12 bg-[#080a19]/85 p-5 lg:col-span-4">
                <div className="flex items-center gap-3">
                  <Flame className="h-5 w-5 text-[#ff2e93]" aria-hidden="true" />
                  <div>
                    <p className="font-hud text-sm font-bold text-white">
                      Open-World Exploration
                    </p>
                    <p className="text-xs text-[#c5cde8]">
                      Roam districts &amp; unlock every arena
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Cpu className="h-5 w-5 text-[#00e5ff]" aria-hidden="true" />
                  <div>
                    <p className="font-hud text-sm font-bold text-white">
                      High-Stakes Engineering
                    </p>
                    <p className="text-xs text-[#c5cde8]">
                      Build, debug, animate &amp; decode under pressure
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldAlert
                    className="h-5 w-5 text-[#ffd166]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-hud text-sm font-bold text-white">
                      Respect the City Code
                    </p>
                    <p className="text-xs text-[#c5cde8]">
                      Strict college discipline, ID &amp; fair play rules apply
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
