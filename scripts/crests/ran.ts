// Orchids (ran) split in three, measured from the labelled cell in the 1892 crest book.
import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuWariRanBuild } from "./drawn/mitsu-wari-ran.ts";
import { defineCrest } from "./util.ts";

export const mitsuWariRan = defineCrest({
  id: "mitsu-wari-ran",
  name: { en: "Orchid split in three", ja: "三つ割り蘭" },
  reading: "みつわりらん",
  romaji: "mitsu wari ran",
  frame: "none",
  motifs: [{ motif: "orchid", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッワリ蘭", "mitsuwari ran"],
  construction: {
    en: "Three fans of orchid leaves hang from three roots on a circle, a third of a turn apart, and fill it. In each fan a leaf follows the circle to each side and ends in a point where it meets the next fan's; between them five long pointed leaves hang toward the centre: one swung to the left, a short one behind it, one whose tip curls to the left, a sickle behind that one that reaches the centre, and one that runs under the right rim leaf before it turns down. The circle is the outer edge of the six rim leaves; there is no ring. The three fans are one drawing turned.",
    ja: "円の上に、三分の一回転ずつ離して根を三つ置き、それぞれから蘭の葉の束を下げて、円の中をうめます。束ごとに、左右へ一枚ずつ円に沿う葉があり、となりの束の葉と出会うところでとがって終わります。そのあいだに、長くとがった葉を五枚、中心へ向けて下げます。左へ振った葉、そのうしろの短い葉、先が左へ巻く葉、そのうしろで中心までとどく鎌の形の葉、右の縁の葉の下を通ってから下へ曲がる葉です。円は、縁の葉六枚の外側の縁です。輪はありません。同じ束を三分の一回転ずつ置きます。",
  },
  note: {
    en: "The cell is an outline print, cut freely: its three fans have the same seven leaves but each is drawn differently, and their leaves reach past one another. Here the top fan is set upright on its root and turned to all three places, so the two lower fans differ from the print leaf by leaf, and each fan is kept inside its own third, so the white between the fans is wider and the first leaf is about 15 units shorter than the top fan's. The two rim leaves of a fan are one shape mirrored, the mean of the print's pair. Where two leaves share a printed line there is a white line 2 wide, and the rim leaves of neighbouring fans are parted by the same white line where the print's meet in a point on the circle.",
    ja: "図は線だけで、自由に彫られています。三つの束はどれも葉が七枚ですが、形は一つずつちがい、葉がたがいに入りこんでいます。ここでは、上の束を根の上にまっすぐ立て、同じ形を三か所に置きました。そのため、下の二つの束は図と葉ごとにちがいます。束はそれぞれ自分の三分の一の中におさめたので、束のあいだの白は図より広く、一枚目の葉は図の上の束より約15短くなっています。束の左右の縁の葉は、図の二枚の平均を裏返して使っています。二枚の葉が図で一本の線を共有するところは、幅2の白い線にしました。となりの束の縁の葉は、図では円の上の一点で出会いますが、ここでは同じ白い線で分けています。",
  },
  measured: "Frame 24, in units of the page. The middle of the circle's printed line is 155.2 pixels from its centre, so a unit is 1.617 pixels and every edge is on the middle of a printed line. The top fan's root spans 17 left to 9.5 right of the upright; the fan is turned 2.2 degrees clockwise so that the root spans 13.4 to each side. After the turn its leaves are read at: first leaf, neck (-13.4, 82) to (-35, 58), belly (-42, 45), tip (-36.7, 9.4) in the print and (-39.5, 24.5) here; second leaf, tip (-7.6, 35.6); third leaf, 10.5 wide at 57 above the centre, tip (-7.5, 19.8); fourth leaf, outer edge through (31.8, 43.8), tip (-3.4, 7.3) in the print and (-1.5, 6) here, its lower edge raised about 3 to stay in the third; fifth leaf, 14.6 wide at 50 above the centre, tip (41, 25.3) in the print and (41, 27.5) here. The rim leaves are 8 wide from the root to 121 degrees, on a circle of radius 88, then swell to about 16 and end at 150 and 30 degrees; the print's end at 152.5 and 30 degrees after the turn. The other two fans' tips, turned to the top, are read at (-25, 15) and (-45, 33) for the first leaf, (-2, 5) and (2, 5) for the fourth and (50, 32) and (42, 28) for the fifth.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "right page, fourth row, fourth column from the right: 三ッワリ蘭", ja: "右頁、四段目、右から四列目「三ッワリ蘭」" }, read: "2026-12-22", measured: true },
  build: mitsuWariRanBuild,
});
