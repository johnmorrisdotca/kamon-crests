import { MEIJI_MONCHO } from "./books.ts";
import { chuwaNiTsukuriZuruBuild } from "./drawn/chuwa-ni-tsukuri-zuru.ts";
import { defineCrest } from "./util.ts";

export const chuwaNiTsukuriZuru = defineCrest({
  id: "chuwa-ni-tsukuri-zuru",
  name: { en: "Stylized crane in a medium ring", ja: "中輪に作り鶴" },
  reading: "ちゅうわにつくりづる",
  romaji: "chūwa ni tsukuri-zuru",
  frame: "ring-medium",
  motifs: [{ motif: "crane", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中わつくりつる"],
  source: { ...MEIJI_MONCHO, frame: 26, place: { en: "left page, second row, second column from the right: 中わつくりつる", ja: "左頁、二段目、右から二列目「中わつくりつる」" }, read: "2026-12-26", measured: true },
  measured: "The outer radius is about 155 pixels and the band is about 17 wide. The arch is about 178 across and 236 high. The sides are evened about the middle and the top is rounded. The print joins the foot of the arch to the band. The package's medium ring is wider and leaves a white gap. The beak, neck and tail keep their different curves. The small eye is read as a ring, as on the Kōrin crane.",
  construction: {
    en: "In a medium ring a crane faces left. Its pointed beak reaches the edge of a round opening. A white line follows the neck down to the flat foot of the arch, with a short curve beside the tail. A small ring marks the eye.",
    ja: "中輪の中に左を向いた鶴を描きます。とがったくちばしは丸い空きの縁に届きます。首に沿って白い線を弓形の外縁の平らな足もとまで引き、尾の脇に短い弧を添えます。小さな輪で目を表します。",
  },
  build: chuwaNiTsukuriZuruBuild,
});
