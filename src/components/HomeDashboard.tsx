"use client";

import React, { useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  ArrowRight,
  Flag,
  Bookmark,
  CheckCircle2,
  Calendar,
  Users,
  Sparkles,
  X,
  AlertTriangle,
} from "lucide-react";
import {
  CompanyChecklist,
  CompanyDrive,
  PERSONAS,
  PersonaRole,
  VerifiedInsight,
} from "./mockData";
import { StatusBadge } from "./StatusBadge";

interface HomeDashboardProps {
  activePersona: PersonaRole;
  drives: CompanyDrive[];
  insights: VerifiedInsight[];
  checklists: CompanyChecklist[];
  savedDriveIds: string[];
  onToggleSaveDrive: (driveId: string) => void;
  onOpenDriveLog: (driveId: string) => void;
  onContinuePrep: (companyId: string) => void;
  onFlagInsightAsRumour: (
    insightId: string,
    companyId: string,
    rumourText: string
  ) => void;
}

export function HomeDashboard({
  activePersona,
  drives,
  insights,
  checklists,
  savedDriveIds,
  onToggleSaveDrive,
  onOpenDriveLog,
  onContinuePrep,
  onFlagInsightAsRumour,
}: HomeDashboardProps) {
  const persona = PERSONAS[activePersona];
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyEligible, setOnlyEligible] = useState(false);
  const [flaggingInsightId, setFlaggingInsightId] = useState<string | null>(
    null
  );
  const [rumourInput, setRumourInput] = useState("");
  const [flagSuccessId, setFlagSuccessId] = useState<string | null>(null);

  // Active prep progress synced to TCS Digital checklist (or first checklist)
  const activeChecklist = useMemo(() => {
    return (
      checklists.find((c) => c.companyId === "tcs-digital") ?? checklists[0]
    );
  }, [checklists]);

  const checklistStats = useMemo(() => {
    const allTasks = activeChecklist.phases.flatMap((p) => p.tasks);
    const completed = allTasks.filter((t) => t.completed).length;
    const total = allTasks.length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    const remainingToday = allTasks.filter(
      (t) => t.isToday && !t.completed
    ).length;
    return { completed, total, pct, remainingToday };
  }, [activeChecklist]);

  const homeDrives = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return drives.filter((drive) => {
      if (!drive.showOnHome && !q) return false;
      if (onlyEligible) {
        const branchOk = drive.branchEligibility.includes("CSE");
        const cgpaOk = persona.cgpa >= drive.actualMinCgpa;
        if (!branchOk || !cgpaOk) return false;
      }
      if (!q) return true;
      return (
        drive.name.toLowerCase().includes(q) ||
        drive.role.toLowerCase().includes(q) ||
        drive.roundSummary.toLowerCase().includes(q) ||
        drive.upcomingDate.toLowerCase().includes(q)
      );
    });
  }, [drives, searchQuery, onlyEligible, persona.cgpa]);

  const filteredInsights = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return insights;
    return insights.filter(
      (ins) =>
        ins.companyName.toLowerCase().includes(q) ||
        ins.quote.toLowerCase().includes(q) ||
        ins.roundTag.toLowerCase().includes(q) ||
        ins.verifierName.toLowerCase().includes(q)
    );
  }, [insights, searchQuery]);

  const handleFlagSubmit = (
    e: React.FormEvent,
    insight: VerifiedInsight
  ) => {
    e.preventDefault();
    const claim =
      rumourInput.trim() ||
      `Conflicting WhatsApp rumour reported against ${insight.companyName} (${insight.roundTag})`;
    onFlagInsightAsRumour(insight.id, insight.companyId, claim);
    setRumourInput("");
    setFlaggingInsightId(null);
    setFlagSuccessId(insight.id);
    setTimeout(() => setFlagSuccessId(null), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Personalized Greeting & Active Prep Hero Row */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                <Calendar className="h-3.5 w-3.5 text-[#0B192C]" aria-hidden="true" />
                LPU Placement Cycle • March 2026
              </span>
              <StatusBadge status="VERIFIED" label="T&P Synced" />
            </div>

            <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {activePersona === "student"
                ? "Hi, Ananya 👋 — 3 drives this week, 1 needs action"
                : "Hi, Rohan 👋 — 3 drives this week, 1 AMA awaits review"}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              {activePersona === "student"
                ? "Verified LPU shortlisting ranges, round formats, and zero-rumour checklists tailored to B.Tech CSE (7.6 CGPA)."
                : "Your verified CSE '25 insights help juniors skip WhatsApp panic and focus on real LPU drive formats."}
            </p>
          </div>

          {/* Global Search & Eligibility Filter Bar */}
          <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search company, round, or role..."
                aria-label="Search company, round, or role"
                className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-slate-50/60 pl-9 pr-8 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B192C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B192C]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={onlyEligible}
              onClick={() => setOnlyEligible((prev) => !prev)}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                onlyEligible
                  ? "border-[#0B192C] bg-[#0B192C] text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                Only show drives eligible for my profile (CSE • {persona.cgpa}{" "}
                CGPA)
              </span>
            </button>
          </div>
        </div>

        {/* Active Prep Progress Card */}
        <div className="flex flex-col justify-between rounded-xl bg-[#0B192C] p-6 text-white shadow-sm">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Active 14-Day Plan
              </span>
              <span className="text-xs font-medium text-slate-300">
                {checklistStats.completed}/{checklistStats.total} tasks
              </span>
            </div>

            <h2 className="mt-3 font-display text-lg font-bold text-white">
              {activeChecklist.companyName} Prep • Day{" "}
              {activeChecklist.activeDay} of {activeChecklist.totalDays}
            </h2>
            <p className="mt-1 text-xs text-slate-300">
              {checklistStats.remainingToday > 0
                ? `${checklistStats.remainingToday} focused must-do${
                    checklistStats.remainingToday > 1 ? "s" : ""
                  } queued for today — Phase 2 active.`
                : "All of today's Phase 2 must-dos are complete."}
            </p>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-medium text-slate-300">
                  Overall readiness
                </span>
                <span className="font-bold text-emerald-300">
                  {checklistStats.pct}%
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                  style={{ width: `${checklistStats.pct}%` }}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onContinuePrep(activeChecklist.companyId)}
            className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#0B192C] transition hover:bg-slate-100"
          >
            <span>Continue Today&apos;s 3 Must-Dos</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Upcoming LPU Drives Grid */}
      <section aria-labelledby="upcoming-drives-heading">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              id="upcoming-drives-heading"
              className="font-display text-lg font-bold text-slate-900"
            >
              Upcoming LPU Drives
            </h2>
            <p className="text-xs text-slate-600">
              Verified shortlisting benchmarks — neutral statistical ranges from
              recent LPU drives
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500">
            Showing {homeDrives.length} drive{homeDrives.length === 1 ? "" : "s"}
          </span>
        </div>

        {homeDrives.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <p className="font-display text-sm font-bold text-slate-800">
              No matching drives found
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Try clearing your search query or disabling the eligibility filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {homeDrives.map((drive) => {
              const isSaved = savedDriveIds.includes(drive.id);
              const isEligible =
                drive.branchEligibility.includes("CSE") &&
                persona.cgpa >= drive.actualMinCgpa;

              return (
                <article
                  key={drive.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base font-bold text-slate-900">
                          {drive.name}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-slate-600">
                          {drive.upcomingDate}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleSaveDrive(drive.id)}
                        aria-label={
                          isSaved
                            ? `Remove ${drive.name} from saved drives`
                            : `Save ${drive.name} drive`
                        }
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition ${
                          isSaved
                            ? "border-[#0B192C] bg-[#0B192C]/5 text-[#0B192C]"
                            : "border-slate-200 bg-white text-slate-400 hover:text-slate-700"
                        }`}
                      >
                        <Bookmark
                          className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`}
                        />
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <StatusBadge
                        status={drive.status}
                        label={
                          drive.status === "PARTIAL" ? "PARTIAL" : undefined
                        }
                      />
                      {isEligible && (
                        <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                          Matches profile
                        </span>
                      )}
                    </div>

                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-slate-500">
                          <Users className="h-3.5 w-3.5" aria-hidden="true" />
                          Format
                        </span>
                        <span className="font-semibold text-slate-800">
                          {drive.slotsOrRounds}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">
                          LPU Min Shortlisted
                        </span>
                        <span className="font-semibold text-slate-800">
                          Min CGPA: {drive.actualMinCgpa.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenDriveLog(drive.id)}
                    className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0B192C] transition hover:border-[#0B192C] hover:bg-[#0B192C] hover:text-white"
                  >
                    <span>Open Drive Log →</span>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Verified Insight Feed (Live Stream) */}
      <section aria-labelledby="insight-feed-heading">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              id="insight-feed-heading"
              className="font-display text-lg font-bold text-slate-900"
            >
              Verified Insight Feed
            </h2>
            <p className="text-xs text-slate-600">
              First-hand takeaways checked against T&amp;P records and placed
              seniors
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500">
            {filteredInsights.length} verified logs
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {filteredInsights.map((insight) => {
            const isFlagging = flaggingInsightId === insight.id;
            const justFlagged = flagSuccessId === insight.id;

            return (
              <article
                key={insight.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[#0B192C] px-2 py-0.5 text-xs font-semibold text-white">
                        {insight.companyName}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {insight.roundTag}
                      </span>
                    </div>
                    <StatusBadge status={insight.status} />
                  </div>

                  <blockquote className="mt-3 text-sm font-medium leading-relaxed text-slate-800">
                    &ldquo;{insight.quote}&rdquo;
                  </blockquote>

                  {insight.associatedRumour && (
                    <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
                      <span className="font-semibold text-slate-700">
                        Context:{" "}
                      </span>
                      {insight.associatedRumour}
                    </div>
                  )}
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                    <div>
                      <p className="font-semibold text-slate-800">
                        Verified by {insight.verifierName} ({insight.verifierMeta}
                        ) • {insight.verificationLabel}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Checked {insight.verifiedDate}
                        {insight.flaggedCount > 0 &&
                          ` • ${insight.flaggedCount} rumour check${
                            insight.flaggedCount > 1 ? "s" : ""
                          } logged`}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setFlaggingInsightId(isFlagging ? null : insight.id);
                        setRumourInput("");
                      }}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:border-amber-300 hover:bg-amber-50 hover:text-amber-900"
                    >
                      <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Flag / Rumour-Check</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenDriveLog(insight.companyId)}
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-2.5 text-xs font-semibold text-[#0B192C] hover:bg-slate-100"
                    >
                      <span>View Vault</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  {justFlagged && (
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Sent to {insight.companyName} Rumour-Check Board for
                      review.
                    </p>
                  )}

                  {isFlagging && (
                    <form
                      onSubmit={(e) => handleFlagSubmit(e, insight)}
                      className="mt-3 space-y-2.5 rounded-lg border border-amber-200 bg-amber-50/70 p-3"
                    >
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-900">
                        <AlertTriangle
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Report conflicting WhatsApp rumour</span>
                      </div>
                      <input
                        type="text"
                        value={rumourInput}
                        onChange={(e) => setRumourInput(e.target.value)}
                        placeholder="e.g., Batch group says 8.5 CGPA cut-off..."
                        className="min-h-[40px] w-full rounded-md border border-amber-300 bg-white px-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0B192C] focus:outline-none"
                      />
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setFlaggingInsightId(null)}
                          className="min-h-[36px] rounded-md px-2.5 text-xs font-medium text-slate-600 hover:bg-white"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="min-h-[36px] rounded-md bg-[#0B192C] px-3 text-xs font-semibold text-white hover:bg-[#132946]"
                        >
                          Submit for Check
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
