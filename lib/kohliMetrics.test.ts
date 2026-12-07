import test from "node:test";
import assert from "node:assert/strict";
import {
  computeInternationalTotals,
  summarizeIplCareer,
  getLedgerMetricsForFormat,
  filterTimelineByEra,
} from "./kohliMetrics";

test("international totals match accurate December 2026 numbers", () => {
  const totals = computeInternationalTotals();
  assert.equal(totals.matches, 566);
  assert.equal(totals.runs, 28601);
  assert.equal(totals.hundreds, 86);
  assert.equal(totals.fifties, 149);
  assert.equal(totals.highestScore, "254*");
  assert.ok(totals.average > 52.5 && totals.average < 53.5);
});

test("IPL season-by-season ledger reconciles cleanly to December 2026 career totals", () => {
  const ipl = summarizeIplCareer();
  assert.equal(ipl.seasons, 19);
  assert.equal(ipl.matches, 283);
  assert.equal(ipl.totalRuns, 9336);
  assert.equal(ipl.totalHundreds, 9);
  assert.equal(ipl.totalFifties, 68);
  assert.equal(ipl.peakSeason.year, "2016");
  assert.equal(ipl.peakSeason.runs, 973);
  assert.equal(ipl.fastestSeason.year, "2026");
  assert.equal(ipl.fastestSeason.strikeRate, 165.85);
  assert.deepEqual(ipl.championshipYears, ["2025", "2026"]);
  assert.deepEqual(ipl.orangeCapYears, ["2016", "2024"]);
});

test("format ledger switcher returns accurate ODI, Test, T20I, and IPL slices", () => {
  const odi = getLedgerMetricsForFormat("ODI");
  assert.equal(odi.runs, 15183);
  assert.equal(odi.hundreds, 55);
  assert.equal(odi.status, "Active");

  const testStats = getLedgerMetricsForFormat("TEST");
  assert.equal(testStats.runs, 9230);
  assert.equal(testStats.hundreds, 30);
  assert.equal(testStats.status, "Retired (May 2025)");

  const ipl = getLedgerMetricsForFormat("IPL");
  assert.equal(ipl.runs, 9336);
  assert.equal(ipl.hundreds, 9);
});

test("era timeline filter isolates Foundations, Dominance, and Immortality chapters", () => {
  const all = filterTimelineByEra("all");
  const foundations = filterTimelineByEra("foundations");
  const dominance = filterTimelineByEra("dominance");
  const immortality = filterTimelineByEra("immortality");

  assert.equal(foundations.length + dominance.length + immortality.length, all.length);
  assert.ok(immortality.some((e) => e.year === "2026"));
  assert.ok(foundations.some((e) => e.year === "2008"));
});
