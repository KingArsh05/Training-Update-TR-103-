import entriesData from "./entries.json";

/**
 * Canonical Diary Entry Data Contract
 *
 * Each raw entry from entries.json has:
 * - id: "YYYY-MM-DD" (canonical date string)
 * - dayNum: number (1 to 31)
 * - title: string
 * - summary: string
 * - week: number (1 to 5)
 * - category: string
 * - portal: string
 * - tags: string[]
 * - isFeatured: boolean
 * - images: string[]
 * - sod: string[] (tasks)
 * - challenges: string[] (paragraphs)
 * - learned: string[] (paragraphs)
 * - timeSpent: string[] (paragraphs)
 * - eod: string[] (outcomes)
 * - experience: string[] (paragraphs)
 * - takeaway: string
 *
 * Normalization ensures both `date` and `id` exist and equal the canonical YYYY-MM-DD string,
 * preventing any undefined property access across components.
 */
function normalizeEntry(raw) {
  const canonicalDate = raw.date ?? raw.id;
  return {
    ...raw,
    id: canonicalDate,
    date: canonicalDate,
    day: raw.dayNum,
    dayNum: raw.dayNum,
  };
}

export const diaryEntries = entriesData
  .map(normalizeEntry)
  .sort((a, b) => a.date.localeCompare(b.date));

export const diaryByDate = new Map(diaryEntries.map((e) => [e.date, e]));

export function getDiaryByDate(date) {
  if (!date || typeof date !== "string") return null;
  return diaryByDate.get(date) ?? null;
}

export function getAdjacentDiaryEntries(date) {
  const index = diaryEntries.findIndex((e) => e.date === date);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? diaryEntries[index - 1] : null,
    next: index < diaryEntries.length - 1 ? diaryEntries[index + 1] : null,
  };
}

export function getFeaturedEntries() {
  return diaryEntries.filter((e) => e.isFeatured);
}

export function getEntriesByWeek(week) {
  const weekNum = Number(week);
  return diaryEntries.filter((e) => e.week === weekNum);
}

export const diarySectionsConfig = [
  { key: "sod", title: "Start of the Day (SOD)", type: "tasks" },
  { key: "challenges", title: "Challenges & Debugging", type: "paragraphs" },
  { key: "learned", title: "What I Learned", type: "paragraphs" },
  { key: "timeSpent", title: "Time Spent", type: "paragraphs" },
  { key: "eod", title: "End of the Day (EOD)", type: "outcomes" },
  { key: "experience", title: "My Today's Experience", type: "paragraphs" },
];
