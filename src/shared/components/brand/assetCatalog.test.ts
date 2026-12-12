import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  ADVENTURE_ILLUSTRATIONS,
  BADGE_ASSETS,
  BADGE_TIER_ASSETS,
  EFFECT_ASSETS,
  MASCOT_NAMES,
  resolveMascotSrc,
  type MimiPose,
} from "./assetCatalog.ts";

test("30 badges have complete bronze/silver/gold assets matching the manifest", () => {
  const directory = path.join(process.cwd(), "public/illustrations/draft/badges");
  const manifest = JSON.parse(fs.readFileSync(path.join(directory, "manifest.json"), "utf8"));
  assert.equal(manifest.status, "DRAFT_PENDING_REVIEW");
  assert.equal(manifest.badges.length, 30);
  assert.equal(manifest.assets.length, 90);
  const ids = manifest.badges.map((badge: { id: string }) => badge.id).sort();
  assert.equal(new Set(ids).size, 30);
  assert.deepEqual(Object.keys(BADGE_TIER_ASSETS).sort(), ids);
  assert.deepEqual(Object.keys(BADGE_ASSETS).sort(), ids);
  for (const [id, tiers] of Object.entries(BADGE_TIER_ASSETS)) {
    assert.deepEqual(Object.keys(tiers).sort(), ["bronze", "gold", "silver"]);
    assert.deepEqual(BADGE_ASSETS[id as keyof typeof BADGE_ASSETS], tiers.bronze);
    const emblems = new Set<string>();
    for (const [tier, meta] of Object.entries(tiers)) {
      const item = manifest.assets.filter((a: { badgeId: string; tier: string }) => a.badgeId === id && a.tier === tier);
      assert.equal(item.length, 1, `${id}/${tier} must have one manifest entry`);
      assert.equal(meta.src, `/illustrations/draft/badges/${item[0].file}`);
      assert.equal(`${meta.width} ${meta.height}`, "120 140");
      assert.equal(item[0].viewBox, "0 0 120 140");
      const svg = fs.readFileSync(path.join(directory, item[0].file), "utf8");
      assert.ok(svg.includes(`data-tier="${tier}"`));
      const shape = { bronze: "round", silver: "scalloped-12", gold: "sunburst-16" }[tier];
      assert.ok(svg.includes(`data-shape="${shape}"`));
      assert.equal(svg.includes("data-tier-mark="), false);
      if (tier === "gold") {
        assert.equal((svg.match(/data-laurel-leaf=/g) ?? []).length, 6);
        assert.ok(svg.includes('id="crown"'));
      }
      emblems.add(svg.split('<g id="emblem">')[1].split('</g>')[0]);
    }
    assert.equal(emblems.size, 1, `${id} keeps its emblem across tiers`);
  }
  assert.equal(Object.keys(manifest.aliases).length, 6);
  for (const [alias, target] of Object.entries(manifest.aliases)) {
    assert.equal(fs.readFileSync(path.join(directory, alias), "utf8"), fs.readFileSync(path.join(directory, target as string), "utf8"));
  }
});

test("resolveMascotSrc maps all 6 mascots across draft, female, and male to existing SVGs", () => {
  for (const name of MASCOT_NAMES) {
    for (const variant of ["draft", "female", "male"] as const) {
      const src = resolveMascotSrc({ name, variant });
      const diskPath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      assert.ok(fs.existsSync(diskPath), `Missing mascot SVG: ${diskPath}`);
    }
  }
});

test("resolveMascotSrc maps all Mimi poses across draft, female, and male to existing SVGs", () => {
  const poses: MimiPose[] = ["welcome", "guidance", "encouragement", "celebration"];
  for (const pose of poses) {
    for (const variant of ["draft", "female", "male"] as const) {
      const src = resolveMascotSrc({ name: "mimi", variant, pose });
      const diskPath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      assert.ok(fs.existsSync(diskPath), `Missing Mimi pose SVG: ${diskPath}`);
    }
  }
});

test("EFFECT_ASSETS and ADVENTURE_ILLUSTRATIONS match existing draft SVGs with finite <= 1200ms duration", () => {
  for (const [key, meta] of Object.entries(EFFECT_ASSETS)) {
    const diskPath = path.join(process.cwd(), "public", meta.src.replace(/^\//, ""));
    assert.ok(fs.existsSync(diskPath), `Missing effect SVG (${key}): ${diskPath}`);
    assert.ok(meta.durationMs > 0 && meta.durationMs <= 1200, `Effect ${key} duration must be <= 1200ms`);
  }
  for (const [key, meta] of Object.entries(ADVENTURE_ILLUSTRATIONS)) {
    const diskPath = path.join(process.cwd(), "public", meta.src.replace(/^\//, ""));
    assert.ok(fs.existsSync(diskPath), `Missing adventure SVG (${key}): ${diskPath}`);
  }
});

test("AssetMotionStage.module.css contains zero hardcoded hex colors", () => {
  const cssPath = path.join(
    process.cwd(),
    "src/shared/components/brand/AssetMotionStage.module.css",
  );
  const css = fs.readFileSync(cssPath, "utf8");
  assert.equal(/#[0-9a-fA-F]{3,8}\b/.test(css), false);
});

test("streak flame has stable layer order, transform origin and finite metadata", () => {
  const meta = EFFECT_ASSETS["streak-flame"];
  assert.deepEqual([meta.width, meta.height, meta.durationMs], [120, 150, 1200]);
  const svg = fs.readFileSync(path.join(process.cwd(), "public", meta.src), "utf8");
  assert.deepEqual([...svg.matchAll(/<g id="([^"]+)"/g)].map((match) => match[1]), ["flame-outer", "flame-mid", "flame-core", "embers"]);
  assert.ok(svg.includes('data-origin="60 140"'));
  assert.ok(svg.includes('viewBox="0 0 120 150"'));
});
