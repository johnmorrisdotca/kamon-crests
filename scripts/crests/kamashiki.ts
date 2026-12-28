import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { mutsuKamashikiBuild, mutsuMusubiKamashikiBuild, tatamiKamashikiBuild, yatsuKamashikiBuild } from "./drawn/kamashiki.ts";
import { defineCrest } from "./util.ts";

export const tatamiKamashiki = defineCrest({
  id: "tatami-kamashiki",
  name: { en: "Folded pot stand", ja: "畳釜敷" },
  reading: "たたみかましき",
  romaji: "tatami kamashiki",
  frame: "none",
  motifs: [{ motif: "pot-stand", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["たゝみかましき", "たたみ釜敷"],
  construction: {
    en: "Six triangular folds make a pot stand. The parallel lines within each fold turn with it.",
    ja: "六つの三角形の折り返しで釜敷を作ります。各折り返しの中の平行線も、折り返しとともに向きを変えます。",
  },
  measured: "A nearly regular hexagon divides into six triangles about the center. One side of each triangle is parallel to its ruled weave. The drawing repeats the fold at equal turns.",
  source: { ...SHINSEN_MONCHO, frame: 18, place: { en: "left page, first row, fourth column from the right: たゝみ／かましき", ja: "左頁、一段目、右から四列目「たゝみ／かましき」" }, read: "2026-11-26", measured: true },
  build: tatamiKamashikiBuild,
});

export const mutsuMusubiKamashiki = defineCrest({
  id: "mutsu-musubi-kamashiki",
  name: { en: "Six-knotted pot stand", ja: "六つ結び釜敷" },
  reading: "むつむすびかましき",
  romaji: "mutsu musubi kamashiki",
  frame: "none",
  motifs: [{ motif: "pot-stand", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["六ッ結びかましき"],
  construction: {
    en: "Strike a small centre ring and a wider binding ring. Around them turn six large loops with curled ends, leaving narrow steps where the cords pass over one another.",
    ja: "中央の小さな輪と外側の結び輪を打ちます。そのまわりに端を巻いた大きな輪を六つめぐらせ、ひもの交差に細いすき間を残します。",
  },
  measured: "Six curved lobes sit around a ring. Each has two short inward returns. A smaller, separate ring lies on the same centre.",
  source: { ...SHINSEN_MONCHO, frame: 18, place: { en: "left page, third row, third column from the right: 六ッ結びかましき", ja: "左頁、三段目、右から三列目「六ッ結びかましき」" }, read: "2026-11-27", measured: true },
  build: mutsuMusubiKamashikiBuild,
});

export const yatsuKamashiki = defineCrest({
  id: "yatsu-kamashiki",
  name: { en: "Eight-loop pot stand", ja: "八つ釜敷" },
  reading: "やつかましき",
  romaji: "yatsu kamashiki",
  frame: "none",
  motifs: [{ motif: "pot-stand", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["八ッかましき"],
  construction: {
    en: "Strike eight equal loops around a wider ring. Leave a small break at each crossing so the loops and the middle ring alternate over and under.",
    ja: "大きな輪のまわりに同じ大きさの輪を八つ打ちます。各交差に細いすき間を残し、輪の上下が交互になるように組みます。",
  },
  measured: "Eight rings overlap their neighbours and cross an inner ring around a broad open space. The print uses nearly equal widths throughout the interlace.",
  source: { ...SHINSEN_MONCHO, frame: 18, place: { en: "left page, fourth row, third column from the right: 八ッかましき", ja: "左頁、四段目、右から三列目「八ッかましき」" }, read: "2026-11-27", measured: true },
  build: yatsuKamashikiBuild,
});

export const mutsuKamashiki = defineCrest({
  id: "mutsu-kamashiki",
  name: { en: "Six-loop pot stand", ja: "六つ釜敷" },
  reading: "むつかましき",
  romaji: "mutsu kamashiki",
  frame: "none",
  motifs: [{ motif: "pot-stand", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["六ツかましき"],
  source: { ...MEIJI_MONCHO, frame: 22, place: { en: "right page, first row, third column from the right: 六ツかましき", ja: "右頁、一段目、右から三列目「六ツかましき」" }, read: "2026-12-26", measured: true },
  measured: "In units of 1.6 print pixels: six rings about 43 across the radius to their outer line, 9 wide, with their centres 52 to 61 (mean 56.2) from the middle, and a seventh ring round the middle, 51 to its outer line. The six are made equal at sixths of the turn. At all six outer crossings the print lays each ring over the one before it, clockwise. At the inner crossings and where the rings meet the middle one its hand is not regular; ours goes over and under in turn throughout.",
  construction: {
    en: "Six equal rings stand round the middle, each crossing its two neighbours, with a seventh ring round the middle woven through them. Each ring lies over the one before it, clockwise, and a white gap at every crossing shows which is on top.",
    ja: "中心のまわりに同じ大きさの輪を六つ、となりの輪と交わるように並べ、真ん中にもう一つの輪を通して組みます。どの輪も、時計回りで一つ手前の輪の上に重なります。交わるところに白いすき間を空けて、上下を見せます。",
  },
  build: mutsuKamashikiBuild,
});
