export type FormatKey = "ALL" | "ODI" | "TEST" | "T20I" | "IPL";

export interface FormatStatRecord {
  key: Exclude<FormatKey, "ALL">;
  label: string;
  span: string;
  status: "Active" | "Retired (May 2025)" | "Retired (June 2024)";
  matches: number;
  innings: number;
  runs: number;
  dismissals: number;
  average: number;
  strikeRate: number;
  hundreds: number;
  fifties: number;
  highestScore: string;
  notOuts: number;
  fours: number;
  sixes: number;
  highlight: string;
  imageUrl: string;
}

export interface CareerEra {
  id: string;
  roman: string;
  indexNumber: string;
  title: string;
  span: string;
  tagline: string;
  summary: string;
  keyNumbers: string[];
  portraitUrl: string;
  accentTheme: "cobalt" | "cream" | "crimson";
}

export interface TimelineEntry {
  year: string;
  eraId: string;
  eraLabel: string;
  title: string;
  subtitle: string;
  formatTag: "International" | "IPL" | "All Formats";
  narrative: string;
  statCallout: string;
  imageUrl: string;
  secondaryImageUrl?: string;
}

export interface IplSeasonRecord {
  year: string;
  matches: number;
  runs: number;
  average: number;
  strikeRate: number;
  hundreds: number;
  fifties: number;
  highestScore: string;
  orangeCap?: boolean;
  champion?: boolean;
  note: string;
}

export interface TopKnock {
  id: string;
  year: string;
  opponent: string;
  score: string;
  format: "T20I" | "ODI" | "Test" | "IPL Final";
  date: string;
  venue: string;
  result: "Won" | "Lost";
  imageUrl: string;
  bgUrl: string;
  headline: string;
  details: string;
}

export interface TrophyRecord {
  id: string;
  year: string;
  title: string;
  editionCount: string;
  venueOrOpponent: string;
  url: string;
  summary: string;
  kohliRole: string;
}

export interface ChaseMetric {
  label: string;
  value: string;
  context: string;
  leaders: { nation: string; figure: string }[];
}

export const CAREER_LAST_UPDATED = "December 2026";

export const FORMAT_STATS: Record<Exclude<FormatKey, "ALL">, FormatStatRecord> = {
  ODI: {
    key: "ODI",
    label: "One Day Internationals",
    span: "2008 — Present",
    status: "Active",
    matches: 318,
    innings: 304,
    runs: 15183,
    dismissals: 257,
    average: 59.07,
    strikeRate: 94.53,
    hundreds: 55,
    fifties: 80,
    highestScore: "183",
    notOuts: 47,
    fours: 1418,
    sixes: 162,
    highlight: "All-time world record 55 ODI centuries; 2nd highest ODI run-scorer ever.",
    imageUrl: "/odi/vk_odi_hero_desktop.jpeg",
  },
  TEST: {
    key: "TEST",
    label: "Test Cricket",
    span: "2011 — 2025",
    status: "Retired (May 2025)",
    matches: 123,
    innings: 210,
    runs: 9230,
    dismissals: 197,
    average: 46.85,
    strikeRate: 55.58,
    hundreds: 30,
    fifties: 31,
    highestScore: "254*",
    notOuts: 13,
    fours: 1027,
    sixes: 30,
    highlight: "Most Test double centuries by an Indian (7) & India's most successful Test captain (40 wins).",
    imageUrl: "/rank/test1.png",
  },
  T20I: {
    key: "T20I",
    label: "T20 Internationals",
    span: "2010 — 2024",
    status: "Retired (June 2024)",
    matches: 125,
    innings: 117,
    runs: 4188,
    dismissals: 86,
    average: 48.69,
    strikeRate: 137.04,
    hundreds: 1,
    fifties: 38,
    highestScore: "122*",
    notOuts: 31,
    fours: 369,
    sixes: 124,
    highlight: "Retired on top as Player of the Final in India's 2024 T20 World Cup triumph.",
    imageUrl: "/rank/t201.png",
  },
  IPL: {
    key: "IPL",
    label: "Indian Premier League",
    span: "2008 — 2026",
    status: "Active",
    matches: 283,
    innings: 274,
    runs: 9336,
    dismissals: 231,
    average: 40.42,
    strikeRate: 134.80,
    hundreds: 9,
    fifties: 68,
    highestScore: "113*",
    notOuts: 43,
    fours: 844,
    sixes: 316,
    highlight: "All-time leading IPL run-scorer, 9 centuries, 2x Orange Cap, back-to-back RCB champion (2025 & 2026).",
    imageUrl: "/ipl/ipl_web.jpeg",
  },
};

export const CAREER_ERAS: CareerEra[] = [
  {
    id: "foundations",
    roman: "I",
    indexNumber: "01",
    title: "FOUNDATION",
    span: "2008 — 2013",
    tagline: "From West Delhi prodigy to World Cup winner.",
    summary:
      "He arrived as a fearless teenager captaining India to the 2008 U-19 World Cup and refused to wait his turn. Within five years he had lifted the 2011 ODI World Cup, conquered Hobart with 133* off 86, and anchored India to the 2013 Champions Trophy.",
    keyNumbers: ["U-19 WC Captain 2008", "CWC Champion 2011", "Hobart 133* (86)"],
    portraitUrl: "/trophies/U19WC.jpeg",
    accentTheme: "cream",
  },
  {
    id: "dominance",
    roman: "II",
    indexNumber: "02",
    title: "DOMINANCE",
    span: "2014 — 2021",
    tagline: "Five Test Maces, 973 IPL runs, No. 1 in every format.",
    summary:
      "The peak that bent modern cricket to his standards. Twin Test centuries on captaincy debut in Adelaide, an untouchable 973-run IPL 2016 campaign, ICC Male Cricketer of the Decade, and simultaneous mastery across Test (937), ODI (911), and T20I (909) rankings.",
    keyNumbers: ["5x ICC Test Mace", "973 Runs IPL 2016", "ICC Decade Player"],
    portraitUrl: "/virat2022.jpg",
    accentTheme: "cobalt",
  },
  {
    id: "immortality",
    roman: "III",
    indexNumber: "03",
    title: "IMMORTALITY",
    span: "2022 — 2026",
    tagline: "55 ODI centuries, global silverware, back-to-back IPL crowns.",
    summary:
      "From the miracle of Melbourne (82* vs Pakistan) and 55 ODI centuries to lifting the 2024 T20 World Cup, 2025 Champions Trophy, bidding farewell to red-ball cricket in May 2025, and powering Royal Challengers Bengaluru to consecutive IPL titles in 2025 and 2026.",
    keyNumbers: ["86 Intl Centuries", "T20WC '24 · CT '25", "IPL Titles '25 & '26"],
    portraitUrl: "/ipl/trophy2.jpeg",
    accentTheme: "crimson",
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    year: "2008",
    eraId: "foundations",
    eraLabel: "1. Foundation",
    title: "The Kuala Lumpur Spark & RCB Draft",
    subtitle: "U-19 World Cup Champion · International & IPL Debut",
    formatTag: "All Formats",
    narrative:
      "Captaining India to the U-19 World Cup title in Malaysia announced a new temperament. Months later he pulled on both the India blue in Dambulla and Royal Challengers Bengaluru red in the inaugural IPL — a loyalty that still holds 19 seasons later.",
    statCallout: "18 years · 1 franchise · 1 country",
    imageUrl: "/trophies/U19WC.jpeg",
    secondaryImageUrl: "/editorial/cricket-still-life.jpg",
  },
  {
    year: "2011",
    eraId: "foundations",
    eraLabel: "1. Foundation",
    title: "Wankhede Glory",
    subtitle: "ICC Cricket World Cup Winner · Test Debut",
    formatTag: "International",
    narrative:
      "A century on World Cup debut in Dhaka set the tone, and a nerve-steadying 35 in an 83-run stand with Gautam Gambhir in the Mumbai final helped India end a 28-year wait. Carrying Sachin Tendulkar on his shoulders became cricket's passing of the torch.",
    statCallout: "World Champion at age 22",
    imageUrl: "/trophies/CWC.jpeg",
    secondaryImageUrl: "/topKnocks/wankhede.jpeg",
  },
  {
    year: "2012",
    eraId: "foundations",
    eraLabel: "1. Foundation",
    title: "The Birth of the Chase Master",
    subtitle: "133* (86) at Hobart · 183 vs Pakistan in Mirpur",
    formatTag: "International",
    narrative:
      "Needing 321 in 40 overs to stay alive in the CB Series, Kohli dismantled Lasith Malinga in Hobart with 133* off 86 balls. Weeks later he chased 330 against Pakistan with his career-best 183. Targets stopped feeling safe.",
    statCallout: "321 chased in 36.4 overs",
    imageUrl: "/topKnocks/vsSL.png",
    secondaryImageUrl: "/topKnocks/hobart.jpeg",
  },
  {
    year: "2014",
    eraId: "dominance",
    eraLabel: "2. Dominance",
    title: "Adelaide Twin Hundreds & Captaincy Dawn",
    subtitle: "115 & 141 vs Australia · T20 World Cup Player of the Tournament",
    formatTag: "International",
    narrative:
      "Stepping in as Test captain at the Adelaide Oval, Kohli answered Mitchell Johnson's bouncers with 115 and 141, choosing to chase 364 on day five instead of playing for survival. Indian Test cricket changed its heartbeat forever.",
    statCallout: "256 runs on Test captaincy debut",
    imageUrl: "/topKnocks/vsAus2014.png",
    secondaryImageUrl: "/topKnocks/adelaide.jpeg",
  },
  {
    year: "2016",
    eraId: "dominance",
    eraLabel: "2. Dominance",
    title: "973 — The Untouchable Summer",
    subtitle: "IPL Orange Cap · 4 Centuries in One Season · Mohali 82*",
    formatTag: "IPL",
    narrative:
      "Four IPL hundreds, 973 runs at an average of 81.08, a 229-run stand with AB de Villiers, and a second consecutive T20 World Cup Player of the Tournament award after his surgical 82* against Australia in Mohali.",
    statCallout: "973 runs · 81.08 avg · 4 IPL tons",
    imageUrl: "/ipl/oc16.jpeg",
    secondaryImageUrl: "/topKnocks/vsAus.png",
  },
  {
    year: "2018",
    eraId: "dominance",
    eraLabel: "2. Dominance",
    title: "Crown Across Every Format",
    subtitle: "937 Test Rating · 911 ODI Rating · ICC Cricketer of the Year",
    formatTag: "International",
    narrative:
      "Conquering England with 593 Test runs and piling up 11 international hundreds in a single calendar year, Kohli swept the ICC Test, ODI, and Sir Garfield Sobers Player of the Year awards while leading India toward five straight ICC Test Maces (2016–2020).",
    statCallout: "No. 1 Test (937) · No. 1 ODI (911)",
    imageUrl: "/trophies/TestMace.jpeg",
    secondaryImageUrl: "/rank/test1.png",
  },
  {
    year: "2022",
    eraId: "immortality",
    eraLabel: "3. Immortality",
    title: "The Miracle of Melbourne",
    subtitle: "82* (53) vs Pakistan · 90,293 at the MCG",
    formatTag: "International",
    narrative:
      "India were 31 for 4 and needed 28 off 8 balls against Haris Rauf. Two back-to-back sixes — the first a straight-bat punch down the ground that defied physics — turned mathematical defeat into the most iconic T20 knock ever played.",
    statCallout: "28 off 8 turned into history",
    imageUrl: "/topKnocks/vsPak.png",
    secondaryImageUrl: "/topKnocks/mcg.jpg",
  },
  {
    year: "2023",
    eraId: "immortality",
    eraLabel: "3. Immortality",
    title: "Fifty in the Cathedral",
    subtitle: "765 World Cup Runs · 50th ODI Century at Wankhede",
    formatTag: "International",
    narrative:
      "In the World Cup semifinal against New Zealand at Wankhede Stadium, with Sachin Tendulkar applauding from the stands, Kohli became the first cricketer in history to reach 50 ODI centuries — finishing the tournament with a record 765 runs.",
    statCallout: "765 runs · 95.62 avg · POTT",
    imageUrl: "/topKnocks/vsNZ.png",
    secondaryImageUrl: "/odi/vk_odi_hero_desktop.jpeg",
  },
  {
    year: "2024",
    eraId: "immortality",
    eraLabel: "3. Immortality",
    title: "Barbados & The Second Orange Cap",
    subtitle: "T20 World Cup Champion · 76 in the Final · 741 IPL Runs",
    formatTag: "All Formats",
    narrative:
      "After blazing 741 runs to win his second IPL Orange Cap, Kohli saved his finest T20I innings for his final bow: a match-winning 76 in the Barbados T20 World Cup final against South Africa, lifting the trophy before retiring from T20Is on top.",
    statCallout: "POTM Final · 741 IPL runs",
    imageUrl: "/trophies/T20WC.jpeg",
    secondaryImageUrl: "/ipl/oc24.jpeg",
  },
  {
    year: "2025",
    eraId: "immortality",
    eraLabel: "3. Immortality",
    title: "Champions Trophy, Test Farewell & 18-Year Wait Ends",
    subtitle: "CT 2025 Winner · Retired from Tests (May 2025) · Maiden IPL Crown",
    formatTag: "All Formats",
    narrative:
      "An unforgettable calendar: Kohli lifted his second ICC Champions Trophy against New Zealand, closed his monumental 123-Test chapter in May 2025 (9,230 runs, 30 tons), and weeks later finally hoisted the IPL Trophy with RCB after 18 seasons, piling up 657 runs.",
    statCallout: "CT '25 · 9,230 Test Runs · IPL '25",
    imageUrl: "/ipl/trophy.jpeg",
    secondaryImageUrl: "/trophies/CT.jpeg",
  },
  {
    year: "2026",
    eraId: "immortality",
    eraLabel: "3. Immortality",
    title: "Back-to-Back Crown & 86th International Hundred",
    subtitle: "IPL 2026 Champion (75* Final POTM) · 55 ODI Tons · 28,601 Intl Runs",
    formatTag: "All Formats",
    narrative:
      "At his most lethal in white-ball cricket: Kohli defended RCB's crown with 675 runs at a career-fastest strike rate of 165.85 — including 105* vs KKR and an unbeaten 75* (42) in the final vs Gujarat Titans — while pushing his ODI century world record to 55 (86 international tons, 28,601 runs).",
    statCallout: "86 Intl 100s · 9,336 IPL Runs · 165.85 SR",
    imageUrl: "/ipl/trophy2.jpeg",
    secondaryImageUrl: "/editorial/stadium-dusk.jpg",
  },
];

export const IPL_SEASONS: IplSeasonRecord[] = [
  { year: "2008", matches: 13, runs: 165, average: 15.0, strikeRate: 105.09, hundreds: 0, fifties: 0, highestScore: "38", note: "Inaugural IPL season straight after U-19 World Cup glory." },
  { year: "2009", matches: 16, runs: 246, average: 22.36, strikeRate: 112.32, hundreds: 0, fifties: 1, highestScore: "50", note: "Helped RCB reach their first-ever IPL final in South Africa." },
  { year: "2010", matches: 16, runs: 307, average: 27.9, strikeRate: 144.81, hundreds: 0, fifties: 1, highestScore: "58", note: "Breakout middle-order aggressor with a 144+ strike rate." },
  { year: "2011", matches: 16, runs: 557, average: 46.41, strikeRate: 121.08, hundreds: 0, fifties: 4, highestScore: "71", note: "Only player retained by RCB; second-highest scorer of the season." },
  { year: "2012", matches: 16, runs: 364, average: 28.0, strikeRate: 111.65, hundreds: 0, fifties: 2, highestScore: "73*", note: "Transitioned into RCB's core leadership group." },
  { year: "2013", matches: 16, runs: 634, average: 45.28, strikeRate: 138.73, hundreds: 0, fifties: 6, highestScore: "99", note: "First full season as RCB captain; fell one short of a maiden IPL ton." },
  { year: "2014", matches: 14, runs: 359, average: 27.61, strikeRate: 122.1, hundreds: 0, fifties: 2, highestScore: "73", note: "Anchored the middle order through a rebuild season." },
  { year: "2015", matches: 16, runs: 505, average: 45.9, strikeRate: 130.82, hundreds: 0, fifties: 3, highestScore: "82*", note: "Foraged the iconic 215* stand with AB de Villiers vs Mumbai Indians." },
  { year: "2016", matches: 16, runs: 973, average: 81.08, strikeRate: 152.03, hundreds: 4, fifties: 7, highestScore: "113*", orangeCap: true, note: "All-time single-season IPL record (973 runs, 4 centuries, Orange Cap)." },
  { year: "2017", matches: 10, runs: 308, average: 30.8, strikeRate: 122.22, hundreds: 0, fifties: 4, highestScore: "64", note: "Returned mid-season from shoulder injury with four fifties in 10 games." },
  { year: "2018", matches: 14, runs: 530, average: 48.18, strikeRate: 139.1, hundreds: 0, fifties: 4, highestScore: "92*", note: "Back past 500 runs with dominant batting at Chinnaswamy." },
  { year: "2019", matches: 14, runs: 464, average: 33.14, strikeRate: 141.46, hundreds: 1, fifties: 2, highestScore: "100", note: "5th IPL century against Kolkata Knight Riders at Eden Gardens." },
  { year: "2020", matches: 15, runs: 466, average: 42.36, strikeRate: 121.35, hundreds: 0, fifties: 3, highestScore: "90*", note: "Steered RCB back into the UAE playoffs." },
  { year: "2021", matches: 15, runs: 405, average: 28.92, strikeRate: 119.46, hundreds: 0, fifties: 3, highestScore: "72*", note: "Final season as RCB captain; reached playoffs again." },
  { year: "2022", matches: 16, runs: 341, average: 22.73, strikeRate: 115.98, hundreds: 0, fifties: 2, highestScore: "73", note: "Match-winning 73 vs Gujarat Titans sealed RCB's playoff berth." },
  { year: "2023", matches: 14, runs: 639, average: 53.25, strikeRate: 139.82, hundreds: 2, fifties: 6, highestScore: "101*", note: "Back-to-back centuries vs SRH & GT to surpass Chris Gayle's record." },
  { year: "2024", matches: 15, runs: 741, average: 61.75, strikeRate: 154.69, hundreds: 1, fifties: 5, highestScore: "113*", orangeCap: true, note: "Second Orange Cap & 8th IPL century; sparked RCB's 6-win streak." },
  { year: "2025", matches: 15, runs: 657, average: 54.75, strikeRate: 144.71, hundreds: 0, fifties: 8, highestScore: "73*", champion: true, note: "Maiden IPL Championship! 8 fifties as RCB defeated PBKS in the final." },
  { year: "2026", matches: 16, runs: 675, average: 56.25, strikeRate: 165.85, hundreds: 1, fifties: 5, highestScore: "105*", champion: true, note: "Back-to-Back Champions! Career-fastest 165.85 SR, 9th IPL ton (105* vs KKR) & Final POTM 75* (42) vs GT." },
];

export const CHASE_METRICS: ChaseMetric[] = [
  {
    label: "Runs in International Chases",
    value: "11,420+",
    context: "All International Formats Combined",
    leaders: [
      { nation: "Sri Lanka", figure: "2,180+" },
      { nation: "West Indies", figure: "1,910+" },
      { nation: "Australia", figure: "1,940+" },
    ],
  },
  {
    label: "Centuries in Run Chases",
    value: "31",
    context: "Most by any batter in cricket history",
    leaders: [
      { nation: "Sri Lanka", figure: "10 tons" },
      { nation: "Australia", figure: "8 tons" },
      { nation: "West Indies", figure: "7 tons" },
    ],
  },
  {
    label: "Avg in Successful ODI Chases",
    value: "90.82",
    context: "All-time World Record in winning chases",
    leaders: [
      { nation: "Sri Lanka", figure: "95.84 avg" },
      { nation: "England", figure: "86.40 avg" },
      { nation: "South Africa", figure: "84.90 avg" },
    ],
  },
  {
    label: "Avg in Successful T20I Chases",
    value: "78.61",
    context: "Highest in T20I history (min. 1,000 runs)",
    leaders: [
      { nation: "Sri Lanka", figure: "84.00 avg" },
      { nation: "Pakistan", figure: "70.29 avg" },
      { nation: "Australia", figure: "67.80 avg" },
    ],
  },
];

export const PEAK_RANKINGS = [
  {
    format: "Test",
    rank: 1,
    rating: 937,
    year: 2018,
    note: "Highest Test rating ever achieved by an Indian batter",
    imageUrl: ["/rank/test1.png", "/rank/test2.png"],
  },
  {
    format: "ODI",
    rank: 1,
    rating: 911,
    year: 2018,
    note: "1,258 consecutive days perched atop the ICC ODI table",
    imageUrl: ["/rank/odi1.png", "/rank/odi2.png"],
  },
  {
    format: "T20I",
    rank: 1,
    rating: 909,
    year: 2014,
    note: "First batter in history to cross 900 rating points in all 3 formats",
    imageUrl: ["/rank/t201.png", "/rank/t202.png"],
  },
];

export const TOP_KNOCKS: TopKnock[] = [
  {
    id: "mcg-2022",
    year: "2022",
    opponent: "Pakistan",
    score: "82* (53)",
    format: "T20I",
    date: "Oct 23, 2022",
    venue: "Melbourne Cricket Ground",
    result: "Won",
    imageUrl: "/topKnocks/vsPak.png",
    bgUrl: "/topKnocks/mcg.jpg",
    headline: "28 Off 8 — The Shot of an Emperor",
    details:
      "With India reeling at 31/4 in front of 90,293 fans at the MCG and needing 28 runs from the final 8 deliveries against Shaheen Afridi, Haris Rauf, and Naseem Shah, Kohli struck two unforgettable back-to-back sixes off Rauf to author the greatest chase in T20 history.",
  },
  {
    id: "ipl-final-2026",
    year: "2026",
    opponent: "Gujarat Titans",
    score: "75* (42)",
    format: "IPL Final",
    date: "May 2026",
    venue: "IPL 2026 Final",
    result: "Won",
    imageUrl: "/rank/t202.png",
    bgUrl: "/editorial/stadium-dusk.jpg",
    headline: "Back-to-Back Crown at 178 Strike Rate",
    details:
      "Capping his most explosive IPL season ever (675 runs at a 165.85 strike rate), Kohli walked into the 2026 final with relentless intent — blasting an unbeaten 75 off 42 balls to claim Player of the Match and deliver Royal Challengers Bengaluru's second straight IPL title.",
  },
  {
    id: "wankhede-2023",
    year: "2023",
    opponent: "New Zealand",
    score: "117 (113)",
    format: "ODI",
    date: "Nov 15, 2023",
    venue: "Wankhede Stadium, Mumbai",
    result: "Won",
    imageUrl: "/topKnocks/vsNZ.png",
    bgUrl: "/topKnocks/wankhede.jpeg",
    headline: "50th ODI Century Before the Master",
    details:
      "In the 2023 World Cup semifinal at Wankhede Stadium, with Sachin Tendulkar watching from the stands, Kohli became the first batter ever to reach 50 ODI hundreds — a record he has since stretched to an extraordinary 55 ODI centuries as of December 2026.",
  },
  {
    id: "mohali-2016",
    year: "2016",
    opponent: "Australia",
    score: "82* (51)",
    format: "T20I",
    date: "Mar 27, 2016",
    venue: "PCA Stadium, Mohali",
    result: "Won",
    imageUrl: "/topKnocks/vsAus.png",
    bgUrl: "/topKnocks/mohali.jpg",
    headline: "Pure Geometry Under Knockout Pressure",
    details:
      "With India needing 39 off the last 18 balls in a virtual T20 World Cup quarterfinal, Kohli turned batting into surgical sprint-running and gap precision — never swinging blindly, dismantling Faulkner and Coulter-Nile with classical strokes.",
  },
  {
    id: "adelaide-2014",
    year: "2014",
    opponent: "Australia",
    score: "115 & 141",
    format: "Test",
    date: "Dec 9–13, 2014",
    venue: "Adelaide Oval",
    result: "Lost",
    imageUrl: "/topKnocks/vsAus2014.png",
    bgUrl: "/topKnocks/adelaide.jpeg",
    headline: "Twin Centuries on Test Captaincy Debut",
    details:
      "Leading India in Tests for the first time, Kohli wore a bouncer on his helmet first ball and replied with 115 and 141. Refusing to settle for a draw while chasing 364 on day five, he forged the fearless identity that drove India to five straight ICC Test Maces.",
  },
  {
    id: "hobart-2012",
    year: "2012",
    opponent: "Sri Lanka",
    score: "133* (86)",
    format: "ODI",
    date: "Feb 28, 2012",
    venue: "Bellerive Oval, Hobart",
    result: "Won",
    imageUrl: "/topKnocks/vsSL.png",
    bgUrl: "/topKnocks/hobart.jpeg",
    headline: "321 Chased in 36.4 Overs",
    details:
      "Needing a bonus-point victory by chasing 321 inside 40 overs to stay alive in the CB Series, a 23-year-old Kohli took Lasith Malinga for 24 in one over and finished unbeaten on 133 off 86 balls — announcing the Chase Master to the world.",
  },
];

export const TROPHY_VAULT: TrophyRecord[] = [
  {
    id: "ipl-25-26",
    year: "2025 & 2026",
    title: "IPL Championship (2x)",
    editionCount: "Back-to-Back Titles",
    venueOrOpponent: "vs PBKS (2025) · vs GT (2026)",
    url: "/trophies/IPL.jpeg",
    summary:
      "After 18 years of unwavering loyalty to Royal Challengers Bengaluru, Virat Kohli lifted his maiden IPL title in 2025 and immediately defended the crown in 2026 with a Player of the Match 75* (42) in the final.",
    kohliRole: "1,332 combined runs across the two championship campaigns",
  },
  {
    id: "ct-13-25",
    year: "2013 & 2025",
    title: "ICC Champions Trophy (2x)",
    editionCount: "Two-Time Winner",
    venueOrOpponent: "vs England (2013) · vs New Zealand (2025)",
    url: "/trophies/CT.jpeg",
    summary:
      "Top-scored for India in the rain-shortened 2013 final at Edgbaston, then returned 12 years later as India's ODI anchor to capture a second Champions Trophy title in 2025.",
    kohliRole: "Clutch knockout anchor across two different generations",
  },
  {
    id: "t20wc-2024",
    year: "2024",
    title: "ICC T20 World Cup",
    editionCount: "Barbados Triumph",
    venueOrOpponent: "Final vs South Africa",
    url: "/trophies/T20WC.jpeg",
    summary:
      "Ending India's 11-year ICC silverware drought in Bridgetown, Kohli steadied a 34/3 collapse with a match-winning 76 off 59 balls against South Africa, claiming Player of the Final before signing off from T20Is.",
    kohliRole: "Player of the Final — 76 (59) vs South Africa",
  },
  {
    id: "test-mace",
    year: "2016 — 2020",
    title: "ICC Test Mace (5x)",
    editionCount: "5 Consecutive Years No. 1",
    venueOrOpponent: "World Test Dominance",
    url: "/trophies/TestMace.jpeg",
    summary:
      "Under Virat Kohli's leadership, India built an all-condition pace battery, won a historic Test series in Australia, and held the No. 1 Test ranking for five consecutive years.",
    kohliRole: "India's most successful Test captain — 40 wins in 68 Tests",
  },
  {
    id: "cwc-2011",
    year: "2011",
    title: "ICC Cricket World Cup",
    editionCount: "Wankhede Triumph",
    venueOrOpponent: "Final vs Sri Lanka",
    url: "/trophies/CWC.jpeg",
    summary:
      "Opened the tournament with an unbeaten hundred against Bangladesh and forged a crucial 83-run partnership with Gautam Gambhir in the Mumbai final as India lifted the World Cup at home.",
    kohliRole: "Crucial 35 in the final & 282 tournament runs at age 22",
  },
  {
    id: "u19-2008",
    year: "2008",
    title: "ICC U-19 World Cup",
    editionCount: "Captain · Malaysia",
    venueOrOpponent: "Final vs South Africa",
    url: "/trophies/U19WC.jpeg",
    summary:
      "Led India's U-19 side to an unbeaten title run in Kuala Lumpur, showcasing the fierce competitiveness and leadership edge that would define the next two decades of world cricket.",
    kohliRole: "Winning Captain — 235 runs including a century vs West Indies",
  },
];

export const IPL_PARTNERSHIPS = [
  {
    runs: "229",
    match: "vs Gujarat Lions · May 14, 2016 · Bengaluru",
    partners: "Virat Kohli (109) & AB de Villiers (129*)",
    note: "The highest partnership in IPL history — 16 overs of pure carnage at the M. Chinnaswamy Stadium where both batters notched centuries in the same innings.",
    imageUrl: "/ipl/vsGL.jpeg",
  },
  {
    runs: "215*",
    match: "vs Mumbai Indians · May 10, 2015 · Wankhede",
    partners: "Virat Kohli (82*) & AB de Villiers (133*)",
    note: "The second-highest stand in IPL history — an unbroken 215-run clinic at Wankhede that powered RCB to 235/1.",
    imageUrl: "/ipl/vsMI.jpeg",
  },
];

export const ORANGE_CAP_SEASONS = [
  {
    year: "2016",
    title: "973 — THE PEAK",
    runs: "973 RUNS",
    avg: "81.08 AVG",
    sr: "152.03 SR",
    centuries: "4 CENTURIES",
    imageUrl: "/ipl/oc16.jpeg",
    details:
      "The single greatest batting campaign in franchise T20 history. Four hundreds, seven fifties, and 973 runs in 16 innings — a benchmark untouched a decade later.",
  },
  {
    year: "2024",
    title: "741 — THE SECOND CROWN",
    runs: "741 RUNS",
    avg: "61.75 AVG",
    sr: "154.69 SR",
    centuries: "1 CENTURY",
    imageUrl: "/ipl/oc24.jpeg",
    details:
      "Reinvented his powerplay tempo with a 154.69 strike rate to capture his second Orange Cap, powering RCB's miraculous six-match winning surge into the playoffs.",
  },
];

export const IPL_CHAMPIONSHIPS = [
  {
    year: "2025",
    label: "Maiden IPL Title",
    opponent: "Champions vs Punjab Kings",
    statsLine: "657 Runs · 54.75 Avg · 144.71 SR · 8 Fifties",
    imageUrl: "/ipl/trophy.jpeg",
    details:
      "Eighteen seasons of heartbreak turned into catharsis. Kohli anchored RCB all campaign with eight half-centuries as Bengaluru clinched their long-awaited maiden IPL championship against Punjab Kings.",
  },
  {
    year: "2026",
    label: "Back-to-Back Dynasty",
    opponent: "Champions vs Gujarat Titans",
    statsLine: "675 Runs · 56.25 Avg · 165.85 SR · Final POTM 75* (42)",
    imageUrl: "/ipl/trophy2.jpeg",
    details:
      "Not content with one crown, Kohli shifted into his highest gear ever — striking at 165.85 across 16 matches, hammering his 9th IPL century (105* vs KKR), and hitting an unbeaten 75* off 42 balls in the final against Gujarat Titans to defend the trophy.",
  },
];
