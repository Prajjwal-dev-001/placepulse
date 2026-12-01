"use client";

import React from "react";
import {
  Home,
  Building2,
  CheckSquare,
  MessageSquareText,
  FilePlus2,
  UserCircle2,
  ShieldCheck,
  GraduationCap,
  Award,
} from "lucide-react";
import { PERSONAS, PersonaRole, TabId } from "./mockData";

interface NavbarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  activePersona: PersonaRole;
  onSwitchPersona: (role: PersonaRole) => void;
  unansweredCount: number;
}

const NAV_ITEMS: { id: TabId; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "home", label: "Home", shortLabel: "Home", icon: Home },
  { id: "vault", label: "Company Vault", shortLabel: "Vault", icon: Building2 },
  { id: "checklist", label: "Prep Checklists", shortLabel: "Prep", icon: CheckSquare },
  { id: "ama", label: "Senior AMA", shortLabel: "AMA", icon: MessageSquareText },
  { id: "share", label: "Share Experience", shortLabel: "Share", icon: FilePlus2 },
  { id: "profile", label: "Profile", shortLabel: "Profile", icon: UserCircle2 },
];

export function Navbar({
  activeTab,
  onSelectTab,
  activePersona,
  onSwitchPersona,
  unansweredCount,
}: NavbarProps) {
  const persona = PERSONAS[activePersona];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0B192C] text-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Brand + Demo Persona Switcher */}
        <div className="flex min-h-[64px] flex-wrap items-center justify-between gap-3 py-2.5">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onSelectTab("home")}
            className="flex min-h-[44px] items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-lg pr-2"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-bold tracking-tight text-white">
                  PlacePulse
                </span>
                <span className="hidden rounded border border-slate-700 bg-slate-800/90 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300 sm:inline-block">
                  LPU Campus
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-300">
                Beyond the Rumour Mill
              </p>
            </div>
          </button>

          {/* Demo Mode Role Switcher Pill */}
          <div className="flex items-center gap-2.5">
            <span className="hidden text-[11px] font-medium uppercase tracking-wider text-slate-400 lg:inline">
              Demo Mode
            </span>
            <div
              role="group"
              aria-label="Demo persona switcher"
              className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900/80 p-1"
            >
              <button
                type="button"
                onClick={() => onSwitchPersona("student")}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                  activePersona === "student"
                    ? "bg-white text-[#0B192C] shadow-sm"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Student:</span>
                <span>Ananya</span>
              </button>
              <button
                type="button"
                onClick={() => onSwitchPersona("senior")}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                  activePersona === "senior"
                    ? "bg-emerald-400 text-[#0B192C] shadow-sm"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Senior:</span>
                <span>Rohan</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onSelectTab("profile")}
              title={`${persona.name} — ${persona.yearAndBranch}`}
              className="hidden min-h-[44px] items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-800/50 px-2.5 py-1.5 text-left transition hover:border-slate-500 md:inline-flex"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-700 text-xs font-bold text-white">
                {persona.initials}
              </span>
              <div className="leading-tight">
                <p className="text-xs font-semibold text-white">{persona.name}</p>
                <p className="text-[11px] text-slate-300">
                  {activePersona === "student"
                    ? `CGPA ${persona.cgpa} • ${persona.lpuId}`
                    : "CSE '25 • Placed"}
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Navigation Tabs Row (Desktop & Tablet) */}
        <nav
          aria-label="Primary navigation"
          className="-mb-px hidden items-center gap-1 overflow-x-auto no-scrollbar md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative inline-flex min-h-[44px] shrink-0 items-center gap-2 border-b-2 px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-emerald-400 text-white"
                    : "border-transparent text-slate-300 hover:border-slate-600 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
                {item.id === "ama" && unansweredCount > 0 && (
                  <span className="ml-0.5 inline-flex items-center justify-center rounded-full bg-amber-400/20 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300">
                    {unansweredCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile Navigation Strip (44px+ tap targets) */}
      <nav
        aria-label="Mobile navigation"
        className="flex items-center justify-between border-t border-slate-800 bg-[#0B192C] px-1 md:hidden overflow-x-auto no-scrollbar"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative flex min-h-[48px] min-w-[60px] flex-1 flex-col items-center justify-center gap-0.5 px-1.5 py-1.5 text-[11px] font-medium transition-colors ${
                isActive
                  ? "bg-slate-800/80 text-emerald-300"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{item.shortLabel}</span>
              {item.id === "ama" && unansweredCount > 0 && (
                <span className="absolute right-2 top-1.5 h-2 w-2 rounded-full bg-amber-400" />
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
