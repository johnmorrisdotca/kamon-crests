import { describe, expect, it } from "vitest";

import { describeShape, rasterize, shapeScore } from "../scripts/similar-shape";
import { CREST_IDS } from "./index";
import { MANIFEST, RENAMED_IDS, manifest } from "./manifest";
import { similarTo, similarityBetween, type SimilarityMode } from "./similar";

describe("recognizable neighbours", () => {
  // Use small rank bands for intuitive relationships without pinning incidental ties.
  const examples: readonly [string, string, number, SimilarityMode?][] = [
    ["maru-ni-mitsuba-aoi", "mitsuba-aoi", 1],
    ["maru-ni-mitsuba-aoi", "mitsu-tsuru-aoi-maru", 5],
    ["maru-ni-mitsuba-aoi", "maru-ni-tachi-aoi", 5],
    ["maru-ni-mitsuba-aoi", "itowa-ni-itsutsu-ura-aoi", 8],
    ["maru-ni-mitsuba-aoi", "ken-mitsu-aoi", 12],
    ["maru-ni-gosan-no-kiri", "gosan-no-kiri", 1],
    ["maru-ni-gosan-no-kiri", "maru-ni-goshichi-no-kiri", 4],
    ["maru-ni-gosan-no-kiri", "maru-ni-gosan-oni-kiri", 5],
    ["maru-ni-goshichi-no-kiri", "goshichi-no-kiri", 1],
    ["kage-gosan-no-kiri", "kage-goshichi-no-kiri", 3],
    ["hidari-mitsu-tomoe", "migi-mitsu-tomoe", 3],
    ["hidari-mitsu-tomoe", "hidari-futatsu-tomoe", 5],
    ["hidari-mitsu-tomoe", "migi-futatsu-tomoe", 5],
    ["hidari-mitsu-tomoe", "maru-ni-hidari-mitsu-tomoe", 8],
    ["maru-ni-hidari-mitsu-tomoe", "maru-ni-migi-mitsu-tomoe", 3],
    ["maru-ni-hidari-mitsu-tomoe", "hidari-mitsu-tomoe", 8],
    ["sagari-fuji", "maru-ni-sagari-fuji", 1],
    ["sagari-fuji", "shibata-fuji", 5],
    ["sagari-fuji", "hana-fuji", 6],
    ["sagari-fuji", "fuji-no-maru", 12],
    ["maru-ni-agari-fuji", "agari-fuji", 1],
    ["maru-ni-kikyo", "kikyo", 1],
    ["maru-ni-kikyo", "maru-ni-yae-kikyo", 5],
    ["maru-ni-yae-kikyo", "yae-kikyo", 1],
    ["maru-ni-katabami", "katabami", 1],
    ["kikko-ni-katabami", "katabami", 1],
    ["maru-ni-katabami", "maru-ni-ken-katabami", 8],
    ["maru-ni-sakura", "sakura", 1],
    ["yamazakura", "sakura", 6],
    ["yamazakura", "mitsu-wari-yamazakura", 10],
    ["maru-ni-chigai-takanoha", "chigai-takanoha", 1],
    ["maru-ni-chigai-takanoha", "sanmai-chigai-takanoha", 6],
    ["maru-ni-daki-gashiwa", "daki-gashiwa", 1],
    ["daki-gashiwa", "chudaki-gashiwa", 2],
    ["daki-gashiwa", "daki-myoga", 19],
    ["maru-ni-daki-omodaka", "daki-omodaka", 1],
    ["maru-ni-hanabishi", "hanabishi", 1],
    ["itowa-ni-hanabishi", "hanabishi", 1],
    ["maru-ni-wachigai", "wachigai", 1],
    ["mitsu-uroko", "hojo-uroko", 4],
    ["maru-ni-mitsu-uroko", "mitsu-uroko", 1],
    ["maru-ni-kuyo", "kuyo", 1],
    ["kuyo", "oboro-kuyo", 5],
    ["kuyo", "shichiyo", 10],
    ["maru-ni-tsuta", "tsuta", 1],
    ["maru-ni-chigai-kuginuki", "chigai-kuginuki", 1],
    ["maru-ni-genji-guruma", "genji-guruma", 1],
    ["janome", "janome-wa", 3, "shape"],
    ["kikyo", "yamazakura", 3, "shape"],
    ["maru-ni-gosan-no-kiri", "maru-ni-goshichi-no-kiri", 3, "shape"],
    ["mitsumori-ume", "mitsumori-karahana", 3, "arrangement"],
    ["mitsumori-ume", "mitsumori-kikko", 8, "arrangement"],
    ["daki-gashiwa", "daki-myoga", 4, "arrangement"],
    ["mitsu-wari-aoi", "mitsuwari-asa-no-ha", 5, "arrangement"],
    ["maru-ni-wachigai", "wachigai-i", 5, "arrangement"],
    ["kokumochi-katabami", "kokumochi-kikyo", 4, "frame"],
    ["kokumochi-katabami", "kokumochi-jushi-giku", 5, "frame"],
  ];
  it.each(examples)("%s ranks %s among its first %i matches (%s)", async (id, expected, limit, by) => {
    expect((await similarTo(id, { limit, by })).map((one) => one.id)).toContain(expected);
  });

  it("puts every named unframed twin first", async () => {
    for (const record of MANIFEST.filter((one) => one.variantKind === "frame")) {
      expect((await similarTo(record.id, { limit: 1 }))[0], record.id).toMatchObject({
        id: record.base, score: 99, reason: { id: "frame-variant" },
      });
    }
  });
});

describe("the reasons for framed forms", () => {
  it("gives a crest named for a frame and another crest a reason of its own, which says nothing of the drawing", async () => {
    for (const [framed, plain] of [["maru-ni-hidari-mitsu-tomoe", "hidari-mitsu-tomoe"], ["maru-ni-ume-bachi", "ume-bachi"]]) {
      expect((await similarTo(framed)).find((one) => one.id === plain), framed).toMatchObject({
        score: 98, reason: { id: "frame-name", en: "Names differ only by the frame", ja: "名前の違いは枠だけ" },
      });
    }
  });

  it("calls a catalogue frame variant and its twin a pair, not the same drawing", async () => {
    expect((await similarTo("maru-ni-narabi-ya", { limit: 1 }))[0]).toMatchObject({
      id: "narabi-ya", score: 99, reason: { id: "frame-variant", en: "Framed and unframed pair", ja: "枠あり・なしの組" },
    });
  });
});

describe("the similarity API", () => {
  it("returns a complete, ordered and distinct list for every crest, with bilingual reasons and symmetric scores", async () => {
    for (const id of CREST_IDS) {
      const ranked = await similarTo(id);
      expect(ranked, id).toHaveLength(24);
      const ids = new Set(ranked.map((one) => one.id));
      expect(ids.size, id).toBe(24);
      expect(ids.has(id), id).toBe(false);
      for (const [i, { id: other, score, reason }] of ranked.entries()) {
        expect(reason.ja, id).toMatch(/[ぁ-んァ-ン一-龯]/);
        expect(reason.en, id).toMatch(/^[A-Z]/);
        expect(score, id).toBe(await similarityBetween(other, id));
        if (i > 0) {
          expect(score, id).toBeLessThanOrEqual(ranked[i - 1].score);
          if (score === ranked[i - 1].score) expect(CREST_IDS.indexOf(other), id).toBeGreaterThan(CREST_IDS.indexOf(ranked[i - 1].id));
        }
      }
    }
  }, 30000);

  it("scores both orders of distant pairs, identity, and unknown ids", async () => {
    const distant = [["mitsuba-aoi", "migi-hitotsu-tomoe"], ["gosan-no-kiri", "hako-kikko"], ["janome", "tobi-zuru"]] as const;
    for (const [a, b] of distant) {
      expect((await similarTo(a)).some(({ id }) => id === b)).toBe(false);
      const score = await similarityBetween(a, b);
      expect(score).toBeGreaterThanOrEqual(0);
      expect(score).toBeLessThan(99);
      expect(await similarityBetween(b, a)).toBe(score);
    }
    expect(await similarityBetween("JANOME", "janome")).toBe(100);
    expect(await similarityBetween("janome", "not-a-crest")).toBeNull();
  });

  it("stores one score for every unordered pair", async () => {
    const { rows } = await import("./data/similar-pairs.data");
    expect(rows).toHaveLength(CREST_IDS.length);
    rows.forEach((row, i) => {
      const scores = Buffer.from(row, "base64");
      expect(scores, CREST_IDS[i]).toHaveLength(i);
      expect(scores.every((score) => score <= 99), CREST_IDS[i]).toBe(true);
    });
  });

  it("resolves loose and renamed ids, clamps limits and gives a fresh result on each call", async () => {
    const normal = await similarTo("maru-ni-mitsuba-aoi");
    expect(await similarTo(" Maru ni Mitsuba Aoi ", { limit: 999 })).toEqual(normal);
    expect(await similarTo("MARU_NI_MITSUBA_AOI", { limit: 2.9 })).toEqual(normal.slice(0, 2));
    for (const limit of [-1, 0, NaN, Infinity]) expect(await similarTo("mitsuba-aoi", { limit })).toEqual([]);
    expect(await similarTo("not-a-crest")).toEqual([]);
    for (const [before, now] of Object.entries(RENAMED_IDS)) {
      expect(await similarTo(before)).toEqual(await similarTo(now));
      expect(await similarityBetween(before, now)).toBe(100);
    }
    normal[0].score = 0;
    expect((await similarTo("maru-ni-mitsuba-aoi"))[0].score).toBe(99);
  });

  it("scores and explains the selected feature, including same-layout matches across motif families", async () => {
    const [arranged] = await similarTo("mitsumori-ume", { by: "arrangement", limit: 1 });
    expect(arranged).toMatchObject({ id: "mitsumori-karahana", score: 100, reason: { id: "same-arrangement-different-motif" } });
    const [motif] = await similarTo("maru-ni-mitsuba-aoi", { by: "motif", limit: 1 });
    expect(motif).toMatchObject({ id: "mitsuba-aoi", score: 100 });
    const [frame] = await similarTo("kokumochi-katabami", { by: "frame", limit: 1 });
    expect(frame).toMatchObject({ id: "kokumochi-kikyo", score: 100, reason: { id: "same-frame" } });
    expect(manifest(frame.id)?.frame).toBe("none"); // 石持 is identified from the record's name.
    const [shape] = await similarTo("janome", { by: "shape", limit: 1 });
    expect(shape).toMatchObject({ id: "janome-wa", reason: { id: "looks-alike" } });
    expect(shape.score).toBeGreaterThan(90);
  });

  it("can find a shared reusable part across unrelated motif families", async () => {
    const neighbours = await similarTo("daki-nanten", { by: "motif" });
    expect(neighbours.find(({ id }) => id === "chigai-momiji")).toMatchObject({ reason: { id: "shared-construction-part" } });
  });
});

describe("silhouette rasterization", () => {
  const svg = (paths: string): string => `<svg viewBox="0 0 200 200">${paths}</svg>`;
  const outer = "M0 0H200V200H0Z";
  const inner = "M50 50H150V150H50Z";
  it("fills the page and follows both SVG fill rules and the union of distinct paths", () => {
    const area = (paths: string) => rasterize(svg(paths)).reduce((sum, ink) => sum + ink, 0);
    expect(area(`<path d="${outer} ${inner}"/>`)).toBe(48 ** 2);
    expect(area(`<path d="${outer} M50 50V150H150V50Z"/>`)).toBe(48 ** 2 - 24 ** 2);
    expect(area(`<path fill-rule="evenodd" d="${outer} ${inner}"/>`)).toBe(48 ** 2 - 24 ** 2);
    expect(area(`<path fill-rule="evenodd" d="${outer} ${inner}"/><path d="${inner}"/>`)).toBe(48 ** 2);
  });
  it("repeats exactly, detects ink movement and compares shapes symmetrically", () => {
    const circle = svg('<path d="M150 100a50 50 0 0 1-100 0 50 50 0 0 1 100 0Z"/>');
    const moved = svg('<path d="M150 150a50 50 0 0 1-100 0 50 50 0 0 1 100 0Z"/>');
    const a = describeShape(circle);
    const b = describeShape(moved);
    expect(describeShape(circle)).toEqual(a);
    expect(shapeScore(a, a)).toBe(1);
    expect(shapeScore(a, b)).toBe(shapeScore(b, a));
    expect(shapeScore(a, b)).toBeLessThan(0.8);
  });
});
