"use client";

import React from "react";
import { ShieldCheck, Clock, AlertTriangle } from "lucide-react";
import { VerificationStatus } from "./mockData";

interface StatusBadgeProps {
  status: VerificationStatus;
  label?: string;
  size?: "sm" | "md";
}

export function StatusBadge({
  status,
  label,
  size = "sm",
}: StatusBadgeProps) {
  const paddingClass =
    size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-xs";

  if (status === "VERIFIED") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-100 font-semibold tracking-wide text-emerald-800 ${paddingClass}`}
      >
        <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{label ?? "VERIFIED"}</span>
      </span>
    );
  }

  if (status === "PARTIAL") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-100 font-semibold tracking-wide text-amber-800 ${paddingClass}`}
      >
        <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{label ?? "PARTIAL / PENDING"}</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-rose-300 bg-rose-100 font-semibold tracking-wide text-rose-800 ${paddingClass}`}
    >
      <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label ?? "UNVERIFIED / RUMOUR"}</span>
    </span>
  );
}
