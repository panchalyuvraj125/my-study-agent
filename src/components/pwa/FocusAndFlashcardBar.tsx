"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  Timer,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Layers,
} from "lucide-react";
import { SPRING_FLIP } from "@/lib/motion";

const COMMUTE_CARDS = [
  {
    subject: "OS · Unit 2",
    q: "What is the formula for Turnaround Time (TAT) and Waiting Time (WT)?",
    a: "TAT = Completion Time − Arrival Time. WT = TAT − Burst Time.",
  },
  {
    subject: "OS · Unit 3",
    q: "Name the 4 Coffman conditions for Deadlock.",
    a: "1. Mutual Exclusion · 2. Hold & Wait · 3. No Preemption · 4. Circular Wait.",
  },
  {
    subject: "Data Analytics · Unit 3",
    q: "What does Box-Cox reduce to when λ = 0, and what is its input rule?",
    a: "Natural log ln(y). All input values must be strictly positive (y > 0).",
  },
  {
    subject: "PNS · Unit 3",
    q: "Mean and Variance of Poisson(λ) and Binomial(n, p)?",
    a: "Poisson: Mean = λ, Var = λ. Binomial: Mean = np, Var = np(1 − p).",
  },
  {
    subject: "DAA · Complexity",
    q: "Master Theorem result for Merge Sort T(n) = 2T(n/2) + n?",
    a: "Case 2 applies (f(n) = Θ(n^(log₂ 2))), so T(n) = Θ(n log n).",
  },
  {
    subject: "Constitution · Art 32",
    q: "Which writ releases a person unlawfully detained?",
    a: "Habeas Corpus ('to have the body of').",
  },
];

export function FocusAndFlashcardBar({ isLight }: { isLight: boolean }) {
  const shouldReduceMotion = useReducedMotion();
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const card = COMMUTE_CARDS[cardIdx];

  const cardBg = isLight
    ? "bg-white border-zinc-200 text-zinc-900"
    : "bg-[#111113] border-white/10 text-white";
  const innerBg = isLight
    ? "bg-zinc-50 border-zinc-200"
    : "bg-[#09090B] border-white/10";
  const subText = isLight ? "text-zinc-600" : "text-zinc-400";

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {/* Pomodoro Focus Timer */}
      <div className={`flex flex-col justify-between rounded-2xl border p-5 lg:col-span-5 ${cardBg}`}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-400">
            <Timer className="h-4 w-4" /> Focus Pomodoro
          </span>
          <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-400">
            25 min block
          </span>
        </div>

        <div className="my-4 flex items-center justify-between rounded-xl border p-4 border-white/10 bg-[#09090B]/40">
          <span className="font-mono text-4xl font-bold tracking-tight">
            {mins}:{secs}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              aria-label={running ? "Pause Pomodoro" : "Start Pomodoro"}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-400"
            >
              {running ? (
                <>
                  <Pause className="h-3.5 w-3.5" /> Pause
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" /> Start
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(25 * 60);
              }}
              aria-label="Reset Pomodoro"
              className={`rounded-xl border p-2 ${
                isLight
                  ? "border-zinc-300 text-zinc-700 hover:bg-zinc-100"
                  : "border-white/10 text-zinc-300 hover:bg-white/5"
              }`}
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className={`text-xs ${subText}`}>
          Use for DAA, PNS, OS, or Python DSA deep-work blocks.
        </p>
      </div>

      {/* Interactive 3D Train-Recall Flashcard */}
      <div className={`rounded-2xl border p-5 lg:col-span-7 ${cardBg}`}>
        <div className="flex items-center justify-between pb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-violet-400">
            <Layers className="h-4 w-4" /> Train Recall Flashcard ({cardIdx + 1}/{COMMUTE_CARDS.length})
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i - 1 + COMMUTE_CARDS.length) % COMMUTE_CARDS.length);
              }}
              aria-label="Previous flashcard"
              className={`rounded-lg border p-1.5 ${
                isLight ? "border-zinc-200 hover:bg-zinc-100" : "border-white/10 hover:bg-white/5"
              }`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i + 1) % COMMUTE_CARDS.length);
              }}
              aria-label="Next flashcard"
              className={`rounded-lg border p-1.5 ${
                isLight ? "border-zinc-200 hover:bg-zinc-100" : "border-white/10 hover:bg-white/5"
              }`}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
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
            className="relative h-36 w-full"
          >
            {/* Front */}
            <div
              style={{ backfaceVisibility: "hidden" }}
              className={`absolute inset-0 flex flex-col justify-between rounded-xl border p-4 ${innerBg}`}
            >
              <span className="text-[11px] font-semibold text-violet-400">
                {card.subject}
              </span>
              <p className="text-sm font-semibold sm:text-base">{card.q}</p>
              <span className={`inline-flex items-center gap-1 text-xs ${subText}`}>
                <RotateCw className="h-3 w-3" /> Tap to flip
              </span>
            </div>

            {/* Back */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
              className="absolute inset-0 flex flex-col justify-between rounded-xl border border-emerald-500/40 bg-emerald-500/15 p-4"
            >
              <span className="text-[11px] font-semibold text-emerald-400">
                Answer
              </span>
              <p className="text-sm leading-relaxed">{card.a}</p>
              <span className="text-xs text-emerald-300">Tap to flip back</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
