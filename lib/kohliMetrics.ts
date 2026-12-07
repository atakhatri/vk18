import {
  FORMAT_STATS,
  IPL_SEASONS,
  TIMELINE_ENTRIES,
  type FormatKey,
  type IplSeasonRecord,
  type TimelineEntry,
} from "../data/kohli_chronicle";

export interface CombinedCareerTotals {
  matches: number;
  innings: number;
  runs: number;
  dismissals: number;
  average: number;
  hundreds: number;
  fifties: number;
  fours: number;
  sixes: number;
  highestScore: string;
}

export function computeInternationalTotals(): CombinedCareerTotals {
  const intl = [FORMAT_STATS.TEST, FORMAT_STATS.ODI, FORMAT_STATS.T20I];
  const matches = intl.reduce((sum, f) => sum + f.matches, 0);
  const innings = intl.reduce((sum, f) => sum + f.innings, 0);
  const runs = intl.reduce((sum, f) => sum + f.runs, 0);
  const dismissals = intl.reduce((sum, f) => sum + f.dismissals, 0);
  const hundreds = intl.reduce((sum, f) => sum + f.hundreds, 0);
  const fifties = intl.reduce((sum, f) => sum + f.fifties, 0);
  const fours = intl.reduce((sum, f) => sum + f.fours, 0);
  const sixes = intl.reduce((sum, f) => sum + f.sixes, 0);
  const average = Number((runs / dismissals).toFixed(2));

  return {
    matches,
    innings,
    runs,
    dismissals,
    average,
    hundreds,
    fifties,
    fours,
    sixes,
    highestScore: "254*",
  };
}

export interface IplAggregateSummary {
  seasons: number;
  matches: number;
  totalRuns: number;
  totalHundreds: number;
  totalFifties: number;
  peakSeason: IplSeasonRecord;
  fastestSeason: IplSeasonRecord;
  championshipYears: string[];
  orangeCapYears: string[];
}

export function summarizeIplCareer(seasons: IplSeasonRecord[] = IPL_SEASONS): IplAggregateSummary {
  const matches = seasons.reduce((sum, s) => sum + s.matches, 0);
  const totalRuns = seasons.reduce((sum, s) => sum + s.runs, 0);
  const totalHundreds = seasons.reduce((sum, s) => sum + s.hundreds, 0);
  const totalFifties = seasons.reduce((sum, s) => sum + s.fifties, 0);

  const peakSeason = seasons.reduce((best, s) => (s.runs > best.runs ? s : best), seasons[0]);
  const fastestSeason = seasons.reduce(
    (best, s) => (s.strikeRate > best.strikeRate ? s : best),
    seasons[0],
  );

  return {
    seasons: seasons.length,
    matches,
    totalRuns,
    totalHundreds,
    totalFifties,
    peakSeason,
    fastestSeason,
    championshipYears: seasons.filter((s) => s.champion).map((s) => s.year),
    orangeCapYears: seasons.filter((s) => s.orangeCap).map((s) => s.year),
  };
}

export function getLedgerMetricsForFormat(format: FormatKey): {
  title: string;
  span: string;
  status: string;
  matches: number;
  innings: number;
  runs: number;
  average: number;
  hundreds: number;
  fifties: number;
  highestScore: string;
  strikeRate?: number;
  highlight: string;
  imageUrl: string;
} {
  if (format === "ALL") {
    const totals = computeInternationalTotals();
    return {
      title: "All International Formats",
      span: "2008 — Present (Active in ODIs)",
      status: "2nd Highest Run-Scorer in History",
      matches: totals.matches,
      innings: totals.innings,
      runs: totals.runs,
      average: totals.average,
      hundreds: totals.hundreds,
      fifties: totals.fifties,
      highestScore: totals.highestScore,
      highlight:
        "28,601 international runs & 86 centuries across 566 matches — holding the all-time world record of 55 ODI centuries.",
      imageUrl: "/virat2022.jpg",
    };
  }

  const f = FORMAT_STATS[format];
  return {
    title: f.label,
    span: f.span,
    status: f.status,
    matches: f.matches,
    innings: f.innings,
    runs: f.runs,
    average: f.average,
    hundreds: f.hundreds,
    fifties: f.fifties,
    highestScore: f.highestScore,
    strikeRate: f.strikeRate,
    highlight: f.highlight,
    imageUrl: f.imageUrl,
  };
}

export function filterTimelineByEra(
  eraId: string | "all",
  entries: TimelineEntry[] = TIMELINE_ENTRIES,
): TimelineEntry[] {
  if (eraId === "all") return entries;
  return entries.filter((entry) => entry.eraId === eraId);
}

export function formatIndianNumber(n: number): string {
  return n.toLocaleString("en-US");
}
