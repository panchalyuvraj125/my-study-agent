"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { VIEWPORT_ONCE, staggerContainer, cardRevealVariant, reducedMotionVariant } from "@/lib/motion";

const STATS = [
  { label: "Target SGPA", value: "9.0" },
  { label: "DSA Roadmap", value: "16 Wks" },
  { label: "Unit Quizzes", value: "100+ MCQs" },
  { label: "API / Login Needed", value: "Zero" },
];

export function MetricsAndPricing() {
  const [billing, setBilling] = useState<"monthly" | "semester">("semester");
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="pricing" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Stats Strip */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-[#111113] p-6 sm:grid-cols-4"
        >
          {STATS.map((s) => (
            <motion.div
              key={s.label}
              variants={shouldReduceMotion ? reducedMotionVariant : cardRevealVariant}
              className="text-center"
            >
              <p className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {s.value}
              </p>
              <p className="mt-1 text-xs font-medium text-zinc-400">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Pricing Header + Toggle */}
        <div className="mt-16 flex flex-col items-center text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
            Simple &amp; Transparent
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            100% Free for Your Personal Sem 4 PWA
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-400">
            Your personal offline-first workspace runs entirely in your browser
            with zero subscriptions or API keys.
          </p>

          <div className="mt-6 inline-flex items-center rounded-xl border border-white/10 bg-[#111113] p-1">
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                billing === "monthly"
                  ? "bg-indigo-500 text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling("semester")}
              className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                billing === "semester"
                  ? "bg-indigo-500 text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Semester (Save 100%)
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mx-auto lg:max-w-4xl">
          {/* Free Personal PWA */}
          <div className="flex flex-col justify-between rounded-2xl border border-indigo-500/40 bg-[#111113] p-7 shadow-xl shadow-indigo-950/30">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-indigo-400">
                  Personal PWA (Active)
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                  Offline-First
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">₹0</span>
                <span className="text-xs text-zinc-400">
                  / {billing === "monthly" ? "month" : "semester"}
                </span>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                {[
                  "Full Sem 4 AM2 Timetable & Missed Task Carryover",
                  "Original Notes, Formulas & 10-Q Quizzes per Unit",
                  "16-Week Python DSA Coach with Hints & 3-Day Review",
                  ".ics Calendar Export + JSON Backup & Restore",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/workspace"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-5 py-3 text-sm font-semibold text-white hover:brightness-110"
            >
              <Sparkles className="h-4 w-4" />
              Launch My Study Agent
            </Link>
          </div>

          {/* Pro / Cloud Sync Preview */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111113]/70 p-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-zinc-300">
                  Team / Cloud Edition
                </span>
                <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-zinc-400">
                  Optional
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">
                  {billing === "monthly" ? "₹199" : "₹799"}
                </span>
                <span className="text-xs text-zinc-400">
                  / {billing === "monthly" ? "month" : "semester"}
                </span>
              </div>
              <p className="mt-2 text-xs text-zinc-400">
                Not needed for your single-user offline app — included here as
                part of the Study Agent product showcase.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-zinc-400">
                {[
                  "Multi-device encrypted cloud sync",
                  "Shared batch study rooms",
                  "Push notifications via server worker",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/workspace"
              className="mt-8 inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-200 hover:bg-white/10"
            >
              Use Offline Version Free
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
