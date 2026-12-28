"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Code2,
  BarChart3,
  Settings,
  Sparkles,
  Moon,
  Target,
  WifiOff,
} from "lucide-react";
import { DEFAULT_PROFILE } from "@/lib/data/schedule";
import { EASE_OUT_EXPO, VIEWPORT_ONCE, staggerContainer, cardRevealVariant, reducedMotionVariant } from "@/lib/motion";

const QUICK_MODULES = [
  {
    title: "Today & Carryover",
    desc: "Now & Next task, date-locked ticks, Bad-Day Minimum, and missed-task slots.",
    icon: CalendarCheck,
    accent: "text-indigo-400",
  },
  {
    title: "Learn (10 Subjects)",
    desc: "Original notes, formulas, worked examples, Hindi video links, and 10-Q quizzes.",
    icon: BookOpen,
    accent: "text-violet-400",
  },
  {
    title: "16-Week Python DSA",
    desc: "Step-by-step lessons, progressive hints, Python code, and 3-day revision.",
    icon: Code2,
    accent: "text-emerald-400",
  },
  {
    title: "Progress, Exams & .ics",
    desc: "Streaks, weekly chart, gym/reading habits, exam countdowns, and calendar export.",
    icon: BarChart3,
    accent: "text-amber-400",
  },
];

export default function PersonalHomePage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative min-h-screen bg-[#09090B] text-white selection:bg-indigo-500/30">
      {/* Subtle radial indigo glow + dot-grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-dot-grid opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[520px] bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(99,102,241,0.22),transparent)]"
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col justify-between px-4 py-8 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <header className="flex items-center justify-between border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/25">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <p className="text-base font-bold tracking-tight text-white">
                {DEFAULT_PROFILE.name}
              </p>
              <p className="text-xs text-zinc-400">
                {DEFAULT_PROFILE.program} · {DEFAULT_PROFILE.semester} · Batch{" "}
                {DEFAULT_PROFILE.batch}
              </p>
            </div>
          </div>

          <Link
            href="/workspace"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:brightness-110"
          >
            Open Workspace
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </header>

        {/* Personal Hero */}
        <main className="my-12 space-y-10">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="space-y-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-300">
              <span>✦ Personal Offline Study System · Start {DEFAULT_PROFILE.startDate}</span>
            </div>

            <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
              One calm workspace for{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">
                Sem 4, 9.0 SGPA &amp; Python DSA.
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-zinc-400">
              Built solely for your daily routine — 5:30 AM wake-up, 1-hour
              train commute recall &amp; reading, AM2 classes, evening gym, and
              10:30 PM sleep. Zero API keys, zero login, 100% offline.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/workspace"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-indigo-500/25 transition-all hover:brightness-110"
              >
                Launch My Study Agent
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <Target className="h-3.5 w-3.5 text-emerald-400" />
                  Target {DEFAULT_PROFILE.targetSgpa} SGPA
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Moon className="h-3.5 w-3.5 text-violet-400" />
                  Sleep {DEFAULT_PROFILE.sleepTime}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <WifiOff className="h-3.5 w-3.5 text-indigo-400" />
                  Offline PWA
                </span>
              </div>
            </div>
          </motion.div>

          {/* Quick Module Cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid gap-4 sm:grid-cols-2"
          >
            {QUICK_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <motion.div
                  key={mod.title}
                  variants={shouldReduceMotion ? reducedMotionVariant : cardRevealVariant}
                >
                  <Link
                    href="/workspace"
                    className="group block h-full rounded-2xl border border-white/10 bg-[#111113] p-5 transition-colors hover:border-indigo-500/40"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className={`h-5 w-5 ${mod.accent}`} />
                      <ArrowRight className="h-4 w-4 text-zinc-600 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-300" />
                    </div>
                    <h2 className="mt-3 text-base font-bold text-white">
                      {mod.title}
                    </h2>
                    <p className="mt-1.5 text-sm text-zinc-400">{mod.desc}</p>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </main>

        {/* Minimal Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-zinc-500">
          <span>
            My Study Agent · {DEFAULT_PROFILE.timezone} · Single-User Offline PWA
          </span>
          <Link
            href="/workspace"
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white"
          >
            <Settings className="h-3.5 w-3.5" />
            Manage Syllabus, Exams &amp; .ics Backup
          </Link>
        </footer>
      </div>
    </div>
  );
}
