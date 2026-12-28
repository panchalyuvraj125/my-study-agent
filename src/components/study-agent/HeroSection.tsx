"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Timer,
  BookOpen,
} from "lucide-react";
import { EASE_OUT_EXPO } from "@/lib/motion";

const PREVIEW_SUBJECTS = [
  {
    id: "os",
    label: "OS",
    topic: "Paging & TLB Effective Access Time",
    explanation:
      "With an 80% TLB hit ratio (20 ns lookup) and 100 ns RAM, EAT = 0.8(120) + 0.2(220) = 140 ns.",
  },
  {
    id: "daa",
    label: "DAA",
    topic: "Master Theorem — Merge Sort",
    explanation:
      "T(n) = 2T(n/2) + n matches Case 2 where f(n) = Θ(n^(log₂ 2)), yielding Θ(n log n).",
  },
  {
    id: "pns",
    label: "PNS",
    topic: "Bayes' Theorem Update",
    explanation:
      "Multiply prior P(A) by likelihood P(B|A), then normalize over total probability P(B).",
  },
] as const;

const INITIAL_CHECKLIST = [
  { id: "c1", text: "Train Recall: OS Unit 2 Scheduling", done: true },
  { id: "c2", text: "DAA Practice: Recurrence Trees", done: false },
  { id: "c3", text: "Python DSA: Kadane's Algorithm", done: false },
];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeSubject, setActiveSubject] = useState<string>("os");
  const [checklist, setChecklist] = useState(INITIAL_CHECKLIST);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const currentSub =
    PREVIEW_SUBJECTS.find((s) => s.id === activeSubject) ?? PREVIEW_SUBJECTS[0];

  const toggleCheck = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Copy */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-300">
            <span>✦ Autonomous Study Companion</span>
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Stop cramming.{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">
              Let your Study Agent
            </span>{" "}
            plan, quiz, and guide you.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Built for your BTech CSE (AIML) Sem 4 schedule — offline-first, zero
            API keys, zero login. Turn your timetable, commute, gym, 8-subject
            syllabus, and 16-week Python DSA roadmap into a calm daily system.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/workspace"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-indigo-500/25 transition-all hover:brightness-110"
            >
              Open My Study Agent PWA
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#workspace"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#111113] px-5 py-3.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
            >
              <BookOpen className="h-4 w-4 text-violet-400" />
              Try Interactive Preview
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Target 9.0 SGPA
            </span>
            <span>Works 100% Offline</span>
            <span>Asia/Kolkata · Sleep Protected (10:30 PM)</span>
          </div>
        </motion.div>

        {/* Right Interactive Tilted Preview Card */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 28, rotateY: -6 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, rotateY: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: EASE_OUT_EXPO }}
          className="lg:col-span-6"
        >
          <div className="relative rounded-2xl border border-white/10 bg-[#111113]/95 p-5 shadow-2xl shadow-indigo-950/40 backdrop-blur-xl sm:p-6">
            {/* Subtle top glow */}
            <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-indigo-500/20 via-transparent to-emerald-500/10 opacity-70" />

            <div className="relative space-y-5">
              {/* Top Bar + Live Timer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-indigo-400" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                    Live Focus Preview
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#09090B] px-3 py-1.5">
                  <Timer className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="font-mono text-sm font-semibold text-white">
                    {mins}:{secs}
                  </span>
                  <button
                    type="button"
                    onClick={() => setRunning((r) => !r)}
                    aria-label={running ? "Pause timer" : "Start timer"}
                    className="rounded p-1 text-zinc-300 hover:bg-white/10 hover:text-white"
                  >
                    {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRunning(false);
                      setSecondsLeft(25 * 60);
                    }}
                    aria-label="Reset timer"
                    className="rounded p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Subject Switcher */}
              <div className="flex items-center gap-2">
                {PREVIEW_SUBJECTS.map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setActiveSubject(sub.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                      activeSubject === sub.id
                        ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/25"
                        : "border border-white/10 bg-white/5 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>

              {/* Sample AI Explanation */}
              <div className="rounded-xl border border-indigo-500/25 bg-indigo-500/10 p-4">
                <p className="text-xs font-semibold text-indigo-300">
                  {currentSub.topic}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">
                  {currentSub.explanation}
                </p>
              </div>

              {/* Interactive Daily Checklist */}
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Today&apos;s Checklist
                </p>
                {checklist.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleCheck(item.id)}
                    className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-[#09090B]/70 px-3.5 py-2.5 text-left transition-colors hover:border-white/20"
                  >
                    {item.done ? (
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-400" />
                    ) : (
                      <Circle className="h-4.5 w-4.5 shrink-0 text-zinc-500" />
                    )}
                    <span
                      className={`text-sm ${
                        item.done ? "text-zinc-500 line-through" : "text-zinc-100"
                      }`}
                    >
                      {item.text}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
