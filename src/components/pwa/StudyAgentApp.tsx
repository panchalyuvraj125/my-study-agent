"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  BookOpen,
  Code2,
  BarChart3,
  Settings,
  Sparkles,
  Sun,
  Moon,
  ArrowLeft,
  Bell,
} from "lucide-react";
import { DEFAULT_PROFILE } from "@/lib/data/schedule";
import type { AppState, QuizAttempt } from "@/lib/data/types";
import {
  STATIC_INITIAL_STATE,
  daysBetween,
  getKolkataParts,
  loadAppState,
  saveAppState,
} from "@/lib/storage";
import { TodayView } from "./TodayView";
import { LearnView } from "./LearnView";
import { DsaCoachView } from "./DsaCoachView";
import { ProgressExamsView } from "./ProgressExamsView";
import { SettingsRemindersView } from "./SettingsRemindersView";

type TabId = "today" | "learn" | "dsa" | "progress" | "settings";

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "today", label: "Today", icon: CalendarCheck },
  { id: "learn", label: "Learn", icon: BookOpen },
  { id: "dsa", label: "DSA", icon: Code2 },
  { id: "progress", label: "Progress", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

const emptySubscribe = () => () => {};

export function StudyAgentApp() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [activeTab, setActiveTab] = useState<TabId>("today");
  const [state, setState] = useState<AppState>(() =>
    typeof window !== "undefined" ? loadAppState() : STATIC_INITIAL_STATE
  );

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
      navigator.serviceWorker.register(`${basePath}/sw.js`).catch(() => {
        // Ignore SW registration failure in dev
      });
    }
  }, []);

  const updateState = (updater: (prev: AppState) => AppState) => {
    setState((prev) => {
      const next = updater(prev);
      saveAppState(next);
      return next;
    });
  };

  const handleToggleTick = (dateStr: string, taskId: string) => {
    updateState((prev) => {
      const dayMap = prev.ticksByDate[dateStr] ?? {};
      return {
        ...prev,
        ticksByDate: {
          ...prev.ticksByDate,
          [dateStr]: {
            ...dayMap,
            [taskId]: !dayMap[taskId],
          },
        },
      };
    });
  };

  const handleSaveQuizAttempt = (attempt: QuizAttempt) => {
    updateState((prev) => ({
      ...prev,
      quizAttempts: {
        ...prev.quizAttempts,
        [attempt.unitId]: attempt,
      },
    }));
  };

  const handleMarkDsaSolved = (problemId: string, dateStr: string) => {
    updateState((prev) => {
      const existing = prev.dsaProgress[problemId];
      return {
        ...prev,
        dsaProgress: {
          ...prev.dsaProgress,
          [problemId]: {
            solvedDate: existing?.solvedDate ?? dateStr,
            revisedCount: existing?.revisedCount ?? 0,
            lastRevisedDate: existing?.lastRevisedDate,
          },
        },
      };
    });
  };

  const handleMarkDsaRevised = (problemId: string, dateStr: string) => {
    updateState((prev) => {
      const existing = prev.dsaProgress[problemId];
      if (!existing) return prev;
      return {
        ...prev,
        dsaProgress: {
          ...prev.dsaProgress,
          [problemId]: {
            ...existing,
            revisedCount: existing.revisedCount + 1,
            lastRevisedDate: dateStr,
          },
        },
      };
    });
  };

  const handleUpdateExamDate = (examId: string, date: string) => {
    updateState((prev) => ({
      ...prev,
      examDates: prev.examDates.map((ex) =>
        ex.id === examId ? { ...ex, date } : ex
      ),
    }));
  };

  const isLight = state.theme === "light";
  const { dateStr: todayStr, hour } = mounted
    ? getKolkataParts()
    : { dateStr: DEFAULT_PROFILE.startDate, hour: 8 };

  const show10PmBanner =
    mounted && hour >= 22 && state.dismissed10PmDate !== todayStr;

  const show3DaySyllabusBanner =
    mounted &&
    !state.daaEquitySyllabusConfirmed &&
    daysBetween(state.lastSyllabusReminderDate ?? state.firstUseDate, todayStr) >= 3;

  return (
    <div
      className={`min-h-screen pb-24 md:pb-12 transition-colors ${
        isLight ? "bg-zinc-50 text-zinc-900" : "bg-[#09090B] text-white"
      }`}
    >
      {/* Top App Header */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-xl ${
          isLight
            ? "border-zinc-200 bg-white/90"
            : "border-white/10 bg-[#09090B]/85"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              aria-label="Back to landing page"
              className={`rounded-lg border p-2 transition-colors ${
                isLight
                  ? "border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                  : "border-white/10 text-zinc-300 hover:bg-white/5"
              }`}
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-white">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <h1 className="text-sm font-bold leading-tight">
                  {DEFAULT_PROFILE.name}
                </h1>
                <p className={`text-[11px] ${isLight ? "text-zinc-500" : "text-zinc-400"}`}>
                  {DEFAULT_PROFILE.program} · {DEFAULT_PROFILE.semester} · {DEFAULT_PROFILE.batch}
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Tabs */}
          <nav className="hidden md:flex items-center gap-1.5">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-indigo-500 text-white"
                      : isLight
                      ? "text-zinc-600 hover:bg-zinc-100"
                      : "text-zinc-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              );
            })}
          </nav>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() =>
              updateState((prev) => ({
                ...prev,
                theme: prev.theme === "dark" ? "light" : "dark",
              }))
            }
            aria-label="Toggle light or dark mode"
            className={`rounded-xl border p-2 transition-colors ${
              isLight
                ? "border-zinc-200 bg-zinc-100 text-zinc-800"
                : "border-white/10 bg-[#111113] text-zinc-200"
            }`}
          >
            {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 space-y-5">
        {/* 10 PM Preview Reminder Banner */}
        {show10PmBanner && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-500/40 bg-indigo-500/15 px-4 py-3 text-sm">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-indigo-400" />
              <span>
                <strong>10:00 PM Check-In:</strong> Preview tomorrow&apos;s
                classes &amp; train recall notes, then sleep at 10:30 PM.
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                updateState((prev) => ({ ...prev, dismissed10PmDate: todayStr }))
              }
              className="rounded-lg bg-indigo-500 px-3 py-1 text-xs font-semibold text-white"
            >
              Got it
            </button>
          </div>
        )}

        {/* 3-Day DAA & Equity Syllabus Reminder */}
        {show3DaySyllabusBanner && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/15 px-4 py-3 text-sm">
            <span>
              <strong>Reminder:</strong> Add your official DAA and Equity
              syllabus units (currently marked assumed).
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("settings")}
                className="rounded-lg bg-amber-500 px-3 py-1 text-xs font-semibold text-black"
              >
                Open Settings
              </button>
              <button
                type="button"
                onClick={() =>
                  updateState((prev) => ({
                    ...prev,
                    lastSyllabusReminderDate: todayStr,
                  }))
                }
                className="rounded-lg border border-amber-500/40 px-3 py-1 text-xs font-semibold"
              >
                Remind in 3 days
              </button>
            </div>
          </div>
        )}

        {!mounted ? (
          <div className="rounded-2xl border border-white/10 bg-[#111113] p-8 text-center text-sm text-zinc-400">
            Loading your offline study workspace...
          </div>
        ) : (
          <>
            {activeTab === "today" && (
              <TodayView
                state={state}
                onToggleTick={handleToggleTick}
                isLight={isLight}
              />
            )}
            {activeTab === "learn" && (
              <LearnView
                state={state}
                onSaveQuizAttempt={handleSaveQuizAttempt}
                isLight={isLight}
              />
            )}
            {activeTab === "dsa" && (
              <DsaCoachView
                state={state}
                onMarkSolved={handleMarkDsaSolved}
                onMarkRevised={handleMarkDsaRevised}
                isLight={isLight}
              />
            )}
            {activeTab === "progress" && (
              <ProgressExamsView
                state={state}
                onUpdateExamDate={handleUpdateExamDate}
                isLight={isLight}
              />
            )}
            {activeTab === "settings" && (
              <SettingsRemindersView
                state={state}
                onUpdateState={updateState}
                isLight={isLight}
              />
            )}
          </>
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        className={`fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t py-2 md:hidden ${
          isLight
            ? "border-zinc-200 bg-white/95"
            : "border-white/10 bg-[#09090B]/95"
        } backdrop-blur-xl`}
      >
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`flex flex-col items-center gap-1 px-3 py-1 text-[11px] font-semibold ${
                active
                  ? "text-indigo-400"
                  : isLight
                  ? "text-zinc-500"
                  : "text-zinc-400"
              }`}
            >
              <Icon className="h-5 w-5" />
              {t.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
