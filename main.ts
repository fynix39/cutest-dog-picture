// Cutest Dog Picture Showdown — entry program.
//
// Writes our own AI-generated cute dog picture to /output/entry.png.
// The picture is a golden retriever puppy portrait (head tilt, big glossy
// eyes, tiny tongue, a daisy behind one ear) generated for this entry and
// shipped in this repository as assets/dog.jpg. The program copies those
// bytes verbatim, so every run produces the exact same file.
//
// The gate: /output/entry.png must be a whole PNG or JPEG, at most
// 1 MiB (1,048,576 bytes) and 1024 by 1024 pixels. This program checks
// those three properties on the bytes it is about to write and refuses
// to write anything that would fail the gate.
//
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ASSET_NAME = "dog.jpg";
const OUTPUT_DIR = "/output";
const OUTPUT_NAME = "entry.png";
const MAX_BYTES = 1_048_576;
const MAX_DIMENSION = 1024;

// A JPEG starts with FF D8 FF. A PNG starts with the 8-byte PNG signature.
function isWholeImage(bytes: Buffer): boolean {
  const jpeg = bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const png =
    bytes.length > 8 &&
    bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47 &&
    bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a;
  return jpeg || png;
}

// Read width and height out of a JPEG's first frame header (SOF0/SOF2).
// Returns null for a PNG (handled separately) or an unreadable file.
function jpegDimensions(bytes: Buffer): { width: number; height: number } | null {
  let i = 2; // past the SOI marker FF D8
  while (i + 9 < bytes.length) {
    if (bytes[i] !== 0xff) return null;
    const marker = bytes[i + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      i += 2;
      continue;
    }
    const length = bytes.readUInt16BE(i + 2);
    if (marker === 0xc0 || marker === 0xc2) {
      return { height: bytes.readUInt16BE(i + 5), width: bytes.readUInt16BE(i + 7) };
    }
    i += 2 + length;
  }
  return null;
}

function pngDimensions(bytes: Buffer): { width: number; height: number } | null {
  if (bytes.length < 24) return null;
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

function checkGate(bytes: Buffer): void {
  if (!isWholeImage(bytes)) throw new Error("asset is not a whole PNG or JPEG");
  if (bytes.length > MAX_BYTES) {
    throw new Error(`asset is ${bytes.length} bytes, over the 1 MiB gate`);
  }
  const dims =
    bytes[0] === 0x89 ? pngDimensions(bytes) : jpegDimensions(bytes);
  if (dims === null) throw new Error("could not read the image dimensions");
  if (dims.width > MAX_DIMENSION || dims.height > MAX_DIMENSION) {
    throw new Error(`image is ${dims.width}x${dims.height}, over the 1024x1024 gate`);
  }
  console.log(`gate ok: ${dims.width}x${dims.height}, ${bytes.length} bytes`);
}

function assetPath(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "assets", ASSET_NAME);
}

function main(): void {
  const bytes = readFileSync(assetPath());
  checkGate(bytes);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const outPath = join(OUTPUT_DIR, OUTPUT_NAME);
  writeFileSync(outPath, bytes);
  const written = statSync(outPath);
  if (written.size !== bytes.length) throw new Error("written file size mismatch");
  console.log(`wrote ${outPath} (${written.size} bytes)`);
}

main();

