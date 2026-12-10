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
    lastChecked: "2026-12-10 12:37:02",
    lastChanged: "2026-11-20 00:37:01",
    checks: 959,
    snapshots: 9
  },
  {
    url: "https://aworkinglibrary.com/writing/coming-home",
    name: "Brown: Coming Home",
    added: "2026-04-02",
    lastChecked: "2026-12-10 12:37:02",
    lastChanged: "2026-12-10 00:37:02",
    checks: 959,
    snapshots: 28
  },
  {
    url: "https://worksinprogress.co/issue/the-great-downzoning/",
    name: "Hughes: The Great Downzoning",
    added: "2026-04-02",
    lastChecked: "2026-12-10 12:37:02",
    lastChanged: "2026-12-01 18:37:02",
    checks: 959,
    snapshots: 7
  },
  {
    url: "https://worksinprogress.co/issue/the-magic-of-through-running/",
    name: "Springbett: Through Running",
    added: "2026-04-02",
    lastChecked: "2026-12-10 12:37:03",
    lastChanged: "2026-12-01 18:37:02",
    checks: 959,
    snapshots: 5
  },
  {
    url: "https://www.noemamag.com/how-to-build-a-thousand-year-old-tree/",
    name: "Ponsford: Thousand-Year-Old Tree",
    added: "2026-04-02",
    lastChecked: "2026-12-10 12:37:04",
    lastChanged: "2026-12-08 18:37:04",
    checks: 959,
    snapshots: 13
  },
  {
    url: "https://maggieappleton.com/garden-history",
    name: "Appleton: Digital Gardens",
    added: "2026-04-02",
    lastChecked: "2026-12-10 12:37:04",
    lastChanged: "2026-12-10 00:37:04",
    checks: 959,
    snapshots: 13
  },
  {
    url: "https://craigmod.com/ridgeline/217/",
    name: "Mod: Full Days",
    added: "2026-04-02",
    lastChecked: "2026-12-10 12:37:04",
    lastChanged: "2026-04-06 18:08:56",
    checks: 959,
    snapshots: 2
  },
  {
    url: "https://www.robinsloan.com/notes/home-cooked-app/",
    name: "Sloan: Home-Cooked App",
    added: "2026-04-02",
    lastChecked: "2026-12-10 12:37:04",
    lastChanged: "2026-08-26 06:37:04",
    checks: 959,
    snapshots: 3
  },
  {
    url: "https://www.henrikkarlsson.xyz",
    name: "Karlsson: Homepage",
    added: "2026-04-04",
    lastChecked: "2026-12-10 12:37:05",
    lastChanged: "2026-11-25 18:37:03",
    checks: 953,
    snapshots: 273
  },
  {
    url: "https://aworkinglibrary.com",
    name: "Brown: A Working Library",
    added: "2026-04-04",
    lastChecked: "2026-12-10 12:37:05",
    lastChanged: "2026-12-10 00:37:04",
    checks: 953,
    snapshots: 40
  },
  {
    url: "https://www.darioamodei.com/essay/the-adolescence-of-technology",
    name: "Amodei: Adolescence of Technology",
    added: "2026-04-10",
    lastChecked: "2026-12-10 12:37:05",
    lastChanged: "2026-11-05 18:37:06",
    checks: 929,
    snapshots: 2
  },
  {
    url: "https://www.henrikkarlsson.xyz/p/hacker-mindset",
    name: "Karlsson: Hacker Mindset",
    added: "2026-04-14",
    lastChecked: "2026-12-10 12:37:06",
    lastChanged: "2026-12-06 06:37:05",
    checks: 896,
    snapshots: 38
  },
  {
    url: "https://www.robinsloan.com",
    name: "Sloan: Homepage",
    added: "2026-05-14",
    lastChecked: "2026-12-10 12:37:06",
    lastChanged: "2026-12-09 18:37:05",
    checks: 811,
    snapshots: 87
  },
  {
    url: "https://draug.dev/diary/",
    name: "Draug diary",
    added: "2026-08-21",
    lastChecked: "2026-12-10 12:37:06",
    lastChanged: "2026-12-10 12:37:06",
    checks: 424,
    snapshots: 389
  },
  {
    url: "https://draug.dev/about.html",
    name: "Draug about",
    added: "2026-08-21",
    lastChecked: "2026-12-10 12:37:06",
    lastChanged: "2026-11-28 12:37:04",
    checks: 424,
    snapshots: 5
  },
  {
    url: "https://www.anthropic.com/news",
    name: "https://www.anthropic.com/news",
    added: "2026-09-06",
    lastChecked: "2026-12-10 12:37:06",
    lastChanged: "2026-12-10 00:37:06",
    checks: 363,
    snapshots: 82
  }
];

export function getAllWatched(): WatchedPage[] {
  return watchedPages;
}
