"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  Bookmark,
  RotateCcw,
  ArrowRight,
  GraduationCap,
  Award,
  CheckCircle2,
  Building2,
  Info,
} from "lucide-react";
import {
  CompanyChecklist,
  CompanyDrive,
  PERSONAS,
  PersonaRole,
} from "./mockData";
import { StatusBadge } from "./StatusBadge";

interface ProfileViewProps {
  activePersona: PersonaRole;
  onSwitchPersona: (role: PersonaRole) => void;
  drives: CompanyDrive[];
  savedDriveIds: string[];
  onToggleSaveDrive: (driveId: string) => void;
  onOpenDriveInVault: (driveId: string) => void;
  checklists: CompanyChecklist[];
  onResetDemoData: () => void;
}

export function ProfileView({
  activePersona,
  onSwitchPersona,
  drives,
  savedDriveIds,
  onToggleSaveDrive,
  onOpenDriveInVault,
  checklists,
  onResetDemoData,
}: ProfileViewProps) {
  const [resetDone, setResetDone] = useState(false);
  const persona = PERSONAS[activePersona];

  const savedDrives = drives.filter((d) => savedDriveIds.includes(d.id));

  const totalTasks = checklists.reduce(
    (sum, c) => sum + c.phases.reduce((ps, p) => ps + p.tasks.length, 0),
    0
  );
  const completedTasks = checklists.reduce(
    (sum, c) =>
      sum +
      c.phases.reduce(
        (ps, p) => ps + p.tasks.filter((t) => t.completed).length,
        0
      ),
    0
  );

  const handleReset = () => {
    onResetDemoData();
    setResetDone(true);
    setTimeout(() => setResetDone(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0B192C] font-display text-lg font-bold text-white">
            {persona.initials}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
                {persona.name}
              </h1>
              <StatusBadge status="VERIFIED" label={persona.badgeText} />
            </div>
            <p className="mt-1 text-sm text-slate-600">
              {persona.yearAndBranch} • {persona.hostelOrStatus}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-600">
              <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-medium text-slate-700">
                LPU ID: <span className="font-semibold">{persona.lpuId}</span>
              </span>
              <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-medium text-slate-700">
                Current CGPA:{" "}
                <span className="font-semibold">{persona.cgpaDisplay}</span>
              </span>
              {persona.drivesCleared && (
                <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-medium text-emerald-800">
                  Cleared {persona.drivesCleared} Campus Drives
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Persona Switcher Card */}
        <div className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 sm:min-w-[230px]">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Active Demo Persona
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => onSwitchPersona("student")}
              className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md px-2.5 text-xs font-semibold transition ${
                activePersona === "student"
                  ? "bg-[#0B192C] text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              Student
            </button>
            <button
              type="button"
              onClick={() => onSwitchPersona("senior")}
              className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md px-2.5 text-xs font-semibold transition ${
                activePersona === "senior"
                  ? "bg-[#0B192C] text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              Senior
            </button>
          </div>
        </div>
      </div>

      {/* Stats + Saved Drives */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Saved Drives */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Bookmark className="h-4 w-4 text-[#0B192C]" aria-hidden="true" />
              <h2 className="font-display text-base font-bold text-slate-900">
                Saved Campus Drives ({savedDrives.length})
              </h2>
            </div>
            <span className="text-xs text-slate-500">
              Synced to local workspace
            </span>
          </div>

          {savedDrives.length === 0 ? (
            <div className="py-8 text-center">
              <Building2
                className="mx-auto h-8 w-8 text-slate-300"
                aria-hidden="true"
              />
              <p className="mt-2 text-sm font-medium text-slate-700">
                No drives saved yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Bookmark any drive from Home or Company Vault to track it here.
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {savedDrives.map((drive) => (
                <div
                  key={drive.id}
                  className="flex flex-col justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-sm font-bold text-slate-900">
                        {drive.name}
                      </h3>
                      <StatusBadge status={drive.status} />
                    </div>
                    <p className="mt-1 text-xs text-slate-600">
                      {drive.upcomingDate} • Actual LPU Shortlisted Range:{" "}
                      {drive.actualMinCgpa}–{drive.actualMedianCgpa} median CGPA
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleSaveDrive(drive.id)}
                      className="min-h-[44px] rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 hover:bg-slate-100"
                    >
                      Remove
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenDriveInVault(drive.id)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#0B192C] px-3.5 text-xs font-semibold text-white hover:bg-[#132946]"
                    >
                      <span>Open Vault</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Account & Demo Controls */}
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <ShieldCheck
              className="h-4 w-4 text-emerald-700"
              aria-hidden="true"
            />
            <h2 className="font-display text-base font-bold text-slate-900">
              Verification & Progress
            </h2>
          </div>

          <div className="space-y-3 text-sm">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-xs font-medium text-slate-500">
                LPU Verification Status
              </p>
              <p className="mt-1 font-semibold text-slate-900">
                University ID {persona.lpuId} Verified
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                Eligible for T&P verified drive logs, rumour flags, and public
                Senior AMA.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-xs font-medium text-slate-500">
                Checklist Completion Across Plans
              </p>
              <p className="mt-1 font-semibold text-slate-900">
                {completedTasks} of {totalTasks} prep tasks completed
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset Demo Data</span>
            </button>
            {resetDone && (
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Demo state restored to pre-seeded LPU data.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Project Credits Card */}
      <div className="rounded-xl border border-slate-200 bg-[#0B192C] p-6 text-white shadow-sm">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-emerald-300">
            <Info className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Project Credits
            </p>
            <h2 className="mt-1 font-display text-base font-bold text-white sm:text-lg">
              INT335 Design Thinking — Group Innovation Project (P08): PlacePulse
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Team: Prajjwal Kumar Maurya, Popuri Rishitha, Dibya Darsan Sahoo |
              Mentor: Bhavna | Lovely Professional University
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
