"use client";

import React, { useMemo, useState } from "react";
import {
  Code2,
  Lightbulb,
  CheckCircle2,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import { DSA_CURRICULUM, STRIVER_SHEET_URL } from "@/lib/data/dsa";
import type { AppState } from "@/lib/data/types";
import { daysBetween, getKolkataParts } from "@/lib/storage";

interface DsaCoachViewProps {
  state: AppState;
  onMarkSolved: (problemId: string, dateStr: string) => void;
  onMarkRevised: (problemId: string, dateStr: string) => void;
  isLight: boolean;
}

export function DsaCoachView({
  state,
  onMarkSolved,
  onMarkRevised,
  isLight,
}: DsaCoachViewProps) {
  const [selectedWeekId, setSelectedWeekId] = useState(DSA_CURRICULUM[0].id);
  const [revealStep, setRevealStep] = useState<Record<string, number>>({});
  const { dateStr: todayStr } = getKolkataParts();

  const week =
    DSA_CURRICULUM.find((w) => w.id === selectedWeekId) ?? DSA_CURRICULUM[0];

  const dueForRevision = useMemo(() => {
    const due: { id: string; title: string; solvedDate: string }[] = [];
    for (const w of DSA_CURRICULUM) {
      for (const p of w.problems) {
        const prog = state.dsaProgress[p.id];
        if (!prog) continue;
        const baseDate = prog.lastRevisedDate ?? prog.solvedDate;
        if (daysBetween(baseDate, todayStr) >= 3) {
          due.push({ id: p.id, title: p.title, solvedDate: prog.solvedDate });
        }
      }
    }
    return due;
  }, [state.dsaProgress, todayStr]);

  const cardBg = isLight
    ? "bg-white border-zinc-200 text-zinc-900"
    : "bg-[#111113] border-white/10 text-white";
  const innerBg = isLight
    ? "bg-zinc-50 border-zinc-200"
    : "bg-[#09090B] border-white/10";
  const subText = isLight ? "text-zinc-600" : "text-zinc-400";

  return (
    <div className="space-y-6">
      {/* 3-Day Revision Queue */}
      <div className={`rounded-2xl border p-5 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-emerald-400">
            <RefreshCw className="h-4.5 w-4.5" />
            <h3 className="text-base font-bold">
              3-Day Spaced Revision Queue ({dueForRevision.length})
            </h3>
          </div>
          <a
            href={STRIVER_SHEET_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:underline"
          >
            Striver A2Z Sheet <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
        {dueForRevision.length === 0 ? (
          <p className={`mt-2 text-xs ${subText}`}>
            Problems you mark solved will appear here 3 days later for quick
            retention checks.
          </p>
        ) : (
          <div className="mt-3 space-y-2">
            {dueForRevision.map((item) => (
              <div
                key={item.id}
                className={`flex items-center justify-between rounded-xl border p-3 ${innerBg}`}
              >
                <div>
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className={`text-xs ${subText}`}>
                    Solved on {item.solvedDate}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onMarkRevised(item.id, todayStr)}
                  className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-400"
                >
                  Done Revising
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 16-Week Selector */}
      <div className={`rounded-2xl border p-4 ${cardBg}`}>
        <p className={`mb-3 text-xs font-semibold uppercase tracking-wider ${subText}`}>
          16-Week Python DSA Roadmap
        </p>
        <div className="flex flex-wrap gap-2">
          {DSA_CURRICULUM.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => setSelectedWeekId(w.id)}
              className={`rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                selectedWeekId === w.id
                  ? "bg-indigo-500 text-white"
                  : isLight
                  ? "bg-zinc-100 text-zinc-700"
                  : "bg-white/5 text-zinc-400 hover:text-white"
              }`}
            >
              {w.weekLabel}: {w.title}
            </button>
          ))}
        </div>
      </div>

      {/* Lesson + Problems */}
      <div className={`rounded-2xl border p-5 ${cardBg}`}>
        <h2 className="text-xl font-bold">
          {week.weekLabel} — {week.title}
        </h2>
        <ul className={`mt-3 space-y-1.5 text-sm ${subText}`}>
          {week.lessonPoints.map((pt, i) => (
            <li key={i}>• {pt}</li>
          ))}
        </ul>

        <div className="mt-6 space-y-4">
          {week.problems.map((p) => {
            const step = revealStep[p.id] ?? 0;
            const solved = state.dsaProgress[p.id];
            return (
              <div key={p.id} className={`rounded-xl border p-4 ${innerBg}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="rounded bg-indigo-500/15 px-2 py-0.5 text-[10px] font-semibold text-indigo-400">
                      {p.difficulty}
                    </span>
                    <h3 className="mt-1 text-base font-bold">{p.title}</h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onMarkSolved(p.id, todayStr)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      solved
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-indigo-500 text-white hover:bg-indigo-400"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {solved ? `Solved (${solved.solvedDate})` : "Mark Solved"}
                  </button>
                </div>

                {/* Progressive Hints */}
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setRevealStep((prev) => ({
                        ...prev,
                        [p.id]: Math.max(prev[p.id] ?? 0, 1),
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium hover:border-amber-400"
                  >
                    <Lightbulb className="h-3.5 w-3.5 text-amber-400" />
                    Hint 1
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setRevealStep((prev) => ({
                        ...prev,
                        [p.id]: Math.max(prev[p.id] ?? 0, 2),
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium hover:border-amber-400"
                  >
                    <Lightbulb className="h-3.5 w-3.5 text-amber-400" />
                    Hint 2
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setRevealStep((prev) => ({
                        ...prev,
                        [p.id]: 3,
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium hover:border-emerald-400"
                  >
                    <Code2 className="h-3.5 w-3.5 text-emerald-400" />
                    Reveal Python Solution
                  </button>
                </div>

                {step >= 1 && (
                  <p className="mt-3 rounded-lg bg-amber-500/10 p-2.5 text-xs text-amber-200">
                    <strong>Hint 1:</strong> {p.hint1}
                  </p>
                )}
                {step >= 2 && (
                  <p className="mt-2 rounded-lg bg-amber-500/10 p-2.5 text-xs text-amber-200">
                    <strong>Hint 2:</strong> {p.hint2}
                  </p>
                )}
                {step >= 3 && (
                  <div className="mt-3 space-y-2">
                    <p className="text-xs text-emerald-400">
                      {p.solutionSummary}
                    </p>
                    <pre className="overflow-x-auto rounded-lg bg-black/60 p-3 font-mono text-xs text-zinc-100">
                      <code>{p.pythonCode}</code>
                    </pre>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
