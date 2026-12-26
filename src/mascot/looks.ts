/** The mascot’s costumes, drawn as SVG layers. `back` sits behind the body, `hood` over it, `front` over the eyes. */
export interface Look { bg: string; back?: string; hood?: string; front?: string; dx?: number; dy?: number; ex?: number; ey?: number }

const ink = "#101014", cream = "#FFF4DE", gold = "#ffcf39", red = "#fa4725", mint = "#8deac5", sky = "#65bafa", blue = "#2F5BE0", violet = "#b99bfa", orange = "#ff793c", pink = "#ff92bf", coral = "#ff707b", green = "#04b585";
const path = (d: string, f = cream, m = "") => `<path fill="${f}" d="${d}" ${m}/>`, line = (d: string, s = ink, w = 3) => `<path fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const oval = (x: number, y: number, r: number, f = cream, ry = r, m = "") => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${f}" ${m}/>`, box = (x: number, y: number, w: number, h: number, r: number, f = cream, m = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${m}/>`;
const turn = (s: string, a = -12, x = 48, y = 55) => `<g transform="rotate(${a} ${x} ${y})">${s}</g>`, times = (n: number, f: (i: number) => string) => Array.from({ length: n }, (_, i) => f(i)).join("");
const E = `stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"`;
const star = (x: number, y: number, r: number, f: string) => path(times(10, (i) => { const a = i * Math.PI / 5, b = i % 2 ? r * 0.5 : r; return `${i ? "L" : "M"}${x + b * Math.sin(a)} ${y - b * Math.cos(a)}`; }) + "Z", f);
// back: behind the body; hood: over the body, under the eyes; front: over the eyes. bg is the avatar's own colour.
const looks = {
  headphones: { bg: coral, front: turn(line("M10 65V52a38 38 0 0 1 76 0v13", mint, 7) + box(3, 47, 18, 32, 9, mint, E) + box(76, 47, 18, 32, 9, mint, E), -8) },
  cat: { bg: "#869fff", back: path("M11 80 21 14 47 42 72 17 85 82Z", ink) },
  detective: { dy: -6, bg: mint, front: turn(path("M10 40Q15 15 44 16Q77 16 82 42L95 51H8Z", gold, E) + oval(10, 46, 8, gold, 17, E) + line("M44 17Q32 11 37 9L47 13 53 9M44 17Q36 29 40 46", ink, 2.5), -10) },
  punk: { bg: mint, back: path("M13 68 5 35 27 44 25 10 46 36 57 8 65 37 88 20 80 65Z", coral) },
  cloud: { bg: "#809efa", front: turn([15, 32, 52, 72, 82].map((x, i) => oval(x, [43, 30, 24, 30, 44][i], [13, 17, 19, 15, 11][i])).join("") + oval(49, 39, 25, cream, 11), -5), dy: -5 },
  rabbit: { bg: violet, dy: 4, back: path("M27 58C-1 -6 60 -7 36 30L38 49C47 2 98 19 80 34C66 45 51 23 48 58Z", ink) },
  bear: { bg: gold, back: oval(20, 40, 15, ink) + oval(74, 37, 15, ink) },
  dino: { bg: gold, back: path("M4 76 4 54 24 57 17 28 41 41 46 14 66 37 82 25 84 69Z", green) },
  crab: { bg: "#869fff", back: path("M21 57 19 40Q0 30 15 9L24 23 35 13Q45 35 28 40L32 54M73 53 76 36Q95 23 81 7L73 20 62 12Q51 33 68 38L62 53", red) },
  sunrise: { bg: orange, back: times(9, (i) => turn(box(44, 4, 8, 25, 1, gold), (i - 4) * 21, 48, 67)) },
  fox: { bg: "#869fff", back: path("M9 87 18 11 47 33 77 7 89 88Z", red) + path("M22 39 24 21 37 35M58 32 73 18 74 38"), hood: "" },
  puppy: { bg: sky, front: turn(path("M27 37Q1 36 5 70Q15 94 27 37M66 34Q74 76 89 65Q101 45 66 34", violet, E)) },
  lightning: { bg: "#869fff", back: path("M16 12H32L23 31H34L14 55 19 36H8ZM60 6H77L65 26H78L53 51 59 30H48Z", gold), dy: -4 },
  crown: { dy: -4, bg: violet, front: turn(path("M14 18 33 33 48 9 65 33 82 18 77 50H19Z", gold, E) + oval(14, 18, 5, gold) + oval(48, 10, 5, gold) + oval(82, 18, 5, gold), -11) },
  hardhat: { dy: -6, bg: pink, front: turn(path("M11 45A35 34 0 0 1 81 45", orange, E) + box(7, 40, 85, 10, 5, orange, E) + line("M36 14Q41 23 40 35M52 12Q58 24 56 35", ink, 2.5), -12) },
  chef: { bg: coral, front: turn(oval(24, 28, 14, "#fff", 14, E) + oval(70, 28, 14, "#fff", 14, E) + oval(47, 23, 18, "#fff", 18, E) + box(25, 28, 47, 27, 3, "#fff", E) + box(27, 24, 43, 16, 3, "#fff") + line("M36 36v12M48 34v14M60 36v12"), -5) },
  wizard: { bg: "#869fff", front: path("M4 61 22 48 32 21 15 29 34 4 74 40 94 44Z", "#8B3BE0", E) + star(47, 34, 6, gold), dy: -7 },
  astronaut: { bg: mint, ex: -9, ey: -2, hood: oval(48, 57, 40, "#E8ECF5", 43, E) + box(3, 48, 90, 26, 8, "#C9D2E6", E) + oval(48, 57, 37, "#E8ECF5", 40) + turn(box(17, 33, 63, 49, 22, ink) + line("M25 53Q25 42 36 41", "#8d8a99", 4)) },
  computer: { bg: orange, ex: -9, ey: 1, dy: 17, hood: turn(box(12, 15, 72, 74, 6, "#EADFC6", E) + box(19, 22, 58, 46, 4, ink) + box(54, 73, 16, 3, 1, ink) + oval(75, 74, 2, ink) + line("M59 80H69", ink, 2), -5) },
  bowler: { dy: -7, bg: sky, front: turn(path("M16 44Q15 12 45 12Q76 12 76 44", red, E) + box(16, 33, 60, 8, 1, ink) + box(5, 40, 86, 12, 6, red, E), -8) },
  tennis: { dy: -4, bg: pink, front: turn(path("M9 40Q43 30 84 41L86 53Q45 44 8 53Z", "#cef23f", E)) },
  moon: { bg: "#869fff", front: turn(path("M41 12A23 23 0 1 0 76 35A24 24 0 0 1 41 12", gold, E), 6), dy: -6 },
  star: { bg: sky, back: `<g transform="translate(-9 -11) scale(1.2)">${path("M46 4 60 29 91 33 69 54 74 83 46 70 19 84 24 54 3 34 33 29Z", pink)}</g>` },
  beret: { dy: -7, bg: violet, front: turn(oval(47, 38, 44, blue, 16, E) + path("M43 29Q36 10 46 12Q49 13 46 29", blue), -24) },
  butterfly: { bg: pink, back: turn(oval(3, 48, 17, cream, 31) + oval(3, 44, 9, violet, 18), -42, 3, 48) + oval(7, 84, 14, cream, 12) + turn(oval(93, 48, 17, cream, 31) + oval(93, 44, 9, violet, 18), 42, 93, 48) + oval(89, 84, 14, cream, 12) + line("M40 38Q36 24 28 22M54 37Q58 23 66 21", ink, 3) + oval(28, 22, 3.4, ink) + oval(66, 21, 3.4, ink) },
} satisfies Record<string, Look>;

export type LookName = keyof typeof looks;
export const LOOKS: Record<LookName, Look> = looks;
