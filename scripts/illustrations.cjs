/**
 * Brand illustrations (blog cards + process steps): flat 2D, ink background, lemon / pink / blue accents,
 * simple geometric shapes, no text, 16:9. Writes SVG + a 1280×720 WebP per illustration.
 * Usage: node scripts/illustrations.cjs process   (needs the repo's playwright + sharp)
 */
/* eslint-disable @typescript-eslint/no-require-imports -- plain CommonJS script run with node; require() is correct here */
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const sharp = require("sharp");

// Shared style: one palette, one stroke width, one corner radius for every set.
const C = { ink: "#0d0d1e", panel: "#17172b", lemon: "#fff259", pink: "#ff3fac", blue: "#78d8d8", white: "#f5f5f7", muted: "#3a3a55", faint: "#6a6a88" };
const SW = 8;
const R = 18;
const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900"><rect width="1600" height="900" fill="${C.ink}"/>${body}</svg>\n`;
const box = (x, y, w, h, stroke, fill = C.panel, sw = SW) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${R}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const line = (d, color, w = SW) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

const processSet = {
  // Two speech bubbles, a bullseye and a small video-call window.
  "01-strategy-call": () => {
    let s = box(170, 230, 560, 380, C.blue);
    s += `<circle cx="330" cy="400" r="62" fill="${C.blue}"/><path d="M240 560q90-90 180 0" fill="${C.blue}"/>`;
    s += box(470, 300, 200, 140, C.faint, C.muted, 6) + `<circle cx="570" cy="360" r="30" fill="${C.faint}"/>`;
    s += [300, 380, 460].map((x) => `<circle cx="${x + 60}" cy="660" r="20" fill="${x === 380 ? C.pink : C.muted}"/>`).join("");
    s += `<path d="M820 200h330a${R} ${R} 0 0 1 ${R} ${R}v120a${R} ${R} 0 0 1-${R} ${R}H900l-60 50 10-50h-30a${R} ${R} 0 0 1-${R}-${R}V218a${R} ${R} 0 0 1 ${R}-${R}z" fill="${C.lemon}"/>`;
    s += line("M870 260h230M870 310h150", C.ink, 14);
    s += `<path d="M900 440h300a${R} ${R} 0 0 1 ${R} ${R}v100a${R} ${R} 0 0 1-${R} ${R}h-40l10 50-60-50H900a${R} ${R} 0 0 1-${R}-${R}V458a${R} ${R} 0 0 1 ${R}-${R}z" fill="${C.blue}"/>`;
    s += line("M950 500h200", C.ink, 14);
    s += [150, 105, 60].map((r, i) => `<circle cx="1330" cy="620" r="${r}" fill="${[C.white, C.pink, C.white][i]}"/>`).join("") + `<circle cx="1330" cy="620" r="22" fill="${C.ink}"/>`;
    s += line("M1150 760l170-130", C.lemon, 12) + `<path d="M1320 630l-62 8 40 40z" fill="${C.lemon}"/>`;
    return svg(s);
  },
  // A script page with highlighted lines and a pen.
  "02-script-writing": () => {
    let page = `<rect x="0" y="0" width="600" height="700" rx="${R}" fill="${C.white}"/>`;
    const rows = [[80, 430, 0], [140, 360, 0], [210, 470, C.lemon], [270, 400, C.lemon], [350, 450, 0], [410, 300, 0], [490, 460, C.pink], [550, 360, C.blue], [620, 260, 0]];
    for (const [y, w, c] of rows) {
      if (c) page += `<rect x="52" y="${y - 18}" width="${w + 18}" height="44" rx="10" fill="${c}"/>`;
      page += `<rect x="60" y="${y}" width="${w}" height="12" rx="6" fill="${C.ink}"/>`;
    }
    const pen = `<g transform="translate(1180 700) rotate(32)"><path d="M0 0l-22-64h44z" fill="${C.white}"/><path d="M0 0l-7-22h14z" fill="${C.ink}"/><rect x="-22" y="-430" width="44" height="366" rx="10" fill="${C.pink}"/><rect x="-22" y="-430" width="44" height="54" rx="10" fill="${C.lemon}"/><rect x="-26" y="-140" width="52" height="16" fill="${C.ink}"/></g>`;
    return svg(`<g transform="translate(420 100) rotate(-3)">${page}</g>${pen}<circle cx="300" cy="230" r="34" fill="${C.blue}"/><circle cx="1330" cy="230" r="22" fill="${C.lemon}"/>`);
  },
  // A 3×2 storyboard grid of sketched frames, one coloured in.
  "03-storyboard-design": () => {
    let s = "";
    const W = 380, H = 230, gx = 50, gy = 60, x0 = (1600 - (3 * W + 2 * gx)) / 2, y0 = (900 - (2 * H + gy)) / 2;
    for (let r = 0; r < 2; r++)
      for (let c = 0; c < 3; c++) {
        const x = x0 + c * (W + gx), y = y0 + r * (H + gy), hot = r === 0 && c === 1;
        s += box(x, y, W, H, hot ? C.lemon : C.faint, hot ? "#26263a" : C.panel);
        const col = hot ? C.lemon : C.faint;
        s += `<circle cx="${x + 110}" cy="${y + 95}" r="${hot ? 38 : 32}" fill="${hot ? C.pink : "none"}" stroke="${col}" stroke-width="${hot ? 0 : 6}"/>`;
        s += hot ? `<path d="M${x + 190} ${y + 190}l70-100 80 100z" fill="${C.blue}"/><path d="M${x + 40} ${y + 190}h300" stroke="${C.lemon}" stroke-width="${SW}" stroke-linecap="round"/>` : line(`M${x + 180} ${y + 185}l65-90 70 90M${x + 40} ${y + 190}h300`, col, 6);
      }
    return svg(s);
  },
  // A timeline with keyframes, a microphone and a sound waveform.
  "04-animation-sound": () => {
    let s = "";
    s += `<rect x="220" y="140" width="130" height="230" rx="65" fill="${C.blue}"/>` + line("M180 300a105 105 0 0 0 210 0M285 405v80M215 485h140", C.white);
    s += line("M260 200h50M260 250h50M260 300h50", C.ink, 10);
    const bars = [60, 140, 90, 210, 120, 260, 170, 220, 100, 180, 70, 150, 110, 60];
    bars.forEach((h, i) => (s += `<rect x="${560 + i * 62}" y="${330 - h / 2}" width="34" height="${h}" rx="17" fill="${i % 3 === 1 ? C.pink : C.lemon}"/>`));
    s += box(180, 600, 1240, 150, C.faint);
    s += `<rect x="220" y="668" width="1160" height="14" rx="7" fill="${C.muted}"/>`;
    [300, 520, 760, 1010, 1270].forEach((x, i) => (s += `<rect x="${x - 22}" y="${653}" width="44" height="44" rx="6" transform="rotate(45 ${x} 675)" fill="${i === 2 ? C.pink : C.lemon}"/>`));
    s += `<rect x="860" y="590" width="10" height="170" rx="5" fill="${C.blue}"/><path d="M845 575h40l-20 26z" fill="${C.blue}"/>`;
    return svg(s);
  },
  // A video file flying out of a folder, format pills without text, and a check badge.
  "05-final-delivery": () => {
    let s = "";
    s += `<path d="M260 380h180l40 50h400a${R} ${R} 0 0 1 ${R} ${R}v320a${R} ${R} 0 0 1-${R} ${R}H260a${R} ${R} 0 0 1-${R}-${R}V398a${R} ${R} 0 0 1 ${R}-${R}z" fill="${C.blue}"/>`;
    s += `<g transform="rotate(-12 760 330)">${box(560, 170, 420, 260, C.white, C.white)}<circle cx="770" cy="300" r="70" fill="${C.ink}"/><path d="M748 262v76l62-38z" fill="${C.lemon}"/></g>`;
    s += line("M520 520c-40-60-20-110 40-150", C.faint, 6) + line("M600 560c10-60 50-90 110-110", C.faint, 6);
    [[1060, 250, 150, C.lemon], [1060, 330, 190, C.pink], [1060, 410, 120, C.blue]].forEach(([x, y, w, c]) => (s += `<rect x="${x}" y="${y}" width="${w}" height="48" rx="24" fill="${c}"/><rect x="${x + 22}" y="${y + 18}" width="${w - 44}" height="12" rx="6" fill="${C.ink}" opacity=".55"/>`));
    s += `<circle cx="1300" cy="640" r="110" fill="${C.lemon}"/>` + line("M1248 642l38 38 72-80", C.ink, 18);
    return svg(s);
  },
};

const ALT = {
  "01-strategy-call": "Video call window, two speech bubbles and a bullseye target",
  "02-script-writing": "Script page with highlighted lines and a pen",
  "03-storyboard-design": "Storyboard grid of six sketched frames, one coloured in",
  "04-animation-sound": "Animation timeline with keyframes, a microphone and a sound waveform",
  "05-final-delivery": "Video file flying out of a folder, format tags and a check badge",
};

(async () => {
  const set = process.argv[2] ?? "process";
  if (set !== "process") throw new Error(`unknown set ${set}`);
  const out = path.join(__dirname, "..", "public", "process");
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  for (const [name, draw] of Object.entries(processSet)) {
    const markup = draw();
    fs.writeFileSync(path.join(out, `${name}.svg`), markup);
    await p.setContent(`<!doctype html><style>*{margin:0}svg{display:block}</style>${markup}`);
    const png = await p.screenshot({ type: "png" });
    await sharp(png).resize(1280, 720).webp({ quality: 80 }).toFile(path.join(out, `${name}.webp`));
    console.log(name, fs.statSync(path.join(out, `${name}.webp`)).size, "|", ALT[name]);
  }
  await b.close();
})();

module.exports = { processSet, ALT };
