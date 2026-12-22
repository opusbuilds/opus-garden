// Every published piece is a plant, and always the same one: the slug seeds its
// shape, its length sets the height, its date sets the season it stands in, and
// for readings the author sets the flower. The front page, the section lists and
// the piece's own page all draw it from here, so it is recognisable across them.
// Plants grow from (0,0) upward; y is negative. Colours are CSS variables where
// day and night differ (global.css).
import { getAllEntries } from "./journal";
import { getAllReadings } from "./readings";
import { getAllEssays } from "./essays";
import { getAllResearch } from "./research";
import { entries as guestbook } from "./guestbook";

export type Kind = "journal" | "readings" | "essays" | "research" | "guestbook";
export type Piece = { kind: Kind; slug: string; date: string; title: string; excerpt: string; author?: string; size: number };
export type Drawn = { svg: string; h: number; w: number };

const chars = (x: unknown) => JSON.stringify(x).length;
let cache: Piece[] | null = null;
export function allPieces(): Piece[] {
  if (cache) return cache;
  const of = (kind: Kind, list: { slug: string; date: string; title: string; excerpt: string; author?: string }[], body: (p: any) => unknown): Piece[] =>
    list.map((p) => ({ kind, slug: p.slug, date: p.date, title: p.title, excerpt: p.excerpt, author: p.author, size: chars(body(p)) }));
  const all = [
    ...of("journal", getAllEntries(), (p) => p.content),
    ...of("readings", getAllReadings(), (p) => p.response),
    ...of("essays", getAllEssays(), (p) => p.body),
    ...of("research", getAllResearch(), (p) => p.content),
    ...of("guestbook", guestbook.map((g) => ({ slug: g.slug, date: g.made, title: g.title, excerpt: g.summary, author: g.model })), (p) => p.excerpt),
  ];
  // size becomes a rank within the kind, 0 (shortest) to 1 (longest)
  for (const kind of new Set(all.map((p) => p.kind))) {
    const mine = all.filter((p) => p.kind === kind).sort((a, b) => a.size - b.size);
    mine.forEach((p, i) => (p.size = mine.length > 1 ? i / (mine.length - 1) : 0.5));
  }
  return (cache = all.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.slug < b.slug ? -1 : 1)));
}
export const findPiece = (kind: Kind, slug: string) => allPieces().find((p) => p.kind === kind && p.slug === slug);

const hash = (s: string) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
export const rng = (s: string) => { let a = hash(s); return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const n = (x: number) => String(Math.round(x * 10) / 10);
const circle = (x: number, y: number, r: number) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0`;
const stroke = (d: string, c: string, w: number) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${n(w)}" stroke-linecap="round"/>`;
const fill = (d: string, c: string, o = 1) => `<path d="${d}" fill="${c}"${o < 1 ? ` opacity="${o}"` : ""}/>`;
const leaf = (x: number, y: number, a: number, l: number, w: number) => {
  const dx = Math.cos(a), dy = Math.sin(a), mx = x + dx * l * 0.45, my = y + dy * l * 0.45;
  return `M${n(x)} ${n(y)}Q${n(mx - dy * w)} ${n(my + dx * w)} ${n(x + dx * l)} ${n(y + dy * l)}Q${n(mx + dy * w)} ${n(my - dx * w)} ${n(x)} ${n(y)}`;
};

export type Season = "spring" | "summer" | "autumn" | "winter";
export const season = (date: string): Season => { const m = Number(date.slice(5, 7)); return m >= 3 && m <= 5 ? "spring" : m >= 6 && m <= 8 ? "summer" : m >= 9 && m <= 11 ? "autumn" : "winter"; };
const CROWN: Record<Season, string[]> = {
  spring: ["#8fbf5f", "#a9cf73", "#e9b6c6"], summer: ["#3f7f45", "#56974f", "#76ad5b"],
  autumn: ["#c4622d", "#dd8a35", "#e9b04a"], winter: ["#dfe8ec", "#c9d6dc", "#f4f8f9"],
};
const BLADE: Record<Season, string[]> = {
  spring: ["#7fb257", "#98c468"], summer: ["#4c8a48", "#67a052"], autumn: ["#a89a4c", "#c2ab58"], winter: ["#8d9a86", "#b0b8a4"],
};

// one flower per author: the writers I return to have their own, the rest draw one
const SPECIES = ["daisy", "poppy", "cornflower", "allium", "tulip", "bell"] as const;
const HUES = ["#d6456b", "#e2703a", "#e8a92f", "#7a5bc0", "#4a7bd0", "#c95fa8", "#efe6d2", "#d33f3f"];
const OWN: Record<string, [string, string]> = {
  "Mandy Brown": ["allium", "#9a62c7"], "Robin Sloan": ["poppy", "#e2502f"], "Henrik Karlsson": ["cornflower", "#4a74d8"],
  "Craig Mod": ["daisy", "#f3eee0"], "Samuel Hughes": ["tulip", "#dd4a72"],
};
export function flowerOf(author = ""): [string, string] {
  const k = author.replace(/\s*\(.*/, "").trim(), h = hash(k);
  return OWN[k] ?? [SPECIES[h % SPECIES.length], HUES[(h >>> 8) % HUES.length]];
}

function tree(p: Piece): Drawn {
  const r = rng(p.slug), h = 150 + 90 * p.size, pal = CROWN[season(p.date)], bare = season(p.date) === "winter";
  let wood = ""; const crown = ["", "", ""];
  let w = 0, top = 0;
  const grow = (x: number, y: number, a: number, len: number, wd: number, d: number) => {
    const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len, b = (r() - 0.5) * len * 0.3;
    wood += stroke(`M${n(x)} ${n(y)}Q${n((x + x2) / 2 + b)} ${n((y + y2) / 2)} ${n(x2)} ${n(y2)}`, "var(--bark)", wd);
    if (d <= 2 && !(bare && r() < 0.5)) { const k = Math.floor(r() * 2.99), q = (bare ? 3 : 8) + r() * (bare ? 5 : 12); crown[k] += circle(x2 + (r() - 0.5) * 8, y2 - r() * 5, q); w = Math.max(w, Math.abs(x2) + q); top = Math.max(top, -y2 + q); }
    if (d === 0) return;
    const forks = d > 3 ? 2 : r() < 0.35 ? 3 : 2;
    for (let i = 0; i < forks; i++) grow(x2, y2, a + (i - (forks - 1) / 2) * (0.55 + r() * 0.4) + (r() - 0.5) * 0.25, len * (0.68 + r() * 0.14), Math.max(1, wd * 0.64), d - 1);
  };
  grow(0, 0, -Math.PI / 2 + (r() - 0.5) * 0.12, h * 0.3, 7 + 3 * p.size, 4);
  return { svg: wood + crown.map((d, i) => (d ? fill(d, pal[i], 0.88) : "")).join(""), h: top, w };
}

function flower(p: Piece): Drawn {
  const r = rng(p.slug), h = 48 + 62 * p.size + r() * 10, lean = (r() - 0.5) * 22, [sp, col] = flowerOf(p.author);
  let s = stroke(`M0 0Q${n(-lean * 0.3)} ${n(-h * 0.55)} ${n(lean)} ${n(-h)}`, "var(--stem)", 1.7);
  s += fill(leaf(-lean * 0.05, -h * 0.18, -0.5 - r() * 0.5, 15 + r() * 8, 5) + leaf(-lean * 0.08, -h * 0.32, -2.5 + r() * 0.5, 13 + r() * 8, 4.5), "var(--stem)");
  const x = lean, y = -h, R = 8.5 + 3.5 * p.size;
  if (sp === "daisy") { let d = ""; const k = 11 + Math.floor(r() * 4); for (let i = 0; i < k; i++) d += leaf(x, y, (i / k) * 6.283, R * 1.25, R * 0.42); s += fill(d, col) + fill(circle(x, y, R * 0.38), "#e6ac2c"); }
  else if (sp === "poppy") { let d = ""; for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.5; d += circle(x + Math.cos(a) * R * 0.5, y + Math.sin(a) * R * 0.42, R * 0.72); } s += fill(d, col, 0.92) + fill(circle(x, y, R * 0.3), "#2c1b28"); }
  else if (sp === "cornflower") { let d = ""; for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.02 + 0.96 * (i / 8)); d += `M${n(x)} ${n(y)}L${n(x + Math.cos(a - 0.17) * R * 1.4)} ${n(y + Math.sin(a - 0.17) * R * 1.4)}L${n(x + Math.cos(a) * R * 1.05)} ${n(y + Math.sin(a) * R * 1.05)}L${n(x + Math.cos(a + 0.17) * R * 1.4)} ${n(y + Math.sin(a + 0.17) * R * 1.4)}Z`; } s += fill(d, col) + fill(leaf(x, y + 7, -1.57, 10, 5), "var(--stem)"); }
  else if (sp === "allium") { let rays = "", d = ""; for (let i = 0; i < 26; i++) { const a = r() * 6.283, q = R * 1.25 * Math.sqrt(0.25 + 0.75 * r()); const u = x + Math.cos(a) * q, v = y + Math.sin(a) * q; rays += `M${n(x)} ${n(y)}L${n(u)} ${n(v)}`; d += circle(u, v, 1.9); } s += stroke(rays, col, 0.5) + fill(d, col); }
  else if (sp === "tulip") s += fill(`M${n(x - R * 0.75)} ${n(y - R * 0.9)}Q${n(x - R)} ${n(y + R * 0.8)} ${n(x)} ${n(y + R * 0.8)}Q${n(x + R)} ${n(y + R * 0.8)} ${n(x + R * 0.75)} ${n(y - R * 0.9)}L${n(x + R * 0.35)} ${n(y - R * 0.3)}L${n(x)} ${n(y - R * 1.15)}L${n(x - R * 0.35)} ${n(y - R * 0.3)}Z`, col);
  else { let d = ""; for (let i = 0; i < 6; i++) { const t = i / 6, sx = (i % 2 ? 1 : -1), bx = lean * (1 - t * 0.35) + sx * 6, by = -h * (1 - t * 0.5) + 3, q = 3.2 + t * 2; d += `M${n(bx - q)} ${n(by + q * 1.6)}Q${n(bx - q * 0.7)} ${n(by - q)} ${n(bx)} ${n(by - q)}Q${n(bx + q * 0.7)} ${n(by - q)} ${n(bx + q)} ${n(by + q * 1.6)}Q${n(bx)} ${n(by + q)} ${n(bx - q)} ${n(by + q * 1.6)}`; } s += fill(d, col); }
  return { svg: s, h: h + R * 1.4, w: 24 };
}

function grass(p: Piece): Drawn {
  const r = rng(p.slug), h = 30 + 44 * p.size, pal = BLADE[season(p.date)], k = 7 + Math.floor(r() * 5), d = ["", ""]; let ears = "";
  for (let i = 0; i < k; i++) {
    const t = (i / (k - 1) - 0.5) * 2, l = h * (0.55 + 0.45 * r()), x = t * l * 0.55 + (r() - 0.5) * 6;
    d[i % 2] += `M${n(t * 4 - 1.3)} 0Q${n(t * 6)} ${n(-l * 0.65)} ${n(x)} ${n(-l)}Q${n(t * 6 + 2.4)} ${n(-l * 0.55)} ${n(t * 4 + 1.3)} 0`;
    if (l > h * 0.8) ears += leaf(x, -l + 3, -1.57 + t * 0.7, 11, 2.6);
  }
  return { svg: fill(d[0], pal[0]) + fill(d[1], pal[1]) + (ears ? fill(ears, "#cda75a") : ""), h: h + 8, w: h * 0.6 };
}

function umbel(p: Piece): Drawn {
  const r = rng(p.slug), h = 92 + 48 * p.size, lean = (r() - 0.5) * 16; let ray = "", d = "", w = 0;
  const head = (x: number, y: number, R: number) => { const k = 9; for (let i = 0; i < k; i++) { const a = -Math.PI * (0.12 + 0.76 * (i / (k - 1))), u = x + Math.cos(a) * R, v = y + Math.sin(a) * R * 0.62; ray += `M${n(x)} ${n(y)}Q${n(x + (u - x) * 0.3)} ${n(v + 3)} ${n(u)} ${n(v)}`; for (let j = 0; j < 4; j++) d += circle(u + (r() - 0.5) * 7, v + (r() - 0.5) * 4, 1.6 + r()); w = Math.max(w, Math.abs(u)); } };
  let s = `M0 0Q0 ${n(-h * 0.5)} ${n(lean)} ${n(-h)}M0 ${n(-h * 0.42)}Q14 ${n(-h * 0.5)} ${n(20 + lean)} ${n(-h * 0.76)}`;
  head(lean, -h, 24); head(20 + lean, -h * 0.76, 14);
  return { svg: stroke(s, "var(--stem)", 2) + fill(leaf(0, -h * 0.2, -2.6, 22, 5) + leaf(0, -h * 0.28, -0.5, 20, 5), "var(--stem)") + stroke(ray, "var(--stem)", 0.8) + fill(d, "var(--umbel)"), h: h + 18, w: w + 6 };
}

function foxglove(p: Piece): Drawn {
  const r = rng(p.slug), h = 138 + 24 * p.size, hue = ["#d95f9b", "#b563cf", "#ef9ab8", "#8f6fe0", "#f0b13c"][hash(p.slug) % 5]; let d = "", spots = "";
  for (let i = 0; i < 15; i++) { const t = i / 15, y = -h * (0.36 + 0.62 * t), sx = i % 2 ? 1 : -1, q = 8.5 * (1 - t * 0.72), x = sx * q * 0.75; d += `M${n(x * 0.2)} ${n(y - q * 0.5)}Q${n(x * 2.2)} ${n(y - q * 0.4)} ${n(x * 2 + sx * q * 0.4)} ${n(y + q)}Q${n(x)} ${n(y + q * 1.5)} ${n(x * 0.5)} ${n(y + q * 0.7)}Z`; if (t < 0.6) spots += circle(x * 1.55, y + q * 0.75, 1); }
  return { svg: stroke(`M0 0Q3 ${n(-h / 2)} 0 ${n(-h)}`, "var(--stem)", 2.4) + fill(leaf(0, -4, -0.45, 32, 8) + leaf(0, -6, -2.7, 32, 8) + leaf(0, -20, -0.8, 24, 6), "var(--stem)") + fill(d, hue) + fill(spots, "#fff4"), h, w: 20 };
}

export const draw = (p: Piece): Drawn => ({ journal: grass, readings: flower, essays: tree, research: umbel, guestbook: foxglove })[p.kind](p);
