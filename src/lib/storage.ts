import { DEFAULT_EXAM_DATES, DEFAULT_PROFILE, DEFAULT_TIMETABLE } from "./data/schedule";
import type { AppState, DayOfWeek, TimetableSlot } from "./data/types";

const STORAGE_KEY = "my_study_agent_state_v1";

export function getKolkataParts(date = new Date()): {
  dateStr: string;
  timeStr: string;
  hour: number;
  minute: number;
  dayOfWeek: DayOfWeek;
} {
  const fmtDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: DEFAULT_PROFILE.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);

  const fmtTime = new Intl.DateTimeFormat("en-GB", {
    timeZone: DEFAULT_PROFILE.timezone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);

  const weekdayShort = new Intl.DateTimeFormat("en-US", {
    timeZone: DEFAULT_PROFILE.timezone,
    weekday: "short",
  }).format(date) as DayOfWeek;

  const [hh, mm] = fmtTime.split(":").map(Number);
  return {
    dateStr: fmtDate,
    timeStr: fmtTime,
    hour: hh,
    minute: mm,
    dayOfWeek: weekdayShort,
  };
}

export function addDaysToDateStr(dateStr: string, delta: number): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + delta));
  return dt.toISOString().slice(0, 10);
}

export function getDayOfWeekForDateStr(dateStr: string): DayOfWeek {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const names: DayOfWeek[] = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return names[dt.getUTCDay()];
}

export function daysBetween(a: string, b: string): number {
  const [y1, m1, d1] = a.split("-").map(Number);
  const [y2, m2, d2] = b.split("-").map(Number);
  const t1 = Date.UTC(y1, m1 - 1, d1);
  const t2 = Date.UTC(y2, m2 - 1, d2);
  return Math.round((t2 - t1) / (1000 * 60 * 60 * 24));
}

export const STATIC_INITIAL_STATE: AppState = {
  version: 1,
  firstUseDate: DEFAULT_PROFILE.startDate,
  theme: "dark",
  ticksByDate: {},
  quizAttempts: {},
  dsaProgress: {},
  examDates: DEFAULT_EXAM_DATES,
  daaEquitySyllabusConfirmed: false,
  lastSyllabusReminderDate: DEFAULT_PROFILE.startDate,
};

export function getDefaultState(): AppState {
  const { dateStr } = getKolkataParts();
  const effectiveFirstUse =
    dateStr < DEFAULT_PROFILE.startDate ? DEFAULT_PROFILE.startDate : dateStr;

  return {
    version: 1,
    firstUseDate: effectiveFirstUse,
    theme: "dark",
    ticksByDate: {},
    quizAttempts: {},
    dsaProgress: {},
    examDates: DEFAULT_EXAM_DATES,
    daaEquitySyllabusConfirmed: false,
    lastSyllabusReminderDate: effectiveFirstUse,
  };
}

export function loadAppState(): AppState {
  if (typeof window === "undefined") return getDefaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = getDefaultState();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const def = getDefaultState();
    return {
      ...def,
      ...parsed,
      ticksByDate: parsed.ticksByDate ?? {},
      quizAttempts: parsed.quizAttempts ?? {},
      dsaProgress: parsed.dsaProgress ?? {},
      examDates: parsed.examDates?.length ? parsed.examDates : def.examDates,
    };
  } catch {
    return getDefaultState();
  }
}

export function saveAppState(state: AppState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota or private browsing
  }
}

export function getMissedTasks(
  state: AppState,
  todayStr: string,
  timetable: TimetableSlot[]
): { date: string; slot: TimetableSlot }[] {
  const minDate =
    state.firstUseDate > DEFAULT_PROFILE.startDate
      ? state.firstUseDate
      : DEFAULT_PROFILE.startDate;

  const missed: { date: string; slot: TimetableSlot }[] = [];
  // Check up to the last 14 days, strictly >= minDate and < todayStr
  for (let offset = 1; offset <= 14; offset++) {
    const dStr = addDaysToDateStr(todayStr, -offset);
    if (dStr < minDate) break;
    const dow = getDayOfWeekForDateStr(dStr);
    const daySlots = timetable.filter(
      (s) => s.day === dow && (s.category === "study" || s.category === "habit")
    );
    const dayTicks = state.ticksByDate[dStr] ?? {};
    for (const slot of daySlots) {
      if (!dayTicks[slot.id]) {
        missed.push({ date: dStr, slot });
      }
    }
  }
  return missed;
}

export function generateIcsCalendar(
  timetable: TimetableSlot[],
  startDateStr: string
): string {
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//My Study Agent//BTech Sem 4 AM2//EN",
    "CALSCALE:GREGORIAN",
    "X-WR-CALNAME:My Study Agent (Sem 4)",
    "X-WR-TIMEZONE:Asia/Kolkata",
  ];

  const dayToByDay: Record<DayOfWeek, string> = {
    Mon: "MO",
    Tue: "TU",
    Wed: "WE",
    Thu: "TH",
    Fri: "FR",
    Sat: "SA",
    Sun: "SU",
  };

  // Generate recurring weekly events for study & habits + 10pm reminder
  for (let i = 0; i < 7; i++) {
    const dStr = addDaysToDateStr(startDateStr, i);
    const dow = getDayOfWeekForDateStr(dStr);
    const ymd = dStr.replaceAll("-", "");
    const slots = timetable.filter((s) => s.day === dow);

    for (const slot of slots) {
      const start = slot.startTime.replace(":", "") + "00";
      const end = slot.endTime.replace(":", "") + "00";
      lines.push(
        "BEGIN:VEVENT",
        `UID:${slot.id}@mystudyagent.local`,
        `DTSTART;TZID=Asia/Kolkata:${ymd}T${start}`,
        `DTEND;TZID=Asia/Kolkata:${ymd}T${end}`,
        `RRULE:FREQ=WEEKLY;BYDAY=${dayToByDay[dow]}`,
        `SUMMARY:${slot.title}`,
        `DESCRIPTION:${slot.loseIfSkipped}`,
        "END:VEVENT"
      );
    }
  }

  // Daily 10:00 PM Tomorrow Preview Reminder (never cuts 10:30 PM sleep)
  const startYmd = startDateStr.replaceAll("-", "");
  lines.push(
    "BEGIN:VEVENT",
    "UID:daily-10pm-preview@mystudyagent.local",
    `DTSTART;TZID=Asia/Kolkata:${startYmd}T220000`,
    `DTEND;TZID=Asia/Kolkata:${startYmd}T221500`,
    "RRULE:FREQ=DAILY",
    "SUMMARY:My Study Agent: Tomorrow Preview (Sleep at 10:30 PM)",
    "DESCRIPTION:Check tomorrow's 5:30 AM wake-up, train recall notes, and classes.",
    "END:VEVENT"
  );

  // Every 3 days DAA & Equity Syllabus reminder
  lines.push(
    "BEGIN:VEVENT",
    "UID:daa-equity-syllabus-3d@mystudyagent.local",
    `DTSTART;TZID=Asia/Kolkata:${startYmd}T180000`,
    `DTEND;TZID=Asia/Kolkata:${startYmd}T181500`,
    "RRULE:FREQ=DAILY;INTERVAL=3",
    "SUMMARY:Add DAA & Equity Official Syllabus in My Study Agent",
    "DESCRIPTION:Update assumed DAA and Equity units in Settings -> Syllabus Editor.",
    "END:VEVENT"
  );

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

export function getActiveTimetable(state: AppState): TimetableSlot[] {
  return state.customTimetable && state.customTimetable.length > 0
    ? state.customTimetable
    : DEFAULT_TIMETABLE;
}
