"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  Circle,
  Focus,
  RotateCw,
  ArrowUpRight,
} from "lucide-react";
import { SPRING_FLIP } from "@/lib/motion";

const WORKSPACE_SUBJECTS = [
  {
    id: "os",
    name: "Operating Systems",
    tasks: [
      { id: "w1", text: "Unit 2: Solve 3 SRTF & RR Gantt charts" },
      { id: "w2", text: "Unit 3: Trace Banker's Safety Algorithm" },
    ],
    cardFront: "What is the formula for Turnaround Time (TAT)?",
    cardBack: "TAT = Completion Time (CT) − Arrival Time (AT). Waiting Time = TAT − Burst Time.",
  },
  {
    id: "da",
    name: "Data Analytics",
    tasks: [
      { id: "w3", text: "Unit 3: Practice Box-Cox & Logit transforms" },
      { id: "w4", text: "Unit 4: Compare Z-test vs 1-sample t-test" },
    ],
    cardFront: "When is Box-Cox lambda = 0 equivalent to?",
    cardBack: "Natural logarithm ln(y). Requires strictly positive data (y > 0).",
  },
  {
    id: "dsa",
    name: "DSA (Python)",
    tasks: [
      { id: "w5", text: "Week 4: Implement Kadane's Max Subarray in Python" },
      { id: "w6", text: "Revise problems solved 3 days ago" },
    ],
    cardFront: "What is the time & space complexity of Kadane's Algorithm?",
    cardBack: "O(n) time in a single pass and O(1) extra space.",
  },
];

export function StudyAgentWorkspace() {
  const [selectedId, setSelectedId] = useState("os");
  const [doneIds, setDoneIds] = useState<Record<string, boolean>>({ w1: true });
  const [flipped, setFlipped] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const current =
    WORKSPACE_SUBJECTS.find((s) => s.id === selectedId) ?? WORKSPACE_SUBJECTS[0];

  const toggleTask = (id: string) => {
    setDoneIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="workspace" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
              Interactive Workspace Preview
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Try the flow before opening the full PWA.
            </h2>
          </div>
          <Link
            href="/workspace"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/15"
          >
            Open Full Offline App
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 rounded-2xl border border-white/10 bg-[#111113] p-5 sm:p-7 lg:grid-cols-12">
          {/* Left Panel: Subject Switcher & Tasks */}
          <div
            className={`space-y-5 transition-opacity ${
              focusMode ? "opacity-45" : "opacity-100"
            } lg:col-span-6`}
          >
            <div className="flex flex-wrap gap-2">
              {WORKSPACE_SUBJECTS.map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(sub.id);
                    setFlipped(false);
                  }}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                    selectedId === sub.id
                      ? "bg-indigo-500 text-white"
                      : "border border-white/10 bg-[#09090B] text-zinc-400 hover:text-white"
                  }`}
                >
                  {sub.name}
                </button>
              ))}
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Action Checklist
              </p>
              {current.tasks.map((t) => {
                const done = !!doneIds[t.id];
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggleTask(t.id)}
                    className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-[#09090B] px-4 py-3 text-left hover:border-white/25"
                  >
                    {done ? (
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-400" />
                    ) : (
                      <Circle className="h-4.5 w-4.5 shrink-0 text-zinc-500" />
                    )}
                    <span
                      className={`text-sm ${
                        done ? "text-zinc-500 line-through" : "text-zinc-100"
                      }`}
                    >
                      {t.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Flashcard + Focus Mode */}
          <div className="flex flex-col justify-between space-y-4 lg:col-span-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Active Recall Card
              </span>
              <button
                type="button"
                onClick={() => setFocusMode((f) => !f)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  focusMode
                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                    : "border-white/10 bg-[#09090B] text-zinc-300 hover:text-white"
                }`}
              >
                <Focus className="h-3.5 w-3.5" />
                {focusMode ? "Focus Mode: ON" : "Toggle Focus Mode"}
              </button>
            </div>

            <div
              onClick={() => setFlipped((f) => !f)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
              className="cursor-pointer [perspective:1000px]"
            >
              <motion.div
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={shouldReduceMotion ? { duration: 0.1 } : SPRING_FLIP}
                style={{ transformStyle: "preserve-3d" }}
                className="relative h-48 w-full"
              >
                <div
                  style={{ backfaceVisibility: "hidden" }}
                  className="absolute inset-0 flex flex-col justify-between rounded-xl border border-white/10 bg-[#09090B] p-5"
                >
                  <span className="text-xs font-semibold text-indigo-400">
                    {current.name}
                  </span>
                  <p className="text-base font-semibold text-white">
                    {current.cardFront}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
                    <RotateCw className="h-3 w-3" /> Tap to flip
                  </span>
                </div>

                <div
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                  className="absolute inset-0 flex flex-col justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5"
                >
                  <span className="text-xs font-semibold text-emerald-400">
                    Verified Answer
                  </span>
                  <p className="text-sm leading-relaxed text-zinc-100">
                    {current.cardBack}
                  </p>
                  <span className="text-xs text-emerald-300">
                    Tap to flip back
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
