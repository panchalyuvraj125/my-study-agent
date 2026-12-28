"use client";

import React, { useMemo } from "react";
import {
  Flame,
  TrendingUp,
  CalendarClock,
  Dumbbell,
  BookOpen,
  Briefcase,
} from "lucide-react";
import type { AppState, ExamEntry } from "@/lib/data/types";
import {
  addDaysToDateStr,
  daysBetween,
  getActiveTimetable,
  getDayOfWeekForDateStr,
  getKolkataParts,
} from "@/lib/storage";

interface ProgressExamsViewProps {
  state: AppState;
  onUpdateExamDate: (examId: string, date: string) => void;
  isLight: boolean;
}

export function ProgressExamsView({
  state,
  onUpdateExamDate,
  isLight,
}: ProgressExamsViewProps) {
  const { dateStr: todayStr } = getKolkataParts();
  const timetable = useMemo(() => getActiveTimetable(state), [state]);

  // Last 7 days completion chart
  const last7Days = useMemo(() => {
    const arr: { date: string; label: string; done: number; total: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = addDaysToDateStr(todayStr, -i);
      const dow = getDayOfWeekForDateStr(d);
      const slots = timetable.filter(
        (s) => s.day === dow && (s.category === "study" || s.category === "habit")
      );
      const ticks = state.ticksByDate[d] ?? {};
      const done = slots.filter((s) => ticks[s.id]).length;
      arr.push({ date: d, label: dow, done, total: slots.length });
    }
    return arr;
  }, [state.ticksByDate, timetable, todayStr]);

  // Streak calculation (days >= firstUseDate with at least 1 tick)
  const streak = useMemo(() => {
    let count = 0;
    for (let i = 0; i < 60; i++) {
      const d = addDaysToDateStr(todayStr, -i);
      if (d < state.firstUseDate) break;
      const ticks = state.ticksByDate[d] ?? {};
      const anyDone = Object.values(ticks).some(Boolean);
      if (anyDone) count += 1;
      else if (i > 0) break;
    }
    return count;
  }, [state.ticksByDate, state.firstUseDate, todayStr]);

  const quizAttempts = Object.values(state.quizAttempts);
  const avgQuizPct =
    quizAttempts.length > 0
      ? Math.round(
          (quizAttempts.reduce((acc, a) => acc + a.score / a.total, 0) /
            quizAttempts.length) *
            100
        )
      : 0;

  const dsaSolvedCount = Object.keys(state.dsaProgress).length;

  const cardBg = isLight
    ? "bg-white border-zinc-200 text-zinc-900"
    : "bg-[#111113] border-white/10 text-white";
  const innerBg = isLight
    ? "bg-zinc-50 border-zinc-200"
    : "bg-[#09090B] border-white/10";
  const subText = isLight ? "text-zinc-600" : "text-zinc-400";

  return (
    <div className="space-y-6">
      {/* Top KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className={`rounded-2xl border p-5 ${cardBg}`}>
          <div className="flex items-center gap-2 text-amber-400">
            <Flame className="h-4.5 w-4.5" />
            <span className="text-xs font-semibold uppercase">Streak</span>
          </div>
          <p className="mt-2 text-3xl font-bold">{streak} days</p>
          <p className={`mt-1 text-xs ${subText}`}>Active since {state.firstUseDate}</p>
        </div>

        <div className={`rounded-2xl border p-5 ${cardBg}`}>
          <div className="flex items-center gap-2 text-indigo-400">
            <TrendingUp className="h-4.5 w-4.5" />
            <span className="text-xs font-semibold uppercase">SGPA Goal</span>
          </div>
          <p className="mt-2 text-3xl font-bold">9.0</p>
          <p className={`mt-1 text-xs ${subText}`}>Up from 7.5–8.0 · CA 20 / Mid 20 / End 60</p>
        </div>

        <div className={`rounded-2xl border p-5 ${cardBg}`}>
          <span className="text-xs font-semibold uppercase text-emerald-400">
            Quiz Average
          </span>
          <p className="mt-2 text-3xl font-bold">{avgQuizPct}%</p>
          <p className={`mt-1 text-xs ${subText}`}>{quizAttempts.length} unit quizzes saved</p>
        </div>

        <div className={`rounded-2xl border p-5 ${cardBg}`}>
          <span className="text-xs font-semibold uppercase text-violet-400">
            Python DSA
          </span>
          <p className="mt-2 text-3xl font-bold">{dsaSolvedCount}</p>
          <p className={`mt-1 text-xs ${subText}`}>Problems solved &amp; scheduled</p>
        </div>
      </div>

      {/* 7-Day Weekly Report Chart */}
      <div className={`rounded-2xl border p-5 ${cardBg}`}>
        <h3 className="text-lg font-bold">Weekly Report (Study &amp; Habits)</h3>
        <p className={`mt-1 text-xs ${subText}`}>
          Completed vs scheduled blocks over the last 7 days
        </p>
        <div className="mt-5 grid grid-cols-7 gap-2 items-end h-40">
          {last7Days.map((d) => {
            const pct = d.total > 0 ? Math.round((d.done / d.total) * 100) : 0;
            return (
              <div key={d.date} className="flex flex-col items-center gap-2 h-full justify-end">
                <span className={`text-[10px] font-mono ${subText}`}>
                  {d.done}/{d.total}
                </span>
                <div className="w-full max-w-[36px] h-24 rounded-lg bg-white/10 overflow-hidden flex items-end">
                  <div
                    className="w-full rounded-lg bg-gradient-to-t from-indigo-500 to-emerald-400 transition-all"
                    style={{ height: `${Math.max(pct, 6)}%` }}
                  />
                </div>
                <span className="text-xs font-semibold">{d.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Habits Summary */}
      <div className={`rounded-2xl border p-5 ${cardBg}`}>
        <h3 className="text-base font-bold">Core Habits Schedule</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className={`rounded-xl border p-3.5 ${innerBg}`}>
            <Dumbbell className="h-4 w-4 text-emerald-400" />
            <p className="mt-2 text-sm font-semibold">Exercise</p>
            <p className={`mt-1 text-xs ${subText}`}>
              Gym Tue–Sat 7:30–9:00 PM · Sun 4:00–5:30 PM · Mon 30-min Walk
            </p>
          </div>
          <div className={`rounded-xl border p-3.5 ${innerBg}`}>
            <BookOpen className="h-4 w-4 text-indigo-400" />
            <p className="mt-2 text-sm font-semibold">Reading &amp; Commute</p>
            <p className={`mt-1 text-xs ${subText}`}>
              1 hr train going: recall notes · 1 hr returning: read a book
            </p>
          </div>
          <div className={`rounded-xl border p-3.5 ${innerBg}`}>
            <Briefcase className="h-4 w-4 text-violet-400" />
            <p className="mt-2 text-sm font-semibold">Projects &amp; Internship</p>
            <p className={`mt-1 text-xs ${subText}`}>
              Sat 5:00 PM Project · Sun 10:15 AM Internship · Sun 11:30 AM Project
            </p>
          </div>
        </div>
      </div>

      {/* Exams Countdown & Date Input */}
      <div className={`rounded-2xl border p-5 ${cardBg}`}>
        <div className="flex items-center gap-2 text-indigo-400">
          <CalendarClock className="h-5 w-5" />
          <h3 className="text-lg font-bold">
            Exam Countdown &amp; Revision Planner
          </h3>
        </div>
        <p className={`mt-1 text-xs ${subText}`}>
          Theory weightage: CA 20 · Mid-Sem 20 · End-Sem 60. Enter exam dates as
          soon as your college announces them.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {state.examDates.map((ex: ExamEntry) => {
            const daysLeft = ex.date ? daysBetween(todayStr, ex.date) : null;
            return (
              <div key={ex.id} className={`rounded-xl border p-4 ${innerBg}`}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold">{ex.subjectName}</span>
                  <span className="rounded bg-indigo-500/15 px-2 py-0.5 text-[10px] font-semibold text-indigo-400">
                    {ex.examType}
                  </span>
                </div>
                <input
                  type="date"
                  value={ex.date}
                  onChange={(e) => onUpdateExamDate(ex.id, e.target.value)}
                  className={`mt-3 w-full rounded-lg border px-3 py-1.5 text-xs ${
                    isLight
                      ? "border-zinc-300 bg-white text-zinc-900"
                      : "border-white/10 bg-[#111113] text-white"
                  }`}
                />
                <p className="mt-2 text-xs font-semibold text-emerald-400">
                  {daysLeft === null
                    ? "Date not set yet"
                    : daysLeft > 0
                    ? `${daysLeft} days left — start 1 unit/day revision`
                    : daysLeft === 0
                    ? "Exam is TODAY!"
                    : "Completed"}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
