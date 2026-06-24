// Generates the クジラボ header band (gradient + bottom-right corner snip) as a
// transparent PNG into ../assets/band.png. Run once; re-run only to change colors.
//   node gen-band.js [startHex] [endHex]
// Defaults are the official brand gradient extracted from the template.
const sharp = require("sharp");
const path = require("path");

const PXI = 200;                       // px per inch
const BAND_H_IN = 0.82;                // band height in inches (matches kujilabo.js BAND_H)
const w = Math.round(13.333 * PXI);    // full slide width
const h = Math.round(BAND_H_IN * PXI);
const RX = Math.round(10.8 * PXI);     // right edge of band (vertical)
const SD = Math.round(0.23 * BAND_H_IN * PXI); // snip size = 23% of height (official value)

const c1 = (process.argv[2] || "0062BD").replace("#", ""); // deep blue (left)
const c2 = (process.argv[3] || "00ABE9").replace("#", ""); // cyan (right)

// Rectangle with ONLY the bottom-right corner snipped (snip1Rect). NOT a trapezoid.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="${w}" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#${c1}"/>
      <stop offset="1" stop-color="#${c2}"/>
    </linearGradient>
  </defs>
  <polygon points="0,0 ${RX},0 ${RX},${h - SD} ${RX - SD},${h} 0,${h}" fill="url(#g)"/>
</svg>`;

const out = path.join(__dirname, "..", "assets", "band.png");
sharp(Buffer.from(svg)).png().toFile(out).then(() => {
  console.log("WROTE", out, `${w}x${h}`, `#${c1} -> #${c2}`);
});
