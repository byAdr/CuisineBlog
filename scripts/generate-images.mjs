import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const W = 1200;
const H = 800;

const kinds = { dot: [1, 1], leaf: [1.9, 0.6], grain: [1.15, 0.6], slice: [1.3, 1] };

const specs = [
  { file: "hero", bg: "#1e3b2f", plate: "#f4ede0", shape: "round", base: "#e8d9b8", layers: [
    { colors: ["#b4563a", "#c9703f", "#8f3f27"], n: 70, min: 12, max: 30, kind: "dot" },
    { colors: ["#4f7a45", "#6e9a52"], n: 70, min: 12, max: 26, kind: "leaf" },
    { colors: ["#e9c46a", "#f2d98b"], n: 55, min: 9, max: 20, kind: "dot" },
    { colors: ["#7a2b46"], n: 25, min: 12, max: 22, kind: "slice" },
  ] },
  { file: "recipes/colzotto-des-champs", bg: "#c8b591", plate: "#f4ede0", shape: "bowl", base: "#9c3556", layers: [
    { colors: ["#e2c78b", "#d4b673", "#efd9a0"], n: 320, min: 7, max: 12, kind: "grain" },
    { colors: ["#7fae4b", "#6a9a3c"], n: 80, min: 9, max: 14, kind: "dot" },
    { colors: ["#b8264f"], n: 22, min: 11, max: 18, kind: "slice" },
    { colors: ["#e7c04a"], n: 14, min: 5, max: 9, kind: "dot" },
  ] },
  { file: "recipes/risotto-cremeux-champignons", bg: "#3a4a3b", plate: "#efe6d2", shape: "round", base: "#eadbb3", layers: [
    { colors: ["#f6ecca", "#e2d09a"], n: 220, min: 7, max: 12, kind: "grain" },
    { colors: ["#8b6a4b", "#b08968", "#6e5238"], n: 40, min: 20, max: 34, kind: "slice" },
    { colors: ["#4c7a3b", "#6e9a52"], n: 40, min: 6, max: 11, kind: "leaf" },
  ] },
  { file: "recipes/gratin-dauphinois", bg: "#b7a58a", plate: "#e9ddc4", shape: "rect", base: "#e8c77a", layers: [
    { colors: ["#f3dfa2", "#ead08a"], n: 140, min: 16, max: 34, kind: "slice" },
    { colors: ["#b9772e", "#a3631f", "#c98a3d"], n: 110, min: 12, max: 28, kind: "dot" },
    { colors: ["#fff3cc"], n: 40, min: 6, max: 10, kind: "dot" },
  ] },
  { file: "recipes/tarte-rustique-legumes-de-saison", bg: "#d8c8aa", plate: "#c98e4d", shape: "round", base: "#f0d9b0", layers: [
    { colors: ["#d9772b", "#e08a3a"], n: 45, min: 24, max: 36, kind: "slice" },
    { colors: ["#e89a3c", "#f0ab52"], n: 35, min: 18, max: 28, kind: "slice" },
    { colors: ["#8e3a5a", "#a64a6d"], n: 25, min: 16, max: 26, kind: "leaf" },
    { colors: ["#f6f1e4"], n: 22, min: 9, max: 15, kind: "dot" },
    { colors: ["#4f7a45"], n: 30, min: 5, max: 8, kind: "leaf" },
  ] },
  { file: "recipes/veloute-de-potimarron", bg: "#e7d8bd", plate: "#fbf8f2", shape: "bowl", base: "#e08a2e", layers: [
    { colors: ["#ea9a45", "#d97a1f"], n: 120, min: 30, max: 60, kind: "dot" },
    { colors: ["#f6ebd5"], n: 14, min: 20, max: 44, kind: "dot" },
    { colors: ["#5b6b2e", "#7a8a3e"], n: 45, min: 7, max: 11, kind: "grain" },
  ] },
  { file: "recipes/quiche-aux-poireaux", bg: "#2f4a3a", plate: "#d9a25b", shape: "round", base: "#f0d27e", layers: [
    { colors: ["#8cb369", "#a4c47c"], n: 100, min: 16, max: 28, kind: "slice" },
    { colors: ["#c6d98a"], n: 50, min: 10, max: 18, kind: "leaf" },
    { colors: ["#c58a3a", "#b27a2e"], n: 60, min: 9, max: 18, kind: "dot" },
  ] },
  { file: "recipes/poulet-roti-aux-herbes", bg: "#e3d5b8", plate: "#fbf8f2", shape: "round", base: "#b9672a", layers: [
    { colors: ["#c8782f", "#a85a22", "#d98d44"], n: 90, min: 20, max: 40, kind: "dot" },
    { colors: ["#4f7a3b", "#6e9a52"], n: 90, min: 8, max: 14, kind: "leaf" },
    { colors: ["#f2d04b"], n: 12, min: 24, max: 34, kind: "slice" },
    { colors: ["#e0b15a", "#d9a54a"], n: 26, min: 16, max: 24, kind: "dot" },
  ] },
  { file: "recipes/lasagnes-vegetariennes", bg: "#e4d3b5", plate: "#cfc3ae", shape: "rect", base: "#c4492f", layers: [
    { colors: ["#f3e7c8", "#efdcae"], n: 70, min: 18, max: 40, kind: "dot" },
    { colors: ["#f0c85c", "#e8b94a"], n: 70, min: 14, max: 30, kind: "dot" },
    { colors: ["#a8561f", "#93481a"], n: 55, min: 10, max: 22, kind: "dot" },
    { colors: ["#3f7a3a"], n: 28, min: 8, max: 14, kind: "leaf" },
  ] },
  { file: "recipes/crumble-aux-pommes", bg: "#6b3f2e", plate: "#e9ddc4", shape: "round", base: "#b5772e", layers: [
    { colors: ["#d9a24c", "#e0b060", "#c9913d"], n: 320, min: 6, max: 13, kind: "dot" },
    { colors: ["#8b5a24", "#a06a2c"], n: 160, min: 5, max: 10, kind: "dot" },
    { colors: ["#f1dda0"], n: 36, min: 12, max: 20, kind: "slice" },
  ] },
  { file: "recipes/salade-de-lentilles-et-legumes", bg: "#d9e0c8", plate: "#fbf8f2", shape: "bowl", base: "#4e5b3a", layers: [
    { colors: ["#5e6b3b", "#3f4a2e", "#6a7745"], n: 340, min: 7, max: 11, kind: "dot" },
    { colors: ["#e07b2d", "#ea8c3f"], n: 44, min: 8, max: 13, kind: "slice" },
    { colors: ["#9c2f52", "#b0405f"], n: 28, min: 8, max: 13, kind: "slice" },
    { colors: ["#6fa14a"], n: 40, min: 6, max: 11, kind: "leaf" },
    { colors: ["#f5f0e1"], n: 14, min: 8, max: 12, kind: "dot" },
  ] },
  { file: "articles/colzotto-des-champs-creation-culinaire", bg: "#e2d3a4", plate: "#e2d3a4", shape: "none", base: "#e2d3a4", layers: [
    { colors: ["#d9b94f", "#c9a23e", "#f0dc8a"], n: 520, min: 9, max: 17, kind: "leaf" },
    { colors: ["#7fae4b"], n: 70, min: 9, max: 14, kind: "dot" },
    { colors: ["#b8264f", "#9c3556"], n: 26, min: 18, max: 30, kind: "slice" },
    { colors: ["#e7c04a"], n: 30, min: 6, max: 10, kind: "dot" },
  ] },
  { file: "articles/reussir-un-risotto-cremeux", bg: "#cbb89a", plate: "#fbf8f2", shape: "bowl", base: "#f0e3be", layers: [
    { colors: ["#f8efd2", "#e9d9a8"], n: 260, min: 7, max: 11, kind: "grain" },
    { colors: ["#e9c46a"], n: 36, min: 8, max: 14, kind: "dot" },
    { colors: ["#fffaf0"], n: 24, min: 10, max: 18, kind: "slice" },
  ] },
  { file: "articles/huile-de-colza-en-cuisine", bg: "#6d9a3a", plate: "#6d9a3a", shape: "none", base: "#6d9a3a", layers: [
    { colors: ["#4f7f2b", "#5c8c34"], n: 180, min: 18, max: 34, kind: "leaf" },
    { colors: ["#f2d21b", "#e8c410", "#f7e04a"], n: 760, min: 5, max: 11, kind: "dot" },
  ] },
  { file: "articles/legumes-d-hiver-que-cuisiner", bg: "#3a4a3b", plate: "#3a4a3b", shape: "none", base: "#3a4a3b", layers: [
    { colors: ["#d9772b", "#c9681f"], n: 14, min: 44, max: 74, kind: "dot" },
    { colors: ["#8cb369", "#a4c47c"], n: 60, min: 16, max: 28, kind: "leaf" },
    { colors: ["#e89a3c"], n: 40, min: 14, max: 24, kind: "leaf" },
    { colors: ["#8e2f55", "#a8426b"], n: 22, min: 24, max: 40, kind: "dot" },
    { colors: ["#e0b15a"], n: 24, min: 18, max: 30, kind: "dot" },
  ] },
];

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function hash(text) {
  let h = 2166136261;
  for (const char of text) {
    h ^= char.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function region(shape, random) {
  if (shape === "rect") return { x: 250 + random() * 700, y: 190 + random() * 420 };
  if (shape === "none") return { x: random() * W, y: random() * H };
  const radius = shape === "bowl" ? 250 : 270;
  const angle = random() * Math.PI * 2;
  const distance = Math.sqrt(random()) * radius;
  return { x: 600 + Math.cos(angle) * distance, y: 400 + Math.sin(angle) * distance };
}

function build(spec) {
  const random = rng(hash(spec.file));
  const out = [];
  out.push(`<rect width="${W}" height="${H}" fill="${spec.bg}"/>`);
  for (let i = 0; i < 16; i++) {
    out.push(`<rect x="0" y="${Math.round(i * 52 + random() * 18)}" width="${W}" height="2" fill="#ffffff" opacity="0.06"/>`);
  }
  let clip = "";
  if (spec.shape === "round" || spec.shape === "bowl") {
    const inner = spec.shape === "bowl" ? 255 : 275;
    out.push(`<ellipse cx="612" cy="432" rx="340" ry="334" fill="#000000" opacity="0.28" filter="url(#blur)"/>`);
    out.push(`<circle cx="600" cy="400" r="335" fill="${spec.plate}"/>`);
    out.push(`<circle cx="600" cy="400" r="300" fill="none" stroke="#000000" stroke-width="3" opacity="0.1"/>`);
    if (spec.shape === "bowl") out.push(`<circle cx="600" cy="400" r="270" fill="#000000" opacity="0.12"/>`);
    out.push(`<circle cx="600" cy="400" r="${inner}" fill="${spec.base}"/>`);
    clip = `<circle cx="600" cy="400" r="${inner}"/>`;
  } else if (spec.shape === "rect") {
    out.push(`<rect x="220" y="170" width="780" height="500" rx="44" fill="#000000" opacity="0.28" filter="url(#blur)"/>`);
    out.push(`<rect x="200" y="150" width="780" height="500" rx="44" fill="${spec.plate}"/>`);
    out.push(`<rect x="170" y="360" width="40" height="80" rx="16" fill="${spec.plate}"/>`);
    out.push(`<rect x="970" y="360" width="40" height="80" rx="16" fill="${spec.plate}"/>`);
    out.push(`<rect x="240" y="190" width="700" height="420" rx="26" fill="${spec.base}"/>`);
    clip = `<rect x="240" y="190" width="700" height="420" rx="26"/>`;
  } else {
    out.push(`<rect width="${W}" height="${H}" fill="${spec.base}"/>`);
    clip = `<rect width="${W}" height="${H}"/>`;
  }
  out.push(`<g clip-path="url(#clip)">`);
  for (const layer of spec.layers) {
    const [ax, ay] = kinds[layer.kind];
    for (let i = 0; i < layer.n; i++) {
      const { x, y } = region(spec.shape, random);
      const r = layer.min + random() * (layer.max - layer.min);
      const color = layer.colors[Math.floor(random() * layer.colors.length)];
      const angle = Math.round(random() * 180);
      const stroke = layer.kind === "slice" ? ` stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"` : "";
      out.push(
        `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(r * ax).toFixed(1)}" ry="${(r * ay).toFixed(1)}" fill="${color}" opacity="${(0.82 + random() * 0.18).toFixed(2)}" transform="rotate(${angle} ${x.toFixed(1)} ${y.toFixed(1)})"${stroke}/>`,
      );
    }
  }
  out.push(`</g>`);
  out.push(`<ellipse cx="470" cy="260" rx="190" ry="90" fill="#ffffff" opacity="0.07" transform="rotate(-24 470 260)"/>`);
  out.push(`<rect width="${W}" height="${H}" filter="url(#grain)" opacity="0.1"/>`);
  const defs = `<defs><clipPath id="clip">${clip}</clipPath><filter id="blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="18"/></filter><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="3"/><feColorMatrix type="saturate" values="0"/></filter></defs>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}${out.join("")}</svg>`;
}

await mkdir("public/images/recipes", { recursive: true });
await mkdir("public/images/articles", { recursive: true });

for (const spec of specs) {
  const image = sharp(Buffer.from(build(spec)));
  await image.clone().webp({ quality: 80 }).toFile(`public/images/${spec.file}.webp`);
  await image.clone().jpeg({ quality: 84, mozjpeg: true }).toFile(`public/images/${spec.file}.jpg`);
}

const logo = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#1e3b2f"/><path d="M10 26 Q32 10 54 26" fill="none" stroke="#dccdb2" stroke-width="4" stroke-linecap="round"/><path d="M10 37 Q32 21 54 37" fill="none" stroke="#e08a63" stroke-width="4" stroke-linecap="round"/><path d="M10 48 Q32 32 54 48" fill="none" stroke="#b4563a" stroke-width="4" stroke-linecap="round"/></svg>`;
await sharp(Buffer.from(logo)).png().toFile("public/logo.png");

console.log(`${specs.length} visuels générés`);
