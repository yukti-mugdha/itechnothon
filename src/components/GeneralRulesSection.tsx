import React from "react";
import { GENERAL_RULES, BRAND } from "@/lib/content";
import { Scale, ShieldAlert } from "lucide-react";

export function GeneralRulesSection() {
  return (
    <section
      id="rules"
      aria-labelledby="rules-heading"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#ff9e2c]">
            DISTRICT 06 · CITY LAW &amp; CAMPUS CODE
          </p>
          <h2
            id="rules-heading"
            className="mt-1 flex items-center gap-3 font-display text-4xl tracking-wider text-white sm:text-5xl"
          >
            <Scale className="h-8 w-8 text-[#ff9e2c]" aria-hidden="true" />
            <span>GENERAL RULES &amp; REGULATIONS</span>
          </h2>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-[#ff9e2c]/40 bg-[#ff9e2c]/12 px-4 py-2 font-mono-code text-xs text-[#ffe3b3]">
          <ShieldAlert className="h-4 w-4 text-[#ff9e2c]" aria-hidden="true" />
          <span>Mandatory for all participants, guests, sponsors &amp; judges</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {GENERAL_RULES.map((rule) => (
          <article
            key={rule.id}
            className="vice-panel flex flex-col justify-between rounded-2xl border border-[#ff9e2c]/25 p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md border border-[#ff9e2c]/40 bg-[#ff9e2c]/12 px-2 py-0.5 font-mono-code text-[11px] font-semibold text-[#ffd166]">
                  {rule.code}
                </span>
              </div>
              <h3 className="mt-3 font-hud text-base font-bold uppercase tracking-wide text-white">
                {rule.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#d7def5]">
                {rule.id === "eligibility-queries" ? (
                  <>
                    Open only to current Junior and Degree College students.
                    Registration is allowed on the spot too. Registration will
                    close at 12PM. Queries:{" "}
                    <a
                      href={`mailto:${BRAND.contactEmail}`}
                      className="font-medium text-[#00e5ff] underline decoration-[#00e5ff]/50 underline-offset-2 hover:text-white"
                    >
                      {BRAND.contactEmail}
                    </a>
                  </>
                ) : (
                  rule.content
                )}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
