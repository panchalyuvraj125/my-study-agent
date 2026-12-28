"use client";

import React, { useRef, useState } from "react";
import {
  Bell,
  CalendarPlus,
  Download,
  Upload,
  Sun,
  Moon,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import type { AppState } from "@/lib/data/types";
import {
  daysBetween,
  generateIcsCalendar,
  getActiveTimetable,
  getDefaultState,
  getKolkataParts,
} from "@/lib/storage";

interface SettingsRemindersViewProps {
  state: AppState;
  onUpdateState: (updater: (prev: AppState) => AppState) => void;
  isLight: boolean;
}

export function SettingsRemindersView({
  state,
  onUpdateState,
  isLight,
}: SettingsRemindersViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [statusMsg, setStatusMsg] = useState<string>("");
  const [daaTopicsText, setDaaTopicsText] = useState<string>(
    () =>
      state.customSubjectUnits?.daa?.[0]?.notes.join("\n") ??
      "Asymptotic complexity & Master Theorem\nDivide & Conquer\nGreedy algorithms\nDynamic Programming\nBacktracking & Graphs\nNP-Completeness"
  );
  const [equityTopicsText, setEquityTopicsText] = useState<string>(
    () =>
      state.customSubjectUnits?.equity?.[0]?.notes.join("\n") ??
      "Market basics (Primary/Secondary, SEBI)\nEquity instruments & derivatives\nTrading orders & T+1 settlement\nFundamental analysis (EPS, P/E, ROE)\nTechnical analysis (Candlesticks, RSI, MA)"
  );
  const { dateStr: todayStr, hour } = getKolkataParts();

  const needsSyllabusReminder =
    !state.daaEquitySyllabusConfirmed &&
    daysBetween(state.lastSyllabusReminderDate ?? state.firstUseDate, todayStr) >= 0;

  const is10PmWindow = hour >= 22;

  const handleDownloadIcs = () => {
    const ics = generateIcsCalendar(getActiveTimetable(state), state.firstUseDate);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "my-study-agent-sem4.ics";
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg("Downloaded my-study-agent-sem4.ics! Import it into Google/Apple Calendar for phone alerts.");
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `my-study-agent-backup-${todayStr}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg("Backup JSON exported.");
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as AppState;
        if (!parsed || typeof parsed !== "object" || !parsed.ticksByDate) {
          setStatusMsg("Invalid backup file.");
          return;
        }
        onUpdateState(() => parsed);
        setStatusMsg("Backup restored successfully!");
      } catch {
        setStatusMsg("Could not parse JSON backup file.");
      }
    };
    reader.readAsText(file);
  };

  const cardBg = isLight
    ? "bg-white border-zinc-200 text-zinc-900"
    : "bg-[#111113] border-white/10 text-white";
  const innerBg = isLight
    ? "bg-zinc-50 border-zinc-200"
    : "bg-[#09090B] border-white/10";
  const subText = isLight ? "text-zinc-600" : "text-zinc-400";

  return (
    <div className="space-y-6">
      {statusMsg && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-3 text-sm font-medium text-emerald-300">
          {statusMsg}
        </div>
      )}

      {/* Reminders & .ics Export */}
      <div className={`rounded-2xl border p-5 ${cardBg}`}>
        <div className="flex items-center gap-2 text-indigo-400">
          <Bell className="h-5 w-5" />
          <h2 className="text-lg font-bold">Reminders &amp; Phone Calendar (.ics)</h2>
        </div>
        <p className={`mt-1 text-xs ${subText}`}>
          Because offline web apps without a server cannot push background
          alarms reliably, export the `.ics` file once to get native phone
          notifications at 10:00 PM daily and every 3 days for DAA &amp; Equity.
        </p>

        <div className="mt-4 space-y-3">
          <div className={`rounded-xl border p-4 ${innerBg}`}>
            <p className="text-sm font-semibold">
              10:00 PM Tomorrow Preview {is10PmWindow ? "(Active Now)" : "(Scheduled)"}
            </p>
            <p className={`mt-1 text-xs ${subText}`}>
              Reviews tomorrow&apos;s first class, train recall notes, and keeps
              your 10:30 PM sleep boundary sacred.
            </p>
          </div>

          <div className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 ${innerBg}`}>
            <div>
              <p className="text-sm font-semibold">
                3-Day Reminder: Add Official DAA &amp; Equity Syllabus
              </p>
              <p className={`mt-1 text-xs ${subText}`}>
                {state.daaEquitySyllabusConfirmed
                  ? "Confirmed — you marked DAA & Equity syllabus as verified."
                  : needsSyllabusReminder
                  ? "Currently using assumed units for DAA & Equity."
                  : "Reminder active every 3 days until confirmed."}
              </p>
            </div>
            {!state.daaEquitySyllabusConfirmed && (
              <button
                type="button"
                onClick={() =>
                  onUpdateState((prev) => ({
                    ...prev,
                    daaEquitySyllabusConfirmed: true,
                  }))
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-400"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Mark Confirmed
              </button>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleDownloadIcs}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-5 py-3 text-sm font-semibold text-white hover:brightness-110"
        >
          <CalendarPlus className="h-4 w-4" />
          Export .ics Calendar File
        </button>
      </div>

      {/* Assumed Syllabus Editor (DAA & Equity) */}
      <div className={`rounded-2xl border p-5 ${cardBg}`}>
        <h3 className="text-base font-bold">
          Edit Assumed Syllabus (DAA &amp; Equity)
        </h3>
        <p className={`mt-1 text-xs ${subText}`}>
          Paste your official unit topics (one per line) whenever your college
          publishes them. Saving automatically marks the syllabus as confirmed.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-indigo-400">
              DAA Units (one per line)
            </label>
            <textarea
              rows={5}
              value={daaTopicsText}
              onChange={(e) => setDaaTopicsText(e.target.value)}
              className={`mt-1.5 w-full rounded-xl border p-3 text-xs ${
                isLight
                  ? "border-zinc-300 bg-white text-zinc-900"
                  : "border-white/10 bg-[#09090B] text-white"
              }`}
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-violet-400">
              Equity Units (one per line)
            </label>
            <textarea
              rows={5}
              value={equityTopicsText}
              onChange={(e) => setEquityTopicsText(e.target.value)}
              className={`mt-1.5 w-full rounded-xl border p-3 text-xs ${
                isLight
                  ? "border-zinc-300 bg-white text-zinc-900"
                  : "border-white/10 bg-[#09090B] text-white"
              }`}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            const daaNotes = daaTopicsText
              .split("\n")
              .map((s) => s.trim())
              .filter(Boolean);
            const eqNotes = equityTopicsText
              .split("\n")
              .map((s) => s.trim())
              .filter(Boolean);
            onUpdateState((prev) => ({
              ...prev,
              daaEquitySyllabusConfirmed: true,
              customSubjectUnits: {
                ...(prev.customSubjectUnits ?? {}),
                daa: [{ title: "Official DAA Syllabus", notes: daaNotes }],
                equity: [{ title: "Official Equity Syllabus", notes: eqNotes }],
              },
            }));
            setStatusMsg("Saved official DAA & Equity syllabus and confirmed!");
          }}
          className="mt-4 rounded-xl bg-indigo-500 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-400"
        >
          Save Official Syllabus
        </button>
      </div>

      {/* Appearance */}
      <div className={`rounded-2xl border p-5 ${cardBg}`}>
        <h3 className="text-base font-bold">Display &amp; Readability</h3>
        <div className="mt-3 flex items-center justify-between">
          <p className={`text-sm ${subText}`}>
            Switch between Dark Obsidian (night/gym) and Light Mode (daytime train).
          </p>
          <button
            type="button"
            onClick={() =>
              onUpdateState((prev) => ({
                ...prev,
                theme: prev.theme === "dark" ? "light" : "dark",
              }))
            }
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-indigo-500/15 px-4 py-2 text-xs font-semibold text-indigo-400 hover:bg-indigo-500/25"
          >
            {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            {isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
          </button>
        </div>
      </div>

      {/* Backup & Restore */}
      <div className={`rounded-2xl border p-5 ${cardBg}`}>
        <h3 className="text-base font-bold">Backup &amp; Restore (Local Data)</h3>
        <p className={`mt-1 text-xs ${subText}`}>
          All ticks, quiz scores, DSA progress, and exam dates stay on this
          device. Export a JSON backup anytime.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold hover:bg-white/10"
          >
            <Download className="h-4 w-4 text-indigo-400" />
            Export JSON Backup
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold hover:bg-white/10"
          >
            <Upload className="h-4 w-4 text-emerald-400" />
            Restore from JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportJson}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => {
              onUpdateState(() => getDefaultState());
              setStatusMsg("Reset to default Sem 4 schedule.");
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-400 hover:bg-rose-500/20"
          >
            <RotateCcw className="h-4 w-4" />
            Reset All Data
          </button>
        </div>
      </div>
    </div>
  );
}
