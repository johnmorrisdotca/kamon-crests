// Searching crests by their parts, names, families and users.
import { describe, expect, it } from "vitest";

import { MANIFEST, manifest } from "./manifest";
import { facets, findCrests, partsOf, rankCrests, searchKamon } from "./search";

const ids = (query: Parameters<typeof findCrests>[0]): string[] => findCrests(query).map((record) => record.id);

describe("search by tag", () => {
  it.each([
    ["fukura-suzume", ["bird", "birds", "avian", "鳥", "とり", "鳥類"]],
    ["kikyo", ["flower", "花", "はな"]],
    ["momiji", ["tree", "木", "き"]],
    ["ise-ebi", ["fish", "魚", "さかな"]],
    ["tonbo", ["insect", "昆虫", "むし"]],
  ])("finds %s by a kind of motif in either language", async (id, words) => {
    for (const word of words) {
      expect(ids({ text: word }), word).toContain(id);
      const groups = await searchKamon(word, MANIFEST.length);
      expect(groups.find(({ kind }) => kind === "crests")?.items.map((item) => item.id), word).toContain(id);
    }
  });

  it("shows the puffed sparrow in the default bird preview", async () => {
    const groups = await searchKamon("bird");
    const crests = groups.find(({ kind }) => kind === "crests");
    expect(crests?.items.map(({ id }) => id)).toContain("fukura-suzume");
    expect(crests?.count).toBeGreaterThanOrEqual(findCrests({ tag: "bird" }).length);
  });

  it("matches tag ids alongside other filters and gives an empty result for an unknown tag", () => {
    const birds = MANIFEST.filter(({ tags }) => tags.includes("bird"));
    expect(findCrests({ tag: "bird" })).toEqual(birds);
    expect(findCrests({ tag: "animal" })).toEqual(expect.arrayContaining(birds));
    expect(findCrests({ tag: ["bird", "insect"], ring: true })).toEqual(
      MANIFEST.filter(({ tags, frame }) => (tags.includes("bird") || tags.includes("insect")) && frame.startsWith("ring-")),
    );
    expect(ids({ tag: "made-up-tag" })).toEqual([]);
  });

  it("counts distinct crests per tag, including parent tags and tags from a second motif", () => {
    const counts = facets().tags;
    expect(counts.bird).toBe(findCrests({ tag: "bird" }).length);
    expect(counts.animal).toBeGreaterThan(counts.bird);
    const bambooGrass = MANIFEST.filter(({ id }) => id === "yoshida-zasa" || id === "kumai-zasa");
    expect(facets(bambooGrass, { tag: "bird" }).tags).toEqual({
      animal: 1, bird: 1, "grass-and-leaf": 1, plant: 1,
    });
  });

  it("returns no grouped matches for a made-up word", async () => {
    await expect(searchKamon("zzzznorftag")).resolves.toEqual([]);
    expect(ids({ text: "zzzznorftag" })).toEqual([]);
  });
});

describe("findCrests", () => {
  it.each([
    [["佐藤", "さとう", "サトウ", "Sato", "Satō"], ["sagari-fuji", "genji-guruma"]],
    [["鈴木", "すずき", "Suzuki"], ["sagari-fuji", "fuji-no-maru"]],
    [["田中", "たなか", "Tanaka"], ["sagari-fuji", "mokko", "hidari-mitsu-tomoe"]],
  ])("finds each recorded house crest for %j in catalogue and family search", (spellings, crests) => {
    for (const spelling of spellings) {
      expect(ids({ text: spelling })).toEqual(expect.arrayContaining(crests));
      expect(ids({ family: spelling })).toEqual(expect.arrayContaining(crests));
    }
  });

  it("keeps separately recorded kanji spellings of Saito distinct", () => {
    expect(ids({ family: "斎藤" })).toContain("kikyo");
    expect(ids({ family: "斉藤" })).toEqual(["sagari-fuji"]);
    expect(ids({ text: "さいとう" })).toEqual(expect.arrayContaining(["sagari-fuji", "kikyo"]));
  });
  it("finds every crest for an empty query, in the catalogue's order", () => {
    expect(findCrests()).toEqual([...MANIFEST]);
  });

  it("finds every crest with a motif, as the brief asks: every crest with paulownia", () => {
    // Every paulownia crest the catalogue has, in its order: the family grows as crests land.
    expect(ids({ motif: "paulownia" })).toEqual(MANIFEST.filter((record) => record.motifs.some((use) => use.motif === "paulownia")).map((record) => record.id));
    expect(ids({ motif: "paulownia" })).toEqual(expect.arrayContaining(["gosan-no-kiri", "goshichi-no-kiri", "maru-ni-gosan-no-kiri"]));
    const combined = MANIFEST.filter((record) => record.motifs.some((use) => use.motif === "tomoe" || use.motif === "paulownia"));
    expect(ids({ motif: ["tomoe", "paulownia"] })).toEqual(combined.map((record) => record.id));
  });

  it("finds every ringed crest, and every crest without a ring", () => {
    const ringed = findCrests({ ring: true });
    expect(ringed.length).toBeGreaterThan(15);
    expect(ringed.every((record) => record.frame.startsWith("ring-"))).toBe(true);
    expect(findCrests({ ring: false }).length + ringed.length).toBe(MANIFEST.length);
    expect(ids({ frame: "ring-medium" }).every((id) => manifest(id)?.frame === "ring-medium")).toBe(true);
  });

  it("finds every crest with three of something", () => {
    const threes = findCrests({ count: 3 });
    expect(threes.length).toBeGreaterThan(8);
    for (const record of threes) expect(record.motifs.some((use) => use.count === 3)).toBe(true);
    expect(ids({ count: 3 })).toContain("mitsuba-aoi");
  });

  it("matches the motif, its count, arrangement and turn on the same motif of a crest", () => {
    expect(ids({ motif: "crescent", count: 3 })).not.toContain("futsuka-zuki-mitsu-boshi");
    expect(ids({ motif: "star", count: 3 })).toContain("futsuka-zuki-mitsu-boshi");
    expect(ids({ motif: "crescent", count: { min: 2 } })).not.toContain("futsuka-zuki-mitsu-boshi");
    expect(ids({ motif: "star", count: { min: 2, max: 3 } })).toContain("futsuka-zuki-mitsu-boshi");
    expect(ids({ count: { min: 3, max: 3 } })).toEqual(ids({ count: 3 }));
    expect(facets(MANIFEST, { motif: "crescent", count: { max: 1 } }).counts).toEqual(facets(MANIFEST, { motif: "crescent", count: 1 }).counts);
    expect(ids({ motif: "crescent", count: 1, arrangement: "single" })).toContain("futsuka-zuki-mitsu-boshi");
    expect(ids({ motif: "crescent", arrangement: "triangle" })).not.toContain("futsuka-zuki-mitsu-boshi");
    for (const record of findCrests({ motif: "tomoe", count: 3, turn: "left" })) expect(record.motifs.some((use) => use.motif === "tomoe" && use.count === 3 && use.turn === "left")).toBe(true);
    expect(ids({ count: 3 })).toContain("futsuka-zuki-mitsu-boshi");
  });

  it("finds by arrangement, by turn and by the kind of motif", () => {
    expect(ids({ arrangement: "crossed" })).toContain("chigai-takanoha");
    const left = MANIFEST.filter((record) => record.motifs.some((use) => use.turn === "left"));
    expect(ids({ turn: "left" })).toEqual(left.map((record) => record.id));
    for (const record of findCrests({ motifKind: "animal" })) expect(record.motifs.length).toBeGreaterThan(0);
    expect(ids({ motifKind: "animal" })).toEqual(expect.arrayContaining(["agehacho", "tonbo", "usagi"]));
  });

  it("finds by name in either language, by reading, by romaji, by alias and by family, folding case and macrons", () => {
    expect(ids({ text: "三つ葉葵" })).toEqual(expect.arrayContaining(["mitsuba-aoi"]));
    expect(ids({ text: "みつばあおい" })).toContain("mitsuba-aoi");
    expect(ids({ text: "ミツバアオイ" })).toContain("mitsuba-aoi");
    expect(ids({ text: "tokugawa" })).toContain("mitsuba-aoi");
    expect(ids({ text: "Hollyhock" })).toContain("mitsuba-aoi");
    expect(ids({ text: "kikko" })).toContain("kikko");
    expect(ids({ text: "KIKKŌ" })).toContain("kikko");
    expect(ids({ family: "徳川" })).toContain("maru-ni-mitsuba-aoi");
    expect(ids({ text: "ring tomoe" })).toContain("maru-ni-hidari-mitsu-tomoe");
    expect(findCrests({ text: "ring tomoe" }).every(({ frame }) => frame.startsWith("ring-"))).toBe(true);
    expect(ids({ text: "zzzz-no-such" })).toEqual([]);
  });

  it("finds a crest by its name as English writes it: hyphens, macrons, run together, and with or without its particle no", () => {
    for (const q of ["Marunigosan-kiri", "maru-ni-gosan-no-kiri", "Maru ni Gosan no Kiri", "marunigosankiri", "marunigosan kiri", "丸に五三桐", "まるにごさんのきり"]) {
      expect(ids({ text: q }), q).toContain("maru-ni-gosan-no-kiri");
    }
    for (const q of ["gosan-kiri", "Gosan-no-kiri", "gosankiri"]) expect(ids({ text: q }), q).toContain("gosan-no-kiri");
    expect(ids({ text: "Jūroku yae omote-giku" })).toContain("juroku-yae-giku");
    expect(ids({ text: "juroku yae omotegiku" })).toContain("juroku-yae-giku");
    expect(ids({ text: "Kikkou" })).toContain("kikko");
  });

  it("reads the long-vowel mark as the kana vowel it stands for", () => {
    for (const q of ["桔梗", "キキョー", "ききょー", "キキョウ", "ききょう", "kikyou", "kikyō"]) expect(ids({ text: q }), q).toContain("kikyo");
    expect(ids({ text: "キキョー" })).toEqual(ids({ text: "ききょう" }));
    expect(ids({ text: "おおぎ" })).toEqual(ids({ text: "おうぎ" }));
    expect(ids({ text: "おうぎ" })).toContain("ogi");
    // A short reading still asks for its long vowel: "とう" is not every crest with "と" in it.
    expect(ids({ text: "とう" })).not.toContain("mitsuba-aoi");
    expect(ids({ text: "とう" }).length).toBeLessThan(ids({ text: "と" }).length);
  });

  it("finds a crest by its other common names", () => {
    expect(ids({ text: "Paulownia crest" })).toContain("gosan-no-kiri");
    expect(ids({ text: "Mitsuba-aoi" })).toContain("mitsuba-aoi");
    expect(ids({ text: "Tokugawa crest" })).toContain("mitsuba-aoi");
    expect(ids({ text: "Hollyhock crest" })).toContain("mitsuba-aoi");
    expect(ids({ text: "Kiku-mon" })).toContain("juroku-yae-giku");
    expect(ids({ text: "Imperial Seal of Japan" })).toContain("juroku-yae-giku");
    expect(ids({ text: "Chrysanthemum Seal" })).toContain("juroku-yae-giku");
    expect(ids({ text: "Takeda-bishi" })).toContain("takeda-bishi");
    expect(ids({ text: "Rokumonsen" })).toContain("roku-mon-sen");
    expect(ids({ text: "Sanada crest" })).toContain("roku-mon-sen");
  });

  it("needs every word of the text, and every field of the query", () => {
    expect(ids({ text: "tomoe left" }).length).toBeLessThan(ids({ text: "tomoe" }).length + 1);
    // Ringed crests only, the three first ringed tomoe among them, however many more have landed.
    expect(ids({ text: "tomoe", ring: true })).toEqual(expect.arrayContaining(["maru-ni-hidari-futatsu-tomoe", "maru-ni-hidari-mitsu-tomoe", "maru-ni-migi-mitsu-tomoe"]));
    expect(findCrests({ text: "tomoe", ring: true }).every((record) => record.frame !== "none")).toBe(true);
    expect(ids({ text: "tomoe", ring: true, motif: "paulownia" })).toEqual([]);
  });

  it("finds by who uses it today", () => {
    const used = findCrests({ usedBy: true });
    for (const record of used) expect(record.usedBy.length).toBeGreaterThan(0);
    for (const kind of ["company", "government"] as const) for (const record of findCrests({ usedBy: kind })) expect(record.usedBy.some((user) => user.kind === kind)).toBe(true);
  });
});

describe("facets and partsOf", () => {
  it("finds the rain dragon by dragon readings before the string-spun spool", () => {
    for (const text of ["ryu", "ryū", "ryuu", "ryo", "ryō", "ryou", "tatsu", "dragon", "竜", "龍", "りゅう", "りょう", "たつ"]) {
      const found = ids({ text });
      const dragon = found.indexOf("amaryo-no-maru");
      const spool = found.indexOf("ryugo");
      expect(dragon, text).toBeGreaterThanOrEqual(0);
      expect(spool < 0 || dragon < spool, text).toBe(true);
      expect(found, text).toContain("ryo-mitsu-uroko");
    }
    for (const text of ["amaryu", "amaryo"]) expect(ids({ text }), text).toEqual(expect.arrayContaining(["amaryo-no-maru", "irechigai-amaryo"]));
  });

  it("counts the crests with each part, narrowing with the search", () => {
    const all = facets();
    expect(all.frames.none).toBeGreaterThan(10);
    expect(all.motifs.tomoe).toBe(MANIFEST.filter((record) => record.motifs.some((use) => use.motif === "tomoe")).length);
    expect(facets(findCrests({ ring: true })).frames.none).toBeUndefined();
    expect(Object.values(all.frames).reduce((a, b) => a + b, 0)).toBe(MANIFEST.length);
  });

  it("lists a crest's parts in reading order", () => {
    expect(partsOf(manifest("maru-ni-hidari-mitsu-tomoe")!).map((part) => `${part.kind}:${part.id}`)).toEqual(["frame:ring-medium", "motif:tomoe", "count:3", "arrangement:radial", "turn:left"]);
  });
});

describe("findCrests by the counts", () => {
  it("finds by a count, exactly or in a range", () => {
    expect(ids({ circles: 2 })).toContain("janome");
    for (const record of findCrests({ circles: 2 })) expect(record.stats.circles).toBe(2);
    const many = findCrests({ circles: { min: 10 } });
    expect(many.length).toBeGreaterThan(5);
    expect(many.every((record) => record.stats.circles >= 10)).toBe(true);
    expect(findCrests({ circles: { min: 10 } }).length + findCrests({ circles: { max: 9 } }).length).toBe(MANIFEST.length);
    for (const record of findCrests({ steps: { min: 10, max: 20 }, lines: 0 })) {
      expect(record.stats.steps).toBeGreaterThanOrEqual(10);
      expect(record.stats.steps).toBeLessThanOrEqual(20);
      expect(record.stats.lines).toBe(0);
    }
    expect(ids({ widths: { min: 1000 } })).toEqual([]);
  });

  it("sorts by a count or by strokes, as kanji are by theirs, fewest first unless asked, ties in the catalogue's order", () => {
    const strokes = (record: (typeof MANIFEST)[number]): number => record.stats.circles + record.stats.lines + record.stats.arcs;
    const up = findCrests({ sort: "strokes" });
    expect(up).toHaveLength(MANIFEST.length);
    up.forEach((record, i) => {
      if (i === 0) return;
      expect(strokes(up[i - 1])).toBeLessThanOrEqual(strokes(record));
      if (strokes(up[i - 1]) === strokes(record)) expect(MANIFEST.indexOf(up[i - 1])).toBeLessThan(MANIFEST.indexOf(record));
    });
    expect(findCrests({ sort: "strokes", order: "desc" }).map(strokes)).toEqual(up.map(strokes).reverse());
    const circles = findCrests({ ring: true, sort: "circles", order: "desc" }).map((record) => record.stats.circles);
    expect(circles).toEqual([...circles].sort((a, b) => b - a));
    expect(findCrests()).toEqual([...MANIFEST]);
    const scores = findCrests({ sort: "score" }).map((record) => record.stats.score);
    expect(scores).toEqual([...scores].sort((a, b) => a - b));
    expect(ids({ score: { max: 15 } })).toContain("janome");
    expect(findCrests({ grade: 4 }).every((record) => record.stats.score >= 300 && record.stats.score < 1000)).toBe(true);
    expect(findCrests({ grade: 4 }).length).toBeGreaterThan(0);
    expect(findCrests({ meter: { min: 70 } }).map((record) => record.stats.meter).every((meter) => meter >= 70)).toBe(true);
    expect(ids({ meter: { min: 70 } })).toContain("mitsuba-aoi");
  });
});

describe("rankCrests", () => {
  it("scores a crest three for an arc, two for a circle, one for a line and five for each compass width after the first", () => {
    for (const record of MANIFEST) expect(record.stats.score, record.id).toBe(3 * record.stats.arcs + 2 * record.stats.circles + record.stats.lines + 5 * Math.max(0, record.stats.widths - 1));
  });

  it("ranks every crest from the simplest, ties by the steps and then by the catalogue", () => {
    const ranked = rankCrests({ redrawing: true });
    expect(ranked).toHaveLength(MANIFEST.length);
    expect(new Set(ranked).size).toBe(MANIFEST.length);
    ranked.forEach((record, i) => {
      if (i === 0) return;
      const before = ranked[i - 1];
      expect(before.stats.score).toBeLessThanOrEqual(record.stats.score);
      if (before.stats.score !== record.stats.score) return;
      expect(before.stats.steps).toBeLessThanOrEqual(record.stats.steps);
      if (before.stats.steps === record.stats.steps) expect(MANIFEST.indexOf(before)).toBeLessThan(MANIFEST.indexOf(record));
    });
    // Two crests of one score that differ in their steps, put in the catalogue the other way round.
    const base = MANIFEST[0];
    const more = { ...base, id: "more", stats: { ...base.stats, steps: base.stats.steps + 1 } };
    expect(rankCrests({}, [more, base]).map((record) => record.id)).toEqual([base.id, "more"]);
    expect(rankCrests({ order: "desc" }, [base, more]).map((record) => record.id)).toEqual(["more", base.id]);
  });

  it("ranks by any count, either way, over the crests it is given, and changes neither list", () => {
    const circles = rankCrests({ by: "circles", order: "desc", redrawing: true }).map((record) => record.stats.circles);
    expect(circles).toEqual([...circles].sort((a, b) => b - a));
    expect(rankCrests({ order: "desc", redrawing: true })[0].stats.score).toBe(Math.max(...MANIFEST.map((record) => record.stats.score)));
    const ringed = findCrests({ ring: true });
    const copy = [...ringed];
    expect(rankCrests({ by: "steps" }, ringed).map((record) => record.id).sort()).toEqual(ringed.map((record) => record.id).sort());
    expect(ringed).toEqual(copy);
    expect(rankCrests({}, [])).toEqual([]);
  });

  it("puts the crests still being redrawn last, ranked among themselves, unless they are asked for among the rest", () => {
    const redrawing = MANIFEST.filter((record) => record.redrawing === true);
    expect(redrawing).toHaveLength(2);
    for (const order of ["asc", "desc"] as const) {
      const ranked = rankCrests({ order });
      expect(ranked).toHaveLength(MANIFEST.length);
      const tail = ranked.slice(-redrawing.length);
      expect(tail.every((record) => record.redrawing === true)).toBe(true);
      expect(ranked.slice(0, -redrawing.length).some((record) => record.redrawing === true)).toBe(false);
      expect(tail).toEqual(rankCrests({ order }, redrawing));
      expect(ranked.slice(0, -redrawing.length)).toEqual(rankCrests({ order, redrawing: true }, MANIFEST.filter((record) => record.redrawing !== true)));
    }
    expect(rankCrests({ order: "desc", redrawing: true }).findIndex((record) => record.redrawing === true)).toBeLessThan(MANIFEST.length - redrawing.length);
  });
});
