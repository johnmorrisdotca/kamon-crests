import { MEIJI_MONCHO } from "./books.ts";
import { kenUriNukiBuild } from "./drawn/ken-uri-nuki.ts";
import { defineCrest } from "./util.ts";

export const kenUriNuki = defineCrest({
  id: "ken-uri-nuki",
  name: { en: "Sword melon without outer lobes", ja: "剣瓜（外枠なし）" },
  reading: "けんうり",
  romaji: "ken uri",
  frame: "none",
  motifs: [{ motif: "quince-lobes", count: 5, arrangement: "radial" }, { motif: "karahana", count: 1, arrangement: "single" }, { motif: "sword", count: 5, arrangement: "radial" }],
  families: [],
  source: { ...MEIJI_MONCHO, frame: 32, place: { en: "left page, first row, third column from the right: けん瓜", ja: "左頁、一段目、右から三列目「けん瓜」" }, read: "2026-12-26", measured: true },
  measured: "Five swords reach about 160 pixels from the centre, the curled bands about 105, and the five petals about 84. With the sword points at 96 the shoulders stand 16 to each side at 81 and the heart has radius 12. The petal tips reach 51 and the bands reach 65. The five repeats are matched at 72 degrees. The print has no outer lobes beyond the bands, and the spaces around the bands are left white.",
  construction: {
    en: "Five swords spread from a small round centre, one pointing down. Each blade curves out to broad shoulders and a short point. A petal with three rounded bumps and a white stamen lies between each pair of swords. A band with curled ends follows the outside of each petal.",
    ja: "小さな丸い中心から剣を五本広げ、一本を下に向けます。剣は曲線で幅を広げ、広い肩から短い剣先を出します。剣と剣の間には丸いふくらみが三つある花びらを一枚ずつ置き、白いしべを一本入れます。花びらの外側に両端の巻いた帯を一つずつ添えます。",
  },
  build: kenUriNukiBuild,
});
