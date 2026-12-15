#!/usr/bin/env node
/**
 * Discover carousel images by listing jf-portfolio-2025 S3 prefixes and
 * write lib/carousels.generated.json so lib/project-extras.ts can pick
 * them up. Runs as `prebuild`.
 *
 * Requires AWS_ACCESS_KEY_ID + AWS_SECRET_ACCESS_KEY in the environment
 * (set in Railway's build variables). If they are absent — e.g. a fresh
 * clone without secrets — the script no-ops and the committed JSON
 * continues to drive the build.
 */
import { S3Client, ListObjectsV2Command } from "@aws-sdk/client-s3";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BUCKET = "jf-portfolio-2025";
const S3_BASE = `https://${BUCKET}.s3.us-east-1.amazonaws.com`;
const OUT = path.join(__dirname, "..", "lib", "carousels.generated.json");

// slug → { prefix, alt }. Only projects with a clean /carousel/ subdir
// on S3 participate; others keep their manual carousel in project-extras.
const PROJECTS = {
  kinkaju: { prefix: "kinkaju/carousel/", alt: "Kinkajú Café & Crème screenshot" },
  "holdem-odds-trainer": { prefix: "hold-em/carousel/", alt: "Hold'em Odds Trainer screenshot" },
  zaaber: { prefix: "zaaber/carousel/", alt: "Zaaber screenshot" },
  knokr: { prefix: "knokr/carousel/", alt: "Knokr screenshot" },
  "knokr-base": { prefix: "base/carousel/", alt: "Knokr Base screenshot" },
  "knokr-experiments": { prefix: "experiments/carousel/", alt: "Knokr Experiments screenshot" },
  "knokr-predictor": { prefix: "predictor/carousel/", alt: "Knokr Predictor screenshot" },
  "mojo-boston": { prefix: "mojo-boston/carousel/", alt: "Mojo Boston screenshot" },
  "knokr-fetch": { prefix: "knokr-fetch/carousel/", alt: "Knokr Fetch screenshot" },
  orchestra: { prefix: "orchestra/carousel/", alt: "Orchestra screenshot" },
  nuncio: { prefix: "nuncio/carousel/", alt: "Nuncio screenshot" },
  "connections-plus": { prefix: "connections/carousel/", alt: "Connections Plus screenshot" },
};

const hasCreds = !!(process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY);
if (!hasCreds) {
  console.log("[sync-carousels] AWS creds not set — using committed lib/carousels.generated.json");
  process.exit(0);
}

const s3 = new S3Client({ region: "us-east-1" });

const result = {};
let totalSlides = 0;

for (const [slug, { prefix, alt }] of Object.entries(PROJECTS)) {
  try {
    const res = await s3.send(new ListObjectsV2Command({ Bucket: BUCKET, Prefix: prefix }));
    const keys = (res.Contents ?? [])
      .map((o) => o.Key)
      .filter((k) => /\.webp$/i.test(k ?? ""))
      .sort();
    result[slug] = keys.map((key) => ({ src: `${S3_BASE}/${key}`, alt }));
    totalSlides += keys.length;
    console.log(`[sync-carousels] ${slug}: ${keys.length} slides`);
  } catch (err) {
    console.error(`[sync-carousels] ${slug} FAILED:`, err?.message ?? err);
    process.exit(1);
  }
}

fs.writeFileSync(OUT, JSON.stringify(result, null, 2) + "\n");
console.log(`[sync-carousels] wrote ${OUT} (${Object.keys(result).length} projects, ${totalSlides} slides)`);
