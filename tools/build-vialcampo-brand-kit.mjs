import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const [sharpEntry, compactInput, wordmarkInput, outputDir] = process.argv.slice(2);

if (!sharpEntry || !compactInput || !wordmarkInput || !outputDir) {
  throw new Error(
    "Usage: node build-vialcampo-brand-kit.mjs <sharp-entry> <compact.jpeg> <wordmark.jpeg> <output-dir>",
  );
}

const { default: sharp } = await import(pathToFileURL(sharpEntry).href);

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function removeSmallAlphaComponents(buffer, width, height, minimumArea = 100) {
  const visited = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);
  const alphaAt = (pixel) => buffer[pixel * 4 + 3];

  for (let start = 0; start < width * height; start += 1) {
    if (visited[start] || alphaAt(start) <= 8) continue;

    let head = 0;
    let tail = 0;
    queue[tail++] = start;
    visited[start] = 1;

    while (head < tail) {
      const pixel = queue[head++];
      const x = pixel % width;
      const y = Math.floor(pixel / width);
      const neighbors = [
        x > 0 ? pixel - 1 : -1,
        x + 1 < width ? pixel + 1 : -1,
        y > 0 ? pixel - width : -1,
        y + 1 < height ? pixel + width : -1,
      ];

      for (const neighbor of neighbors) {
        if (neighbor < 0 || visited[neighbor] || alphaAt(neighbor) <= 8) continue;
        visited[neighbor] = 1;
        queue[tail++] = neighbor;
      }
    }

    if (tail < minimumArea) {
      for (let index = 0; index < tail; index += 1) {
        buffer[queue[index] * 4 + 3] = 0;
      }
    }
  }
}

async function extractTransparentLogo(inputPath, outputBaseName, palette) {
  const { data, info } = await sharp(inputPath)
    .removeAlpha()
    .toColourspace("srgb")
    .raw()
    .toBuffer({ resolveWithObject: true });

  const rgba = Buffer.alloc(info.width * info.height * 4);
  const cleanRgba = Buffer.alloc(info.width * info.height * 4);
  let minX = info.width;
  let minY = info.height;
  let maxX = -1;
  let maxY = -1;

  for (let source = 0, target = 0; source < data.length; source += 3, target += 4) {
    const r = data[source];
    const g = data[source + 1];
    const b = data[source + 2];
    const high = Math.max(r, g, b);
    const low = Math.min(r, g, b);
    const chroma = high - low;
    const average = (r + g + b) / 3;
    const whiteDistance = Math.hypot(255 - r, 255 - g, 255 - b);

    // The supplied logo contains only blue and green artwork. Neutral pixels are
    // paper, JPEG noise or photographic shadow and can be removed deterministically.
    let alpha = chroma < 12 && average > 145
      ? 0
      : Math.round(clamp((whiteDistance - 12) / 58, 0, 1) * 255);

    if (low >= 246 || (average >= 235 && chroma <= 22)) alpha = 0;

    rgba[target] = r;
    rgba[target + 1] = g;
    rgba[target + 2] = b;
    rgba[target + 3] = alpha;

    const family = g > b ? "green" : "blue";
    const cleanColor = palette[family];
    const alphaCandidates = [r, g, b]
      .map((value, channel) => (255 - value) / (255 - cleanColor[channel]))
      .map((value) => clamp(value, 0, 1))
      .sort((a, b) => a - b);
    let cleanAlpha = Math.round(alphaCandidates[1] * 255);

    // Very pale chroma is JPEG noise, not part of the printed mark.
    if (chroma < 5 || cleanAlpha < 12) cleanAlpha = 0;

    cleanRgba[target] = cleanColor[0];
    cleanRgba[target + 1] = cleanColor[1];
    cleanRgba[target + 2] = cleanColor[2];
    cleanRgba[target + 3] = cleanAlpha;

  }

  removeSmallAlphaComponents(cleanRgba, info.width, info.height);

  for (let pixel = 0; pixel < info.width * info.height; pixel += 1) {
    if (cleanRgba[pixel * 4 + 3] <= 8) continue;
    const x = pixel % info.width;
    const y = Math.floor(pixel / info.width);
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  }

  if (maxX < minX || maxY < minY) throw new Error(`No logo pixels detected in ${inputPath}`);

  const margin = 24;
  const left = Math.max(0, minX - margin);
  const top = Math.max(0, minY - margin);
  const right = Math.min(info.width - 1, maxX + margin);
  const bottom = Math.min(info.height - 1, maxY + margin);
  const width = right - left + 1;
  const height = bottom - top + 1;

  const preservedBase = sharp(rgba, {
    raw: { width: info.width, height: info.height, channels: 4 },
  }).extract({ left, top, width, height });
  const cleanBase = sharp(cleanRgba, {
    raw: { width: info.width, height: info.height, channels: 4 },
  }).extract({ left, top, width, height });

  const pngPath = path.join(outputDir, `${outputBaseName}.png`);
  const webpPath = path.join(outputDir, `${outputBaseName}.webp`);
  const preservedPngPath = path.join(outputDir, `${outputBaseName}-source-preserved.png`);
  const preservedWebpPath = path.join(outputDir, `${outputBaseName}-source-preserved.webp`);

  await cleanBase.clone().png({ compressionLevel: 9, adaptiveFiltering: true }).toFile(pngPath);
  await cleanBase.clone().webp({ lossless: true, effort: 6 }).toFile(webpPath);
  await preservedBase.clone().png({ compressionLevel: 9, adaptiveFiltering: true }).toFile(preservedPngPath);
  await preservedBase.clone().webp({ lossless: true, effort: 6 }).toFile(preservedWebpPath);

  return { pngPath, webpPath, preservedPngPath, preservedWebpPath, width, height, palette };
}

await fs.mkdir(path.join(outputDir, "source"), { recursive: true });
await fs.copyFile(compactInput, path.join(outputDir, "source", "vialcampo44-compact-original.jpeg"));
await fs.copyFile(wordmarkInput, path.join(outputDir, "source", "vialcampo44-wordmark-original.jpeg"));

const compact = await extractTransparentLogo(
  compactInput,
  "vialcampo44-compact-color",
  { blue: [0, 80, 128], green: [0, 112, 4] },
);
const wordmark = await extractTransparentLogo(
  wordmarkInput,
  "vialcampo44-wordmark-color",
  { blue: [0, 68, 116], green: [0, 100, 32] },
);

async function createDarkPreview(asset, outputName) {
  const previewDir = path.join(outputDir, "previews");
  await fs.mkdir(previewDir, { recursive: true });

  const targetWidth = 1400;
  const horizontalPadding = 80;
  const verticalPadding = 80;
  const logo = await sharp(asset.pngPath)
    .resize({ width: targetWidth - horizontalPadding * 2, withoutEnlargement: true })
    .png()
    .toBuffer({ resolveWithObject: true });

  await sharp({
    create: {
      width: targetWidth,
      height: logo.info.height + verticalPadding * 2,
      channels: 4,
      background: "#171A1D",
    },
  })
    .composite([{
      input: logo.data,
      left: Math.round((targetWidth - logo.info.width) / 2),
      top: verticalPadding,
    }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(previewDir, outputName));
}

await createDarkPreview(compact, "vialcampo44-compact-on-dark.png");
await createDarkPreview(wordmark, "vialcampo44-wordmark-on-dark.png");

console.log(JSON.stringify({ compact, wordmark }, null, 2));
