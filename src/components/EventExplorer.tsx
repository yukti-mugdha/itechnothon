"use client";

import React, { useMemo, useState } from "react";
import {
  Search,
  Clock,
  Users,
  User,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Cpu,
  Gamepad2,
  ArrowUpRight,
  KeyRound,
  X,
} from "lucide-react";
import type { EventRecord } from "@/lib/seed";
import type { EventCategory } from "@/lib/content";
import { useViceAudio } from "./ViceAudioEngine";

interface EventExplorerProps {
  events: EventRecord[];
  registrationOpen: boolean;
  onSelectEventForRegistration: (slug: string) => void;
}

const CATEGORY_META: Record<
  EventCategory,
  {
    id: string;
    heading: string;
    districtCode: string;
    districtLabel: string;
    accentText: string;
    accentBorder: string;
    badgeBg: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  cultural: {
    id: "cultural",
    heading: "CULTURAL EVENTS",
    districtCode: "DISTRICT 03 · NEON BOULEVARD",
    districtLabel: "Cultural",
    accentText: "text-[#ff8ac6]",
    accentBorder: "border-[#ff2e93]/35",
    badgeBg: "bg-[#ff2e93]/18 text-[#ffd6ec] border-[#ff2e93]/45",
    icon: Sparkles,
  },
  technical: {
    id: "technical",
    heading: "TECHNICAL EVENTS",
    districtCode: "DISTRICT 04 · CYBER GRID",
    districtLabel: "Technical",
    accentText: "text-[#00e5ff]",
    accentBorder: "border-[#00e5ff]/35",
    badgeBg: "bg-[#00e5ff]/15 text-[#b8f7ff] border-[#00e5ff]/45",
    icon: Cpu,
  },
  "non-technical": {
    id: "non-technical",
    heading: "NON-TECHNICAL EVENTS",
    districtCode: "DISTRICT 05 · UNDERGROUND ALLEY",
    districtLabel: "Non-Technical",
    accentText: "text-[#ffd166]",
    accentBorder: "border-[#ffd166]/35",
    badgeBg: "bg-[#ffd166]/15 text-[#ffebb3] border-[#ffd166]/45",
    icon: Gamepad2,
  },
};

function formatTeamBadge(min: number, max: number): string {
  if (min === 1 && max === 1) return "Individual (Solo)";
  if (min === max) return `Team of ${min}`;
  if (min === 1) return `Solo or Team (1–${max})`;
  return `Team (${min}–${max} members)`;
}

export function EventExplorer({
  events,
  registrationOpen,
  onSelectEventForRegistration,
}: EventExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"all" | EventCategory>("all");
  const [teamFilter, setTeamFilter] = useState<"all" | "solo" | "team">("all");
  const [expandAllRules, setExpandAllRules] = useState(false);
  const { playClickChime } = useViceAudio();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesFilters = useMemo(() => {
    return (ev: EventRecord) => {
      if (categoryFilter !== "all" && ev.category !== categoryFilter) {
        return false;
      }
      if (teamFilter === "solo" && ev.min_team_size > 1) {
        return false;
      }
      if (teamFilter === "team" && ev.max_team_size <= 1) {
        return false;
      }
      if (!normalizedQuery) return true;
      const haystack = [
        ev.title,
        ev.subtitle ?? "",
        ev.event_type,
        ev.timing,
        ev.description,
        ...ev.rules,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    };
  }, [categoryFilter, teamFilter, normalizedQuery]);

  const filteredEvents = useMemo(
    () => events.filter(matchesFilters),
    [events, matchesFilters]
  );

  const categoriesToShow: EventCategory[] =
    categoryFilter === "all"
      ? ["cultural", "technical", "non-technical"]
      : [categoryFilter];

  const hasActiveFilter =
    categoryFilter !== "all" || teamFilter !== "all" || normalizedQuery !== "";

  return (
    <div id="events-hub" className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Filter & Search Control Deck */}
      <div className="vice-panel mb-12 rounded-2xl p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#00e5ff]">
              Mission Briefing &amp; Event Directory
            </p>
            <h2 className="mt-1 font-display text-3xl tracking-wider text-white sm:text-4xl">
              EXPLORE ALL {events.length} MISSIONS
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playClickChime();
                setExpandAllRules((v) => !v);
              }}
              aria-pressed={expandAllRules}
              className="vice-btn inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#00e5ff]/40 bg-[#00e5ff]/10 px-3.5 py-2 font-hud text-xs font-semibold uppercase tracking-wider text-[#00e5ff] hover:bg-[#00e5ff]/20"
            >
              {expandAllRules ? (
                <>
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  <span>Collapse All Rules</span>
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  <span>Expand All Rules</span>
                </>
              )}
            </button>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={() => {
                  playClickChime();
                  setSearchQuery("");
                  setCategoryFilter("all");
                  setTeamFilter("all");
                }}
                className="vice-btn inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-2 font-hud text-xs font-semibold uppercase tracking-wider text-[#ffd166] hover:border-[#ffd166]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Search + Category & Mode Pills */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <label htmlFor="event-search" className="sr-only">
              Search events by name, type, timing, or rules
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#939ec4]"
              aria-hidden="true"
            />
            <input
              id="event-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search events, rules, timings (e.g. DSLR, Escape, 1 hour)..."
              className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#070917] pl-10 pr-4 text-sm text-white placeholder:text-[#8b96bd] focus:border-[#00e5ff] focus:outline-none"
            />
          </div>

          <div
            role="group"
            aria-label="Filter by event category"
            className="flex flex-wrap items-center gap-2 lg:col-span-4"
          >
            {(
              [
                { key: "all", label: `All (${events.length})` },
                {
                  key: "cultural",
                  label: `Cultural (${events.filter((e) => e.category === "cultural").length})`,
                },
                {
                  key: "technical",
                  label: `Technical (${events.filter((e) => e.category === "technical").length})`,
                },
                {
                  key: "non-technical",
                  label: `Non-Tech (${events.filter((e) => e.category === "non-technical").length})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  playClickChime();
                  setCategoryFilter(tab.key);
                }}
                aria-pressed={categoryFilter === tab.key}
                className={`vice-btn min-h-[40px] rounded-lg border px-3 py-1.5 font-hud text-xs font-bold uppercase tracking-wider ${
                  categoryFilter === tab.key
                    ? "border-[#ff2e93] bg-[#d91b79] text-white"
                    : "border-white/15 bg-white/5 text-[#c5cde8] hover:border-white/35"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Filter by participation format"
            className="flex flex-wrap items-center gap-2 lg:col-span-3 lg:justify-end"
          >
            {(
              [
                { key: "all", label: "Any Format" },
                { key: "solo", label: "Solo" },
                { key: "team", label: "Team" },
              ] as const
            ).map((fmt) => (
              <button
                key={fmt.key}
                type="button"
                onClick={() => {
                  playClickChime();
                  setTeamFilter(fmt.key);
                }}
                aria-pressed={teamFilter === fmt.key}
                className={`vice-btn min-h-[40px] rounded-lg border px-3 py-1.5 font-mono-code text-xs ${
                  teamFilter === fmt.key
                    ? "border-[#00e5ff] bg-[#00e5ff]/20 text-[#00e5ff]"
                    : "border-white/15 bg-white/5 text-[#c5cde8] hover:border-white/35"
                }`}
              >
                {fmt.label}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-3 font-mono-code text-xs text-[#9aa5cc]" aria-live="polite">
          Showing {filteredEvents.length} of {events.length} events
        </p>
      </div>

      {/* Category Sections */}
      {filteredEvents.length === 0 ? (
        <div className="vice-panel rounded-2xl p-8 text-center">
          <p className="font-hud text-lg font-semibold text-white">
            No events matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <p className="mt-2 text-sm text-[#c5cde8]">
            Try clearing your search or switching category filters.
          </p>
        </div>
      ) : (
        <div className="space-y-16">
          {categoriesToShow.map((cat) => {
            const meta = CATEGORY_META[cat];
            const catEvents = filteredEvents.filter((e) => e.category === cat);
            if (catEvents.length === 0) return null;

            return (
              <section
                key={cat}
                id={meta.id}
                aria-labelledby={`${meta.id}-heading`}
                className="scroll-mt-24"
              >
                <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <p
                      className={`font-mono-code text-xs uppercase tracking-[0.2em] ${meta.accentText}`}
                    >
                      {meta.districtCode}
                    </p>
                    <h2
                      id={`${meta.id}-heading`}
                      className="mt-1 flex items-center gap-3 font-display text-4xl tracking-wider text-white sm:text-5xl"
                    >
                      <meta.icon
                        className={`h-8 w-8 ${meta.accentText}`}
                        aria-hidden="true"
                      />
                      <span>{meta.heading}</span>
                    </h2>
                  </div>
                  <span className="font-mono-code text-xs text-[#c5cde8]">
                    {catEvents.length} MISSION{catEvents.length > 1 ? "S" : ""}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {catEvents.map((event, idx) => (
                    <MissionCard
                      key={`${event.slug}-${expandAllRules ? "open" : "closed"}`}
                      event={event}
                      index={idx + 1}
                      meta={meta}
                      defaultOpen={expandAllRules}
                      registrationOpen={registrationOpen}
                      onRegister={() => {
                        playClickChime();
                        onSelectEventForRegistration(event.slug);
                      }}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface MissionCardProps {
  event: EventRecord;
  index: number;
  meta: (typeof CATEGORY_META)[EventCategory];
  defaultOpen: boolean;
  registrationOpen: boolean;
  onRegister: () => void;
}

function MissionCard({
  event,
  index,
  meta,
  defaultOpen,
  registrationOpen,
  onRegister,
}: MissionCardProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <article
      className={`vice-panel flex flex-col justify-between rounded-2xl border ${meta.accentBorder} p-5 sm:p-6`}
    >
      <div>
        {/* Card Header Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full border px-2.5 py-0.5 font-hud text-[11px] font-bold uppercase tracking-wider ${meta.badgeBg}`}
            >
              {meta.districtLabel}
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono-code text-[11px] text-[#e2e8ff]">
              {event.event_type}
            </span>
          </div>
          <span className="font-mono-code text-xs text-[#939ec4]">
            #{String(index).padStart(2, "0")}
          </span>
        </div>

        {/* Title & Subtitle */}
        <h3 className="mt-4 font-display text-3xl tracking-wider text-white sm:text-4xl">
          {event.title}
        </h3>
        {event.subtitle && (
          <p className="mt-1 font-hud text-xs font-bold uppercase tracking-[0.14em] text-[#ffd166]">
            {event.subtitle}
          </p>
        )}

        {/* Timing & Team Size Highlights */}
        <div className="mt-4 grid grid-cols-1 gap-2 rounded-xl border border-white/10 bg-[#080b1c]/85 p-3 sm:grid-cols-2">
          <div className="flex items-start gap-2">
            <Clock
              className="mt-0.5 h-4 w-4 shrink-0 text-[#00e5ff]"
              aria-hidden="true"
            />
            <div>
              <p className="font-mono-code text-[10px] uppercase tracking-wider text-[#939ec4]">
                Timing
              </p>
              <p className="text-xs font-medium text-[#f4f7ff]">
                {event.timing}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            {event.max_team_size > 1 ? (
              <Users
                className="mt-0.5 h-4 w-4 shrink-0 text-[#ff8ac6]"
                aria-hidden="true"
              />
            ) : (
              <User
                className="mt-0.5 h-4 w-4 shrink-0 text-[#ff8ac6]"
                aria-hidden="true"
              />
            )}
            <div>
              <p className="font-mono-code text-[10px] uppercase tracking-wider text-[#939ec4]">
                Participation
              </p>
              <p className="text-xs font-medium text-[#f4f7ff]">
                {formatTeamBadge(event.min_team_size, event.max_team_size)}
              </p>
            </div>
          </div>
        </div>

        {event.requires_cc_code && (
          <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-[#ffd166]/40 bg-[#ffd166]/10 px-2.5 py-1 font-mono-code text-[11px] text-[#ffd166]">
            <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CC-code required during registration</span>
          </div>
        )}

        {/* Full Description (always visible & crawlable) */}
        <div className="mt-4 space-y-2 text-sm leading-relaxed text-[#d7def5]">
          {event.description.split("\n").map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>

      {/* Expandable Rules & Regulations (native semantic <details> for SEO & Assistive Tech) */}
      <div className="mt-5 space-y-4">
        <details
          open={isOpen}
          onToggle={(e) => setIsOpen(e.currentTarget.open)}
          className="rounded-xl border border-white/12 bg-[#080a19]/90"
        >
          <summary className="flex min-h-[44px] cursor-pointer items-center justify-between gap-2 px-4 py-2.5 font-hud text-xs font-bold uppercase tracking-wider text-[#00e5ff] hover:text-white">
            <span>
              Rules &amp; Regulations ({event.rules.length})
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </summary>
          <div className="border-t border-white/10 px-4 py-3">
            <ol className="list-decimal space-y-2 pl-4 text-sm leading-relaxed text-[#d7def5]">
              {event.rules.map((rule, rIdx) => (
                <li key={rIdx}>{rule}</li>
              ))}
            </ol>
          </div>
        </details>

        <button
          type="button"
          onClick={onRegister}
          className="vice-btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#ff2e93]/50 bg-[#ff2e93]/14 px-4 py-2.5 font-hud text-xs font-bold uppercase tracking-wider text-white hover:bg-[#d91b79]"
        >
          <span>
            {registrationOpen
              ? `Register for ${event.title}`
              : `Registration Info — ${event.title}`}
          </span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
