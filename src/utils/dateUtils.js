export const INTERNSHIP_START = "2026-06-25";
export const INTERNSHIP_END = "2026-07-25";

export function isWithinInternship(date) {
  return date >= INTERNSHIP_START && date <= INTERNSHIP_END;
}

export function formatDiaryDate(dateStr) {
  if (!dateStr) return "";
  try {
    const d = new Date(`${dateStr}T00:00:00Z`);
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
      weekday: "long",
      timeZone: "UTC",
    }).format(d);
  } catch {
    return dateStr;
  }
}

export function formatShortDate(dateStr) {
  if (!dateStr) return "";
  try {
    const d = new Date(`${dateStr}T00:00:00Z`);
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    }).format(d);
  } catch {
    return dateStr;
  }
}

export function getDayNumber(dateStr) {
  const start = Date.parse(`${INTERNSHIP_START}T00:00:00Z`);
  const current = Date.parse(`${dateStr}T00:00:00Z`);
  return Math.round((current - start) / 86400000) + 1;
}

export function getReadingTime(text) {
  if (!text) return 1;
  const words = text.trim().split(/\s+/).filter(Boolean);
  return Math.max(1, Math.ceil(words.length / 200));
}
