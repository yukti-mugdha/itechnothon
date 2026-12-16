import React from "react";
import { CORE_TEAM, FACULTY_MEMBERS } from "@/lib/content";
import { GraduationCap, Users } from "lucide-react";

export function PeopleSections() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6">
      {/* FACULTY */}
      <section
        id="faculty"
        aria-labelledby="faculty-heading"
        className="scroll-mt-24"
      >
        <div className="mb-8">
          <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#00e5ff]">
            DISTRICT 07 · COMMAND TOWER
          </p>
          <h2
            id="faculty-heading"
            className="mt-1 flex items-center gap-3 font-display text-4xl tracking-wider text-white sm:text-5xl"
          >
            <GraduationCap
              className="h-8 w-8 text-[#00e5ff]"
              aria-hidden="true"
            />
            <span>FACULTY</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FACULTY_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="vice-panel flex flex-col justify-between rounded-2xl border border-[#00e5ff]/25 p-5 sm:p-6"
            >
              <div>
                <span className="inline-block rounded-md border border-[#00e5ff]/35 bg-[#00e5ff]/10 px-2.5 py-0.5 font-mono-code text-[11px] font-semibold text-[#00e5ff]">
                  {member.codeName}
                </span>
                <h3 className="mt-3 font-display text-3xl tracking-wider text-white">
                  {member.name}
                </h3>
                <p className="mt-1 font-hud text-sm font-semibold text-[#ffd166]">
                  {member.qualification}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#d7def5]">
                  {member.experience}
                </p>
              </div>

              <blockquote className="mt-5 rounded-xl border border-[#ff2e93]/30 bg-[#ff2e93]/10 px-3.5 py-3 text-xs italic leading-relaxed text-[#ffd6ec]">
                {member.wittyTag}
              </blockquote>
            </article>
          ))}
        </div>
      </section>

      {/* CORE TEAM */}
      <section
        id="core-team"
        aria-labelledby="core-team-heading"
        className="scroll-mt-24"
      >
        <div className="mb-8">
          <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#ff8ac6]">
            DISTRICT 08 · SYNDICATE OPS
          </p>
          <h2
            id="core-team-heading"
            className="mt-1 flex items-center gap-3 font-display text-4xl tracking-wider text-white sm:text-5xl"
          >
            <Users className="h-8 w-8 text-[#ff2e93]" aria-hidden="true" />
            <span>CORE TEAM</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CORE_TEAM.map((team) => (
            <article
              key={team.id}
              className="vice-panel-pink flex flex-col justify-between rounded-2xl p-5 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md border border-[#ff2e93]/40 bg-[#ff2e93]/15 px-2.5 py-0.5 font-mono-code text-[11px] font-semibold text-[#ffd6ec]">
                    {team.district}
                  </span>
                </div>
                <h3 className="mt-3 font-hud text-base font-bold uppercase tracking-wider text-[#00e5ff]">
                  {team.teamName}
                </h3>
                <p className="mt-1.5 font-display text-3xl tracking-wider text-white">
                  {team.members}
                </p>
              </div>

              <blockquote className="mt-5 rounded-xl border border-white/12 bg-[#080a19]/85 px-3.5 py-3 text-xs italic leading-relaxed text-[#d7def5]">
                {team.wittyTag}
              </blockquote>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
