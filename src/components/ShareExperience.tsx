"use client";

import React, { useState } from "react";
import {
  FilePlus2,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CompanyDrive, PERSONAS, PersonaRole } from "./mockData";
import { StatusBadge } from "./StatusBadge";

export interface ExperienceSubmissionPayload {
  companyName: string;
  existingDriveId?: string;
  roleTrack: string;
  branchBatch: string;
  round1Format: string;
  round2Tech: string;
  round3Hr: string;
  cgpaReality: string;
  postAnonymously: boolean;
}

interface ShareExperienceProps {
  activePersona: PersonaRole;
  drives: CompanyDrive[];
  onSubmitExperience: (
    payload: ExperienceSubmissionPayload
  ) => { driveId: string; companyName: string };
  onGoToVault: (driveId: string) => void;
  onGoToHome: () => void;
}

export function ShareExperience({
  activePersona,
  drives,
  onSubmitExperience,
  onGoToVault,
  onGoToHome,
}: ShareExperienceProps) {
  const persona = PERSONAS[activePersona];

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedOption, setSelectedOption] = useState<string>(
    drives[0]?.id ?? "tcs-digital"
  );
  const [customCompanyName, setCustomCompanyName] = useState("");
  const [roleTrack, setRoleTrack] = useState("B.Tech CSE — Software Engineer");
  const [branchBatch, setBranchBatch] = useState("B.Tech CSE '25");
  const [round1Format, setRound1Format] = useState("");
  const [round2Tech, setRound2Tech] = useState("");
  const [round3Hr, setRound3Hr] = useState("");
  const [cgpaReality, setCgpaReality] = useState("");
  const [postAnonymously, setPostAnonymously] = useState(false);

  const [submittedResult, setSubmittedResult] = useState<{
    driveId: string;
    companyName: string;
  } | null>(null);

  const isCustom = selectedOption === "__custom__";
  const resolvedCompanyName = isCustom
    ? customCompanyName.trim()
    : drives.find((d) => d.id === selectedOption)?.name ?? "TCS Digital";

  const canAdvanceStep1 =
    resolvedCompanyName.length > 1 &&
    roleTrack.trim().length > 1 &&
    branchBatch.trim().length > 1;

  const canAdvanceStep2 =
    round1Format.trim().length > 3 &&
    round2Tech.trim().length > 3 &&
    round3Hr.trim().length > 2;

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onSubmitExperience({
      companyName: resolvedCompanyName,
      existingDriveId: isCustom ? undefined : selectedOption,
      roleTrack: roleTrack.trim(),
      branchBatch: branchBatch.trim(),
      round1Format: round1Format.trim(),
      round2Tech: round2Tech.trim(),
      round3Hr: round3Hr.trim(),
      cgpaReality: cgpaReality.trim(),
      postAnonymously,
    });
    setSubmittedResult(res);
  };

  const resetForm = () => {
    setStep(1);
    setRound1Format("");
    setRound2Tech("");
    setRound3Hr("");
    setCgpaReality("");
    setCustomCompanyName("");
    setSubmittedResult(null);
  };

  if (submittedResult) {
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-emerald-200 bg-white p-8 shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>

        <h1 className="mt-4 font-display text-2xl font-bold text-slate-900">
          Submitted! Your log is now live in the Company Vault
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Thank you for helping LPU juniors prepare with verified, first-hand
          drive intelligence for{" "}
          <span className="font-semibold text-slate-900">
            {submittedResult.companyName}
          </span>
          . Your round insight has also been added to the Home Verified Insight
          Feed.
        </p>

        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-slate-900">
              Contributor Attribution:
            </span>
            <StatusBadge
              status="VERIFIED"
              label={
                postAnonymously
                  ? "Verified LPU '25 Alumni (Anonymous)"
                  : `${persona.name} • LPU Verified`
              }
            />
          </div>
          <p className="mt-2 text-slate-600">
            <span className="font-semibold">Round 1:</span> {round1Format}
          </p>
          <p className="mt-1 text-slate-600">
            <span className="font-semibold">Round 2:</span> {round2Tech}
          </p>
          <p className="mt-1 text-slate-600">
            <span className="font-semibold">Round 3:</span> {round3Hr}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onGoToVault(submittedResult.driveId)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B192C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#132946]"
          >
            <span>View in Company Vault</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onGoToHome}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <span>See Live Insight Feed</span>
          </button>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex min-h-[44px] items-center px-3 text-xs font-semibold text-slate-600 hover:text-slate-900"
          >
            Submit another log
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Header */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <FilePlus2
                className="h-4 w-4 text-[#0B192C]"
                aria-hidden="true"
              />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                3-Minute Senior Flow
              </span>
            </div>
            <h1 className="mt-1 font-display text-2xl font-bold text-slate-900">
              Contribute Your Drive Log in Under 3 Minutes (7 Fields)
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Structured, low-friction reflection — zero long essays required.
            </p>
          </div>
          <StatusBadge
            status="VERIFIED"
            label={`LPU ID ${persona.lpuId} Verified`}
          />
        </div>

        {/* 3-Step Stepper */}
        <div className="mt-6 grid grid-cols-3 gap-2">
          {[
            { num: 1, title: "1. Drive Details" },
            { num: 2, title: "2. Round Format" },
            { num: 3, title: "3. Privacy & Verify" },
          ].map((s) => {
            const active = step === s.num;
            const completed = step > s.num;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => {
                  if (s.num === 1) setStep(1);
                  if (s.num === 2 && canAdvanceStep1) setStep(2);
                  if (s.num === 3 && canAdvanceStep1 && canAdvanceStep2)
                    setStep(3);
                }}
                className={`flex min-h-[44px] items-center justify-center rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                  active
                    ? "border-[#0B192C] bg-[#0B192C] text-white"
                    : completed
                    ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                    : "border-slate-200 bg-slate-50 text-slate-500"
                }`}
              >
                {s.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stepper Form Body */}
      <form
        onSubmit={handleFinalSubmit}
        className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Step 1 — Drive Details (Fields 1–3)
            </h2>

            <div>
              <label
                htmlFor="exp-company"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                1. Company Name
              </label>
              <select
                id="exp-company"
                value={selectedOption}
                onChange={(e) => setSelectedOption(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#0B192C] focus:outline-none"
              >
                {drives.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
                <option value="__custom__">+ Add a new company drive</option>
              </select>

              {isCustom && (
                <input
                  type="text"
                  required
                  value={customCompanyName}
                  onChange={(e) => setCustomCompanyName(e.target.value)}
                  placeholder="Enter company name (e.g., Deloitte USI)"
                  className="mt-2 min-h-[44px] w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-[#0B192C] focus:outline-none"
                />
              )}
            </div>

            <div>
              <label
                htmlFor="exp-role"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                2. Role / Track
              </label>
              <input
                id="exp-role"
                type="text"
                required
                value={roleTrack}
                onChange={(e) => setRoleTrack(e.target.value)}
                placeholder="e.g., B.Tech CSE — Digital Track"
                className="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-[#0B192C] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="exp-branch"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                3. Branch &amp; Batch (LPU ID Verified)
              </label>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <input
                  id="exp-branch"
                  type="text"
                  required
                  value={branchBatch}
                  onChange={(e) => setBranchBatch(e.target.value)}
                  className="min-h-[44px] flex-1 rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-[#0B192C] focus:outline-none"
                />
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  LPU ID {persona.lpuId}
                </span>
              </div>
            </div>

            <div className="flex justify-end pt-3">
              <button
                type="button"
                disabled={!canAdvanceStep1}
                onClick={() => setStep(2)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B192C] px-5 text-sm font-semibold text-white transition hover:bg-[#132946] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span>Next: Round Format</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Step 2 — Round-by-Round Format (Fields 4–6)
            </h2>

            <div>
              <label
                htmlFor="exp-r1"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                4. Round 1 — OA Format &amp; Topics
              </label>
              <textarea
                id="exp-r1"
                rows={2}
                required
                value={round1Format}
                onChange={(e) => setRound1Format(e.target.value)}
                placeholder="e.g., 2 coding Qs (Sliding Window & Strings) + 1 SQL JOIN query in 60 mins."
                className="w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B192C] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="exp-r2"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                5. Round 2 — Technical Focus
              </label>
              <textarea
                id="exp-r2"
                rows={2}
                required
                value={round2Tech}
                onChange={(e) => setRound2Tech(e.target.value)}
                placeholder="e.g., DBMS normalization, REST API project walkthrough, OOPs polymorphism."
                className="w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B192C] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="exp-r3"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                6. Round 3 — HR Focus
              </label>
              <textarea
                id="exp-r3"
                rows={2}
                required
                value={round3Hr}
                onChange={(e) => setRound3Hr(e.target.value)}
                placeholder="e.g., Résumé-based questions, teamwork scenario, relocation flexibility."
                className="w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B192C] focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between pt-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back</span>
              </button>
              <button
                type="button"
                disabled={!canAdvanceStep2}
                onClick={() => setStep(3)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B192C] px-5 text-sm font-semibold text-white transition hover:bg-[#132946] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span>Next: Privacy &amp; Verify</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Step 3 — Privacy &amp; Verification (Field 7)
            </h2>

            <div>
              <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="exp-cgpa"
                  className="text-xs font-semibold text-slate-700"
                >
                  7. CGPA Reality (Optional)
                </label>
                <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                  Skippable — never compulsory
                </span>
              </div>
              <input
                id="exp-cgpa"
                type="text"
                value={cgpaReality}
                onChange={(e) => setCgpaReality(e.target.value)}
                placeholder="Optional: e.g., 7.1 CGPA (shortlisted in LPU slot 1)"
                className="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B192C] focus:outline-none"
              />
              <p className="mt-1 text-[11px] text-slate-500">
                Shown only as part of aggregated, neutral LPU shortlisting
                ranges.
              </p>
            </div>

            {/* Post Anonymously Toggle */}
            <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-start gap-3">
                <Lock
                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-700"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Post Anonymously
                  </p>
                  <p className="text-xs text-slate-600">
                    Hides your name from students while retaining your{" "}
                    <span className="font-semibold text-emerald-800">
                      Verified LPU &apos;25 Alumni
                    </span>{" "}
                    badge.
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={postAnonymously}
                onClick={() => setPostAnonymously((prev) => !prev)}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                  postAnonymously ? "bg-[#0B192C]" : "bg-slate-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    postAnonymously ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B192C] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#132946]"
              >
                <Sparkles className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                <span>Submit for T&amp;P / Peer Verification</span>
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
