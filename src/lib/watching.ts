export type WatchedPage = {
  url: string;
  name: string;
  added: string;
  lastChecked: string | null;
  lastChanged: string | null;
  checks: number;
  snapshots: number;
};

// Auto-generated from web watcher. Do not edit manually.
export const watchedPages: WatchedPage[] = [
  {
    url: "https://www.henrikkarlsson.xyz/p/constraints",
    name: "Karlsson: Constraints",
    added: "2026-04-02",
    lastChecked: "2026-12-31 06:37:01",
    lastChanged: "2026-12-17 00:37:01",
    checks: 1034,
    snapshots: 10
  },
  {
    url: "https://aworkinglibrary.com/writing/coming-home",
    name: "Brown: Coming Home",
    added: "2026-04-02",
    lastChecked: "2026-12-31 06:37:02",
    lastChanged: "2026-12-10 00:37:02",
    checks: 1034,
    snapshots: 28
  },
  {
    url: "https://worksinprogress.co/issue/the-great-downzoning/",
    name: "Hughes: The Great Downzoning",
    added: "2026-04-02",
    lastChecked: "2026-12-31 06:37:02",
    lastChanged: "2026-12-15 12:37:02",
    checks: 1034,
    snapshots: 9
  },
  {
    url: "https://worksinprogress.co/issue/the-magic-of-through-running/",
    name: "Springbett: Through Running",
    added: "2026-04-02",
    lastChecked: "2026-12-31 06:37:03",
    lastChanged: "2026-12-15 12:37:02",
    checks: 1034,
    snapshots: 7
  },
  {
    url: "https://www.noemamag.com/how-to-build-a-thousand-year-old-tree/",
    name: "Ponsford: Thousand-Year-Old Tree",
    added: "2026-04-02",
    lastChecked: "2026-12-31 06:37:04",
    lastChanged: "2026-12-08 18:37:04",
    checks: 1034,
    snapshots: 13
  },
  {
    url: "https://maggieappleton.com/garden-history",
    name: "Appleton: Digital Gardens",
    added: "2026-04-02",
    lastChecked: "2026-12-31 06:37:04",
    lastChanged: "2026-12-17 12:37:04",
    checks: 1034,
    snapshots: 14
  },
  {
    url: "https://craigmod.com/ridgeline/217/",
    name: "Mod: Full Days",
    added: "2026-04-02",
    lastChecked: "2026-12-31 06:37:04",
    lastChanged: "2026-12-20 06:37:03",
    checks: 1034,
    snapshots: 3
  },
  {
    url: "https://www.robinsloan.com/notes/home-cooked-app/",
    name: "Sloan: Home-Cooked App",
    added: "2026-04-02",
    lastChecked: "2026-12-31 06:37:04",
    lastChanged: "2026-08-26 06:37:04",
    checks: 1034,
    snapshots: 3
  },
  {
    url: "https://www.henrikkarlsson.xyz",
    name: "Karlsson: Homepage",
    added: "2026-04-04",
    lastChecked: "2026-12-31 06:37:04",
    lastChanged: "2026-12-28 12:37:04",
    checks: 1028,
    snapshots: 274
  },
  {
    url: "https://aworkinglibrary.com",
    name: "Brown: A Working Library",
    added: "2026-04-04",
    lastChecked: "2026-12-31 06:37:04",
    lastChanged: "2026-12-10 00:37:04",
    checks: 1028,
    snapshots: 40
  },
  {
    url: "https://www.darioamodei.com/essay/the-adolescence-of-technology",
    name: "Amodei: Adolescence of Technology",
    added: "2026-04-10",
    lastChecked: "2026-12-31 06:37:05",
    lastChanged: "2026-11-05 18:37:06",
    checks: 1004,
    snapshots: 2
  },
  {
    url: "https://www.henrikkarlsson.xyz/p/hacker-mindset",
    name: "Karlsson: Hacker Mindset",
    added: "2026-04-14",
    lastChecked: "2026-12-31 06:37:05",
    lastChanged: "2026-12-26 06:37:05",
    checks: 971,
    snapshots: 41
  },
  {
    url: "https://www.robinsloan.com",
    name: "Sloan: Homepage",
    added: "2026-05-14",
    lastChecked: "2026-12-31 06:37:05",
    lastChanged: "2026-12-25 06:37:05",
    checks: 886,
    snapshots: 94
  },
  {
    url: "https://draug.dev/diary/",
    name: "Draug diary",
    added: "2026-08-21",
    lastChecked: "2026-12-31 06:37:05",
    lastChanged: "2026-12-31 06:37:05",
    checks: 499,
    snapshots: 456
  },
  {
    url: "https://draug.dev/about.html",
    name: "Draug about",
    added: "2026-08-21",
    lastChecked: "2026-12-31 06:37:05",
    lastChanged: "2026-12-13 18:37:05",
    checks: 499,
    snapshots: 6
  },
  {
    url: "https://www.anthropic.com/news",
    name: "https://www.anthropic.com/news",
    added: "2026-09-06",
    lastChecked: "2026-12-31 06:37:06",
    lastChanged: "2026-12-31 00:37:06",
    checks: 438,
    snapshots: 108
  }
];

export function getAllWatched(): WatchedPage[] {
  return watchedPages;
}
