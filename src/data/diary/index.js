import entriesData from "./entries.json";

export const diaryEntries = [...entriesData].sort((a, b) => a.id.localeCompare(b.id));

export const diaryByDate = new Map(diaryEntries.map((e) => [e.id, e]));

export function getDiaryByDate(date) {
  return diaryByDate.get(date) ?? null;
}

export function getFeaturedEntries() {
  return diaryEntries.filter((e) => e.isFeatured);
}

export function getEntriesByWeek(week) {
  return diaryEntries.filter((e) => e.week === week);
}

export const diarySectionsConfig = [
  { key: "sod", title: "Start of the Day (SOD)", type: "tasks" },
  { key: "challenges", title: "Challenges & Debugging", type: "paragraphs" },
  { key: "learned", title: "What I Learned", type: "paragraphs" },
  { key: "timeSpent", title: "Time Spent", type: "paragraphs" },
  { key: "eod", title: "End of the Day (EOD)", type: "outcomes" },
  { key: "experience", title: "My Today's Experience", type: "paragraphs" },
];
