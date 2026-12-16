"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  AlertCircle,
  Lock,
  Mail,
  Copy,
  Check,
  Plus,
  Trash2,
  Send,
  Ticket,
  Info,
} from "lucide-react";
import type { EventRecord, SiteSettings } from "@/lib/seed";
import { BRAND } from "@/lib/content";
import { YEAR_OPTIONS } from "@/lib/validation";

interface RegisterContactSectionProps {
  events: EventRecord[];
  settings: SiteSettings;
  selectedEventSlug: string;
  onChangeSelectedEvent: (slug: string) => void;
}

interface RegistrationSuccess {
  registration_code: string;
  event_slug: string;
  event_title: string;
  participant_name: string;
  team_size: number;
  team_name: string | null;
}

export function RegisterContactSection({
  events,
  settings,
  selectedEventSlug,
  onChangeSelectedEvent,
}: RegisterContactSectionProps) {
  const formStartRef = useRef<number>(Date.now());
  const contactStartRef = useRef<number>(Date.now());

  const selectedEvent = useMemo(
    () => events.find((e) => e.slug === selectedEventSlug) ?? events[0],
    [events, selectedEventSlug]
  );

  // Registration state
  const [participantName, setParticipantName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [college, setCollege] = useState("");
  const [yearOfStudy, setYearOfStudy] = useState<string>(YEAR_OPTIONS[2]);
  const [teamName, setTeamName] = useState("");
  const [teamMembers, setTeamMembers] = useState<string[]>([]);
  const [ccCode, setCcCode] = useState("");
  const [technicalNotes, setTechnicalNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [successReceipt, setSuccessReceipt] =
    useState<RegistrationSuccess | null>(null);

  // Contact inquiry state
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [cName, setCName] = useState("");
  const [cEmail, setCEmail] = useState("");
  const [cSubject, setCSubject] = useState("");
  const [cMessage, setCMessage] = useState("");
  const [cHoneypot, setCHoneypot] = useState("");
  const [cSubmitting, setCSubmitting] = useState(false);
  const [cError, setCError] = useState<string | null>(null);
  const [cSuccess, setCSuccess] = useState<string | null>(null);

  // Synchronize team member inputs when selectedEvent changes
  useEffect(() => {
    if (!selectedEvent) return;
    const minExtra = Math.max(0, selectedEvent.min_team_size - 1);
    const maxExtra = Math.max(0, selectedEvent.max_team_size - 1);
    setTeamMembers((prev) => {
      const trimmed = prev.slice(0, maxExtra);
      while (trimmed.length < minExtra) {
        trimmed.push("");
      }
      return trimmed;
    });
    if (!selectedEvent.requires_cc_code) {
      setCcCode("");
    }
    setFormError(null);
    setFieldErrors({});
  }, [selectedEvent]);

  const minExtraMembers = selectedEvent
    ? Math.max(0, selectedEvent.min_team_size - 1)
    : 0;
  const maxExtraMembers = selectedEvent
    ? Math.max(0, selectedEvent.max_team_size - 1)
    : 0;

  const groupedEvents = useMemo(() => {
    return {
      cultural: events.filter((e) => e.category === "cultural"),
      technical: events.filter((e) => e.category === "technical"),
      "non-technical": events.filter((e) => e.category === "non-technical"),
    };
  }, [events]);

  const handleRegistrationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings.registration_open || !selectedEvent) return;

    setFormError(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_slug: selectedEvent.slug,
          participant_name: participantName,
          email,
          phone,
          college,
          year_of_study: yearOfStudy,
          team_name: teamName,
          team_members: teamMembers.filter((m) => m.trim().length > 0),
          cc_code: ccCode,
          technical_notes: technicalNotes,
          website_url: honeypot,
          form_started_at: formStartRef.current,
        }),
      });

      const data = (await res.json()) as {
        error?: string;
        fieldErrors?: Record<string, string>;
        registration?: RegistrationSuccess;
      };

      if (!res.ok || !data.registration) {
        setFormError(
          data.error ?? "Registration could not be completed. Please review your details."
        );
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        return;
      }

      setSuccessReceipt(data.registration);
      setParticipantName("");
      setEmail("");
      setPhone("");
      setCollege("");
      setTeamName("");
      setCcCode("");
      setTechnicalNotes("");
      setTeamMembers(Array.from({ length: minExtraMembers }, () => ""));
      formStartRef.current = Date.now();
    } catch {
      setFormError(
        "Network error while contacting the registration server. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCError(null);
    setCSuccess(null);
    setCSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cName,
          email: cEmail,
          subject: cSubject,
          message: cMessage,
          website_url: cHoneypot,
          form_started_at: contactStartRef.current,
        }),
      });
      const data = (await res.json()) as { error?: string; message?: string };
      if (!res.ok) {
        setCError(data.error ?? "Unable to submit your inquiry.");
        return;
      }
      setCSuccess(
        data.message ??
          "Inquiry logged for the organising team. You can also email eventsitechnothon2025@gmail.com."
      );
      setCName("");
      setCEmail("");
      setCSubject("");
      setCMessage("");
      contactStartRef.current = Date.now();
    } catch {
      setCError("Network error while sending inquiry.");
    } finally {
      setCSubmitting(false);
    }
  };

  const copyOfficialEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.contactEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section
      id="register"
      aria-labelledby="register-heading"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6"
    >
      <div className="mb-8">
        <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#ffd166]">
          DISTRICT 09 · SAFEHOUSE &amp; COMMS
        </p>
        <h2
          id="register-heading"
          className="mt-1 font-display text-4xl tracking-wider text-white sm:text-5xl"
        >
          REGISTER / CONTACT
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Registration Column */}
        <div className="vice-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <h3 className="font-display text-3xl tracking-wider text-white">
                EVENT REGISTRATION
              </h3>
              <p className="mt-1 text-xs text-[#c5cde8]">
                Open only to current Junior and Degree College students.
              </p>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-code text-xs font-semibold ${
                settings.registration_open
                  ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-300"
                  : "border-[#ffd166]/50 bg-[#ffd166]/15 text-[#ffd166]"
              }`}
            >
              {settings.registration_open ? (
                <>
                  <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>ONLINE REG: OPEN</span>
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>ONLINE REG: CLOSED</span>
                </>
              )}
            </span>
          </div>

          {/* Official On-The-Spot Registration Notice (Always Displayed) */}
          <div className="mt-5 rounded-xl border border-[#00e5ff]/35 bg-[#00e5ff]/10 p-4 text-sm text-[#e5faff]">
            <div className="flex items-start gap-2.5">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-[#00e5ff]"
                aria-hidden="true"
              />
              <div>
                <p className="font-hud text-xs font-bold uppercase tracking-wider text-[#00e5ff]">
                  Official Registration Notice
                </p>
                <p className="mt-1 leading-relaxed">{settings.registration_note}</p>
                <p className="mt-1 text-xs text-[#b8f7ff]">
                  Fest Dates: {settings.fest_date_note} · Venue:{" "}
                  {settings.venue_note}
                </p>
              </div>
            </div>
          </div>

          {!settings.registration_open ? (
            <div className="mt-6 rounded-2xl border border-[#ffd166]/35 bg-[#090c1e]/90 p-6">
              <div className="flex items-start gap-3">
                <Lock
                  className="mt-1 h-6 w-6 shrink-0 text-[#ffd166]"
                  aria-hidden="true"
                />
                <div>
                  <h4 className="font-hud text-base font-bold uppercase tracking-wide text-white">
                    Online Registration Is Currently Closed
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#d7def5]">
                    Online form submissions are disabled until enabled by the
                    site administrator. As stated in the official guidelines:{" "}
                    <strong className="text-white">
                      {settings.registration_note}
                    </strong>
                  </p>
                  <p className="mt-3 text-sm text-[#c5cde8]">
                    For questions or early queries, write to{" "}
                    <a
                      href={`mailto:${BRAND.contactEmail}`}
                      className="font-medium text-[#00e5ff] underline underline-offset-4 hover:text-white"
                    >
                      {BRAND.contactEmail}
                    </a>{" "}
                    or send an inquiry using the Contact form.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <>
              {successReceipt && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-2xl border border-emerald-400/50 bg-emerald-500/12 p-5 text-emerald-100"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <div className="flex-1">
                      <h4 className="font-hud text-base font-bold uppercase tracking-wide text-white">
                        Registration Confirmed
                      </h4>
                      <p className="mt-1 text-sm">
                        Your entry for{" "}
                        <strong className="text-white">
                          {successReceipt.event_title}
                        </strong>{" "}
                        has been recorded in the database.
                      </p>
                      <div className="mt-3 grid grid-cols-1 gap-2 rounded-xl border border-emerald-400/30 bg-[#070b18]/80 p-3 font-mono-code text-xs sm:grid-cols-2">
                        <div>
                          <span className="text-emerald-300/80">REF CODE:</span>{" "}
                          <strong className="text-white">
                            {successReceipt.registration_code}
                          </strong>
                        </div>
                        <div>
                          <span className="text-emerald-300/80">LEAD:</span>{" "}
                          <strong className="text-white">
                            {successReceipt.participant_name}
                          </strong>
                        </div>
                        <div>
                          <span className="text-emerald-300/80">SIZE:</span>{" "}
                          <strong className="text-white">
                            {successReceipt.team_size} participant
                            {successReceipt.team_size > 1 ? "s" : ""}
                          </strong>
                        </div>
                        {successReceipt.team_name && (
                          <div>
                            <span className="text-emerald-300/80">TEAM:</span>{" "}
                            <strong className="text-white">
                              {successReceipt.team_name}
                            </strong>
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSuccessReceipt(null)}
                        className="mt-3 font-hud text-xs font-semibold uppercase tracking-wider text-emerald-300 underline underline-offset-4 hover:text-white"
                      >
                        Register for another event
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <form
                onSubmit={handleRegistrationSubmit}
                noValidate
                className="mt-6 space-y-5"
              >
                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="reg-website-url">Website</label>
                  <input
                    id="reg-website-url"
                    name="website_url"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-rose-400/50 bg-rose-500/15 p-3.5 text-sm text-rose-100"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-rose-300"
                      aria-hidden="true"
                    />
                    <span>{formError}</span>
                  </div>
                )}

                {/* Event Selection */}
                <div>
                  <label
                    htmlFor="reg-event"
                    className="block font-hud text-xs font-bold uppercase tracking-wider text-[#00e5ff]"
                  >
                    Select Event <span className="text-[#ff2e93]">*</span>
                  </label>
                  <select
                    id="reg-event"
                    value={selectedEvent?.slug ?? ""}
                    onChange={(e) => onChangeSelectedEvent(e.target.value)}
                    required
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-white/15 bg-[#070917] px-3.5 py-2.5 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
                  >
                    <optgroup label="Cultural Events">
                      {groupedEvents.cultural.map((ev) => (
                        <option key={ev.slug} value={ev.slug}>
                          {ev.title} — {ev.event_type}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Technical Events">
                      {groupedEvents.technical.map((ev) => (
                        <option key={ev.slug} value={ev.slug}>
                          {ev.title} — {ev.event_type}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Non-Technical Events">
                      {groupedEvents["non-technical"].map((ev) => (
                        <option key={ev.slug} value={ev.slug}>
                          {ev.title} — {ev.event_type}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  {selectedEvent && (
                    <p className="mt-1.5 font-mono-code text-xs text-[#9aa5cc]">
                      Timing: {selectedEvent.timing} · Team size:{" "}
                      {selectedEvent.min_team_size === selectedEvent.max_team_size
                        ? `${selectedEvent.min_team_size} participant${
                            selectedEvent.min_team_size > 1 ? "s" : ""
                          }`
                        : `${selectedEvent.min_team_size}–${selectedEvent.max_team_size} participants`}
                    </p>
                  )}
                </div>

                {/* Participant Details */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="reg-name"
                      className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]"
                    >
                      {maxExtraMembers > 0
                        ? "Lead Participant Name"
                        : "Participant Name"}{" "}
                      <span className="text-[#ff2e93]">*</span>
                    </label>
                    <input
                      id="reg-name"
                      type="text"
                      required
                      value={participantName}
                      onChange={(e) => setParticipantName(e.target.value)}
                      placeholder="Full name as on College ID"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#070917] px-3.5 text-sm text-white placeholder:text-[#7f8bb3] focus:border-[#00e5ff] focus:outline-none"
                    />
                    {fieldErrors.participant_name && (
                      <p className="mt-1 text-xs text-rose-300">
                        {fieldErrors.participant_name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="reg-email"
                      className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]"
                    >
                      Email Address <span className="text-[#ff2e93]">*</span>
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#070917] px-3.5 text-sm text-white placeholder:text-[#7f8bb3] focus:border-[#00e5ff] focus:outline-none"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 text-xs text-rose-300">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="reg-phone"
                      className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]"
                    >
                      Phone Number <span className="text-[#ff2e93]">*</span>
                    </label>
                    <input
                      id="reg-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#070917] px-3.5 text-sm text-white placeholder:text-[#7f8bb3] focus:border-[#00e5ff] focus:outline-none"
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1 text-xs text-rose-300">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="reg-year"
                      className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]"
                    >
                      Year of Study <span className="text-[#ff2e93]">*</span>
                    </label>
                    <select
                      id="reg-year"
                      required
                      value={yearOfStudy}
                      onChange={(e) => setYearOfStudy(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#070917] px-3.5 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
                    >
                      {YEAR_OPTIONS.map((yr) => (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reg-college"
                    className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]"
                  >
                    College Name <span className="text-[#ff2e93]">*</span>
                  </label>
                  <input
                    id="reg-college"
                    type="text"
                    required
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="Enter your Junior or Degree College name"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#070917] px-3.5 text-sm text-white placeholder:text-[#7f8bb3] focus:border-[#00e5ff] focus:outline-none"
                  />
                  {fieldErrors.college && (
                    <p className="mt-1 text-xs text-rose-300">
                      {fieldErrors.college}
                    </p>
                  )}
                </div>

                {/* Dynamic Team Fields */}
                {maxExtraMembers > 0 && (
                  <div className="space-y-4 rounded-2xl border border-[#ff2e93]/30 bg-[#ff2e93]/8 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-hud text-xs font-bold uppercase tracking-wider text-[#ff8ac6]">
                        Team Details ({selectedEvent.min_team_size}–
                        {selectedEvent.max_team_size} total participants)
                      </p>
                      {teamMembers.length < maxExtraMembers && (
                        <button
                          type="button"
                          onClick={() => setTeamMembers((prev) => [...prev, ""])}
                          className="vice-btn inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#00e5ff]/50 bg-[#00e5ff]/12 px-2.5 py-1 font-hud text-xs font-semibold text-[#00e5ff] hover:bg-[#00e5ff]/25"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add Teammate</span>
                        </button>
                      )}
                    </div>

                    {(minExtraMembers > 0 || teamMembers.length > 0) && (
                      <div>
                        <label
                          htmlFor="reg-team-name"
                          className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]"
                        >
                          Team Name{" "}
                          {minExtraMembers > 0 || teamMembers.some((m) => m.trim()) ? (
                            <span className="text-[#ff2e93]">*</span>
                          ) : (
                            <span className="text-[#939ec4]">(if team entry)</span>
                          )}
                        </label>
                        <input
                          id="reg-team-name"
                          type="text"
                          value={teamName}
                          onChange={(e) => setTeamName(e.target.value)}
                          placeholder="e.g. Vice Squad"
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#070917] px-3.5 text-sm text-white placeholder:text-[#7f8bb3] focus:border-[#00e5ff] focus:outline-none"
                        />
                        {fieldErrors.team_name && (
                          <p className="mt-1 text-xs text-rose-300">
                            {fieldErrors.team_name}
                          </p>
                        )}
                      </div>
                    )}

                    {teamMembers.map((memberVal, idx) => (
                      <div key={idx} className="flex items-end gap-2">
                        <div className="flex-1">
                          <label
                            htmlFor={`reg-member-${idx}`}
                            className="block font-hud text-xs font-semibold uppercase tracking-wider text-[#c5cde8]"
                          >
                            Teammate #{idx + 2} Name{" "}
                            {idx < minExtraMembers && (
                              <span className="text-[#ff2e93]">*</span>
                            )}
                          </label>
                          <input
                            id={`reg-member-${idx}`}
                            type="text"
                            required={idx < minExtraMembers}
                            value={memberVal}
                            onChange={(e) => {
                              const next = [...teamMembers];
                              next[idx] = e.target.value;
                              setTeamMembers(next);
                            }}
                            placeholder={`Full name of teammate #${idx + 2}`}
                            className="mt-1 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#070917] px-3.5 text-sm text-white placeholder:text-[#7f8bb3] focus:border-[#00e5ff] focus:outline-none"
                          />
                        </div>
                        {idx >= minExtraMembers && (
                          <button
                            type="button"
                            onClick={() =>
                              setTeamMembers((prev) =>
                                prev.filter((_, i) => i !== idx)
                              )
                            }
                            aria-label={`Remove teammate #${idx + 2}`}
                            className="vice-btn inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-rose-400/40 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    ))}
                    {fieldErrors.team_members && (
                      <p className="text-xs text-rose-300">
                        {fieldErrors.team_members}
                      </p>
                    )}
                  </div>
                )}

                {/* Dynamic CC-Code Field (INNOVATE X) */}
                {selectedEvent?.requires_cc_code && (
                  <div className="rounded-2xl border border-[#ffd166]/40 bg-[#ffd166]/10 p-4">
                    <label
                      htmlFor="reg-cc-code"
                      className="block font-hud text-xs font-bold uppercase tracking-wider text-[#ffd166]"
                    >
                      CC-Code (Required for {selectedEvent.title}){" "}
                      <span className="text-[#ff2e93]">*</span>
                    </label>
                    <input
                      id="reg-cc-code"
                      type="text"
                      required
                      value={ccCode}
                      onChange={(e) => setCcCode(e.target.value)}
                      placeholder="Enter your official CC-code"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#ffd166]/45 bg-[#070917] px-3.5 font-mono-code text-sm text-white placeholder:text-[#7f8bb3] focus:border-[#ffd166] focus:outline-none"
                    />
                    {fieldErrors.cc_code && (
                      <p className="mt-1 text-xs text-rose-300">
                        {fieldErrors.cc_code}
                      </p>
                    )}
                  </div>
                )}

                {/* Technical & Stage Requirements */}
                <div>
                  <label
                    htmlFor="reg-notes"
                    className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]"
                  >
                    Stage / Technical / Prop Notes{" "}
                    <span className="text-[#939ec4]">(Optional)</span>
                  </label>
                  <textarea
                    id="reg-notes"
                    rows={2}
                    value={technicalNotes}
                    onChange={(e) => setTechnicalNotes(e.target.value)}
                    placeholder="Mention audio/USB, stage, or prop requirements if applicable"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#070917] px-3.5 py-2.5 text-sm text-white placeholder:text-[#7f8bb3] focus:border-[#00e5ff] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="vice-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#d91b79] to-[#ff4d6d] px-6 py-3 font-hud text-sm font-bold uppercase tracking-[0.14em] text-white shadow-[0_0_26px_rgba(255,46,147,0.38)] hover:from-[#ff2e93] hover:to-[#ff6b6b] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {submitting ? "Submitting Entry..." : "Submit Registration"}
                  </span>
                </button>
              </form>
            </>
          )}
        </div>

        {/* Contact & Queries Column */}
        <div className="vice-panel-pink flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
          <div>
            <h3 className="font-display text-3xl tracking-wider text-white">
              CONTACT ORGANISERS
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#d7def5]">
              Have questions about eligibility, props, technical requirements,
              or event rules? Reach out to the organising team via the official
              email below.
            </p>

            {/* Official Email Card */}
            <div className="mt-5 rounded-2xl border border-[#00e5ff]/35 bg-[#080b1c]/90 p-4">
              <p className="font-mono-code text-[11px] uppercase tracking-wider text-[#00e5ff]">
                Official Fest Queries Email
              </p>
              <a
                href={`mailto:${BRAND.contactEmail}`}
                className="mt-1.5 flex items-center gap-2 break-all font-mono-code text-sm font-semibold text-white hover:text-[#00e5ff]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#ff2e93]" aria-hidden="true" />
                <span>{BRAND.contactEmail}</span>
              </a>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={`mailto:${BRAND.contactEmail}`}
                  className="vice-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#00e5ff]/18 px-3 py-1.5 font-hud text-xs font-bold uppercase tracking-wider text-[#00e5ff] hover:bg-[#00e5ff]/30"
                >
                  Open Mail App
                </a>
                <button
                  type="button"
                  onClick={copyOfficialEmail}
                  className="vice-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 font-hud text-xs font-semibold uppercase tracking-wider text-white hover:border-[#00e5ff]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Direct Organiser Inquiry Form */}
            <form
              onSubmit={handleContactSubmit}
              noValidate
              className="mt-6 space-y-4 border-t border-white/10 pt-6"
            >
              <p className="font-hud text-xs font-bold uppercase tracking-wider text-[#ff8ac6]">
                Send an Inquiry to the Organising Team
              </p>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website-url">Website</label>
                <input
                  id="contact-website-url"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={cHoneypot}
                  onChange={(e) => setCHoneypot(e.target.value)}
                />
              </div>

              {cError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-400/50 bg-rose-500/15 p-3 text-xs text-rose-100"
                >
                  {cError}
                </div>
              )}

              {cSuccess && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-400/50 bg-emerald-500/15 p-3 text-xs text-emerald-100"
                >
                  {cSuccess}
                </div>
              )}

              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-hud text-xs font-semibold uppercase tracking-wider text-[#c5cde8]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-white/15 bg-[#070917] px-3.5 text-sm text-white placeholder:text-[#7f8bb3] focus:border-[#00e5ff] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-hud text-xs font-semibold uppercase tracking-wider text-[#c5cde8]"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={cEmail}
                  onChange={(e) => setCEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-white/15 bg-[#070917] px-3.5 text-sm text-white placeholder:text-[#7f8bb3] focus:border-[#00e5ff] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-hud text-xs font-semibold uppercase tracking-wider text-[#c5cde8]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={cSubject}
                  onChange={(e) => setCSubject(e.target.value)}
                  placeholder="e.g. Props approval / Event query"
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-white/15 bg-[#070917] px-3.5 text-sm text-white placeholder:text-[#7f8bb3] focus:border-[#00e5ff] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-hud text-xs font-semibold uppercase tracking-wider text-[#c5cde8]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={cMessage}
                  onChange={(e) => setCMessage(e.target.value)}
                  placeholder="Write your question for the organising committee..."
                  className="mt-1 w-full rounded-xl border border-white/15 bg-[#070917] px-3.5 py-2.5 text-sm text-white placeholder:text-[#7f8bb3] focus:border-[#00e5ff] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={cSubmitting}
                className="vice-btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#00e5ff]/60 bg-[#00e5ff]/15 px-5 py-2.5 font-hud text-xs font-bold uppercase tracking-wider text-[#00e5ff] hover:bg-[#00e5ff] hover:text-[#070812] disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{cSubmitting ? "Sending..." : "Send Inquiry"}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
