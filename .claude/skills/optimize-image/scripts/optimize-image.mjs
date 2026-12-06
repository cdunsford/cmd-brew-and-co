#!/usr/bin/env node
/**
 * Download an image from a URL, resize it for the web and save it as webp.
 *
 *   node optimize-image.mjs <url> <name> [options]
 *   node optimize-image.mjs --batch <file.json> [options]   (file: { "name": "url", ... })
 *
 * Options:
 *   --width <px>     maximum width, never enlarges (default 1920)
 *   --quality <n>    webp quality 1-100 (default 80)
 *   --out <dir>      output folder (default public/images)
 *   --force          overwrite an existing file
 */
import { mkdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const MAX_BYTES = 40 * 1024 * 1024;
const NAME_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function parseArgs(argv) {
  const opts = { width: 1920, quality: 80, out: "public/images", force: false, batch: null };
  const positional = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const next = () => {
      if (i + 1 >= argv.length) throw new Error(`${a} needs a value`);
      return argv[++i];
    };
    if (a === "--width") opts.width = Number(next());
    else if (a === "--quality") opts.quality = Number(next());
    else if (a === "--out") opts.out = next();
    else if (a === "--batch") opts.batch = next();
    else if (a === "--force") opts.force = true;
    else if (a.startsWith("--")) throw new Error(`Unknown option ${a}`);
    else positional.push(a);
  }
  if (!Number.isInteger(opts.width) || opts.width < 16) throw new Error("--width must be a whole number of pixels (16 or more)");
  if (!Number.isInteger(opts.quality) || opts.quality < 1 || opts.quality > 100) throw new Error("--quality must be 1-100");
  return { opts, positional };
}

const kb = (n) => `${Math.round(n / 1024)} KB`;

async function optimize(url, name, { width, quality, out, force }) {
  if (!NAME_RE.test(name)) throw new Error(`name "${name}" must be kebab-case (a-z, 0-9, hyphens)`);
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error(`"${url}" is not a valid URL`);
  }
  if (!["http:", "https:"].includes(parsed.protocol)) throw new Error(`only http(s) URLs are supported`);

  const file = path.join(out, `${name}.webp`);
  if (!force) {
    const exists = await stat(file).then(() => true, () => false);
    if (exists) return `${name}  skipped (exists: ${file}, use --force to overwrite)`;
  }

  const res = await fetch(parsed, { headers: { "User-Agent": "image-optimizer/1.0", Accept: "image/*" } });
  if (!res.ok) throw new Error(`download failed: HTTP ${res.status}`);
  const type = res.headers.get("content-type") ?? "";
  if (!type.startsWith("image/")) throw new Error(`not an image (content-type: ${type || "none"})`);
  const length = Number(res.headers.get("content-length") ?? 0);
  if (length > MAX_BYTES) throw new Error(`image is larger than ${kb(MAX_BYTES)}`);
  const input = Buffer.from(await res.arrayBuffer());
  if (input.length > MAX_BYTES) throw new Error(`image is larger than ${kb(MAX_BYTES)}`);

  await mkdir(out, { recursive: true });
  const info = await sharp(input)
    .rotate() // apply EXIF orientation; metadata is stripped on output
    .resize({ width, withoutEnlargement: true })
    .webp({ quality })
    .toFile(file);

  return `${name}  ${info.width}x${info.height}  ${kb(input.length)} -> ${kb(info.size)}  ${file}`;
}

async function main() {
  const { opts, positional } = parseArgs(process.argv.slice(2));
  let jobs;
  if (opts.batch) {
    const list = JSON.parse(await readFile(opts.batch, "utf8"));
    jobs = Object.entries(list);
  } else {
    if (positional.length !== 2) throw new Error("usage: optimize-image.mjs <url> <name> [--width 1920] [--quality 80] [--out public/images] [--force]\n       optimize-image.mjs --batch <file.json> [options]");
    jobs = [[positional[1], positional[0]]];
  }

  const failures = [];
  for (const [name, url] of jobs) {
    try {
      console.log(await optimize(url, name, opts));
    } catch (err) {
      failures.push(name);
      console.error(`${name}  FAILED: ${err.message}`);
    }
  }
  if (jobs.length > 1) console.log(`\n${jobs.length - failures.length}/${jobs.length} done`);
  if (failures.length) {
    console.error(`Failed: ${failures.join(", ")}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
