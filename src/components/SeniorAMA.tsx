"use client";

import React, { useMemo, useState } from "react";
import {
  MessageSquareText,
  ThumbsUp,
  Send,
  Lock,
  ShieldCheck,
  Award,
  CheckCircle2,
} from "lucide-react";
import {
  AMAQuestion,
  AMATopic,
  CompanyDrive,
  PERSONAS,
  PersonaRole,
  VERIFIED_SENIORS,
} from "./mockData";
import { StatusBadge } from "./StatusBadge";

interface SeniorAMAProps {
  activePersona: PersonaRole;
  drives: CompanyDrive[];
  questions: AMAQuestion[];
  onPostQuestion: (payload: {
    companyId: string;
    companyName: string;
    topic: AMATopic;
    question: string;
    isAnonymous: boolean;
  }) => void;
  onToggleHelpful: (questionId: string) => void;
  onAnswerQuestion: (questionId: string, answerText: string) => void;
}

const TOPIC_FILTERS: ("All Topics" | AMATopic)[] = [
  "All Topics",
  "OA & Coding",
  "SQL & DBMS",
  "Technical Round",
  "HR & CGPA",
];

export function SeniorAMA({
  activePersona,
  drives,
  questions,
  onPostQuestion,
  onToggleHelpful,
  onAnswerQuestion,
}: SeniorAMAProps) {
  const persona = PERSONAS[activePersona];
  const [selectedTopic, setSelectedTopic] = useState<"All Topics" | AMATopic>(
    "All Topics"
  );

  // Ask a Question form state
  const [companyId, setCompanyId] = useState(drives[0]?.id ?? "tcs-digital");
  const [topic, setTopic] = useState<AMATopic>("OA & Coding");
  const [questionText, setQuestionText] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [postedNotice, setPostedNotice] = useState(false);

  // Senior answer draft state keyed by question id
  const [answerDrafts, setAnswerDrafts] = useState<Record<string, string>>({});

  const filteredQuestions = useMemo(() => {
    if (selectedTopic === "All Topics") return questions;
    return questions.filter((q) => q.topic === selectedTopic);
  }, [questions, selectedTopic]);

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;
    const company = drives.find((d) => d.id === companyId) ?? drives[0];
    onPostQuestion({
      companyId: company.id,
      companyName: company.name,
      topic,
      question: questionText.trim(),
      isAnonymous,
    });
    setQuestionText("");
    setPostedNotice(true);
    setTimeout(() => setPostedNotice(false), 3000);
  };

  const handleSeniorAnswerSubmit = (e: React.FormEvent, questionId: string) => {
    e.preventDefault();
    const draft = (answerDrafts[questionId] ?? "").trim();
    if (!draft) return;
    onAnswerQuestion(questionId, draft);
    setAnswerDrafts((prev) => ({ ...prev, [questionId]: "" }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <MessageSquareText
                className="h-4 w-4 text-[#0B192C]"
                aria-hidden="true"
              />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Public LPU Senior Knowledge Base
              </span>
            </div>
            <h1 className="mt-1 font-display text-2xl font-bold text-slate-900">
              Ask once, answered publicly — zero repetitive DMs.
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Verified LPU &apos;25 placed seniors answer drive-specific doubts
              openly so every student gets equal clarity.
            </p>
          </div>

          {activePersona === "senior" && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-900">
              Signed in as {persona.name} • Senior reply boxes unlocked below
            </div>
          )}
        </div>

        {/* Verified LPU Seniors Strip */}
        <div className="mt-5 border-t border-slate-100 pt-4">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
            Verified LPU Seniors Contributing This Week
          </p>
          <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
            {VERIFIED_SENIORS.map((senior) => (
              <div
                key={senior.id}
                className="flex min-w-[230px] shrink-0 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B192C] font-display text-xs font-bold text-white">
                  {senior.initials}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-sm font-bold text-slate-900">
                      {senior.name}
                    </p>
                    <ShieldCheck
                      className="h-3.5 w-3.5 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="truncate text-xs font-medium text-slate-700">
                    {senior.companyAndBatch}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {senior.branch} • Cleared {senior.drivesCleared} drives
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid: Ask Box + Feed */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Interactive "Ask a Question" Box */}
        <aside className="lg:col-span-4">
          <form
            onSubmit={handleAskSubmit}
            className="sticky top-24 space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">
                Ask a Question
              </h2>
              <p className="mt-0.5 text-xs text-slate-600">
                No cold DMs needed. Verified seniors reply here publicly.
              </p>
            </div>

            <div>
              <label
                htmlFor="ama-company"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Company Drive
              </label>
              <select
                id="ama-company"
                value={companyId}
                onChange={(e) => setCompanyId(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#0B192C] focus:outline-none"
              >
                {drives.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="ama-topic"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Topic Tag
              </label>
              <select
                id="ama-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value as AMATopic)}
                className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#0B192C] focus:outline-none"
              >
                <option value="OA & Coding">OA &amp; Coding</option>
                <option value="SQL & DBMS">SQL &amp; DBMS</option>
                <option value="Technical Round">Technical Round</option>
                <option value="HR & CGPA">HR &amp; CGPA</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="ama-question-text"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Your Question
              </label>
              <textarea
                id="ama-question-text"
                rows={4}
                required
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                placeholder="Ask about OA question difficulty, SQL topics, or interview format..."
                className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B192C] focus:outline-none focus:ring-2 focus:ring-[#0B192C]/15"
              />
            </div>

            {/* Ask Anonymously Toggle (ON by default) */}
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-slate-600" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-800">
                    Ask Anonymously
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Hides your name from peers
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={isAnonymous}
                onClick={() => setIsAnonymous((prev) => !prev)}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                  isAnonymous ? "bg-[#0B192C]" : "bg-slate-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isAnonymous ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B192C] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#132946]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Post Question</span>
            </button>

            {postedNotice && (
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Question posted to public Senior AMA feed.
              </p>
            )}
          </form>
        </aside>

        {/* Public Q&A Feed */}
        <div className="space-y-4 lg:col-span-8">
          {/* Topic Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
            {TOPIC_FILTERS.map((t) => {
              const active = selectedTopic === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSelectedTopic(t)}
                  className={`min-h-[44px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#0B192C] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>

          {/* Question Cards */}
          {filteredQuestions.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#0B192C] px-2.5 py-0.5 text-xs font-semibold text-white">
                    {item.companyName}
                  </span>
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                    {item.topic}
                  </span>
                </div>
                <span className="text-xs text-slate-500">
                  Asked by{" "}
                  <span className="font-medium text-slate-700">
                    {item.askedBy}
                  </span>{" "}
                  • {item.askedAt}
                </span>
              </div>

              <h3 className="mt-3 font-display text-base font-bold text-slate-900">
                {item.question}
              </h3>

              {/* Answer Card or Pending State */}
              {item.answer ? (
                <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <StatusBadge
                      status="VERIFIED"
                      label="VERIFIED SENIOR ANSWER"
                    />
                    <span className="text-xs text-slate-500">
                      {item.answer.answeredAt}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-800">
                    {item.answer.text}
                  </p>
                  <p className="mt-2.5 text-xs font-semibold text-slate-700">
                    — {item.answer.seniorName} ({item.answer.seniorMeta})
                  </p>
                </div>
              ) : (
                <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/60 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <StatusBadge
                      status="PARTIAL"
                      label="AWAITING VERIFIED SENIOR ANSWER"
                    />
                  </div>

                  {activePersona === "senior" ? (
                    <form
                      onSubmit={(e) => handleSeniorAnswerSubmit(e, item.id)}
                      className="mt-3 space-y-2.5"
                    >
                      <label
                        htmlFor={`reply-${item.id}`}
                        className="flex items-center gap-1.5 text-xs font-semibold text-slate-800"
                      >
                        <Award
                          className="h-3.5 w-3.5 text-emerald-700"
                          aria-hidden="true"
                        />
                        <span>Answer as Verified Senior ({persona.name})</span>
                      </label>
                      <textarea
                        id={`reply-${item.id}`}
                        rows={3}
                        required
                        value={answerDrafts[item.id] ?? ""}
                        onChange={(e) =>
                          setAnswerDrafts((prev) => ({
                            ...prev,
                            [item.id]: e.target.value,
                          }))
                        }
                        placeholder="Share factual, drive-specific advice for juniors..."
                        className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm text-slate-900 focus:border-[#0B192C] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#0B192C] px-4 text-xs font-semibold text-white hover:bg-[#132946]"
                      >
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Publish Verified Answer</span>
                      </button>
                    </form>
                  ) : (
                    <p className="mt-2 text-xs text-slate-600">
                      Tip: Switch to{" "}
                      <span className="font-semibold text-slate-800">
                        Senior: Rohan
                      </span>{" "}
                      in the top bar to publish an official answer to this
                      question.
                    </p>
                  )}
                </div>
              )}

              {/* Upvote / Helpful Footer */}
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => onToggleHelpful(item.id)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-3.5 text-xs font-semibold transition ${
                    item.upvotedByMe
                      ? "border-[#0B192C] bg-[#0B192C] text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Helpful ({item.helpfulCount})</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
