"use client";

import React, { useState } from "react";
import {
  Building2,
  Bookmark,
  Clock,
  CheckCircle2,
  PlusCircle,
  ArrowRight,
  BarChart3,
  Layers,
  ShieldAlert,
} from "lucide-react";
import {
  CompanyDrive,
  PERSONAS,
  PersonaRole,
} from "./mockData";
import { StatusBadge } from "./StatusBadge";

interface CompanyVaultProps {
  activePersona: PersonaRole;
  drives: CompanyDrive[];
  selectedDriveId: string;
  onSelectDrive: (driveId: string) => void;
  savedDriveIds: string[];
  onToggleSaveDrive: (driveId: string) => void;
  onStartPrepPlan: (driveId: string) => void;
  onAddRumour: (driveId: string, claim: string) => void;
  onResolveRumour: (
    driveId: string,
    rumourId: string,
    status: "DEBUNKED" | "CONFIRMED",
    reality: string
  ) => void;
}

export function CompanyVault({
  activePersona,
  drives,
  selectedDriveId,
  onSelectDrive,
  savedDriveIds,
  onToggleSaveDrive,
  onStartPrepPlan,
  onAddRumour,
  onResolveRumour,
}: CompanyVaultProps) {
  const persona = PERSONAS[activePersona];
  const activeDrive =
    drives.find((d) => d.id === selectedDriveId) ?? drives[0];

  const [showRumourForm, setShowRumourForm] = useState(false);
  const [newClaim, setNewClaim] = useState("");
  const [resolvingRumourId, setResolvingRumourId] = useState<string | null>(
    null
  );
  const [realityNote, setRealityNote] = useState("");

  const isSaved = savedDriveIds.includes(activeDrive.id);

  // Range visualization on 5.5 to 9.5 scale
  const scaleMin = 5.5;
  const scaleMax = 9.5;
  const toPct = (val: number) => {
    const clamped = Math.max(scaleMin, Math.min(scaleMax, val));
    return ((clamped - scaleMin) / (scaleMax - scaleMin)) * 100;
  };

  const rangeLeft = toPct(activeDrive.actualMinCgpa);
  const rangeWidth = Math.max(
    6,
    toPct(activeDrive.actualMaxCgpa) - rangeLeft
  );
  const medianPct = toPct(activeDrive.actualMedianCgpa);
  const statedPct = toPct(activeDrive.statedMinCgpa);
  const userPct = toPct(persona.cgpa);
  const insideRange = persona.cgpa >= activeDrive.actualMinCgpa;

  const handleSubmitRumour = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClaim.trim()) return;
    onAddRumour(activeDrive.id, newClaim.trim());
    setNewClaim("");
    setShowRumourForm(false);
  };

  const handleSeniorResolve = (
    rumourId: string,
    status: "DEBUNKED" | "CONFIRMED"
  ) => {
    const note =
      realityNote.trim() ||
      (status === "DEBUNKED"
        ? "Verified against LPU CSE '25 drive data — this claim is inaccurate."
        : "Confirmed by placed LPU seniors from the recent drive.");
    onResolveRumour(activeDrive.id, rumourId, status, note);
    setResolvingRumourId(null);
    setRealityNote("");
  };

  return (
    <div className="space-y-6">
      {/* Top Company Selector Strip */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-[#0B192C]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
              LPU Verified Company Vault
            </span>
          </div>
          <span className="text-xs text-slate-500">
            Select a drive log to inspect rounds &amp; rumours
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {drives.map((drive) => {
            const selected = drive.id === activeDrive.id;
            return (
              <button
                key={drive.id}
                type="button"
                onClick={() => {
                  onSelectDrive(drive.id);
                  setShowRumourForm(false);
                }}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                  selected
                    ? "border-[#0B192C] bg-[#0B192C] text-white shadow-sm"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white"
                }`}
              >
                <span>{drive.name}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    selected
                      ? "bg-white/15 text-white"
                      : drive.status === "VERIFIED"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {drive.status === "VERIFIED" ? "Verified" : "Partial"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Drive Intelligence Header */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-2xl font-bold text-slate-900">
                {activeDrive.name}
              </h1>
              <StatusBadge status={activeDrive.status} size="md" />
            </div>
            <p className="mt-1 text-sm font-medium text-slate-700">
              {activeDrive.role}
            </p>
            <p className="mt-1.5 text-xs text-slate-500">
              {activeDrive.verifiedBy} • Updated {activeDrive.updatedAt}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onToggleSaveDrive(activeDrive.id)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition ${
                isSaved
                  ? "border-[#0B192C] bg-[#0B192C]/5 text-[#0B192C]"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Bookmark
                className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`}
                aria-hidden="true"
              />
              <span>{isSaved ? "Saved Drive" : "Save Drive"}</span>
            </button>

            <button
              type="button"
              onClick={() => onStartPrepPlan(activeDrive.id)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B192C] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#132946]"
            >
              <span>Start 14-Day Prep Plan</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* CGPA Reality Card (Neutral, Factual Framing) */}
      <section
        aria-labelledby="cgpa-reality-heading"
        className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="flex flex-col justify-between gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-[#0B192C]" aria-hidden="true" />
            <h2
              id="cgpa-reality-heading"
              className="font-display text-base font-bold text-slate-900"
            >
              CGPA Shortlisting Reality (LPU Historical Range)
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-500">
            Observed campus statistics — neutral reference only
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <p className="text-xs font-medium text-slate-500">
              Stated Eligibility
            </p>
            <p className="mt-1 font-display text-lg font-bold text-slate-900">
              {activeDrive.statedMinCgpa.toFixed(1)} CGPA
            </p>
          </div>
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5">
            <p className="text-xs font-medium text-emerald-800">
              LPU Actual Shortlisted Range
            </p>
            <p className="mt-1 font-display text-lg font-bold text-emerald-950">
              {activeDrive.actualMinCgpa.toFixed(1)} min —{" "}
              {activeDrive.actualMedianCgpa.toFixed(1)} median
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <p className="text-xs font-medium text-slate-500">
              Your Profile ({persona.name.split(" ")[0]})
            </p>
            <p className="mt-1 font-display text-lg font-bold text-[#0B192C]">
              {persona.cgpa.toFixed(1)} CGPA{" "}
              <span className="text-xs font-semibold text-emerald-700">
                {insideRange
                  ? "• Inside shortlisted band"
                  : "• Below recent min"}
              </span>
            </p>
          </div>
        </div>

        {/* Clean Visual Range Bar */}
        <div className="mt-6">
          <div className="relative h-10 w-full">
            {/* Track */}
            <div className="absolute left-0 right-0 top-4 h-2.5 rounded-full bg-slate-200" />
            {/* Actual shortlisted band */}
            <div
              className="absolute top-4 h-2.5 rounded-full bg-emerald-500/85"
              style={{ left: `${rangeLeft}%`, width: `${rangeWidth}%` }}
              title={`Shortlisted range: ${activeDrive.actualMinCgpa} – ${activeDrive.actualMaxCgpa}`}
            />
            {/* Stated min marker */}
            <div
              className="absolute top-2.5 flex -translate-x-1/2 flex-col items-center"
              style={{ left: `${statedPct}%` }}
            >
              <div className="h-5 w-0.5 bg-slate-500" />
            </div>
            {/* Median marker */}
            <div
              className="absolute top-2 flex -translate-x-1/2 flex-col items-center"
              style={{ left: `${medianPct}%` }}
            >
              <div className="h-6 w-0.5 bg-emerald-900" />
            </div>
            {/* Active user marker */}
            <div
              className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
              style={{ left: `${userPct}%` }}
            >
              <span className="rounded bg-[#0B192C] px-1.5 py-0.5 text-[10px] font-bold text-white shadow-sm">
                You ({persona.cgpa})
              </span>
              <div className="h-4 w-0.5 bg-[#0B192C]" />
            </div>
          </div>

          <div className="mt-1 flex items-center justify-between text-[11px] font-medium text-slate-500">
            <span>5.5</span>
            <span>
              Stated ({activeDrive.statedMinCgpa.toFixed(1)}) • Actual Min (
              {activeDrive.actualMinCgpa.toFixed(1)}) • Median (
              {activeDrive.actualMedianCgpa.toFixed(1)})
            </span>
            <span>9.5</span>
          </div>
        </div>
      </section>

      {/* Round-by-Round Breakdown */}
      <section aria-labelledby="rounds-heading">
        <div className="mb-3 flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#0B192C]" aria-hidden="true" />
          <h2
            id="rounds-heading"
            className="font-display text-lg font-bold text-slate-900"
          >
            Round-by-Round Breakdown
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {activeDrive.rounds.map((round) => (
            <article
              key={round.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {round.duration}
                  </span>
                  <span className="rounded-md border border-slate-200 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                    {round.difficulty}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-base font-bold text-slate-900">
                  {round.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {round.summary}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {round.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                {round.formatDetails}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Rumour-Check / Fact-Tag Board */}
      <section
        aria-labelledby="rumour-board-heading"
        className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <ShieldAlert
                className="h-4 w-4 text-[#0B192C]"
                aria-hidden="true"
              />
              <h2
                id="rumour-board-heading"
                className="font-display text-base font-bold text-slate-900"
              >
                Rumour-Check / Fact-Tag Board
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-slate-600">
              Comparing viral WhatsApp claims side-by-side with verified LPU
              drive records
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowRumourForm((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B192C] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#132946]"
          >
            <PlusCircle className="h-4 w-4" aria-hidden="true" />
            <span>+ Submit a Rumour for Fact-Check</span>
          </button>
        </div>

        {showRumourForm && (
          <form
            onSubmit={handleSubmitRumour}
            className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-4"
          >
            <label
              htmlFor="rumour-claim-input"
              className="block text-xs font-semibold text-slate-800"
            >
              Paste or summarize the WhatsApp / Telegram claim you heard for{" "}
              {activeDrive.name}
            </label>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <input
                id="rumour-claim-input"
                type="text"
                required
                value={newClaim}
                onChange={(e) => setNewClaim(e.target.value)}
                placeholder="e.g., Students without a hackathon win were rejected in Tech round..."
                className="min-h-[44px] flex-1 rounded-lg border border-amber-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B192C] focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[44px] shrink-0 rounded-lg bg-[#0B192C] px-4 text-xs font-semibold text-white hover:bg-[#132946]"
              >
                Add as Pending Check
              </button>
            </div>
          </form>
        )}

        <div className="mt-4 space-y-3">
          {activeDrive.rumours.map((rumour) => {
            const badgeStatus =
              rumour.status === "DEBUNKED"
                ? "UNVERIFIED"
                : rumour.status === "CONFIRMED"
                ? "VERIFIED"
                : "PARTIAL";

            const badgeLabel =
              rumour.status === "DEBUNKED"
                ? "UNVERIFIED / DEBUNKED"
                : rumour.status === "CONFIRMED"
                ? "VERIFIED FACT"
                : "PENDING VERIFICATION";

            return (
              <div
                key={rumour.id}
                className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Rumour Claim
                    </span>
                    <StatusBadge status={badgeStatus} label={badgeLabel} />
                  </div>
                  <p className="mt-2 text-sm font-semibold text-slate-900">
                    &ldquo;{rumour.claim}&rdquo;
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Source: {rumour.reportedBy ?? "Batch chat"} •{" "}
                    {rumour.checkedDate}
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-3 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                    Verified LPU Reality
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {rumour.reality}
                  </p>

                  {activePersona === "senior" &&
                    rumour.status === "PENDING" && (
                      <div className="mt-3">
                        {resolvingRumourId === rumour.id ? (
                          <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-3">
                            <input
                              type="text"
                              value={realityNote}
                              onChange={(e) => setRealityNote(e.target.value)}
                              placeholder="Write verified reality for juniors..."
                              className="min-h-[40px] w-full rounded-md border border-slate-300 px-2.5 text-xs focus:border-[#0B192C] focus:outline-none"
                            />
                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  handleSeniorResolve(rumour.id, "DEBUNKED")
                                }
                                className="min-h-[36px] rounded-md bg-rose-700 px-3 text-xs font-semibold text-white hover:bg-rose-800"
                              >
                                Mark Debunked
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleSeniorResolve(rumour.id, "CONFIRMED")
                                }
                                className="min-h-[36px] rounded-md bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800"
                              >
                                Confirm Fact
                              </button>
                              <button
                                type="button"
                                onClick={() => setResolvingRumourId(null)}
                                className="min-h-[36px] rounded-md px-2.5 text-xs font-medium text-slate-600 hover:bg-slate-100"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setResolvingRumourId(rumour.id)}
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-emerald-300 bg-emerald-50 px-3 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                          >
                            <CheckCircle2
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>Verify / Debunk as Senior</span>
                          </button>
                        )}
                      </div>
                    )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
