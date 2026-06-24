// kujilabo.js — reusable building blocks for クジラボ-branded pptx decks (pptxgenjs).
// Require this from a deck script and assemble slides with the helpers below, so every
// deck inherits the exact tomanma (fonts, colors, gradient band, logo, layout) without
// re-deriving it. Only dependency for normal use: pptxgenjs (band.png + logos are bundled).
//
//   const k = require("<skill>/scripts/kujilabo");
//   const pres = k.createPres();
//   k.cover(pres, { eyebrow: "...", title: "...", sub: "...", footerText: "..." });
//   const s = pres.addSlide(); s.background = { color: k.T.WHITE };
//   k.header(pres, s, 1, "セクションタイトル");
//   k.lead(s, "リード文");
//   ... add cards/callouts ...
//   k.footer(s, 2);
//   await pres.writeFile({ fileName: "out.pptx" });

const pptxgen = require("pptxgenjs");
const path = require("path");

const ASSETS = path.join(__dirname, "..", "assets");

// ---- Brand tokens (the クジラボ tomanma) ----
const T = {
  FONT: "Zen Kaku Gothic New", // Google Font; renders in Google Slides as-is
  BLUE: "1487FF",   // main color — dominant
  MINT: "5FD2C8",   // sub color — accent ONLY (callouts / deliberate contrast / arrows)
  INK: "232A33",    // body text
  GRAY: "6B7280",   // muted text
  WHITE: "FFFFFF",
  BLUE_TINT: "EAF3FF",
  MINT_TINT: "E4F7F4",
  NEUTRAL: "F2F5F9",
  NAVY: "152434",   // dark slide background (cover / closing)
  NAVY2: "1E3A5F",
};

const W = 13.333, H = 7.5, MARGIN = 0.75, BAND_H = 0.82;
const CIRCLED = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨", "⑩"];

const LOGO = {
  fullColor: { path: path.join(ASSETS, "logo_-01_color.png"), ar: 2.675 }, // mark + クジラボ + 社名
  fullWhite: { path: path.join(ASSETS, "logo_-01_white.png"), ar: 2.676 },
  stackedWhite: { path: path.join(ASSETS, "logo_-04_white.png"), ar: 1.096 }, // mark over クジラボ
};
const BAND_PNG = path.join(ASSETS, "band.png");

function createPres() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 (Google Slides 16:9)
  pres.author = "クジラボ";
  return pres;
}

// fresh object each call — pptxgenjs mutates shadow options in place
const shadow = () => ({ type: "outer", color: "9BB4CC", blur: 7, offset: 3, angle: 90, opacity: 0.20 });

// Gradient header band (bottom-right corner snipped) + full logo top-right on white.
function brandBand(pres, slide) {
  slide.addImage({ path: BAND_PNG, x: 0, y: 0, w: W, h: BAND_H });
  const lh = 0.62, lw = lh * LOGO.fullColor.ar;
  slide.addImage({ path: LOGO.fullColor.path, x: W - MARGIN - lw, y: (BAND_H - lh) / 2, w: lw, h: lh });
}

// Full-gradient section/divider slide (Agenda・扉など). Band PNG stretched full-height.
// opts: { title, items: [string], page }
function section(pres, opts = {}) {
  const s = pres.addSlide();
  s.addImage({ path: BAND_PNG, x: 0, y: 0, w: W, h: H });
  const lh = 0.62, lw = lh * LOGO.fullWhite.ar;
  s.addImage({ path: LOGO.fullWhite.path, x: W - MARGIN - lw, y: (BAND_H - lh) / 2, w: lw, h: lh });
  if (opts.title) {
    s.addText(opts.title, { x: MARGIN, y: 0, w: 9.3, h: BAND_H, align: "left", valign: "middle", fontFace: T.FONT, fontSize: 22, color: T.WHITE, bold: true, margin: 0 });
  }
  if (opts.items && opts.items.length) {
    opts.items.forEach((item, i) => {
      s.addText(`${i + 1}．${item}`, { x: MARGIN + 0.5, y: 1.8 + i * 1.2, w: W - MARGIN * 2 - 0.5, h: 0.9, fontFace: T.FONT, fontSize: 22, color: T.WHITE, bold: true, margin: 0 });
    });
  }
  if (opts.page != null) footer(s, opts.page, true);
  return s;
}

// Content-slide title INSIDE the band (white) + circled number. num="list" omits the number.
function header(pres, slide, num, title) {
  brandBand(pres, slide);
  const prefix = num === "list" || num == null ? "" : CIRCLED[num - 1] + " ";
  slide.addText(prefix + title, { x: MARGIN, y: 0, w: 9.3, h: BAND_H, align: "left", valign: "middle", fontFace: T.FONT, fontSize: 22, color: T.WHITE, bold: true, margin: 0 });
}

// Sub-headline under the band.
function lead(slide, text, y = 1.3) {
  slide.addText(text, { x: MARGIN, y, w: W - MARGIN * 2, h: 0.5, align: "left", valign: "top", fontFace: T.FONT, fontSize: 16, color: T.GRAY, bold: true, margin: 0 });
}

// Mint callout (the one place sub-color is used as a consistent "気づき/ポイント" signal).
function callout(pres, slide, label, text, y = 6.1) {
  const x = MARGIN, w = W - MARGIN * 2, h = 0.78;
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: T.MINT_TINT }, rectRadius: 0.1 });
  slide.addText(label, { x: x + 0.28, y, w: 1.9, h, align: "left", valign: "middle", fontFace: T.FONT, fontSize: 15, color: "159B8E", bold: true, margin: 0 });
  slide.addText(text, { x: x + 1.95, y, w: w - 2.2, h, align: "left", valign: "middle", fontFace: T.FONT, fontSize: 15, color: T.INK, bold: true, margin: 0 });
}

// Rounded card with subtle shadow.
function card(pres, slide, x, y, w, h, fill = T.BLUE_TINT) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fill }, rectRadius: 0.09, shadow: shadow() });
}

// Page number bottom-right.
function footer(slide, page, dark = false) {
  slide.addText(String(page).padStart(2, "0"), { x: W - 1.4, y: H - 0.62, w: 0.65, h: 0.32, align: "right", valign: "middle", fontFace: T.FONT, fontSize: 11, color: dark ? "9DB4CC" : T.GRAY, bold: true });
}

// Dark cover slide. opts: { eyebrow, title, sub, footerText }
function cover(pres, opts = {}) {
  const s = pres.addSlide();
  s.background = { color: T.NAVY };
  s.addShape(pres.shapes.OVAL, { x: 10.6, y: -2.0, w: 5.6, h: 5.6, fill: { color: T.NAVY2 } });
  s.addShape(pres.shapes.OVAL, { x: 11.6, y: 4.6, w: 3.2, h: 3.2, fill: { color: T.BLUE, transparency: 78 } });
  const lh = 0.66, lw = lh * LOGO.fullWhite.ar;
  s.addImage({ path: LOGO.fullWhite.path, x: W - MARGIN - lw, y: 0.5, w: lw, h: lh });
  if (opts.eyebrow) s.addText(opts.eyebrow, { x: MARGIN, y: 2.95, w: 9, h: 0.5, fontFace: T.FONT, fontSize: 17, color: T.MINT, bold: true, charSpacing: 1, margin: 0 });
  s.addText(opts.title || "", { x: MARGIN, y: 3.4, w: 11.5, h: 1.5, fontFace: T.FONT, fontSize: 52, color: T.WHITE, bold: true, margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: MARGIN + 0.02, y: 4.95, w: 1.5, h: 0.09, fill: { color: T.MINT } });
  if (opts.sub) s.addText(opts.sub, { x: MARGIN, y: 5.25, w: 11, h: 0.5, fontFace: T.FONT, fontSize: 15, color: "C7D6E6", bold: true, margin: 0 });
  if (opts.footerText) s.addText(opts.footerText, { x: MARGIN, y: H - 0.66, w: 6, h: 0.32, fontFace: T.FONT, fontSize: 12, color: "9DB4CC", bold: true, margin: 0 });
  return s;
}

// Dark closing slide. opts: { title, sub, rows: [[left, right], ...] } (rows render "left → right")
function closing(pres, opts = {}) {
  const s = pres.addSlide();
  s.background = { color: T.NAVY };
  s.addShape(pres.shapes.OVAL, { x: -1.8, y: 4.6, w: 4.4, h: 4.4, fill: { color: T.NAVY2 } });
  const lh = 0.6, lw = lh * LOGO.fullWhite.ar;
  s.addImage({ path: LOGO.fullWhite.path, x: W - MARGIN - lw, y: 0.55, w: lw, h: lh });
  s.addText(opts.title || "", { x: MARGIN, y: 0.65, w: 9, h: 0.6, fontFace: T.FONT, fontSize: 28, color: T.WHITE, bold: true, margin: 0 });
  if (opts.sub) s.addText(opts.sub, { x: MARGIN, y: 1.4, w: 11.5, h: 0.5, fontFace: T.FONT, fontSize: 15, color: T.MINT, bold: true, margin: 0 });
  const rows = opts.rows || [];
  let sy = 2.2; const sh = 0.84, sgap = 0.18;
  rows.forEach((r) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: MARGIN, y: sy, w: W - MARGIN * 2, h: sh, fill: { color: T.NAVY2 }, rectRadius: 0.08 });
    s.addText(r[0], { x: MARGIN + 0.4, y: sy, w: 3.6, h: sh, align: "left", valign: "middle", fontFace: T.FONT, fontSize: 18, color: "AFC4DA", bold: true, margin: 0 });
    s.addText("→", { x: MARGIN + 4.0, y: sy, w: 0.7, h: sh, align: "center", valign: "middle", fontFace: T.FONT, fontSize: 20, color: T.MINT, bold: true, margin: 0 });
    s.addText(r[1], { x: MARGIN + 4.8, y: sy, w: W - MARGIN * 2 - 5.0, h: sh, align: "left", valign: "middle", fontFace: T.FONT, fontSize: 19, color: T.WHITE, bold: true, margin: 0 });
    sy += sh + sgap;
  });
  return s;
}

module.exports = { pptxgen, createPres, T, W, H, MARGIN, BAND_H, CIRCLED, LOGO, shadow, brandBand, header, lead, callout, card, footer, cover, section, closing };
