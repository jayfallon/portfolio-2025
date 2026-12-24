#!/usr/bin/env node
/**
 * Discover both the home-card cover image AND the case-study carousel
 * slides by listing jf-portfolio-2025 S3 prefixes. Writes two files
 * that the app consumes at build time:
 *
 *   lib/carousels.generated.json — slug → [{src, alt}, ...]
 *   lib/covers.generated.json    — slug → {src, alt} | null
 *
 * S3 layout per project:
 *   <dir>/<anything>-sm*.webp   → home-card cover (600×371ish)
 *   <dir>/carousel/*.webp       → case-study carousel slides
 *
 * Runs as `prebuild`. Uses the AWS SDK's default credential chain
 * (Railway env vars, ~/.aws/credentials for local dev, etc.). If no
 * credentials resolve or the list call fails, the script warns and
 * falls back to the committed JSON — the build never breaks.
 */
import { S3Client, ListObjectsV2Command } from "@aws-sdk/client-s3";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BUCKET = "jf-portfolio-2025";
const S3_BASE = `https://${BUCKET}.s3.us-east-1.amazonaws.com`;
const CAROUSEL_OUT = path.join(__dirname, "..", "lib", "carousels.generated.json");
const COVER_OUT = path.join(__dirname, "..", "lib", "covers.generated.json");

// slug → { dir, title }. dir only differs from slug for legacy knokr-* folders.
const PROJECTS = {
  kinkaju: { dir: "kinkaju", title: "Kinkajú Kiosk System" },
  goosebumps: { dir: "goosebumps", title: "Goosebumps Airways" },
  airbandon: { dir: "airbandon", title: "AIRBANDON" },
  seljord: { dir: "seljord", title: "Seljord" },
  "mus-trainer": { dir: "mus-trainer", title: "Mus Trainer" },
  "cribbage-trainer": { dir: "cribbage", title: "Cribbage Trainer" },
  "holdem-odds-trainer": { dir: "hold-em", title: "Hold'em Odds Trainer" },
  zaaber: { dir: "zaaber", title: "Zaaber" },
  knokr: { dir: "knokr", title: "Knokr" },
  "knokr-base": { dir: "base", title: "Knokr Base" },
  "knokr-experiments": { dir: "experiments", title: "Knokr Experiments" },
  "knokr-predictor": { dir: "predictor", title: "Knokr Predictor" },
  "mojo-boston": { dir: "mojo-boston", title: "Mojo Boston" },
  "knokr-fetch": { dir: "knokr-fetch", title: "Knokr Fetch" },
  orchestra: { dir: "orchestra", title: "Orchestra" },
  nuncio: { dir: "nuncio", title: "Nuncio" },
  "connections-plus": { dir: "connections", title: "Connections Plus" },
};

const s3 = new S3Client({ region: "us-east-1" });

async function listKeys(prefix, delimiter) {
  const res = await s3.send(
    new ListObjectsV2Command({ Bucket: BUCKET, Prefix: prefix, Delimiter: delimiter }),
  );
  return (res.Contents ?? []).map((o) => o.Key).filter(Boolean);
}

const carousels = {};
const covers = {};
let totalSlides = 0;
let totalCovers = 0;

try {
  for (const [slug, { dir, title }] of Object.entries(PROJECTS)) {
    // Cover: files directly under <dir>/ (no slash subpath). Delimiter: "/"
    // keeps the response flat so we don't recurse into /carousel/.
    const rootKeys = await listKeys(`${dir}/`, "/");
    const coverKey = rootKeys.filter((k) => /\.webp$/i.test(k) && /-sm/i.test(k)).sort()[0];
    covers[slug] = coverKey
      ? { src: `${S3_BASE}/${coverKey}`, alt: `${title} platform` }
      : null;
    if (coverKey) totalCovers += 1;

    // Carousel: everything under <dir>/carousel/
    const carouselKeys = await listKeys(`${dir}/carousel/`, undefined);
    const slides = carouselKeys.filter((k) => /\.webp$/i.test(k)).sort();
    carousels[slug] = slides.map((key) => ({
      src: `${S3_BASE}/${key}`,
      alt: `${title} screenshot`,
    }));
    totalSlides += slides.length;

    console.log(
      `[sync-carousels] ${slug}: ${slides.length} slide${slides.length === 1 ? "" : "s"}` +
        (coverKey ? ` + cover` : ` (no cover found)`),
    );
  }

  fs.writeFileSync(CAROUSEL_OUT, JSON.stringify(carousels, null, 2) + "\n");
  fs.writeFileSync(COVER_OUT, JSON.stringify(covers, null, 2) + "\n");
  console.log(
    `[sync-carousels] wrote ${totalCovers} covers + ${totalSlides} slides across ${Object.keys(PROJECTS).length} projects`,
  );
} catch (err) {
  const msg = err?.message ?? String(err);
  console.warn(`[sync-carousels] skipped — ${msg}`);
  console.warn("[sync-carousels] using committed lib/*.generated.json");
  process.exit(0);
}
