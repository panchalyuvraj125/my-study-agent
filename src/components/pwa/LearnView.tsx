"use client";

import React, { useMemo, useState } from "react";
import {
  BookOpen,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Brain,
  ChevronRight,
} from "lucide-react";
import { ALL_SUBJECTS } from "@/lib/data/subjects";
import type { AppState, QuizAttempt } from "@/lib/data/types";
import { getKolkataParts } from "@/lib/storage";

interface LearnViewProps {
  state: AppState;
  onSaveQuizAttempt: (attempt: QuizAttempt) => void;
  isLight: boolean;
}

export function LearnView({ state, onSaveQuizAttempt, isLight }: LearnViewProps) {
  const [selectedSubjectId, setSelectedSubjectId] = useState(ALL_SUBJECTS[0].id);
  const [selectedUnitIdx, setSelectedUnitIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const subject =
    ALL_SUBJECTS.find((s) => s.id === selectedSubjectId) ?? ALL_SUBJECTS[0];
  const baseUnit = subject.units[selectedUnitIdx] ?? subject.units[0];
  const customUnits = state.customSubjectUnits?.[subject.id];
  const unit =
    selectedUnitIdx === 0 && customUnits?.[0]?.notes?.length
      ? {
          ...baseUnit,
          title: customUnits[0].title,
          notes: customUnits[0].notes,
        }
      : baseUnit;

  const weakTopics = useMemo(() => {
    return Object.values(state.quizAttempts).filter(
      (a) => a.total > 0 && a.score / a.total < 0.7
    );
  }, [state.quizAttempts]);

  const cardBg = isLight
    ? "bg-white border-zinc-200 text-zinc-900"
    : "bg-[#111113] border-white/10 text-white";
  const innerBg = isLight
    ? "bg-zinc-50 border-zinc-200"
    : "bg-[#09090B] border-white/10";
  const subText = isLight ? "text-zinc-600" : "text-zinc-400";

  const handleSubmitQuiz = () => {
    let score = 0;
    for (const qq of unit.quiz) {
      if (answers[qq.id] === qq.correctIndex) score += 1;
    }
    const { dateStr } = getKolkataParts();
    onSaveQuizAttempt({
      unitId: unit.id,
      subjectId: subject.id,
      score,
      total: unit.quiz.length,
      date: dateStr,
    });
    setSubmitted(true);
  };

  const previousAttempt = state.quizAttempts[unit.id];

  return (
    <div className="space-y-6">
      {/* Weak Topics Radar */}
      {weakTopics.length > 0 && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4">
          <div className="flex items-center gap-2 text-amber-400">
            <AlertCircle className="h-4.5 w-4.5" />
            <h3 className="text-sm font-bold">
              Weak Topics Needing Extra Revision ({weakTopics.length})
            </h3>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {weakTopics.map((w) => (
              <span
                key={w.unitId}
                className="rounded-lg border border-amber-500/30 bg-black/20 px-3 py-1 text-xs font-medium text-amber-200"
              >
                {w.subjectId.toUpperCase()} ({w.unitId}): {w.score}/{w.total}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Subject Pills */}
      <div className={`rounded-2xl border p-4 ${cardBg}`}>
        <p className={`mb-3 text-xs font-semibold uppercase tracking-wider ${subText}`}>
          Select Sem 4 Subject
        </p>
        <div className="flex flex-wrap gap-2">
          {ALL_SUBJECTS.map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => {
                setSelectedSubjectId(sub.id);
                setSelectedUnitIdx(0);
                setAnswers({});
                setSubmitted(false);
              }}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                selectedSubjectId === sub.id
                  ? "bg-indigo-500 text-white"
                  : isLight
                  ? "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                  : "bg-white/5 text-zinc-300 hover:bg-white/10"
              }`}
            >
              {sub.shortName}
              {sub.isAssumedEditable ? " *" : ""}
            </button>
          ))}
        </div>
      </div>

      {/* Subject Header & Unit Selector */}
      <div className={`rounded-2xl border p-5 ${cardBg}`}>
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold">{subject.name}</h2>
              {subject.isAssumedEditable && (
                <span className="rounded-full border border-amber-500/40 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-400">
                  Assumed Syllabus — Editable in Settings
                </span>
              )}
            </div>
            <p className={`mt-1 text-xs ${subText}`}>
              Marks: {subject.marksBreakdown} · Book: {subject.bookSuggestion}
            </p>
          </div>
          <a
            href={subject.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500/15 px-3.5 py-2 text-xs font-semibold text-indigo-400 hover:bg-indigo-500/25"
          >
            {subject.videoLabel}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Unit Tabs */}
        <div className="mt-4 flex flex-wrap gap-2">
          {subject.units.map((u, idx) => (
            <button
              key={u.id}
              type="button"
              onClick={() => {
                setSelectedUnitIdx(idx);
                setAnswers({});
                setSubmitted(false);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                selectedUnitIdx === idx
                  ? "bg-violet-500 text-white"
                  : isLight
                  ? "bg-zinc-100 text-zinc-700"
                  : "bg-white/5 text-zinc-400 hover:text-white"
              }`}
            >
              Unit {u.unitNumber}: {u.title}
            </button>
          ))}
        </div>

        {/* Notes, Formulas, Worked Example */}
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className={`rounded-xl border p-4 ${innerBg}`}>
            <h3 className="flex items-center gap-2 text-sm font-bold text-indigo-400">
              <BookOpen className="h-4 w-4" /> Original Notes
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed">
              {unit.notes.map((n, i) => (
                <li key={i} className="flex gap-2">
                  <ChevronRight className="mt-1 h-3.5 w-3.5 shrink-0 text-indigo-400" />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <div className={`rounded-xl border p-4 ${innerBg}`}>
              <h3 className="text-sm font-bold text-violet-400">
                Key Formulas &amp; Rules
              </h3>
              <ul className="mt-2 space-y-1.5 font-mono text-xs">
                {unit.formulas.map((f, i) => (
                  <li key={i} className="rounded bg-white/5 px-2.5 py-1.5">
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className={`rounded-xl border p-4 ${innerBg}`}>
              <h3 className="text-sm font-bold text-emerald-400">
                Worked Example
              </h3>
              <p className="mt-1.5 text-sm font-medium">
                {unit.workedExample.problem}
              </p>
              <ol className={`mt-2 list-decimal space-y-1 pl-4 text-xs ${subText}`}>
                {unit.workedExample.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
              <p className="mt-2 text-xs font-semibold text-emerald-400">
                Answer: {unit.workedExample.answer}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 10-Question Unit Quiz */}
      <div className={`rounded-2xl border p-5 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
          <h3 className="flex items-center gap-2 text-lg font-bold">
            <Brain className="h-5 w-5 text-indigo-400" />
            Unit {unit.unitNumber} Quiz ({unit.quiz.length} Questions)
          </h3>
          {previousAttempt && (
            <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
              Last Saved: {previousAttempt.score}/{previousAttempt.total} ({previousAttempt.date})
            </span>
          )}
        </div>

        <div className="space-y-4">
          {unit.quiz.map((qq, idx) => {
            const chosen = answers[qq.id];
            return (
              <div key={qq.id} className={`rounded-xl border p-4 ${innerBg}`}>
                <p className="text-sm font-semibold">
                  {idx + 1}. {qq.question}
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {qq.options.map((opt, optIdx) => {
                    const isSelected = chosen === optIdx;
                    const isCorrect = optIdx === qq.correctIndex;
                    let cls = isLight
                      ? "border-zinc-200 bg-white hover:border-indigo-400"
                      : "border-white/10 bg-[#111113] hover:border-indigo-500/50";
                    if (submitted) {
                      if (isCorrect) cls = "border-emerald-500 bg-emerald-500/15 text-emerald-300";
                      else if (isSelected) cls = "border-rose-500 bg-rose-500/15 text-rose-300";
                    } else if (isSelected) {
                      cls = "border-indigo-500 bg-indigo-500/20 text-indigo-300";
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [qq.id]: optIdx }))
                        }
                        className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <p className={`mt-2.5 text-xs ${subText}`}>
                    <CheckCircle2 className="mr-1 inline h-3.5 w-3.5 text-emerald-400" />
                    {qq.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {!submitted ? (
            <button
              type="button"
              onClick={handleSubmitQuiz}
              className="rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white hover:brightness-110"
            >
              Submit &amp; Save Score
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
              className="rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold hover:bg-white/10"
            >
              Retake Quiz
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
