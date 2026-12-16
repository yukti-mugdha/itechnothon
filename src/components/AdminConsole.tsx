"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  LogOut,
  Download,
  Search,
  ToggleLeft,
  ToggleRight,
  Save,
  Trash2,
  Upload,
  ArrowLeft,
  RefreshCw,
  Mail,
  Users,
  Settings,
  Edit3,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import type { EventRecord, SiteSettings } from "@/lib/seed";
import type { EventCategory } from "@/lib/content";

interface RegistrationRow {
  id: number;
  registration_code: string;
  event_slug: string;
  event_title: string;
  event_category: string;
  participant_name: string;
  email: string;
  phone: string;
  college: string;
  year_of_study: string;
  team_name: string;
  team_members: string[];
  team_size: number;
  cc_code: string;
  technical_notes: string;
  status: "confirmed" | "checked_in" | "cancelled";
  created_at: string;
}

interface ContactMessageRow {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
}

type AdminTab = "registrations" | "settings" | "events" | "inquiries";

export function AdminConsole() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState("");
  const [hasConfiguredAdmin, setHasConfiguredAdmin] = useState(true);

  // Login form
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  // Dashboard state
  const [activeTab, setActiveTab] = useState<AdminTab>("registrations");
  const [banner, setBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Registrations state
  const [registrations, setRegistrations] = useState<RegistrationRow[]>([]);
  const [regSearch, setRegSearch] = useState("");
  const [regEventFilter, setRegEventFilter] = useState("all");
  const [regCategoryFilter, setRegCategoryFilter] = useState("all");
  const [regStatusFilter, setRegStatusFilter] = useState("all");
  const [loadingRegs, setLoadingRegs] = useState(false);

  // Settings state
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [savingSettings, setSavingSettings] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);

  // Events editor state
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [editingSlug, setEditingSlug] = useState<string>("");
  const [editDraft, setEditDraft] = useState<{
    title: string;
    subtitle: string;
    category: EventCategory;
    event_type: string;
    timing: string;
    description: string;
    rulesText: string;
    min_team_size: number;
    max_team_size: number;
    requires_cc_code: boolean;
    is_active: boolean;
  } | null>(null);
  const [savingEvent, setSavingEvent] = useState(false);

  // Inquiries state
  const [inquiries, setInquiries] = useState<ContactMessageRow[]>([]);

  const showBanner = (type: "success" | "error", text: string) => {
    setBanner({ type, text });
    window.setTimeout(() => setBanner(null), 4500);
  };

  const fetchRegistrations = useCallback(async () => {
    setLoadingRegs(true);
    try {
      const params = new URLSearchParams();
      if (regSearch.trim()) params.set("q", regSearch.trim());
      if (regEventFilter !== "all") params.set("event", regEventFilter);
      if (regCategoryFilter !== "all") params.set("category", regCategoryFilter);
      if (regStatusFilter !== "all") params.set("status", regStatusFilter);
      const res = await fetch(`/api/admin/registrations?${params.toString()}`);
      if (res.ok) {
        const data = (await res.json()) as {
          registrations: RegistrationRow[];
        };
        setRegistrations(data.registrations);
      }
    } finally {
      setLoadingRegs(false);
    }
  }, [regSearch, regEventFilter, regCategoryFilter, regStatusFilter]);

  const loadAllAdminData = useCallback(async () => {
    const [eventsRes, settingsRes, contactsRes] = await Promise.all([
      fetch("/api/admin/events"),
      fetch("/api/admin/settings"),
      fetch("/api/admin/contacts"),
    ]);

    if (eventsRes.ok) {
      const data = (await eventsRes.json()) as { events: EventRecord[] };
      setEvents(data.events);
      if (data.events.length > 0) {
        setEditingSlug((prev) => prev || data.events[0].slug);
      }
    }
    if (settingsRes.ok) {
      const data = (await settingsRes.json()) as { settings: SiteSettings };
      setSettings(data.settings);
    }
    if (contactsRes.ok) {
      const data = (await contactsRes.json()) as {
        messages: ContactMessageRow[];
      };
      setInquiries(data.messages);
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/me");
        const data = (await res.json()) as {
          authenticated?: boolean;
          username?: string;
          hasConfiguredAdmin?: boolean;
        };
        setHasConfiguredAdmin(data.hasConfiguredAdmin ?? true);
        if (res.ok && data.authenticated) {
          setAuthenticated(true);
          setAdminUser(data.username ?? "admin");
        }
      } finally {
        setCheckingAuth(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (authenticated) {
      void loadAllAdminData();
    }
  }, [authenticated, loadAllAdminData]);

  useEffect(() => {
    if (authenticated) {
      void fetchRegistrations();
    }
  }, [authenticated, fetchRegistrations]);

  useEffect(() => {
    const ev = events.find((e) => e.slug === editingSlug);
    if (!ev) return;
    setEditDraft({
      title: ev.title,
      subtitle: ev.subtitle ?? "",
      category: ev.category,
      event_type: ev.event_type,
      timing: ev.timing,
      description: ev.description,
      rulesText: ev.rules.join("\n"),
      min_team_size: ev.min_team_size,
      max_team_size: ev.max_team_size,
      requires_cc_code: ev.requires_cc_code,
      is_active: ev.is_active,
    });
  }, [editingSlug, events]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json()) as {
        authenticated?: boolean;
        username?: string;
        error?: string;
      };
      if (!res.ok || !data.authenticated) {
        setLoginError(data.error ?? "Invalid credentials.");
        return;
      }
      setAuthenticated(true);
      setAdminUser(data.username ?? username);
      setPassword("");
    } catch {
      setLoginError("Unable to reach authentication server.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setAdminUser("");
  };

  const handleRegistrationStatus = async (
    id: number,
    status: "confirmed" | "checked_in" | "cancelled"
  ) => {
    const res = await fetch(`/api/admin/registrations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      showBanner("success", `Registration #${id} marked as ${status}.`);
      void fetchRegistrations();
    } else {
      showBanner("error", "Failed to update registration status.");
    }
  };

  const handleDeleteRegistration = async (id: number, code: string) => {
    if (!window.confirm(`Delete registration ${code}? This cannot be undone.`)) {
      return;
    }
    const res = await fetch(`/api/admin/registrations/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showBanner("success", `Deleted registration ${code}.`);
      void fetchRegistrations();
    } else {
      showBanner("error", "Failed to delete registration.");
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSavingSettings(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          registration_open: settings.registration_open,
          registration_note: settings.registration_note,
          fest_date_note: settings.fest_date_note,
          venue_note: settings.venue_note,
        }),
      });
      const data = (await res.json()) as {
        settings?: SiteSettings;
        error?: string;
      };
      if (res.ok && data.settings) {
        setSettings(data.settings);
        showBanner("success", "Site settings saved and published.");
      } else {
        showBanner("error", data.error ?? "Failed to update settings.");
      }
    } finally {
      setSavingSettings(false);
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingLogo(true);
    try {
      const formData = new FormData();
      formData.append("logo", file);
      const res = await fetch("/api/admin/logo", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as {
        college_logo_path?: string;
        error?: string;
      };
      if (res.ok && data.college_logo_path !== undefined) {
        setSettings((prev) =>
          prev ? { ...prev, college_logo_path: data.college_logo_path! } : prev
        );
        showBanner("success", "College logo uploaded and applied across the site.");
      } else {
        showBanner("error", data.error ?? "Logo upload failed.");
      }
    } finally {
      setUploadingLogo(false);
      e.target.value = "";
    }
  };

  const handleRemoveLogo = async () => {
    const res = await fetch("/api/admin/logo", { method: "DELETE" });
    if (res.ok) {
      setSettings((prev) =>
        prev ? { ...prev, college_logo_path: "" } : prev
      );
      showBanner("success", "Custom uploaded logo cleared.");
    }
  };

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editDraft || !editingSlug) return;
    const rules = editDraft.rulesText
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0);
    if (rules.length === 0) {
      showBanner("error", "Please enter at least one rule.");
      return;
    }

    setSavingEvent(true);
    try {
      const res = await fetch(`/api/admin/events/${editingSlug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editDraft.title,
          subtitle: editDraft.subtitle.trim() ? editDraft.subtitle.trim() : null,
          category: editDraft.category,
          event_type: editDraft.event_type,
          timing: editDraft.timing,
          description: editDraft.description,
          rules,
          min_team_size: Number(editDraft.min_team_size),
          max_team_size: Number(editDraft.max_team_size),
          requires_cc_code: editDraft.requires_cc_code,
          is_active: editDraft.is_active,
        }),
      });
      const data = (await res.json()) as {
        event?: EventRecord;
        error?: string;
      };
      if (res.ok && data.event) {
        setEvents((prev) =>
          prev.map((ev) => (ev.slug === data.event!.slug ? data.event! : ev))
        );
        showBanner("success", `${data.event.title} updated successfully.`);
      } else {
        showBanner("error", data.error ?? "Failed to save event changes.");
      }
    } finally {
      setSavingEvent(false);
    }
  };

  const exportCsvUrl = (() => {
    const params = new URLSearchParams({ format: "csv" });
    if (regSearch.trim()) params.set("q", regSearch.trim());
    if (regEventFilter !== "all") params.set("event", regEventFilter);
    if (regCategoryFilter !== "all") params.set("category", regCategoryFilter);
    if (regStatusFilter !== "all") params.set("status", regStatusFilter);
    return `/api/admin/registrations?${params.toString()}`;
  })();

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#070812] text-[#c5cde8]">
        <p className="font-mono-code text-sm">Verifying organiser session...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070812] px-4 py-12">
        <div className="vice-panel w-full max-w-md rounded-3xl p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00e5ff]/40 bg-[#00e5ff]/10 px-3 py-1 font-mono-code text-xs text-[#00e5ff]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ORGANISER PORTAL</span>
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1 font-hud text-xs text-[#c5cde8] hover:text-[#00e5ff]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Fest</span>
            </Link>
          </div>

          <h1 className="mt-5 font-display text-4xl tracking-wider text-white">
            I-TECHNOTHON207 ADMIN
          </h1>
          <p className="mt-1 text-sm text-[#c5cde8]">
            Sign in with your organiser account to manage registrations, event
            timings, and registration status.
          </p>

          {!hasConfiguredAdmin && (
            <div className="mt-4 rounded-xl border border-[#ffd166]/45 bg-[#ffd166]/10 p-3.5 text-xs leading-relaxed text-[#ffebb3]">
              No admin user is configured in the database yet. Set{" "}
              <code className="font-mono-code">ADMIN_USERNAME</code> and{" "}
              <code className="font-mono-code">ADMIN_PASSWORD</code> in{" "}
              <code className="font-mono-code">.env</code>, or run{" "}
              <code className="font-mono-code">
                npm run seed -- --admin-user admin --admin-pass &lt;password&gt;
              </code>
              .
            </div>
          )}

          {loginError && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2 rounded-xl border border-rose-400/50 bg-rose-500/15 p-3 text-xs text-rose-100"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-user"
                className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]"
              >
                Admin Username
              </label>
              <input
                id="admin-user"
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#070917] px-3.5 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-pass"
                className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]"
              >
                Password
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#070917] px-3.5 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="vice-btn min-h-[46px] w-full rounded-xl bg-[#d91b79] px-5 py-2.5 font-hud text-sm font-bold uppercase tracking-wider text-white hover:bg-[#ff2e93] disabled:opacity-60"
            >
              {loggingIn ? "Signing In..." : "Sign In"}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#070812] text-[#f4f7ff]">
      <header className="border-b border-[#00e5ff]/20 bg-[#0b0e21]/95 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono-code text-xs text-[#00e5ff]">
              I-TECHNOTHON207 · ORGANISER COMMAND
            </p>
            <h1 className="font-display text-3xl tracking-wider text-white">
              ADMIN CONSOLE
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-code text-xs text-[#c5cde8]">
              Signed in as <strong className="text-white">{adminUser}</strong>
            </span>
            <Link
              href="/"
              className="vice-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 font-hud text-xs font-semibold uppercase tracking-wider text-white hover:border-[#00e5ff]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Public Site</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="vice-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-rose-400/40 bg-rose-500/10 px-3 py-1.5 font-hud text-xs font-semibold uppercase tracking-wider text-rose-200 hover:bg-rose-500/20"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {banner && (
          <div
            role="status"
            className={`mb-6 flex items-center gap-2 rounded-xl border p-3.5 text-sm ${
              banner.type === "success"
                ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-100"
                : "border-rose-400/50 bg-rose-500/15 text-rose-100"
            }`}
          >
            {banner.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{banner.text}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Admin sections"
          className="mb-6 flex flex-wrap gap-2 border-b border-white/10 pb-4"
        >
          {(
            [
              {
                id: "registrations",
                label: `Registrations (${registrations.length})`,
                icon: Users,
              },
              {
                id: "settings",
                label: "Registration Switch & Logo",
                icon: Settings,
              },
              {
                id: "events",
                label: `Edit Events & Timings (${events.length})`,
                icon: Edit3,
              },
              {
                id: "inquiries",
                label: `Inquiries (${inquiries.length})`,
                icon: Mail,
              },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={activeTab === t.id}
              onClick={() => setActiveTab(t.id)}
              className={`vice-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 font-hud text-xs font-bold uppercase tracking-wider ${
                activeTab === t.id
                  ? "border-[#00e5ff] bg-[#00e5ff]/20 text-[#00e5ff]"
                  : "border-white/15 bg-white/5 text-[#c5cde8] hover:border-white/35"
              }`}
            >
              <t.icon className="h-4 w-4" aria-hidden="true" />
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {/* TAB 1: REGISTRATIONS */}
        {activeTab === "registrations" && (
          <section className="space-y-5">
            <div className="vice-panel rounded-2xl p-4 sm:p-5">
              <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
                <div className="relative md:col-span-4">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#939ec4]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={regSearch}
                    onChange={(e) => setRegSearch(e.target.value)}
                    placeholder="Search code, name, email, phone, college, CC-code..."
                    className="min-h-[42px] w-full rounded-xl border border-white/15 bg-[#070917] pl-9 pr-3 text-sm text-white placeholder:text-[#7f8bb3] focus:border-[#00e5ff] focus:outline-none"
                  />
                </div>

                <select
                  aria-label="Filter by category"
                  value={regCategoryFilter}
                  onChange={(e) => setRegCategoryFilter(e.target.value)}
                  className="min-h-[42px] rounded-xl border border-white/15 bg-[#070917] px-3 text-sm text-white md:col-span-2"
                >
                  <option value="all">All Categories</option>
                  <option value="cultural">Cultural</option>
                  <option value="technical">Technical</option>
                  <option value="non-technical">Non-Technical</option>
                </select>

                <select
                  aria-label="Filter by event"
                  value={regEventFilter}
                  onChange={(e) => setRegEventFilter(e.target.value)}
                  className="min-h-[42px] rounded-xl border border-white/15 bg-[#070917] px-3 text-sm text-white md:col-span-3"
                >
                  <option value="all">All Events</option>
                  {events.map((ev) => (
                    <option key={ev.slug} value={ev.slug}>
                      {ev.title}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by status"
                  value={regStatusFilter}
                  onChange={(e) => setRegStatusFilter(e.target.value)}
                  className="min-h-[42px] rounded-xl border border-white/15 bg-[#070917] px-3 text-sm text-white md:col-span-3"
                >
                  <option value="all">All Statuses</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="checked_in">Checked In</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono-code text-xs text-[#c5cde8]">
                  {loadingRegs
                    ? "Loading..."
                    : `${registrations.length} matching registration(s)`}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => void fetchRegistrations()}
                    className="vice-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 font-hud text-xs font-semibold uppercase tracking-wider text-white hover:border-[#00e5ff]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Refresh</span>
                  </button>
                  <a
                    href={exportCsvUrl}
                    className="vice-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#d91b79] px-4 py-1.5 font-hud text-xs font-bold uppercase tracking-wider text-white hover:bg-[#ff2e93]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Export CSV</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="vice-panel overflow-x-auto rounded-2xl">
              <table className="w-full min-w-[920px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5 font-hud text-xs uppercase tracking-wider text-[#00e5ff]">
                    <th className="px-4 py-3">Code</th>
                    <th className="px-4 py-3">Event</th>
                    <th className="px-4 py-3">Participant / Team</th>
                    <th className="px-4 py-3">Contact &amp; College</th>
                    <th className="px-4 py-3">CC-Code / Notes</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {registrations.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-4 py-8 text-center text-sm text-[#939ec4]"
                      >
                        No registrations found for the current filters.
                      </td>
                    </tr>
                  ) : (
                    registrations.map((r) => (
                      <tr key={r.id} className="hover:bg-white/4">
                        <td className="px-4 py-3 font-mono-code text-xs text-[#ffd166]">
                          <div>{r.registration_code}</div>
                          <div className="mt-0.5 text-[10px] text-[#939ec4]">
                            {new Date(r.created_at).toLocaleString()}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-hud text-xs font-bold text-white">
                            {r.event_title}
                          </div>
                          <div className="font-mono-code text-[11px] uppercase text-[#c5cde8]">
                            {r.event_category}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-semibold text-white">
                            {r.participant_name}
                          </div>
                          {r.team_name && (
                            <div className="text-xs text-[#ff8ac6]">
                              Team: {r.team_name} ({r.team_size})
                            </div>
                          )}
                          {r.team_members.length > 0 && (
                            <div className="mt-0.5 text-xs text-[#c5cde8]">
                              + {r.team_members.join(", ")}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 text-xs text-[#d7def5]">
                          <div>{r.email}</div>
                          <div className="font-mono-code">{r.phone}</div>
                          <div className="mt-0.5 text-[#9aa5cc]">
                            {r.college} · {r.year_of_study}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs text-[#d7def5]">
                          {r.cc_code && (
                            <div className="font-mono-code text-[#ffd166]">
                              CC: {r.cc_code}
                            </div>
                          )}
                          {r.technical_notes && (
                            <div className="max-w-xs text-[#c5cde8]">
                              {r.technical_notes}
                            </div>
                          )}
                          {!r.cc_code && !r.technical_notes && (
                            <span className="text-[#7f8bb3]">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <select
                            aria-label={`Status for ${r.registration_code}`}
                            value={r.status}
                            onChange={(e) =>
                              void handleRegistrationStatus(
                                r.id,
                                e.target.value as
                                  | "confirmed"
                                  | "checked_in"
                                  | "cancelled"
                              )
                            }
                            className="rounded-lg border border-white/15 bg-[#070917] px-2 py-1 font-mono-code text-xs text-white"
                          >
                            <option value="confirmed">confirmed</option>
                            <option value="checked_in">checked_in</option>
                            <option value="cancelled">cancelled</option>
                          </select>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              void handleDeleteRegistration(
                                r.id,
                                r.registration_code
                              )
                            }
                            aria-label={`Delete ${r.registration_code}`}
                            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-rose-400/35 bg-rose-500/10 text-rose-300 hover:bg-rose-500/25"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 2: SETTINGS & COLLEGE LOGO */}
        {activeTab === "settings" && settings && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSaveSettings}
              className="vice-panel space-y-5 rounded-2xl p-6 lg:col-span-7"
            >
              <h2 className="font-display text-3xl tracking-wider text-white">
                REGISTRATION GATE &amp; FEST NOTES
              </h2>

              <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#080b1c] p-4">
                <div>
                  <p className="font-hud text-sm font-bold uppercase tracking-wider text-white">
                    Online Registration Switch
                  </p>
                  <p className="mt-1 text-xs text-[#c5cde8]">
                    Currently{" "}
                    <strong
                      className={
                        settings.registration_open
                          ? "text-emerald-300"
                          : "text-[#ffd166]"
                      }
                    >
                      {settings.registration_open ? "OPEN" : "CLOSED"}
                    </strong>{" "}
                    for public submissions.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      registration_open: !settings.registration_open,
                    })
                  }
                  aria-pressed={settings.registration_open}
                  className={`vice-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 font-hud text-xs font-bold uppercase tracking-wider ${
                    settings.registration_open
                      ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                      : "border-[#ffd166]/60 bg-[#ffd166]/15 text-[#ffd166]"
                  }`}
                >
                  {settings.registration_open ? (
                    <>
                      <ToggleRight className="h-5 w-5" aria-hidden="true" />
                      <span>Online Open</span>
                    </>
                  ) : (
                    <>
                      <ToggleLeft className="h-5 w-5" aria-hidden="true" />
                      <span>Online Closed</span>
                    </>
                  )}
                </button>
              </div>

              <div>
                <label
                  htmlFor="set-reg-note"
                  className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]"
                >
                  Official Registration Note
                </label>
                <input
                  id="set-reg-note"
                  type="text"
                  value={settings.registration_note}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      registration_note: e.target.value,
                    })
                  }
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#070917] px-3.5 text-sm text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="set-date-note"
                  className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]"
                >
                  Fest Dates &amp; Schedule Note
                </label>
                <input
                  id="set-date-note"
                  type="text"
                  value={settings.fest_date_note}
                  onChange={(e) =>
                    setSettings({ ...settings, fest_date_note: e.target.value })
                  }
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#070917] px-3.5 text-sm text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="set-venue-note"
                  className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]"
                >
                  Venue Note
                </label>
                <input
                  id="set-venue-note"
                  type="text"
                  value={settings.venue_note}
                  onChange={(e) =>
                    setSettings({ ...settings, venue_note: e.target.value })
                  }
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#070917] px-3.5 text-sm text-white"
                />
              </div>

              <button
                type="submit"
                disabled={savingSettings}
                className="vice-btn inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#d91b79] px-6 py-2.5 font-hud text-xs font-bold uppercase tracking-wider text-white hover:bg-[#ff2e93]"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                <span>
                  {savingSettings ? "Saving..." : "Save & Publish Settings"}
                </span>
              </button>
            </form>

            {/* College Logo Manager */}
            <div className="vice-panel-pink space-y-4 rounded-2xl p-6 lg:col-span-5">
              <h2 className="font-display text-3xl tracking-wider text-white">
                COLLEGE LOGO UPLOAD
              </h2>
              <p className="text-sm leading-relaxed text-[#d7def5]">
                Upload the official Sophia College for Women logo (PNG, JPG, or
                WebP, max 3 MB). It renders with original proportions preserved
                across the header, hero, and footer.
              </p>

              <div className="flex min-h-[140px] items-center justify-center rounded-2xl border border-dashed border-[#00e5ff]/40 bg-[#080a19] p-4">
                {settings.college_logo_path ? (
                  <img
                    src={settings.college_logo_path}
                    alt="Uploaded Sophia College logo"
                    className="max-h-28 w-auto object-contain rounded-lg bg-white p-2"
                  />
                ) : (
                  <p className="text-center font-mono-code text-xs text-[#9aa5cc]">
                    No custom logo uploaded yet. You may also place a file at{" "}
                    <code>public/assets/college-logo.png</code>.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                <label className="vice-btn inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#00e5ff]/20 px-4 py-2 font-hud text-xs font-bold uppercase tracking-wider text-[#00e5ff] hover:bg-[#00e5ff] hover:text-[#070812]">
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  <span>{uploadingLogo ? "Uploading..." : "Upload Logo"}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleLogoUpload}
                    disabled={uploadingLogo}
                    className="sr-only"
                  />
                </label>

                {settings.college_logo_path && (
                  <button
                    type="button"
                    onClick={handleRemoveLogo}
                    className="vice-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-rose-400/40 bg-rose-500/15 px-4 py-2 font-hud text-xs font-bold uppercase tracking-wider text-rose-200 hover:bg-rose-500/25"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: EDIT EVENTS & TIMINGS */}
        {activeTab === "events" && editDraft && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="vice-panel rounded-2xl p-4 lg:col-span-4">
              <p className="mb-3 font-hud text-xs font-bold uppercase tracking-wider text-[#00e5ff]">
                Select Event to Edit
              </p>
              <div className="space-y-1.5">
                {events.map((ev) => (
                  <button
                    key={ev.slug}
                    type="button"
                    onClick={() => setEditingSlug(ev.slug)}
                    className={`vice-btn flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left text-xs ${
                      ev.slug === editingSlug
                        ? "border-[#ff2e93] bg-[#d91b79]/25 text-white"
                        : "border-white/10 bg-white/5 text-[#c5cde8] hover:border-white/30"
                    }`}
                  >
                    <span className="font-hud font-bold">{ev.title}</span>
                    <span className="font-mono-code text-[10px] uppercase text-[#00e5ff]">
                      {ev.category}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSaveEvent}
              className="vice-panel space-y-4 rounded-2xl p-6 lg:col-span-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <h2 className="font-display text-3xl tracking-wider text-white">
                  EDIT EVENT: {editDraft.title}
                </h2>
                <label className="inline-flex items-center gap-2 font-mono-code text-xs text-[#c5cde8]">
                  <input
                    type="checkbox"
                    checked={editDraft.is_active}
                    onChange={(e) =>
                      setEditDraft({ ...editDraft, is_active: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#00e5ff]"
                  />
                  <span>Visible on Public Site</span>
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]">
                    Event Title
                  </label>
                  <input
                    type="text"
                    required
                    value={editDraft.title}
                    onChange={(e) =>
                      setEditDraft({ ...editDraft, title: e.target.value })
                    }
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-white/15 bg-[#070917] px-3 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]">
                    Event Type
                  </label>
                  <input
                    type="text"
                    required
                    value={editDraft.event_type}
                    onChange={(e) =>
                      setEditDraft({ ...editDraft, event_type: e.target.value })
                    }
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-white/15 bg-[#070917] px-3 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]">
                    Subtitle (Optional)
                  </label>
                  <input
                    type="text"
                    value={editDraft.subtitle}
                    onChange={(e) =>
                      setEditDraft({ ...editDraft, subtitle: e.target.value })
                    }
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-white/15 bg-[#070917] px-3 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]">
                    Category
                  </label>
                  <select
                    value={editDraft.category}
                    onChange={(e) =>
                      setEditDraft({
                        ...editDraft,
                        category: e.target.value as EventCategory,
                      })
                    }
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-white/15 bg-[#070917] px-3 text-sm text-white"
                  >
                    <option value="cultural">Cultural</option>
                    <option value="technical">Technical</option>
                    <option value="non-technical">Non-Technical</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-hud text-xs font-bold uppercase tracking-wider text-[#00e5ff]">
                  Timing / Duration
                </label>
                <input
                  type="text"
                  required
                  value={editDraft.timing}
                  onChange={(e) =>
                    setEditDraft({ ...editDraft, timing: e.target.value })
                  }
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-white/15 bg-[#070917] px-3 text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]">
                    Min Team Size
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={editDraft.min_team_size}
                    onChange={(e) =>
                      setEditDraft({
                        ...editDraft,
                        min_team_size: Number(e.target.value),
                      })
                    }
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-white/15 bg-[#070917] px-3 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]">
                    Max Team Size
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={editDraft.max_team_size}
                    onChange={(e) =>
                      setEditDraft({
                        ...editDraft,
                        max_team_size: Number(e.target.value),
                      })
                    }
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-white/15 bg-[#070917] px-3 text-sm text-white"
                  />
                </div>
                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2 font-mono-code text-xs text-[#ffd166]">
                    <input
                      type="checkbox"
                      checked={editDraft.requires_cc_code}
                      onChange={(e) =>
                        setEditDraft({
                          ...editDraft,
                          requires_cc_code: e.target.checked,
                        })
                      }
                      className="h-4 w-4 accent-[#ffd166]"
                    />
                    <span>Requires CC-Code</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]">
                  Description
                </label>
                <textarea
                  rows={4}
                  required
                  value={editDraft.description}
                  onChange={(e) =>
                    setEditDraft({ ...editDraft, description: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-white/15 bg-[#070917] p-3 text-sm text-white"
                />
              </div>

              <div>
                <label className="block font-hud text-xs font-bold uppercase tracking-wider text-[#c5cde8]">
                  Rules &amp; Regulations (one rule per line)
                </label>
                <textarea
                  rows={6}
                  required
                  value={editDraft.rulesText}
                  onChange={(e) =>
                    setEditDraft({ ...editDraft, rulesText: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-white/15 bg-[#070917] p-3 text-sm text-white"
                />
              </div>

              <button
                type="submit"
                disabled={savingEvent}
                className="vice-btn inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#d91b79] px-6 py-2.5 font-hud text-xs font-bold uppercase tracking-wider text-white hover:bg-[#ff2e93]"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                <span>
                  {savingEvent ? "Saving Event..." : "Save Event Changes"}
                </span>
              </button>
            </form>
          </div>
        )}

        {/* TAB 4: CONTACT INQUIRIES */}
        {activeTab === "inquiries" && (
          <section className="space-y-4">
            {inquiries.length === 0 ? (
              <div className="vice-panel rounded-2xl p-8 text-center text-sm text-[#939ec4]">
                No contact inquiries have been submitted yet.
              </div>
            ) : (
              inquiries.map((msg) => (
                <article key={msg.id} className="vice-panel rounded-2xl p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-hud text-base font-bold text-white">
                      {msg.subject}
                    </h3>
                    <span className="font-mono-code text-xs text-[#939ec4]">
                      {new Date(msg.created_at).toLocaleString()}
                    </span>
                  </div>
                  <p className="mt-1 font-mono-code text-xs text-[#00e5ff]">
                    From: {msg.name} &lt;{msg.email}&gt;
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#d7def5]">
                    {msg.message}
                  </p>
                </article>
              ))
            )}
          </section>
        )}
      </main>
    </div>
  );
}
