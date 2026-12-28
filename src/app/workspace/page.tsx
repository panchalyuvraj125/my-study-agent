import React, { Suspense } from "react";
import type { Metadata } from "next";
import { StudyAgentApp } from "@/components/pwa/StudyAgentApp";

export const metadata: Metadata = {
  title: "My Study Agent — Sem 4 Offline Workspace",
  description:
    "Installable, offline-first personal study companion for BTech CSE (AIML) Sem 4.",
};

export default function WorkspacePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#09090B] p-8 text-center text-sm text-zinc-400">
          Loading My Study Agent...
        </div>
      }
    >
      <StudyAgentApp />
    </Suspense>
  );
}
