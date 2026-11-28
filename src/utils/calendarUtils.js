export function getDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

/**
 * Returns ISO day-of-week for the 1st of given year & month (1-indexed).
 * 1 = Monday, 2 = Tuesday, ..., 7 = Sunday
 */
export function getFirstDayOfWeek(year, month) {
  const day = new Date(year, month - 1, 1).getDay();
  return day === 0 ? 7 : day;
}

export function buildMonthCalendar(year, month) {
  const totalDays = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfWeek(year, month); // 1 = Mon ... 7 = Sun

  const days = [];
  // Number of leading empty cells before Monday
  const leadingBlanks = firstDay - 1;
  for (let i = 0; i < leadingBlanks; i++) {
    days.push(null);
  }

  for (let d = 1; d <= totalDays; d++) {
    const dayStr = String(d).padStart(2, "0");
    const monthStr = String(month).padStart(2, "0");
    const isoDate = `${year}-${monthStr}-${dayStr}`;
    const isInternship = isoDate >= "2026-06-25" && isoDate <= "2026-07-25";

    days.push({
      dayNumber: d,
      isoDate,
      isInternship,
      weekday: (firstDay - 1 + (d - 1)) % 7 + 1,
    });
  }

  return days;
}
