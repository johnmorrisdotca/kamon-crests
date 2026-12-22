import { chuwaNiTamaBuild, itsutsuTamaBuild, chuwaNiMitsuTamaBuild } from "./drawn/hoju.ts";
import { kokumochiHojuBuild } from "./traced/kokumochi-hoju.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const itsutsuTama = defineCrest({
  id: "itsutsu-tama",
  name: { en: "Five sacred jewels", ja: "五つ玉" },
  reading: "いつつたま",
  romaji: "itsutsu tama",
  frame: "none",
  motifs: [{ motif: "sacred-jewel", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッたま"],
  construction: { en: "Five broad jewels turn around a centre, with curved white bands inside each one.", ja: "曲がった白線のある五つの幅広い玉を、中心のまわりに回します。" },
  measured: "The jewel faces and their bands repeat in five equal sectors.",
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "left page, fourth row, second column from the right: 五ッたま", ja: "左頁、四段目、右から二列目「五ッたま」" }, read: "2026-11-26", measured: true },
  build(c) {
    itsutsuTamaBuild(c);
  },
});

export const chuwaNiMitsuTama = defineCrest({
  id: "chuwa-ni-mitsu-tama",
  name: { en: "Three sacred jewels in a medium ring", ja: "中輪に三つ玉" },
  reading: "ちゅうわにみつたま",
  romaji: "chūwa ni mitsu tama",
  frame: "ring-medium",
  motifs: [{ motif: "sacred-jewel", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["中ワニ三ッ玉"],
  construction: { en: "Three jewels point outward within a medium ring.", ja: "三つの玉を、先を外へ向けて中輪に収めます。" },
  measured: "The small jewels turn in three equal sectors around the same point.",
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "left page, first row, third column from the right: 中ワニ三ッ玉", ja: "左頁、一段目、右から三列目「中ワニ三ッ玉」" }, read: "2026-11-26", measured: true },
  build(c) {
    chuwaNiMitsuTamaBuild(c, c.ring("ring-medium"));
  },
});

export const chuwaNiTama = defineCrest({
  id: "chuwa-ni-tama",
  name: { en: "Sacred jewel in a medium ring", ja: "中輪に玉" },
  reading: "ちゅうわにたま",
  romaji: "chuwa ni tama",
  frame: "ring-medium",
  motifs: [{ motif: "sacred-jewel", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中ワニ玉"],
  construction: {
    en: "One sacred jewel fills a ring, round below and rising to a point. Three loops inside it close on the point, each smaller and higher than the last.",
    ja: "宝珠を一つ、輪いっぱいに置きます。下は丸く、上はとがります。中の三つの輪は先で閉じ、内側ほど小さく高くなります。",
  },
  measured: "The book's crest, in its pixels from the ring's centre: the ring from 142.5 to 152.75, drawn at that width (0.07 of its radius); the jewel a circle of 121.5 with its point rising to 140, just under the ring. Its three loops close on a point at 134, below the tip: the smallest a circle of 28.5 about 100.5 up (its foot 72 up, 24.5 to either side at 85 up, 28.5 at its widest), with straight lines from that point touching it; those lines run on down, and the two larger loops, circles of 54.1 about 82.1 up and 84.6 about 56.1 up, run up into them. The book's loops bend into the lines in curves; here they meet them at an angle.",
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "left page, third row, second column from the right: 中ワニ玉", ja: "左頁、三段目、右から二列目「中ワニ玉」" }, read: "2026-11-28", measured: true },
  build: chuwaNiTamaBuild,
});

export const kokumochiHoju = defineCrest({
  id: "kokumochi-hoju",
  name: { en: "Sacred jewel on a black disc", ja: "石持ち宝珠" },
  reading: "こくもちほうじゅ",
  romaji: "kokumochi hōju",
  frame: "none",
  motifs: [{ motif: "sacred-jewel", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["石持ほたま"],
  construction: {
    en: "Strike the black disc and cut a sacred jewel and its flames out of it in white. The jewel is a ball that rises by two straight shoulders to a point. Inside it six circles hang one under another in black line, in three pairs with a narrow crescent between the two of each pair; the smallest is closed up to the point by its own shoulders. A band of flames lies over the jewel's shoulders: one pointed tongue in the middle and five round-tipped tongues on each side reach up towards the rim.",
    ja: "黒い円を打ち、宝珠と炎を白く抜きます。宝珠は玉で、二本のまっすぐな肩が上のとがった先に集まります。中には黒い線の円を六つ、上から下へ重ね、二つずつ組にして、組の二つの円の間に細い三日月を残します。いちばん小さい円は、自分の肩でとがった先までつなぎます。宝珠の肩には炎の帯をのせます。まん中にとがった炎を一つ、その左右に先の丸い炎を五つずつ、円のふちへ向けて立てます。",
  },
  note: {
    en: "The cell 石持ほたま prints the crest in outline; its label says 石持, so the disc is black, the jewel and the flames are white, and the printed lines inside them are black lines 2.5 units wide. The outer edge of the printed circle is the disc's edge, 155.8 pixels from its centre (0.616 units to a pixel). The jewel is struck from the cell's numbers and set on the upright through the disc's centre, where the print's point and inner circles sit 3 to 6 pixels to its left: the ball's line is a circle of 110 pixels about a point 36.7 pixels below the centre, the point stands 91.7 pixels above the centre and the shoulders are the two straight lines from it that touch the ball, and the six circles are fitted to the printed lines (radii 86.4, 82.6, 58.0, 51.8, 29.4 and 23.7 pixels, their centres 33.3, 40.8, 45.1, 48.5, 51.7 and 57.2 pixels above the disc's centre). The flames are the right half of the printed band, down the middle of its line, drawn in 5 per cent towards the rim so that the middle tongue stands on the upright, and mirrored; the print's left half differs by hand. The print runs the ball's line into the rim at the foot; ours keeps the ball's own circle, so more black shows under it.",
    ja: "「石持ほたま」の図は輪郭線だけで描かれています。名前に石持とあるので、円を黒、宝珠と炎を白にし、その中の線は幅2.5単位の黒い線にしました。図の円の外側のふちを黒い円のふちにしました。中心から155.8ピクセルで、1ピクセルは0.616単位です。宝珠は図の数値から描き、円の中心を通る縦の線の上に置きました（図では先と内側の円が3から6ピクセル左に寄っています）。玉の線は、中心の36.7ピクセル下の点を中心にした半径110ピクセルの円です。先は中心の91.7ピクセル上にあり、肩はそこから玉に接する二本の直線です。六つの円は図の線に合わせました（半径は86.4、82.6、58.0、51.8、29.4、23.7ピクセル、中心は円の中心より33.3、40.8、45.1、48.5、51.7、57.2ピクセル上）。炎は図の帯の右半分を線の中心でたどり、まん中の炎が縦の線の上に来るようにふちの方へ5パーセント寄せてから、鏡写しにしました。図の左半分は手描きで少し違います。図では玉の線が下でふちの線につながっていますが、玉の円をそのまま使ったので、玉の下に黒が少し多く見えます。",
  },
  source: {
    ...SHINSEN_MONCHO, frame: 21, read: "2026-12-22", vectorised: true,
    place: {
      en: "left page, second row, second column from the right: 石持ほたま",
      ja: "左頁、二段目、右から二列目「石持ほたま」",
    },
  },
  build: kokumochiHojuBuild,
});
