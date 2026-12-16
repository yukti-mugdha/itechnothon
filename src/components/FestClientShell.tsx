"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { EventRecord, SiteSettings } from "@/lib/seed";
import { BRAND } from "@/lib/content";
import { ViceAudioProvider } from "./ViceAudioEngine";
import { ViceCityBackdrop } from "./ViceCityBackdrop";
import { Navbar } from "./Navbar";
import { HeroStartScreen } from "./HeroStartScreen";
import { DistrictMap } from "./DistrictMap";
import { AboutThemeSections } from "./AboutThemeSections";
import { EventExplorer } from "./EventExplorer";
import { GeneralRulesSection } from "./GeneralRulesSection";
import { PeopleSections } from "./PeopleSections";
import { RegisterContactSection } from "./RegisterContactSection";
import { BackToTop } from "./BackToTop";
import { CollegeLogo } from "./CollegeLogo";

interface FestClientShellProps {
  events: EventRecord[];
  settings: SiteSettings;
  resolvedLogoPath: string;
}

export function FestClientShell({
  events,
  settings,
  resolvedLogoPath,
}: FestClientShellProps) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [selectedEventSlug, setSelectedEventSlug] = useState<string>(
    events[0]?.slug ?? ""
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (ev: MediaQueryListEvent) => setReducedMotion(ev.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-reduced-motion",
      reducedMotion ? "true" : "false"
    );
  }, [reducedMotion]);

  const handleSelectEventForRegistration = (slug: string) => {
    setSelectedEventSlug(slug);
    const el = document.getElementById("register");
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <ViceAudioProvider>
      <div className="relative min-h-screen">
        <ViceCityBackdrop reducedMotion={reducedMotion} />

        <Navbar
          logoPath={resolvedLogoPath}
          reducedMotion={reducedMotion}
          onToggleMotion={() => setReducedMotion((v) => !v)}
          registrationOpen={settings.registration_open}
        />

        <main id="main-content">
          <HeroStartScreen
            logoPath={resolvedLogoPath}
            registrationOpen={settings.registration_open}
            festDateNote={settings.fest_date_note}
          />

          <DistrictMap />

          <AboutThemeSections />

          <EventExplorer
            events={events}
            registrationOpen={settings.registration_open}
            onSelectEventForRegistration={handleSelectEventForRegistration}
          />

          <GeneralRulesSection />

          <PeopleSections />

          <RegisterContactSection
            events={events}
            settings={settings}
            selectedEventSlug={selectedEventSlug}
            onChangeSelectedEvent={setSelectedEventSlug}
          />
        </main>

        <footer className="border-t border-[#00e5ff]/20 bg-[#060711]/95 px-4 py-10 sm:px-6">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <CollegeLogo logoPath={resolvedLogoPath} size="md" />
              <div>
                <p className="font-hud text-sm font-bold tracking-wider text-white">
                  {BRAND.collegeName}{" "}
                  <span className="font-normal text-[#00e5ff]">
                    {BRAND.collegeSubtitle}
                  </span>
                </p>
                <p className="mt-0.5 font-display text-2xl tracking-wider text-[#ff8ac6]">
                  {BRAND.festName} · {BRAND.themeName}
                </p>
                <p className="text-xs text-[#c5cde8]">
                  Presented by the {BRAND.presentedBy}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-2 text-xs text-[#c5cde8] md:items-end">
              <p>
                Official Queries:{" "}
                <a
                  href={`mailto:${BRAND.contactEmail}`}
                  className="font-mono-code text-[#00e5ff] underline underline-offset-4 hover:text-white"
                >
                  {BRAND.contactEmail}
                </a>
              </p>
              <p>{settings.registration_note}</p>
              <div className="mt-1 flex items-center gap-4">
                <a href="#rules" className="hover:text-[#00e5ff]">
                  General Rules
                </a>
                <a href="#events-hub" className="hover:text-[#00e5ff]">
                  All Events
                </a>
                <Link href="/admin" className="text-[#ffd166] hover:underline">
                  Organiser Admin Console
                </Link>
              </div>
            </div>
          </div>
        </footer>

        <BackToTop />
      </div>
    </ViceAudioProvider>
  );
}
