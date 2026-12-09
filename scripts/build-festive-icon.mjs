/**
 * Builds public/icon-christmas.png: the shield mark wearing the santa hat
 * from src/features/seasonal/SantaHat.tsx, on a square canvas with room for
 * the hat above the shield. Run it again if either artwork changes:
 *
 *   node scripts/build-festive-icon.mjs
 */
import sharp from "sharp";
import fs from "node:fs/promises";

// The hat paths, lifted from the component so there is one drawing to keep
// in step. Kept as a string because the component is JSX.
const HAT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 146 88">
  <path d="M130,58 C133,34 120,15 96,9 C70,2 40,9 23,22 C31,32 38,44 44,58 Z" fill="#c62828"/>
  <path d="M23,22 C40,9 70,2 96,9 C78,13 54,24 40,42 C35,34 29,27 23,22 Z" fill="#d94e4e"/>
  <rect x="38" y="56" width="98" height="20" rx="10" fill="#ffffff" stroke="#cbd5dd" stroke-width="1.6"/>
  <path d="M44,70 h86" stroke="#e4e9ee" stroke-width="5" stroke-linecap="round" fill="none"/>
  <circle cx="19" cy="23" r="13" fill="#ffffff" stroke="#cbd5dd" stroke-width="1.6"/>
  <path d="M22,27 a9,9 0 0 1 -6,-11" stroke="#e4e9ee" stroke-width="4" stroke-linecap="round" fill="none"/>
</svg>`;

const HAT_W = 146;
const HAT_H = 88;
// Where the brim's middle sits inside the hat box.
const BRIM_X = 87 / HAT_W;
const BRIM_Y = 66 / HAT_H;

const SOURCE = "public/icon.png";
const OUT = "public/icon-christmas.png";
const SIZE = 512;

const mark = sharp(SOURCE);
const { width: mw, height: mh } = await mark.metadata();

// The shield takes the lower part of the canvas; the hat needs the top.
const shieldW = 300;
const shieldH = Math.round((mh / mw) * shieldW);
const shieldLeft = Math.round((SIZE - shieldW) / 2);
const shieldTop = SIZE - shieldH - 14;
// The mark's own apex, 7px down a 210px tall source.
const apexX = shieldLeft + shieldW / 2;
const apexY = shieldTop + (7 / mh) * shieldH;

const hatW = 360;
const hatH = Math.round((HAT_H / HAT_W) * hatW);

const [shield, hat] = await Promise.all([
  sharp(SOURCE).resize(shieldW, shieldH).png().toBuffer(),
  sharp(Buffer.from(HAT)).resize(hatW, hatH).png().toBuffer(),
]);

await sharp({
  create: {
    width: SIZE,
    height: SIZE,
    channels: 4,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  },
})
  .composite([
    { input: shield, left: shieldLeft, top: shieldTop },
    {
      input: hat,
      left: Math.round(apexX - hatW * BRIM_X),
      top: Math.round(apexY + 22 - hatH * BRIM_Y),
    },
  ])
  .png()
  .toFile(OUT);

const { size } = await fs.stat(OUT);
console.log(`wrote ${OUT} (${SIZE}x${SIZE}, ${Math.round(size / 1024)} KB)`);
