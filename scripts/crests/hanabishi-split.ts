// The split flower lozenge, measured from its labelled cell in the 1892 crest book.
import { SHINSEN_MONCHO } from "./books.ts";
import { wariHanabishiBuild } from "./drawn/hanabishi-split.ts";
import { defineCrest } from "./util.ts";

export const wariHanabishi = defineCrest({
  id: "wari-hanabishi",
  name: { en: "Split flower lozenge", ja: "割り花菱" },
  reading: "わりはなびし",
  romaji: "wari hanabishi",
  frame: "none",
  motifs: [{ motif: "flower-lozenge", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["ワリ花びし", "divided hanabishi"],
  construction: {
    en: "Set a half flower at each of the upright corners of the lozenge. The two inward petals nearly meet at their round tips. In each half, fine slanting gaps divide the middle petal from its two side petals. The side petals' scalloped edges run out to the lozenge's tips. We level the print's 192-by-132 lozenge and use the same flower at both ends. The body circle has radius 55 about the heart; the middle petal reaches 65 from its corner and uses three 10-unit scallops (centres (0, 11) and (±17, 18)) and 28° flanks. The side edge has arcs of radii 31 and 23 through the rounded book readings (25, 20), (55, 10) and (75, 3) from the centre. A line takes the last curl to the side corner. The heart radius is 11, and the stamens reach 41 on the axis and 29 at 43° either side, from the cell. We use the package's 1.15-unit paper width for the petal divisions and stamens.",
    ja: "菱の上下の角に半分の花を一つずつ置きます。内向きの花びらは丸い先どうしが近づきます。それぞれの花で、斜めの細いすき間が中央の花びらを左右の花びらと分けます。左右の花びらの内側は丸く波打ち、菱の左右の角まで届きます。紋帳では菱が約310×212ピクセルで、約2度傾いています。横192に合わせると、中央の花びらは花心から約63〜67伸び、両側は約28度ずつ開きます。先の丸みは幅約20、肩の分かれ目は中心から横へ約25〜30、縦へ約15〜21です。しべは花心から中央が約40〜43、左右が約27〜31伸びています。菱を横192、縦132で水平にし、上下の花を同じ形にしました。花心を中心とする半径55の円を引き、中央の花びらは角から65伸ばし、半径10の丸み三つ（中心は（0、11）と（±17、18））、両側に28度の直線を使います。左右の花びらの縁は、中心からの位置を横・縦の順に（25、20）、（55、10）、（75、3）にそろえ、半径31と23の弧を通し、最後は直線で角までつなぎます。図に合わせて花心の半径は11、しべは中央に41、左右は43度に開いて29とします。花びらの間としべの白いすき間は、このパッケージの細い白線の幅1.15にします。",
  },
  measured: "The print spans about 310 by 212 pixels and tilts about 2°. Scaled to 192 wide, its middle petals reach about 63–67 from their hearts along flanks opening about 28° to either side. The petal tips are about 20 across. The side shoulders meet the petal divisions about 25–30 out and 15–21 up or down from the centre. The stamens reach roughly 40–43 and 27–31 from the hearts.",
  note: {
    en: "The levelled lozenge and its flowers follow the cell; the figures are listed with the construction.",
    ja: "水平にした菱と花は紋帳の図に合わせました。数値は作図の説明に書きました。",
  },
  source: { ...SHINSEN_MONCHO, frame: 9, place: { en: "right page, first row, second column from the right: ワリ花びし", ja: "右頁、一段目、右から二列目「ワリ花びし」" }, read: "2026-12-08", measured: true },
  build: wariHanabishiBuild,
});
