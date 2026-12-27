// Draws the site's icons and its sharing picture from the mark in components/Logo.jsx (the same shapes, kept in step by
// hand).  npm run icons
import fs from "node:fs";
import sharp from "sharp";

const OUT = "public/icons/astroqubit";
const mark = `<path fill="#fff" fill-rule="evenodd" d="M15 46a31 31 0 1 0 62 0a31 31 0 1 0-62 0ZM35 40a20 20 0 1 0 40 0a20 20 0 1 0-40 0Z"/><path fill="#ffc94d" stroke="#1d1550" stroke-width="4" stroke-linejoin="round" paint-order="stroke" d="M71 50C73 64 77 68 91 70C77 72 73 76 71 90C69 76 65 72 51 70C65 68 69 64 71 50Z"/>`;
const night = `<linearGradient id="n" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d2c9c"/><stop offset="1" stop-color="#150f38"/></linearGradient>`;
const tile = (round) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs>${night}</defs><rect width="100" height="100" rx="${round}" fill="url(#n)"/>${mark}</svg>`;

/** An .ico that holds PNG pictures, which every current browser reads. */
function ico(pictures) {
  const head = Buffer.alloc(6 + 16 * pictures.length);
  head.writeUInt16LE(1, 2); head.writeUInt16LE(pictures.length, 4);
  let at = head.length;
  pictures.forEach(({ size, data }, i) => {
    const o = 6 + 16 * i;
    head.writeUInt8(size, o); head.writeUInt8(size, o + 1); head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(data.length, o + 8); head.writeUInt32LE(at, o + 12);
    at += data.length;
  });
  return Buffer.concat([head, ...pictures.map((p) => p.data)]);
}

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(`${OUT}/icon.svg`, tile(22));
const png = (size, round = 22) => sharp(Buffer.from(tile(round)), { density: 72 * Math.max(1, size / 100) * 2 }).resize(size, size).png().toBuffer();
for (const size of [16, 32, 48, 96, 192]) fs.writeFileSync(`${OUT}/favicon-${size}.png`, await png(size));
fs.writeFileSync(`${OUT}/icon-512.png`, await png(512));
fs.writeFileSync(`${OUT}/apple-touch-icon.png`, await png(180, 0)); // the phone rounds the corners itself
const icon = ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(size) }))));
fs.writeFileSync(`${OUT}/favicon.ico`, icon);
fs.writeFileSync("public/favicon.ico", icon);

// The sharing picture: the wheel of the home page behind the name.
const xy = (deg, r) => [(900 + r * Math.cos((deg * Math.PI) / 180)).toFixed(1), (315 + r * Math.sin((deg * Math.PI) / 180)).toFixed(1)];
const ticks = Array.from({ length: 72 }, (_, i) => { const [a, b] = xy(i * 5, 226), [c, d] = xy(i * 5, i % 6 ? 217 : 285); return `<path d="M${a} ${b}L${c} ${d}"/>`; }).join("");
const dots = [12, 41, 88, 131, 160, 203, 247, 296, 330].map((deg, i) => { const [x, y] = xy(deg, 178); return `<circle cx="${x}" cy="${y}" r="${i === 3 ? 15 : 7}" fill="${i === 3 ? "#ffc94d" : "#f5f1ff"}"/>`; }).join("");
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120c30"/><stop offset=".78" stop-color="#231a5c"/><stop offset="1" stop-color="#3a2a78"/></linearGradient>${night}</defs>
<rect width="1200" height="630" fill="url(#s)"/><g fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.5"><circle cx="900" cy="315" r="285"/><circle cx="900" cy="315" r="226"/>${ticks}</g>${dots}
<circle cx="900" cy="315" r="70" fill="#2f2566"/><path d="M900 245A70 70 0 0 1 900 385A34 70 0 0 0 900 245Z" fill="#f7efd6"/>
<g transform="translate(80 150) scale(1.1)"><rect width="100" height="100" rx="22" fill="url(#n)"/>${mark}</g>
<text x="80" y="370" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="84" letter-spacing="-3" fill="#fff">AstroQubit</text>
<text x="82" y="430" font-family="Segoe UI, Arial, sans-serif" font-size="32" fill="#bdb3e6">Panchang, charts, horoscopes</text><text x="82" y="472" font-family="Segoe UI, Arial, sans-serif" font-size="32" fill="#bdb3e6">and cards, from the real sky</text></svg>`;
fs.writeFileSync(`${OUT}/og.png`, await sharp(Buffer.from(og)).png().toBuffer());
console.log(fs.readdirSync(OUT).join("  "));
