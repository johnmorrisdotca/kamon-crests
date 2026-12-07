import { hitotsuShamigomaBuild, mitsuShamigomaBuild } from "./drawn/shamigoma.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const mitsuShamigoma = defineCrest({
  id: "mitsu-shamigoma",
  name: { en: "Three shamisen bridges", ja: "三つ三味駒" },
  reading: "みつしゃみごま",
  romaji: "mitsu shami goma",
  frame: "none",
  motifs: [{ motif: "shamisen-bridge", count: 3, arrangement: "stacked" }],
  families: [],
  aliases: ["三ッ三味こま"],
  construction: {
    en: "Set a shallow bridge just above two mirrored bridges. The inner curves of the lower pair meet at the foot, leaving a wide opening tapering to a point. Each bridge has a round hole and three short notches at the top.",
    ja: "背の低い駒を、左右対称に並べた二つの駒の上に置きます。下の二つの内側の弧は足元で出会い、上に広く、下にとがった空きができます。どの駒にも丸い穴が一つあり、上の辺には短い切れ込みが三つあります。",
  },
  measured: "The print is roughly 322 by 137 pixels. The top bridge's crown is about 105 pixels wide and its foot about 249. The two tiers are about 65 and 70 pixels high. The central opening is about 94 pixels across at its widest and narrows to the point between the lower feet. The holes are about 28–36 pixels across and the notches are about 7–10 deep.",
  note: {
    en: "On a working grid 192 across the bottom feet, the top has a crown 62 wide and a foot 148 wide, with heights of 38 above and about 40 below. We level the feet, reflect one lower bridge and leave 1.5 units of paper along the shared shelf to show the printed join. The middle opening is 56 at the waist and closes at the bottom. The circular holes have radii 8.5 and 9.5, and the slots are 2 wide and 5 to 5.5 deep. The bridge lips and the middle opening use rounded radii from the print (17 and 14 at the two lips, 55 and 16 at the opening). At the outer waists we round the starts of the flares with radii 10 and 20 and rule tangents to the feet, a simplified reading of the long, shallow curves. The lower outside corners set the scale to the 96-unit layout circle.",
    ja: "紋帳では全体が約322×137画素で、上の駒は上辺が約105画素、足が約249画素です。高さは上の段が約65画素、下の段が約70画素で、中央の空きは一番広いところで約94画素あります。穴の幅は約28〜36画素、切れ込みの深さは約7〜10画素です。下の足全体を横192とする目盛りで、上の駒は上辺が62、足が148、高さが38です。下の駒の高さは約40です。足を水平にし、下の二つは左右対称にしました。段の境目には幅1.5の白いすき間を残します。中央の空きは幅56から足元の一点まで細くなります。丸穴の半径は8.5と9.5、切れ込みは幅2、深さ5〜5.5にしました。駒の上の縁は半径17と14、中央の空きは半径55と16の弧で、図から取った値を丸めています。外側のゆるい曲がりは、くびれから半径10と20の弧で始め、弧に接する直線で足の先まで広げました。下の外側の角が半径96の補助円に届く大きさにします。",
  },
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "left page, fourth row, third column from the right: 三ッ三味こま", ja: "左頁、四段目、右から三列目「三ッ三味こま」" }, read: "2026-12-08", measured: true },
  build(c) {
    mitsuShamigomaBuild(c);
  },
});

export const hitotsuShamigoma = defineCrest({
  id: "hitotsu-shamigoma",
  name: { en: "One shamisen bridge", ja: "一つ三味駒" },
  reading: "ひとつしゃみごま",
  romaji: "hitotsu shami goma",
  frame: "none",
  motifs: [{ motif: "shamisen-bridge", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一ッ三味こま"],
  construction: {
    en: "One broad bridge stands on a level foot. Its sides curve in to a waist and flare out to the foot's points. A round hole is cut below the middle, and three short slots are cut down from the top.",
    ja: "幅の広い三味駒を一つ、平らな足で立てます。左右の辺はくびれてから足の先へ広がります。中ほどの下に丸い穴をあけ、上の辺から短い切れ込みを三つ入れます。",
  },
  measured: "The book's bridge, in its pixels: 300 across the foot, 163 across the top and 108 at the waist, 89 high, the waist 59 above the foot. The hole is 58 by 50, its middle 36 above the foot, and three slots 12 long stand about 37 apart below the top. The drawing rounds the hole to 0.18 of the foot's width.",
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "left page, first row, fourth column from the right: 一ッ三味こま", ja: "左頁、一段目、右から四列目「一ッ三味こま」" }, read: "2026-11-28", measured: true },
  build(c) {
    hitotsuShamigomaBuild(c);
  },
});
