/** Commit-graph geometry for the career chart. Pure functions: shared by the page and the share image. */

export type Rev = [rev: string, years: string, desc: string];

export type Entry = { rev: string; years: string; desc: string; org: string; start: number; end: number; lane: number };

export const FIRST = 2008;
export const LAST = 2027;

/** Short name for a star label: the organisation before " · ", or the phrase before ":". */
function orgOf(desc: string) {
  return desc.split(' · ')[0].split(':')[0].trim();
}

/** Oldest first; ranged entries branch off main on alternating sides, single years sit on main. */
export function toEntries(revs: readonly (readonly string[])[]): Entry[] {
  const sorted = [...revs].reverse();
  let side = -1;
  return sorted.map(([rev, years, desc]) => {
    const [a, b] = years.split(/[–-]/).map((y) => Number(y.trim()));
    const ranged = Number.isFinite(b) && b > a;
    const lane = ranged ? (side = -side) : 0;
    return { rev, years, desc, org: orgOf(desc), start: a, end: ranged ? b : a, lane };
  });
}

/** Deterministic field stars: the quiet sky around the constellation. */
export function fieldStars(n: number, w: number, h: number, seed: number) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  return Array.from({ length: n }, () => ({ x: rnd() * w, y: rnd() * h, r: rnd() < 0.15 ? 1.3 : 0.7 }));
}

export type Geometry = {
  w: number;
  h: number;
  vertical: boolean;
  /** Where an entry's star sits: mid-branch for ranged entries, on main otherwise. */
  star: (e: Entry) => [number, number];
  branch: (e: Entry) => string;
  main: string;
  ticks: { year: number; x: number; y: number }[];
};

const TICKS = [2008, 2011, 2014, 2017, 2020, 2023, 2026];

/** Horizontal chart, time running left to right. `w` sets how much room each year gets. */
export function horizontal(w = 1360): Geometry {
  const h = 250;
  const pad = 56;
  const mainY = 118;
  const x = (y: number) => pad + ((y - FIRST) / (LAST - FIRST)) * (w - pad * 2);
  const laneY = (l: number) => mainY - l * 60;
  const bend = Math.min(26, (x(FIRST + 1) - x(FIRST)) * 0.4);
  return {
    w,
    h,
    vertical: false,
    star: (e) => (e.lane ? [x(e.start + (e.end - e.start) / 2), laneY(e.lane)] : [x(e.start), mainY]),
    main: `M${x(FIRST)} ${mainY} H${x(LAST) - 8}`,
    branch: (e) => {
      const y = laneY(e.lane);
      const a = x(e.start);
      const b = x(e.end);
      return `M${a} ${mainY} C${a + bend} ${mainY} ${a} ${y} ${a + bend} ${y} H${b - bend} C${b} ${y} ${b - bend} ${mainY} ${b} ${mainY}`;
    },
    ticks: TICKS.map((year) => ({ year, x: x(year), y: 238 })),
  };
}

/** Vertical chart for narrow screens, time running down. */
export function vertical(): Geometry {
  const w = 360;
  const h = 720;
  const pad = 30;
  const mainX = 78;
  const y = (yr: number) => pad + ((yr - FIRST) / (LAST - FIRST)) * (h - pad * 2);
  const laneX = (l: number) => mainX + l * 40;
  const bend = 18;
  return {
    w,
    h,
    vertical: true,
    star: (e) => (e.lane ? [laneX(e.lane), y(e.start + (e.end - e.start) / 2)] : [mainX, y(e.start)]),
    main: `M${mainX} ${y(FIRST)} V${y(LAST) - 6}`,
    branch: (e) => {
      const x = laneX(e.lane);
      const a = y(e.start);
      const b = y(e.end);
      return `M${mainX} ${a} C${mainX} ${a + bend} ${x} ${a} ${x} ${a + bend} V${b - bend} C${x} ${b} ${mainX} ${b - bend} ${mainX} ${b}`;
    },
    ticks: TICKS.map((year) => ({ year, x: 14, y: y(year) })),
  };
}
