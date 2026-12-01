"use client";

import React, { useEffect, useState } from "react";
import {
  AMAQuestion,
  AMATopic,
  CompanyChecklist,
  CompanyDrive,
  INITIAL_AMA_QUESTIONS,
  INITIAL_CHECKLISTS,
  INITIAL_DRIVES,
  INITIAL_INSIGHTS,
  PERSONAS,
  PersonaRole,
  TabId,
  VerifiedInsight,
} from "@/components/mockData";
import { Navbar } from "@/components/Navbar";
import { HomeDashboard } from "@/components/HomeDashboard";
import { CompanyVault } from "@/components/CompanyVault";
import { PrepChecklist } from "@/components/PrepChecklist";
import { SeniorAMA } from "@/components/SeniorAMA";
import {
  ExperienceSubmissionPayload,
  ShareExperience,
} from "@/components/ShareExperience";
import { ProfileView } from "@/components/ProfileView";

const STORAGE_KEY = "placepulse_lpu_state_v1";

interface PersistedState {
  activePersona: PersonaRole;
  drives: CompanyDrive[];
  insights: VerifiedInsight[];
  checklists: CompanyChecklist[];
  amaQuestions: AMAQuestion[];
  savedDriveIds: string[];
}

function getInitialPersistedState(): PersistedState {
  return {
    activePersona: "student",
    drives: INITIAL_DRIVES,
    insights: INITIAL_INSIGHTS,
    checklists: INITIAL_CHECKLISTS,
    amaQuestions: INITIAL_AMA_QUESTIONS,
    savedDriveIds: ["tcs-digital", "capgemini"],
  };
}

export default function PlacePulseApp() {
  const [hydrated, setHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [selectedVaultDriveId, setSelectedVaultDriveId] =
    useState<string>("tcs-digital");
  const [selectedChecklistCompanyId, setSelectedChecklistCompanyId] =
    useState<string>("tcs-digital");

  const [state, setState] = useState<PersistedState>(getInitialPersistedState);

  // Load persisted client state on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        setState((prev) => ({
          activePersona: parsed.activePersona ?? prev.activePersona,
          drives:
            Array.isArray(parsed.drives) && parsed.drives.length > 0
              ? parsed.drives
              : prev.drives,
          insights:
            Array.isArray(parsed.insights) && parsed.insights.length > 0
              ? parsed.insights
              : prev.insights,
          checklists:
            Array.isArray(parsed.checklists) && parsed.checklists.length > 0
              ? parsed.checklists
              : prev.checklists,
          amaQuestions:
            Array.isArray(parsed.amaQuestions) &&
            parsed.amaQuestions.length > 0
              ? parsed.amaQuestions
              : prev.amaQuestions,
          savedDriveIds: Array.isArray(parsed.savedDriveIds)
            ? parsed.savedDriveIds
            : prev.savedDriveIds,
        }));
      }
    } catch {
      // Fallback cleanly to pre-seeded defaults
    } finally {
      setHydrated(true);
    }
  }, []);

  // Save state to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state, hydrated]);

  const handleSwitchPersona = (role: PersonaRole) => {
    setState((prev) => ({ ...prev, activePersona: role }));
  };

  const handleToggleSaveDrive = (driveId: string) => {
    setState((prev) => {
      const exists = prev.savedDriveIds.includes(driveId);
      return {
        ...prev,
        savedDriveIds: exists
          ? prev.savedDriveIds.filter((id) => id !== driveId)
          : [...prev.savedDriveIds, driveId],
      };
    });
  };

  const handleOpenDriveInVault = (driveId: string) => {
    setSelectedVaultDriveId(driveId);
    setActiveTab("vault");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStartOrContinuePrep = (companyId: string) => {
    const hasPlan = state.checklists.some((c) => c.companyId === companyId);
    setSelectedChecklistCompanyId(
      hasPlan ? companyId : state.checklists[0].companyId
    );
    setActiveTab("checklist");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFlagInsightAsRumour = (
    insightId: string,
    companyId: string,
    rumourText: string
  ) => {
    setState((prev) => ({
      ...prev,
      insights: prev.insights.map((ins) =>
        ins.id === insightId
          ? { ...ins, flaggedCount: ins.flaggedCount + 1 }
          : ins
      ),
      drives: prev.drives.map((drive) =>
        drive.id === companyId
          ? {
              ...drive,
              rumours: [
                {
                  id: `rum-${Date.now()}`,
                  claim: rumourText,
                  status: "PENDING",
                  reality:
                    "Submitted from Insight Feed — awaiting T&P / Senior verification.",
                  reportedBy: `${PERSONAS[prev.activePersona].name} (Flagged)`,
                  checkedDate: "Just now",
                },
                ...drive.rumours,
              ],
            }
          : drive
      ),
    }));
  };

  const handleAddRumour = (driveId: string, claim: string) => {
    setState((prev) => ({
      ...prev,
      drives: prev.drives.map((d) =>
        d.id === driveId
          ? {
              ...d,
              rumours: [
                {
                  id: `rum-${Date.now()}`,
                  claim,
                  status: "PENDING",
                  reality:
                    "Pending verification by T&P Cell & placed LPU seniors.",
                  reportedBy: PERSONAS[prev.activePersona].name,
                  checkedDate: "Just now",
                },
                ...d.rumours,
              ],
            }
          : d
      ),
    }));
  };

  const handleResolveRumour = (
    driveId: string,
    rumourId: string,
    status: "DEBUNKED" | "CONFIRMED",
    reality: string
  ) => {
    setState((prev) => ({
      ...prev,
      drives: prev.drives.map((d) =>
        d.id === driveId
          ? {
              ...d,
              rumours: d.rumours.map((r) =>
                r.id === rumourId
                  ? {
                      ...r,
                      status,
                      reality,
                      checkedDate: `Checked by ${
                        PERSONAS[prev.activePersona].name
                      }`,
                    }
                  : r
              ),
            }
          : d
      ),
    }));
  };

  const handleToggleTask = (
    companyId: string,
    phaseId: string,
    taskId: string
  ) => {
    setState((prev) => ({
      ...prev,
      checklists: prev.checklists.map((plan) =>
        plan.companyId === companyId
          ? {
              ...plan,
              phases: plan.phases.map((phase) =>
                phase.id === phaseId
                  ? {
                      ...phase,
                      tasks: phase.tasks.map((task) =>
                        task.id === taskId
                          ? { ...task, completed: !task.completed }
                          : task
                      ),
                    }
                  : phase
              ),
            }
          : plan
      ),
    }));
  };

  const handlePostQuestion = (payload: {
    companyId: string;
    companyName: string;
    topic: AMATopic;
    question: string;
    isAnonymous: boolean;
  }) => {
    setState((prev) => {
      const persona = PERSONAS[prev.activePersona];
      const newQuestion: AMAQuestion = {
        id: `ama-${Date.now()}`,
        companyId: payload.companyId,
        companyName: payload.companyName,
        topic: payload.topic,
        question: payload.question,
        askedBy: payload.isAnonymous
          ? "Anonymous LPU Student"
          : `${persona.name} (CSE)`,
        isAnonymous: payload.isAnonymous,
        askedAt: "Just now",
        helpfulCount: 1,
        upvotedByMe: true,
      };
      return {
        ...prev,
        amaQuestions: [newQuestion, ...prev.amaQuestions],
      };
    });
  };

  const handleToggleHelpful = (questionId: string) => {
    setState((prev) => ({
      ...prev,
      amaQuestions: prev.amaQuestions.map((q) => {
        if (q.id !== questionId) return q;
        const already = Boolean(q.upvotedByMe);
        return {
          ...q,
          upvotedByMe: !already,
          helpfulCount: already
            ? Math.max(0, q.helpfulCount - 1)
            : q.helpfulCount + 1,
        };
      }),
    }));
  };

  const handleAnswerQuestion = (questionId: string, answerText: string) => {
    setState((prev) => {
      const senior = PERSONAS[prev.activePersona];
      return {
        ...prev,
        amaQuestions: prev.amaQuestions.map((q) =>
          q.id === questionId
            ? {
                ...q,
                answer: {
                  text: answerText,
                  seniorName: senior.name,
                  seniorMeta: `${senior.placedAt ?? "Product '25"} • Cleared ${
                    senior.drivesCleared ?? 3
                  } Drives`,
                  answeredAt: "Just now",
                },
              }
            : q
        ),
      };
    });
  };

  const handleSubmitExperience = (
    payload: ExperienceSubmissionPayload
  ): { driveId: string; companyName: string } => {
    const persona = PERSONAS[state.activePersona];
    const verifierName = payload.postAnonymously
      ? "Verified LPU '25 Alumni"
      : persona.name;

    const targetDriveId =
      payload.existingDriveId ??
      `${payload.companyName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;

    const newInsight: VerifiedInsight = {
      id: `ins-${Date.now()}`,
      companyId: targetDriveId,
      companyName: payload.companyName,
      roundTag: "Peer Drive Log • OA + Tech",
      quote: `${payload.round1Format} Tech focus: ${payload.round2Tech}`,
      verifierName,
      verifierMeta: payload.branchBatch,
      verificationLabel: "Peer & T&P Queue",
      verifiedDate: "Just now",
      status: "VERIFIED",
      flaggedCount: 0,
      associatedRumour: payload.cgpaReality
        ? `CGPA Reality noted: ${payload.cgpaReality}`
        : undefined,
    };

    setState((prev) => {
      const existing = prev.drives.find((d) => d.id === targetDriveId);
      let updatedDrives: CompanyDrive[];

      if (existing) {
        updatedDrives = prev.drives.map((d) =>
          d.id === targetDriveId
            ? {
                ...d,
                updatedAt: "Just now",
                verifiedBy: `${d.verifiedBy} + ${verifierName}`,
                rounds: [
                  {
                    id: `r1-${Date.now()}`,
                    title: "Round 1 — Online Assessment (New Senior Log)",
                    duration: "60 mins",
                    difficulty: "Verified Log",
                    summary: payload.round1Format,
                    topics: ["OA Format", "Senior Log"],
                    formatDetails: `Submitted by ${verifierName} (${payload.branchBatch}).`,
                  },
                  ...d.rounds.slice(1),
                ],
              }
            : d
        );
      } else {
        const newDrive: CompanyDrive = {
          id: targetDriveId,
          name: payload.companyName,
          shortName: payload.companyName.slice(0, 3).toUpperCase(),
          role: payload.roleTrack,
          branchEligibility: ["CSE", "IT"],
          upcomingDate: "Recent Log • Mar 2026",
          roundSummary: "OA + Tech + HR",
          slotsOrRounds: "3 rounds",
          statedMinCgpa: 6.5,
          actualMinCgpa: 6.8,
          actualMedianCgpa: 7.4,
          actualMaxCgpa: 9.0,
          status: "PARTIAL",
          verifiedBy: `Submitted by ${verifierName} • Peer Verified`,
          updatedAt: "Just now",
          showOnHome: true,
          rounds: [
            {
              id: `nr1-${Date.now()}`,
              title: "Round 1 — Online Assessment",
              duration: "60 mins",
              difficulty: "Reported",
              summary: payload.round1Format,
              topics: ["OA"],
              formatDetails: `Role: ${payload.roleTrack}`,
            },
            {
              id: `nr2-${Date.now()}`,
              title: "Round 2 — Technical Interview",
              duration: "45 mins",
              difficulty: "Reported",
              summary: payload.round2Tech,
              topics: ["Technical"],
              formatDetails: `Branch: ${payload.branchBatch}`,
            },
            {
              id: `nr3-${Date.now()}`,
              title: "Round 3 — HR Interview",
              duration: "20 mins",
              difficulty: "Reported",
              summary: payload.round3Hr,
              topics: ["HR"],
              formatDetails: payload.cgpaReality
                ? `CGPA Note: ${payload.cgpaReality}`
                : "CGPA optional field skipped.",
            },
          ],
          rumours: [],
        };
        updatedDrives = [newDrive, ...prev.drives];
      }

      return {
        ...prev,
        drives: updatedDrives,
        insights: [newInsight, ...prev.insights],
      };
    });

    return { driveId: targetDriveId, companyName: payload.companyName };
  };

  const handleResetDemoData = () => {
    const fresh = getInitialPersistedState();
    setState(fresh);
    setSelectedVaultDriveId("tcs-digital");
    setSelectedChecklistCompanyId("tcs-digital");
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
  };

  const unansweredCount = state.amaQuestions.filter((q) => !q.answer).length;

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F6F9]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        activePersona={state.activePersona}
        onSwitchPersona={handleSwitchPersona}
        unansweredCount={unansweredCount}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        {activeTab === "home" && (
          <HomeDashboard
            activePersona={state.activePersona}
            drives={state.drives}
            insights={state.insights}
            checklists={state.checklists}
            savedDriveIds={state.savedDriveIds}
            onToggleSaveDrive={handleToggleSaveDrive}
            onOpenDriveLog={handleOpenDriveInVault}
            onContinuePrep={handleStartOrContinuePrep}
            onFlagInsightAsRumour={handleFlagInsightAsRumour}
          />
        )}

        {activeTab === "vault" && (
          <CompanyVault
            activePersona={state.activePersona}
            drives={state.drives}
            selectedDriveId={selectedVaultDriveId}
            onSelectDrive={setSelectedVaultDriveId}
            savedDriveIds={state.savedDriveIds}
            onToggleSaveDrive={handleToggleSaveDrive}
            onStartPrepPlan={handleStartOrContinuePrep}
            onAddRumour={handleAddRumour}
            onResolveRumour={handleResolveRumour}
          />
        )}

        {activeTab === "checklist" && (
          <PrepChecklist
            checklists={state.checklists}
            selectedCompanyId={selectedChecklistCompanyId}
            onSelectCompany={setSelectedChecklistCompanyId}
            onToggleTask={handleToggleTask}
          />
        )}

        {activeTab === "ama" && (
          <SeniorAMA
            activePersona={state.activePersona}
            drives={state.drives}
            questions={state.amaQuestions}
            onPostQuestion={handlePostQuestion}
            onToggleHelpful={handleToggleHelpful}
            onAnswerQuestion={handleAnswerQuestion}
          />
        )}

        {activeTab === "share" && (
          <ShareExperience
            activePersona={state.activePersona}
            drives={state.drives}
            onSubmitExperience={handleSubmitExperience}
            onGoToVault={handleOpenDriveInVault}
            onGoToHome={() => {
              setActiveTab("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}

        {activeTab === "profile" && (
          <ProfileView
            activePersona={state.activePersona}
            onSwitchPersona={handleSwitchPersona}
            drives={state.drives}
            savedDriveIds={state.savedDriveIds}
            onToggleSaveDrive={handleToggleSaveDrive}
            onOpenDriveInVault={handleOpenDriveInVault}
            checklists={state.checklists}
            onResetDemoData={handleResetDemoData}
          />
        )}
      </main>

      {/* Clean Footer with Reset Demo Data & LPU Project Attribution */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            <span className="font-semibold text-slate-700">PlacePulse</span> —
            Beyond the Rumour Mill • INT335 Design Thinking (P08) • Lovely
            Professional University
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveTab("profile")}
              className="font-semibold text-[#0B192C] hover:underline"
            >
              Project Credits
            </button>
            <button
              type="button"
              onClick={handleResetDemoData}
              className="font-semibold text-slate-600 hover:text-slate-900 hover:underline"
            >
              Reset Demo Data
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
