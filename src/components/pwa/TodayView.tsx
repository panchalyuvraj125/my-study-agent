"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Circle,
  Clock,
  AlertTriangle,
  Sparkles,
  Moon,
  CalendarDays,
  BatteryCharging,
} from "lucide-react";
import { DAYS_ORDER } from "@/lib/data/schedule";
import type { AppState, DayOfWeek, TimetableSlot } from "@/lib/data/types";
import {
  addDaysToDateStr,
  getActiveTimetable,
  getDayOfWeekForDateStr,
  getKolkataParts,
  getMissedTasks,
} from "@/lib/storage";
import { FocusAndFlashcardBar } from "./FocusAndFlashcardBar";

interface TodayViewProps {
  state: AppState;
  onToggleTick: (dateStr: string, taskId: string) => void;
  isLight: boolean;
}

export function TodayView({ state, onToggleTick, isLight }: TodayViewProps) {
  const { dateStr: todayStr, timeStr: nowTimeStr, dayOfWeek: todayDow } =
    getKolkataParts();
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>(todayDow);
  const [badDayOnly, setBadDayOnly] = useState(false);

  const timetable = useMemo(() => getActiveTimetable(state), [state]);
  const isViewingToday = selectedDay === todayDow;

  const daySlots = useMemo(() => {
    const list = timetable
      .filter((s) => s.day === selectedDay)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
    return badDayOnly ? list.filter((s) => s.isBadDayMinimum) : list;
  }, [timetable, selectedDay, badDayOnly]);

  const todayAllSlots = timetable
    .filter((s) => s.day === todayDow)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const nowSlot = todayAllSlots.find(
    (s) => s.startTime <= nowTimeStr && nowTimeStr < s.endTime
  );

  const nextSlot = todayAllSlots.find((s) => s.startTime > nowTimeStr);

  const tomorrowStr = addDaysToDateStr(todayStr, 1);
  const tomorrowDow = getDayOfWeekForDateStr(tomorrowStr);
  const tomorrowPreview = useMemo(
    () =>
      timetable
        .filter((s) => s.day === tomorrowDow)
        .sort((a, b) => a.startTime.localeCompare(b.startTime))
        .slice(0, 4),
    [timetable, tomorrowDow]
  );

  const missedTasks = useMemo(
    () => getMissedTasks(state, todayStr, timetable),
    [state, todayStr, timetable]
  );

  const cardBg = isLight
    ? "bg-white border-zinc-200 text-zinc-900"
    : "bg-[#111113] border-white/10 text-white";
  const subText = isLight ? "text-zinc-600" : "text-zinc-400";
  const innerBg = isLight
    ? "bg-zinc-50 border-zinc-200"
    : "bg-[#09090B] border-white/10";

  const todayTicks = state.ticksByDate[todayStr] ?? {};

  return (
    <div className="space-y-6">
      {/* Now & Next Focus Strip */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className={`rounded-2xl border p-5 ${cardBg}`}>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-400">
              <Clock className="h-3.5 w-3.5" /> Now ({nowTimeStr} IST)
            </span>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
              Sleep 22:30 Protected
            </span>
          </div>
          <p className="mt-3 text-lg font-bold">
            {nowSlot ? nowSlot.title : "Free / Buffer Window (Rest or Catch-Up)"}
          </p>
          <p className={`mt-1 text-sm ${subText}`}>
            {nowSlot
              ? `${nowSlot.startTime} – ${nowSlot.endTime} · ${nowSlot.loseIfSkipped}`
              : "Protect your 10:30 PM sleep & 5:30 AM wake-up."}
          </p>
        </div>

        <div className={`rounded-2xl border p-5 ${cardBg}`}>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-violet-400">
            <Sparkles className="h-3.5 w-3.5" /> Next Up Today
          </span>
          <p className="mt-3 text-lg font-bold">
            {nextSlot ? nextSlot.title : "Wind down for 10:30 PM sleep"}
          </p>
          <p className={`mt-1 text-sm ${subText}`}>
            {nextSlot
              ? `Starts at ${nextSlot.startTime} – ${nextSlot.endTime}`
              : "All scheduled blocks for today are behind you."}
          </p>
        </div>
      </div>

      {/* Focus Pomodoro & 3D Train-Recall Flashcard */}
      <FocusAndFlashcardBar isLight={isLight} />

      {/* Controls: Day Selector + Bad-Day Minimum */}
      <div className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${cardBg}`}>
        <div className="flex flex-wrap items-center gap-1.5">
          {DAYS_ORDER.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setSelectedDay(d)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedDay === d
                  ? "bg-indigo-500 text-white"
                  : isLight
                  ? "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                  : "bg-white/5 text-zinc-400 hover:text-white"
              }`}
            >
              {d}
              {d === todayDow ? " (Today)" : ""}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setBadDayOnly((b) => !b)}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
            badDayOnly
              ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
              : isLight
              ? "border-zinc-300 bg-zinc-100 text-zinc-700"
              : "border-white/10 bg-white/5 text-zinc-300"
          }`}
        >
          <BatteryCharging className="h-4 w-4" />
          Bad-Day Minimum {badDayOnly ? "ON" : "OFF"}
        </button>
      </div>

      {!isViewingToday && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-300">
          Read-only preview for <strong>{selectedDay}</strong>. Ticks are only
          saved for today&apos;s real date ({todayStr}).
        </div>
      )}

      {/* Main Task List */}
      <div className={`rounded-2xl border p-5 ${cardBg}`}>
        <div className="flex items-center justify-between pb-4">
          <h2 className="text-lg font-bold">
            {isViewingToday ? `Today's Plan (${todayStr})` : `${selectedDay} Preview`}
          </h2>
          <span className={`text-xs ${subText}`}>
            {daySlots.length} blocks
          </span>
        </div>

        <div className="space-y-3">
          {daySlots.map((slot: TimetableSlot) => {
            const checked = isViewingToday ? !!todayTicks[slot.id] : false;
            return (
              <div
                key={slot.id}
                className={`flex items-start justify-between gap-4 rounded-xl border p-4 transition-colors ${innerBg}`}
              >
                <div className="flex items-start gap-3.5">
                  <button
                    type="button"
                    disabled={!isViewingToday}
                    onClick={() => isViewingToday && onToggleTick(todayStr, slot.id)}
                    aria-label={`Mark ${slot.title} complete`}
                    className={`mt-0.5 shrink-0 ${
                      !isViewingToday ? "cursor-not-allowed opacity-40" : "cursor-pointer"
                    }`}
                  >
                    {checked ? (
                      <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                    ) : (
                      <Circle className="h-6 w-6 text-zinc-500 hover:text-indigo-400" />
                    )}
                  </button>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-indigo-400">
                        {slot.startTime}–{slot.endTime}
                      </span>
                      <span className="rounded bg-white/5 px-2 py-0.5 text-[10px] font-semibold uppercase text-zinc-400">
                        {slot.category}
                      </span>
                      {slot.isBadDayMinimum && (
                        <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                          Min-Day Essential
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-1 text-base font-semibold ${
                        checked ? "line-through opacity-55" : ""
                      }`}
                    >
                      {slot.title}
                    </p>
                    <p className={`mt-1 text-xs ${subText}`}>
                      If skipped: {slot.loseIfSkipped}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Missed Tasks Carryover */}
      <div className={`rounded-2xl border p-5 ${cardBg}`}>
        <div className="flex items-center gap-2 text-amber-400">
          <AlertTriangle className="h-4.5 w-4.5" />
          <h3 className="text-base font-bold">
            Missed Tasks Carryover ({missedTasks.length})
          </h3>
        </div>
        <p className={`mt-1 text-xs ${subText}`}>
          Only tracks missed study/habit blocks since 2026-12-28 (or first use).
          Suggested slots never cut your 10:30 PM – 5:30 AM sleep.
        </p>

        {missedTasks.length === 0 ? (
          <p className="mt-4 text-sm text-emerald-400">
            Zero missed tasks. You are right on track!
          </p>
        ) : (
          <div className="mt-4 space-y-2.5">
            {missedTasks.slice(0, 6).map((m) => (
              <div
                key={`${m.date}-${m.slot.id}`}
                className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 ${innerBg}`}
              >
                <div>
                  <p className="text-sm font-semibold">{m.slot.title}</p>
                  <p className={`text-xs ${subText}`}>
                    Original date: {m.date} · Suggested free slot:{" "}
                    {m.slot.suggestedFreeSlot ?? "Next daytime gap before 22:15"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleTick(m.date, m.slot.id)}
                  className="rounded-lg bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-400"
                >
                  Mark Caught Up
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tomorrow Preview */}
      <div className={`rounded-2xl border p-5 ${cardBg}`}>
        <div className="flex items-center gap-2 text-indigo-400">
          <CalendarDays className="h-4.5 w-4.5" />
          <h3 className="text-base font-bold">
            Tomorrow Preview ({tomorrowDow}, {tomorrowStr})
          </h3>
        </div>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {tomorrowPreview.map((slot) => (
            <div key={slot.id} className={`rounded-xl border p-3 ${innerBg}`}>
              <p className="font-mono text-xs text-indigo-400">
                {slot.startTime}–{slot.endTime}
              </p>
              <p className="mt-1 text-sm font-semibold">{slot.title}</p>
            </div>
          ))}
        </div>
        <p className={`mt-3 flex items-center gap-1.5 text-xs ${subText}`}>
          <Moon className="h-3.5 w-3.5 text-violet-400" />
          10:00 PM check-in: pack bag &amp; prep train recall notes before 10:30 PM sleep.
        </p>
      </div>
    </div>
  );
}
