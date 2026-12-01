"use client";

import React, { useState } from "react";
import {
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Clock,
  CheckCircle2,
  Circle,
  Sparkles,
} from "lucide-react";
import { CompanyChecklist } from "./mockData";

interface PrepChecklistProps {
  checklists: CompanyChecklist[];
  selectedCompanyId: string;
  onSelectCompany: (companyId: string) => void;
  onToggleTask: (companyId: string, phaseId: string, taskId: string) => void;
}

export function PrepChecklist({
  checklists,
  selectedCompanyId,
  onSelectCompany,
  onToggleTask,
}: PrepChecklistProps) {
  const activePlan =
    checklists.find((c) => c.companyId === selectedCompanyId) ?? checklists[0];

  const getDefaultExpanded = (plan: CompanyChecklist) => {
    const todayPhase = plan.phases.find((p) =>
      p.tasks.some((t) => t.isToday)
    );
    return todayPhase ? [todayPhase.id] : plan.phases[0]?.id ? [plan.phases[0].id] : [];
  };

  const [expandedByCompany, setExpandedByCompany] = useState<
    Record<string, string[]>
  >({});

  const expandedPhaseIds =
    expandedByCompany[activePlan.companyId] ?? getDefaultExpanded(activePlan);

  const togglePhase = (phaseId: string) => {
    setExpandedByCompany((prev) => {
      const current = prev[activePlan.companyId] ?? getDefaultExpanded(activePlan);
      const next = current.includes(phaseId)
        ? current.filter((id) => id !== phaseId)
        : [...current, phaseId];
      return { ...prev, [activePlan.companyId]: next };
    });
  };

  const allTasks = activePlan.phases.flatMap((p) => p.tasks);
  const completedCount = allTasks.filter((t) => t.completed).length;
  const totalCount = allTasks.length;
  const overallPct =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Header + Company Dropdown */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <CheckSquare className="h-4 w-4 text-[#0B192C]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Anti-Overwhelm Study Sequence
            </span>
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900">
            14-Day Prep Checklist
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            3 focused phases with at most 3 daily must-dos — synced live with
            your Home Dashboard.
          </p>
        </div>

        <div className="sm:min-w-[260px]">
          <label
            htmlFor="checklist-company-select"
            className="mb-1.5 block text-xs font-semibold text-slate-600"
          >
            Select Company Plan
          </label>
          <select
            id="checklist-company-select"
            value={activePlan.companyId}
            onChange={(e) => onSelectCompany(e.target.value)}
            className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-900 focus:border-[#0B192C] focus:outline-none focus:ring-2 focus:ring-[#0B192C]/15"
          >
            {checklists.map((plan) => (
              <option key={plan.companyId} value={plan.companyId}>
                {plan.companyName} — 14-Day Sequence
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Overall Progress Banner */}
      <div className="rounded-xl bg-[#0B192C] p-6 text-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              {activePlan.companyName} • Day {activePlan.activeDay} of{" "}
              {activePlan.totalDays}
            </p>
            <h2 className="mt-1 font-display text-lg font-bold text-white">
              {completedCount} of {totalCount} milestones completed ({overallPct}
              %)
            </h2>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-200">
            <Sparkles className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
            Max 3 Must-Dos Active Today
          </span>
        </div>

        <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-emerald-400 transition-all duration-300"
            style={{ width: `${overallPct}%` }}
          />
        </div>
      </div>

      {/* 3-Phase Collapsible Accordion */}
      <div className="space-y-4">
        {activePlan.phases.map((phase) => {
          const isExpanded = expandedPhaseIds.includes(phase.id);
          const phaseDone = phase.tasks.filter((t) => t.completed).length;
          const phaseTotal = phase.tasks.length;
          const isComplete = phaseDone === phaseTotal && phaseTotal > 0;
          const hasToday = phase.tasks.some((t) => t.isToday);

          return (
            <section
              key={phase.id}
              className={`overflow-hidden rounded-xl border bg-white shadow-sm transition ${
                hasToday && !isComplete
                  ? "border-[#0B192C]/40"
                  : "border-slate-200"
              }`}
            >
              {/* Accordion Header */}
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => togglePhase(phase.id)}
                className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                      isComplete
                        ? "bg-emerald-100 text-emerald-800"
                        : hasToday
                        ? "bg-[#0B192C] text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {phaseDone}/{phaseTotal}
                  </span>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {phase.title} ({phase.daysLabel})
                      </h3>

                      {isComplete && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                          <CheckCircle2
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                          Completed ({phaseDone}/{phaseTotal})
                        </span>
                      )}

                      {!isComplete && hasToday && (
                        <span className="inline-flex items-center rounded-full border border-amber-300 bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                          ACTIVE • TODAY
                        </span>
                      )}

                      {!isComplete && !hasToday && (
                        <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                          Upcoming
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {phase.subtitle}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 text-slate-500">
                  {isExpanded ? (
                    <ChevronUp className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-5 w-5" aria-hidden="true" />
                  )}
                </span>
              </button>

              {/* Accordion Tasks */}
              {isExpanded && (
                <div className="divide-y divide-slate-100 border-t border-slate-100 bg-slate-50/40 px-5 py-2">
                  {phase.tasks.map((task) => (
                    <label
                      key={task.id}
                      className={`flex min-h-[56px] cursor-pointer items-start gap-3.5 py-3.5 transition ${
                        task.completed ? "opacity-80" : ""
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() =>
                          onToggleTask(activePlan.companyId, phase.id, task.id)
                        }
                        className="sr-only"
                      />
                      <span className="mt-0.5 shrink-0">
                        {task.completed ? (
                          <CheckCircle2
                            className="h-5 w-5 text-emerald-600"
                            aria-hidden="true"
                          />
                        ) : (
                          <Circle
                            className="h-5 w-5 text-slate-400"
                            aria-hidden="true"
                          />
                        )}
                      </span>

                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-sm font-semibold ${
                              task.completed
                                ? "text-slate-500 line-through"
                                : "text-slate-900"
                            }`}
                          >
                            {task.title}
                          </span>
                          {task.isToday && !task.completed && (
                            <span className="rounded bg-[#0B192C] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                              Today
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-slate-600">
                          {task.detail}
                        </p>
                      </div>

                      <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-600">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {task.estimatedTime}
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
