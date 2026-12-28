"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CalendarCheck,
  Layers,
  Radar,
  Mic,
  RotateCw,
  Play,
  Pause,
} from "lucide-react";
import {
  VIEWPORT_ONCE,
  SPRING_FLIP,
  staggerContainer,
  cardRevealVariant,
  reducedMotionVariant,
} from "@/lib/motion";

function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={shouldReduceMotion ? reducedMotionVariant : cardRevealVariant}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        });
      }}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111113] p-6 transition-colors hover:border-indigo-500/40 ${className}`}
    >
      {!shouldReduceMotion && pos.active && (
        <div
          className="pointer-events-none absolute -inset-px opacity-80 transition-opacity duration-300"
          style={{
            background: `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, rgba(99, 102, 241, 0.16), transparent 65%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

const RADAR_TOPICS = [
  { name: "OS · Deadlock & Banker's", pct: 86, color: "bg-emerald-500" },
  { name: "PNS · Bayes & Distributions", pct: 68, color: "bg-indigo-500" },
  { name: "DA · Box-Cox & ANOVA", pct: 52, color: "bg-violet-500" },
];

export function BentoFeatures() {
  const [flipped, setFlipped] = useState(false);
  const [tutorActive, setTutorActive] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="features" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Core Intelligence
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Four engines working together offline.
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Every unit, quiz, DSA problem, and commute slot connects into one
            adaptive study loop.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-12"
        >
          {/* 1. Autonomous Study Planner */}
          <SpotlightCard className="lg:col-span-7">
            <div className="flex items-center gap-2.5 text-indigo-400">
              <CalendarCheck className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Autonomous Study Planner
              </span>
            </div>
            <h3 className="mt-3 text-xl font-bold text-white">
              Syllabus & Timetable → Daily Tasks
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Maps your AM2 classes, 1-hour train commute, gym, and 10:30 PM
              sleep boundary into realistic daily blocks with missed-task
              recovery.
            </p>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
              {[
                { time: "06:45 AM", label: "Train Recall", tag: "Commute" },
                { time: "04:30 PM", label: "DAA Complexity", tag: "Study" },
                { time: "07:30 PM", label: "Gym / Walk", tag: "Habit" },
              ].map((slot) => (
                <div
                  key={slot.label}
                  className="rounded-xl border border-white/10 bg-[#09090B] p-3"
                >
                  <p className="font-mono text-[11px] text-indigo-400">
                    {slot.time}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {slot.label}
                  </p>
                  <span className="mt-2 inline-block rounded bg-white/5 px-2 py-0.5 text-[10px] text-zinc-400">
                    {slot.tag}
                  </span>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* 2. Interactive 3D Flashcards */}
          <SpotlightCard className="lg:col-span-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-violet-400">
                <Layers className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  3D Active Recall
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
                <RotateCw className="h-3 w-3" /> Click to flip
              </span>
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
              className="mt-4 cursor-pointer [perspective:1000px]"
            >
              <motion.div
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={shouldReduceMotion ? { duration: 0.1 } : SPRING_FLIP}
                style={{ transformStyle: "preserve-3d" }}
                className="relative h-44 w-full"
              >
                {/* Front */}
                <div
                  style={{ backfaceVisibility: "hidden" }}
                  className="absolute inset-0 flex flex-col justify-between rounded-xl border border-white/10 bg-[#09090B] p-4"
                >
                  <span className="text-[11px] font-semibold text-violet-400">
                    OS · Unit 3 Deadlock
                  </span>
                  <p className="text-base font-semibold text-white">
                    What are the 4 Coffman conditions required for deadlock?
                  </p>
                  <span className="text-xs text-zinc-500">
                    Tap card to reveal answer →
                  </span>
                </div>

                {/* Back */}
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                  className="absolute inset-0 flex flex-col justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4"
                >
                  <span className="text-[11px] font-semibold text-emerald-400">
                    Answer
                  </span>
                  <p className="text-sm leading-relaxed text-zinc-100">
                    1. Mutual Exclusion · 2. Hold &amp; Wait · 3. No Preemption ·
                    4. Circular Wait. Breaking any one prevents deadlock.
                  </p>
                  <span className="text-xs text-emerald-300">
                    Tap to flip back
                  </span>
                </div>
              </motion.div>
            </div>
          </SpotlightCard>

          {/* 3. Adaptive Weak-Spot Radar */}
          <SpotlightCard className="lg:col-span-6">
            <div className="flex items-center gap-2.5 text-emerald-400">
              <Radar className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Adaptive Weak-Spot Radar
              </span>
            </div>
            <h3 className="mt-3 text-xl font-bold text-white">
              Quiz Scores Auto-Schedule Revision
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Every 10-question unit quiz feeds your mastery radar. Topics below
              70% automatically surface for extra revision.
            </p>
            <div className="mt-5 space-y-3.5">
              {RADAR_TOPICS.map((t) => (
                <div key={t.name}>
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-zinc-200">{t.name}</span>
                    <span className="text-zinc-400">{t.pct}%</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${t.pct}%` }}
                      viewport={VIEWPORT_ONCE}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                      className={`h-full rounded-full ${t.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* 4. Focus & Voice Tutor */}
          <SpotlightCard className="lg:col-span-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-indigo-400">
                <Mic className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Focus &amp; Recall Mode
                </span>
              </div>
              <button
                type="button"
                onClick={() => setTutorActive((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#09090B] px-3 py-1 text-xs font-medium text-zinc-200 hover:border-indigo-500/40"
              >
                {tutorActive ? (
                  <>
                    <Pause className="h-3 w-3 text-emerald-400" /> Active
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3 text-zinc-400" /> Paused
                  </>
                )}
              </button>
            </div>
            <h3 className="mt-3 text-xl font-bold text-white">
              Zero-Distraction Pomodoro + Hints
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Guided 25-minute focus blocks with progressive DSA hints before
              revealing Python solutions and 3-day spaced repetition.
            </p>

            {/* Waveform indicator */}
            <div className="mt-6 flex items-center justify-between rounded-xl border border-white/10 bg-[#09090B] px-4 py-4">
              <div className="flex items-center gap-1.5 h-8">
                {[18, 28, 14, 32, 22, 26, 12, 24, 30, 16].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={
                      tutorActive && !shouldReduceMotion
                        ? { height: [8, h, 10] }
                        : { height: 10 }
                    }
                    transition={{
                      repeat: Infinity,
                      duration: 0.9 + (i % 4) * 0.15,
                      ease: "easeInOut",
                    }}
                    className="w-1.5 rounded-full bg-gradient-to-t from-indigo-500 to-violet-400"
                    style={{ height: h }}
                  />
                ))}
              </div>
              <span className="font-mono text-xs text-emerald-400">
                25:00 · Deep Work
              </span>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
