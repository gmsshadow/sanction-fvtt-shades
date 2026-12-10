import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  shadesGenre, shadesAbilities, shadesNpcs, shadesTables, shadesMacros, SUPERNATURAL, ABILITY_TEXT, DISMISSIVE, HOOKS, METHOD
} from "../tools/pack-data/shades.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const g = shadesGenre.system;

test("three d10 Lifepath tables: Profession and Diversion offer 3 Abilities, Awakening 2 (p 6)", () => {
  assert.deepEqual(g.lifepath.tables.map(t => t.key), ["profession", "diversion", "awakening"]);
  for (const t of g.lifepath.tables) {
    assert.equal(t.formula, "1d10");
    assert.deepEqual(t.entries.map(e => e.min), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    for (const e of t.entries) assert.equal(e.abilities.length, t.key === "awakening" ? 2 : 3, e.name);
  }
  assert.equal(shadesAbilities.length, 80);
  assert.equal(new Set(shadesAbilities.map(a => a.name)).size, 80, "Ability names are unique");
});

test("one supernatural Ability: the first of each Awakening (p 5)", () => {
  assert.equal(g.lifepath.restricted.max, 1);
  assert.equal(SUPERNATURAL.length, 10);
  assert.ok(SUPERNATURAL.includes("Visitation") && SUPERNATURAL.includes("Danger Sense"));
  assert.ok(!SUPERNATURAL.includes("Anatomy"));
  for (const a of SUPERNATURAL) assert.equal(g.lifepath.abilityResources[a], "supernatural");
});

test("every Ability in context names a real Lifepath Ability (p 7)", () => {
  const names = new Set(shadesAbilities.map(a => a.name));
  for (const n of Object.keys(ABILITY_TEXT)) assert.ok(names.has(n), n);
});

test("Resources are Physical, Intellectual and Supernatural; 3 Hits; pick 3 Abilities (p 5)", () => {
  assert.deepEqual(g.resources.map(r => r.label), ["Physical", "Intellectual", "Supernatural"]);
  assert.equal(g.harm.hits, 3);
  assert.equal(g.creation.abilityPicks, 3);
  for (const k of Object.values(g.lifepath.abilityResources)) assert.ok(g.resources.some(r => r.key === k), k);
});

test("Decorum starts at D10, rolls a Reaction with the old die and counts lapses (pp 9-11)", () => {
  const decorum = g.elements.find(e => e.key === "decorum");
  assert.equal(decorum.type, "trackDie");
  assert.equal(decorum.step, 3);
  assert.equal(decorum.formula, "1@die");
  assert.equal(decorum.exhaustCounter, "lapses");
  assert.equal(decorum.exhaustCheck, "1d6");
  assert.ok(g.elements.some(e => e.key === "lapses" && e.type === "counter"));
  const covered = new Set(decorum.outcomes.flatMap(o => Array.from({ length: o.max - o.min + 1 }, (_, i) => o.min + i)));
  assert.equal(covered.size, 10);
});

test("Ha'penny: two per investigation, as a personal tally (p 8)", () => {
  assert.deepEqual({ ...g.fortune }, { enabled: true, name: "Ha'penny", mode: "tally", tally: 2, max: 0, refresh: "adventure" });
  assert.equal(g.advancement.fortuneAmount, 2);
});

test("Menagerie: six Threats with full d8 Hit Resolution (pp 22-24)", () => {
  assert.deepEqual(shadesNpcs.map(n => n.name), ["Sewer Pig", "Spring-heeled", "Swell-Mobster", "The Beloved", "Pall", "Horror"]);
  for (const n of shadesNpcs) {
    const r = n.system.hitResolution.rows;
    assert.deepEqual(r.map(x => [x.min, x.max]), [[1, 2], [3, 4], [5, 6], [7, 8]], n.name);
  }
  const horror = shadesNpcs.find(n => n.name === "Horror").system;
  assert.deepEqual([horror.hits.max, horror.potency, horror.resistance, horror.attacks], [8, -2, 2, 2]);
});

test("tables: hooks, Method, Dismissive Behaviour; contiguous ranges", () => {
  assert.equal(DISMISSIVE.length, 10);
  for (const list of Object.values(HOOKS)) assert.equal(list.length, 6);
  assert.equal(METHOD.length, 6);
  for (const m of METHOD) assert.equal(m.kickers.length, 4);
  for (const t of shadesTables) {
    const ranges = t.results.map(r => r.range).sort((a, b) => a[0] - b[0]);
    assert.equal(ranges[0][0], 1, t.name);
    for (let i = 1; i < ranges.length; i++) assert.equal(ranges[i][0], ranges[i - 1][1] + 1, t.name);
    assert.ok(t.folder, `${t.name} is in a folder`);
  }
});

test("macros parse", () => {
  const AsyncFunction = (async () => {}).constructor;
  for (const m of shadesMacros) assert.doesNotThrow(() => new AsyncFunction(m.command), m.name);
});

test("module.json: depends on Sanction, packs exist on disk, assets exist", () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "module.json"), "utf8"));
  assert.equal(manifest.id, "sanction-shades");
  assert.equal(manifest.relationships.systems[0].id, "sanction");
  for (const p of manifest.packs) {
    assert.ok(fs.existsSync(path.join(ROOT, p.path)), `${p.path} is built`);
    assert.ok(fs.existsSync(path.join(ROOT, "packs/_source", p.name)), `${p.name} source`);
  }
  for (const src of [g.identity.cover, g.identity.landing, shadesGenre.img]) {
    assert.ok(fs.existsSync(path.join(ROOT, src.replace(`modules/${manifest.id}/`, ""))), src);
  }
  assert.equal(shadesGenre.flags.sanction.genreId, "shades");
});
