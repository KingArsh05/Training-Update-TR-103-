import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.resolve(__dirname, "../src/data/diary/entries.json");
const rawData = JSON.parse(fs.readFileSync(jsonPath, "utf8"));

console.log("==========================================");
console.log("  DIARY DATA INTEGRITY & ROUTING AUDIT    ");
console.log("==========================================");

let hasFailures = false;

// 1. Total records check
if (rawData.length !== 31) {
  console.error(`❌ Expected 31 entries, got ${rawData.length}`);
  hasFailures = true;
} else {
  console.log(`✅ Total diary records: 31 entries`);
}

// 2. Normalization logic identical to src/data/diary/index.js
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

const diaryEntries = rawData.map(normalizeEntry).sort((a, b) => a.date.localeCompare(b.date));
const diaryByDate = new Map(diaryEntries.map((e) => [e.date, e]));

function isValidDiaryDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function getDiaryByDate(date) {
  if (!date || typeof date !== "string") return null;
  return diaryByDate.get(date) ?? null;
}

function getAdjacentDiaryEntries(date) {
  const index = diaryEntries.findIndex((e) => e.date === date);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? diaryEntries[index - 1] : null,
    next: index < diaryEntries.length - 1 ? diaryEntries[index + 1] : null,
  };
}

// 3. Continuous date sequence check (2026-06-25 to 2026-07-25)
const expectedDates = [];
let cur = new Date("2026-06-25T00:00:00Z");
const end = new Date("2026-07-25T00:00:00Z");
while (cur <= end) {
  expectedDates.push(cur.toISOString().slice(0, 10));
  cur.setUTCDate(cur.getUTCDate() + 1);
}

const seenDates = new Set();
let invalidDates = 0;
let duplicateDates = 0;
let missingSections = 0;

expectedDates.forEach((date, idx) => {
  const dayNum = idx + 1;
  const entry = getDiaryByDate(date);

  if (!entry) {
    console.error(`❌ Missing entry for date: ${date} (Day ${dayNum})`);
    hasFailures = true;
    return;
  }

  if (seenDates.has(entry.date)) {
    console.error(`❌ Duplicate date detected: ${entry.date}`);
    duplicateDates++;
    hasFailures = true;
  }
  seenDates.add(entry.date);

  if (!isValidDiaryDate(entry.date)) {
    console.error(`❌ Invalid diary date: ${entry.date}`);
    invalidDates++;
    hasFailures = true;
  }

  if (entry.dayNum !== dayNum) {
    console.error(`❌ Day number mismatch on ${date}: expected ${dayNum}, got ${entry.dayNum}`);
    hasFailures = true;
  }

  if (!entry.title || typeof entry.title !== "string" || !entry.title.trim()) {
    console.error(`❌ Missing title for ${date}`);
    hasFailures = true;
  }

  if (!entry.summary || typeof entry.summary !== "string" || !entry.summary.trim()) {
    console.error(`❌ Missing summary for ${date}`);
    hasFailures = true;
  }

  // Required sections check
  const requiredSections = ["sod", "challenges", "learned", "timeSpent", "eod", "experience"];
  requiredSections.forEach((sec) => {
    if (!entry[sec] || (Array.isArray(entry[sec]) && entry[sec].length === 0)) {
      console.error(`❌ Missing required section "${sec}" on ${date}`);
      missingSections++;
      hasFailures = true;
    }
  });

  // Test adjacency navigation
  const { previous, next } = getAdjacentDiaryEntries(date);
  if (dayNum === 1 && previous !== null) {
    console.error(`❌ Day 1 should have previous === null, got ${previous?.date}`);
    hasFailures = true;
  }
  if (dayNum === 31 && next !== null) {
    console.error(`❌ Day 31 should have next === null, got ${next?.date}`);
    hasFailures = true;
  }
  if (dayNum > 1 && (!previous || previous.date !== expectedDates[idx - 1])) {
    console.error(`❌ Day ${dayNum} previous entry mismatch. Expected ${expectedDates[idx - 1]}, got ${previous?.date}`);
    hasFailures = true;
  }
  if (dayNum < 31 && (!next || next.date !== expectedDates[idx + 1])) {
    console.error(`❌ Day ${dayNum} next entry mismatch. Expected ${expectedDates[idx + 1]}, got ${next?.date}`);
    hasFailures = true;
  }
});

console.log(`✅ Date Range: ${expectedDates[0]} to ${expectedDates[expectedDates.length - 1]}`);
console.log(`✅ Invalid dates: ${invalidDates}`);
console.log(`✅ Duplicate dates: ${duplicateDates}`);
console.log(`✅ Missing required sections: ${missingSections}`);

// 4. Test Invalid route lookups & rejection
const invalidLookups = ["undefined", null, undefined, "2026-99-99", "2026-06-24", "2026-07-26", ""];
invalidLookups.forEach((val) => {
  const res = getDiaryByDate(val);
  if (res !== null) {
    console.error(`❌ Expected getDiaryByDate(${val}) to return null, got object`);
    hasFailures = true;
  }
});
console.log(`✅ Invalid route parameters safely rejected with null`);

if (hasFailures) {
  console.error("\n❌ AUDIT FAILED WITH DATA OR ROUTING ERRORS!");
  process.exit(1);
} else {
  console.log("\n✨ ALL 31 DIARY ENTRIES AND ROUTING CONTRACTS VERIFIED 100% PASS!");
  process.exit(0);
}
