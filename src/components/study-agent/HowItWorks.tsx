"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Upload, CalendarRange, Trophy } from "lucide-react";
import { VIEWPORT_ONCE, staggerContainer, cardRevealVariant, reducedMotionVariant } from "@/lib/motion";

const STEPS = [
  {
    num: "01",
    title: "Upload",
    subtitle: "Your Sem 4 Syllabus & Timetable",
    desc: "All 10 subjects, AM2 classes, 1-hour train commute, gym slots, and 16-week Python DSA topics are pre-loaded and editable anytime.",
    icon: Upload,
  },
  {
    num: "02",
    title: "Plan",
    subtitle: "Daily Blocks & Carryover",
    desc: "See what's Now & Next, check off tasks by real date, use Bad-Day Minimum when tired, and slot missed tasks without ever cutting sleep.",
    icon: CalendarRange,
  },
  {
    num: "03",
    title: "Master",
    subtitle: "Notes, Quizzes & 3-Day DSA",
    desc: "Read concise unit notes, worked examples, take 10-question quizzes, and revisit solved DSA problems 3 days later to lock in 9.0 SGPA.",
    icon: Trophy,
  },
];

export function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 50%"],
  });
  const lineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="how-it-works" ref={containerRef} className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
            How It Works
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From syllabus chaos to calm execution.
          </h2>
        </div>

        {/* Scroll Progress Bar */}
        <div className="mt-10 hidden h-1 w-full overflow-hidden rounded-full bg-white/10 md:block">
          <motion.div
            style={{ width: shouldReduceMotion ? "100%" : lineWidth }}
            className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-400"
          />
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-8 grid gap-6 md:grid-cols-3"
        >
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                variants={shouldReduceMotion ? reducedMotionVariant : cardRevealVariant}
                className="rounded-2xl border border-white/10 bg-[#111113] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-zinc-500">
                    STEP {step.num}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">
                  {step.title} —{" "}
                  <span className="text-zinc-300 font-semibold">{step.subtitle}</span>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
