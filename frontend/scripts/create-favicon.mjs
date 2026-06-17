/**
 * Writes public/favicon.ico (16x16) from public/favicon.svg colors — minimal valid ICO.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(__dirname, '../public/favicon.ico');

// 16x16 RGBA — green (#22c55e) square with white milk-drop approximation
const size = 16;
const pixels = Buffer.alloc(size * size * 4);

function setPixel(x, y, r, g, b, a = 255) {
  if (x < 0 || y < 0 || x >= size || y >= size) return;
  const i = (y * size + x) * 4;
  pixels[i] = r;
  pixels[i + 1] = g;
  pixels[i + 2] = b;
  pixels[i + 3] = a;
}

for (let y = 0; y < size; y++) {
  for (let x = 0; x < size; x++) {
    const inRounded =
      x >= 1 && x <= 14 && y >= 1 && y <= 14;
    const cx = 8;
    const cy = 7;
    const drop = (x - cx) ** 2 + (y - cy) ** 2 < 20 && y >= 4;
    if (drop) setPixel(x, y, 255, 255, 255);
    else if (inRounded) setPixel(x, y, 34, 197, 94);
    else setPixel(x, y, 0, 0, 0, 0);
  }
}

// ICO: ICONDIR + ICONDIRENTRY + BITMAPINFOHEADER + XOR + AND mask
const bmpHeader = Buffer.alloc(40);
bmpHeader.writeUInt32LE(40, 0);
bmpHeader.writeInt32LE(size, 4);
bmpHeader.writeInt32LE(size * 2, 8);
bmpHeader.writeUInt16LE(1, 12);
bmpHeader.writeUInt16LE(32, 14);
bmpHeader.writeUInt32LE(pixels.length, 20);

const xor = Buffer.alloc(pixels.length);
for (let i = 0; i < pixels.length; i += 4) {
  xor[i] = pixels[i + 2];
  xor[i + 1] = pixels[i + 1];
  xor[i + 2] = pixels[i];
  xor[i + 3] = pixels[i + 3];
}

const andRow = Math.ceil(size / 32) * 4;
const andMask = Buffer.alloc(andRow * size, 0);

const imageSize = bmpHeader.length + xor.length + andMask.length;
const dir = Buffer.alloc(6);
dir.writeUInt16LE(0, 0);
dir.writeUInt16LE(1, 2);
dir.writeUInt16LE(1, 4);

const entry = Buffer.alloc(16);
entry.writeUInt8(size === 256 ? 0 : size, 0);
entry.writeUInt8(size === 256 ? 0 : size, 1);
entry.writeUInt16LE(0, 2);
entry.writeUInt16LE(0, 4);
entry.writeUInt16LE(1, 6);
entry.writeUInt32LE(imageSize, 8);
entry.writeUInt32LE(6 + 16, 12);

fs.writeFileSync(out, Buffer.concat([dir, entry, bmpHeader, xor, andMask]));
console.log('Created', out);
