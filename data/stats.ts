// --- Data (VK18 Theme) ---
import {
    Trophy,
    BarChart3,
    Target,
    Award,
    Zap,
    HomeIcon,
    Flame,
    TrophyIcon,
} from "lucide-react";

interface Stat {
    label: string;
    value: string;
    sub: string;
    icon: React.ElementType;
    imageUrl?: string;
    details?: centuriesDetail[] | runsDetail[] | avgDetail[] | potsDetail[] | highScoreDetail[] | captaincyDetail[] | fiftiesDetail[] | awardsDetail[];
}

interface centuriesDetail {
    nation: string;
    centuries: number;
}

interface runsDetail {
    nation: string;
    runs: string | number;
}

interface avgDetail {
    nation: string;
    avg: number;
}

interface potsDetail {
    nation: string;
    pots: number;
}

interface highScoreDetail {
    nation: string;
    highScore: number;
}

interface captaincyDetail {
    format: string;
    winPercentage: number;
}

interface fiftiesDetail {
    nation: string;
    fifties: number;
}

interface awardsDetail {
    awards: string;
    years: number | string;
}

const STATS: Stat[] = [
    {
        label: "Intl. Centuries",
        value: "86",
        sub: "55 ODI · 30 Test · 1 T20I",
        icon: Trophy,
        imageUrl: "/odi/vk_odi_hero_desktop.jpeg",
        details: [{ nation: "Australia", centuries: 17 }, { nation: "Sri Lanka", centuries: 15 }, { nation: "West Indies", centuries: 12 }],
    },
    {
        label: "Intl. Runs",
        value: "28,601",
        sub: "2nd Highest All-Time",
        icon: BarChart3,
        imageUrl: "/virat2022.jpg",
        details: [{ nation: "Australia", runs: "5,600+" }, { nation: "Sri Lanka", runs: "4,100+" }, { nation: "West Indies", runs: "4,000+" }],
    },
    {
        label: "Batting Avg",
        value: "52.96",
        sub: "Across 566 Internationals",
        icon: Target,
        imageUrl: "/odi/vk_odi_avg.png",
        details: [{ nation: "ODI Avg", avg: 59.07 }, { nation: "T20I Avg", avg: 48.69 }, { nation: "Test Avg", avg: 46.85 }],
    },
    {
        label: "Player of Series",
        value: "22+",
        sub: "Highest in Internationals",
        icon: Award,
        imageUrl: "/trophies/T20WC.jpeg",
        details: [{ nation: "Australia", pots: 5 }, { nation: "Sri Lanka", pots: 4 }, { nation: "England", pots: 6 }],
    },
    {
        label: "Highest Score", value: "254*", sub: "vs South Africa", icon: Zap, imageUrl: "/rank/test1.png", details: [{ nation: "New Zealand", highScore: 211 }, { nation: "Sri Lanka", highScore: 243 }, { nation: "England", highScore: 235 }]
    },
    { label: "Captaincy Wins", value: "64%", sub: "Overall (40 Test Wins)", icon: HomeIcon, imageUrl: "/trophies/TestMace.jpeg", details: [{ format: "Tests", winPercentage: 59 }, { format: "ODIs", winPercentage: 68 }, { format: "T20Is", winPercentage: 64 }] },
    { label: "ODI Centuries", value: "55", sub: "All-Time World Record", icon: Flame, imageUrl: "/topKnocks/vsNZ.png", details: [{ nation: "Sri Lanka", fifties: 10 }, { nation: "West Indies", fifties: 9 }, { nation: "Australia", fifties: 8 }] },
    {
        label: "ICC Awards",
        value: "10",
        sub: "Most by any player",
        icon: TrophyIcon,
        imageUrl: "/trophies/CT.jpeg",
        details: [{ awards: "Sir Garfield Sobers Trophy", years: 2 }, { awards: "ICC ODI Player of the Year", years: 4 }, { awards: "ICC Male Cricketer of the Decade", years: "2011-20" }],
    },
];

export { STATS };