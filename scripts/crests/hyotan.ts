import { dakiHyotanBuild } from "./drawn/daki-hyotan.ts";
import { hyotanBuild, itsutsuHyotanBuild, maruNiHyotanBuild, mitsuGashiwaHyotanBuild } from "./drawn/hyotan.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { mutsuHyotanBuild } from "./drawn/mutsu-hyotan.ts";
import { defineCrest } from "./util.ts";
import { musubiHyotanBuild } from "./drawn/musubi-hyotan.ts";

export const dakiHyotan = defineCrest({
  id: "daki-hyotan",
  name: { en: "Embracing gourds", ja: "抱き瓢箪" },
  reading: "だきひょうたん",
  romaji: "daki hyōtan",
  frame: "none",
  motifs: [{ motif: "bottle-gourd", count: 2, arrangement: "facing" }],
  families: [],
  construction: {
    en: "In the crop the two rounded shoulders approach the axis near (189, 95). The right bulb reaches about 143 pixels out, and the two stalk tips reach about 52 and 77 pixels left and right of the axis. We mirror the fruit outline and give both free tips a 65-pixel reach. Each stalk continues from its fruit. The right fruit's stalk passes in front, and its edge circles are widened by 3.5 pixels to clear the stalk behind. The leaf rises between the bulbs and has a 16-pixel stem to the crossing. Its halves are mirrored and its veins are cut 3.5 pixels wide, stopping at the printed ends. One crop pixel is 0.6 page units.",
    ja: "切り抜き画像では、二つの丸い肩が (189, 95) あたりで軸に近づきます。右の実は軸から約143ピクセル、左右の茎の先はそれぞれ約52、77ピクセル離れています。実の輪郭は左右対称にし、茎の先は軸から65ピクセルにそろえました。茎は実からつながり、右の実の茎が手前を通ります。その縁を作る円を3.5ピクセル広げ、奥の茎との間に白を残しました。実の間には葉が立ち、幅16ピクセルの柄が交差するところまでのびます。葉は左右対称にし、葉脈は幅3.5ピクセルの白で、紋帳の線が止まるところまで入れました。画像の1ピクセルを作図の0.6としました。",
  },
  note: { en: "The curved stalks cross below the leaf.", ja: "葉の下で茎が交差します。" },
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, second row, fourth column from the right: だきひようたん", ja: "右頁、二段目、右から四列目「だきひようたん」" }, read: "2026-12-08", measured: true },
  build: dakiHyotanBuild,
});

export const itsutsuHyotan = defineCrest({
  id: "itsutsu-hyotan",
  name: { en: "Five gourds", ja: "五つ瓢箪" },
  reading: "いつつひょうたん",
  romaji: "itsutsu hyōtan",
  frame: "none",
  motifs: [{ motif: "bottle-gourd", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッ瓢箪"],
  construction: { en: "Five rounded gourds point their narrow stems toward the open middle.", ja: "丸い瓢箪を五つ並べ、細い茎を中央のあきへ向けます。" },
  measured: "Five axes are spaced one fifth of a circle apart, with the large bulbs toward the rim.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, first row, third column from the right: 五ッ瓢箪", ja: "右頁、一段目、右から三列目「五ッ瓢箪」" }, read: "2026-11-26", measured: true },
  build(c) {
    itsutsuHyotanBuild(c);
  },
});

export const maruNiHyotan = defineCrest({
  id: "maru-ni-hyotan",
  name: { en: "Gourd in a circle", ja: "丸に瓢箪" },
  reading: "まるにひょうたん",
  romaji: "maru ni hyōtan",
  frame: "ring-medium",
  motifs: [{ motif: "bottle-gourd", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸にひようたん"],
  construction: { en: "One upright bottle gourd sits nearly the full height inside the ring.", ja: "輪の内側のほぼいっぱいの高さに、瓢箪を一つ立てて収めます。" },
  measured: "The two unequal bulbs share the ring's central vertical axis.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, fourth row, third column from the right: 丸にひようたん", ja: "右頁、四段目、右から三列目「丸にひようたん」" }, read: "2026-11-26", measured: true },
  build(c) {
    maruNiHyotanBuild(c, c.ring("ring-medium"));
  },
});

export const hyotan = defineCrest({
  id: "hyotan",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints the single gourd only in a ring, 丸にひようたん (frame 44, right page, fourth row, third column from the right), the package's maru-ni-hyotan. This is that cell's gourd without the ring, measured again from the cell.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳にある一つの瓢箪は、輪に入った「丸にひようたん」（44コマ、右頁、四段目、右から三列目。このパッケージの「丸に瓢箪」）だけです。この紋は、その図の瓢箪を輪なしで描いたもので、寸法は図から測り直しました。",
  },
  measured:
    "The 丸にひようたん of the 1892 crest book (frame 44, right page, row 4, column 3 from the right), read in the frame's own pixels from the middle of its printed line. The gourd is 270 high from the neck's top to the foot, and both ends lie on the ring's inner edge, so here both are arcs of the outer circle and 270 pixels are 192 units. Half widths, with how far down from the top: the neck 11 for the first 24; the small bulb 42 at 72; the waist 28 at 129; the large bulb 63 at 216; the foot's corners 48 at 258. Each bulb is fuller on its waist side than a circle: 21 below the small bulb's widest the half width is 39 where a circle gives 37, and 51 above the large bulb's widest it is 45 where a circle gives 37. In units: neck 8, small bulb 30 with its centre 51 down, waist 20, large bulb 45 with its centre 154 down, and the fuller sides circles of 40 and 60. The print stands the gourd 2 pixels left of the ring's middle and its two sides differ by up to 3 pixels; the drawing is on the axis and its left half is the mirror of its right. Where the neck opens into the small bulb the print is up to 4 pixels wider than the drawing, and the foot's corners come out 31 units from the axis where the print has 34.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, fourth row, third column from the right: 丸にひようたん, without its ring (measured, and drawn with compass and ruler)", ja: "右頁、四段目、右から三列目「丸にひようたん」の輪を除いたもの（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-21", measured: true },
  name: { en: "Gourd", ja: "瓢箪" },
  reading: "ひょうたん",
  romaji: "hyōtan",
  frame: "none",
  motifs: [{ motif: "bottle-gourd", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["hyotan", "bottle gourd", "ひようたん"],
  construction: {
    en: "One upright bottle gourd. The small bulb is a circle of 30 and the large bulb a circle of 45, both on the upright axis. Towards the waist each bulb is fuller: its side there is a wider circle, of 40 for the small bulb and 60 for the large one, that touches the bulb at its widest. Each side of the waist is a circle of 40 that touches both of those. The neck's sides are two upright lines 8 either side of the axis, and a circle of 8 that touches the line and the small bulb rounds each shoulder. The neck's top and the foot are arcs of the outer circle.",
    ja: "瓢箪を一つ、まっすぐに立てます。上の小さな玉は半径30の円、下の大きな玉は半径45の円で、どちらも縦の軸の上に置きます。玉は、くびれに向かう側が少しふくらんでいます。そこは、玉のいちばん広いところで接する、ひと回り大きい円（上は半径40、下は半径60）で描きます。くびれの左右は、その二つの円に接する半径40の円です。首の両側は、軸から左右に8離れた縦の直線で、その直線と上の玉に接する半径8の円で肩を丸めます。首の上と底は、外円の弧です。",
  },
  build: hyotanBuild,
});

export const mitsuGashiwaHyotan = defineCrest({
  id: "mitsu-gashiwa-hyotan",
  name: { en: "Three gourds set like oak leaves", ja: "三つ柏瓢箪" },
  reading: "みつがしわひょうたん",
  romaji: "mitsu gashiwa hyōtan",
  frame: "none",
  motifs: [{ motif: "bottle-gourd", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッがしはひようたん"],
  construction: { en: "Three bottle gourds turn their narrow ends to the middle. Each has a large round bulb, a waist, a small bulb and a neck that curves into a straight stem. The three stems are equally wide and meet in a Y.", ja: "瓢箪を三つ、細いほうを中心に向けて並べます。どれも大きなふくらみ、くびれ、小さなふくらみがあり、首はなめらかに曲がってまっすぐな茎になります。三本の茎は同じ太さで、中心でY字に合わさります。" },
  measured: "Frame 44 of the 1892 book, read from the middle of the Y, in units of the 96 the gourds reach: the large bulb a circle of 31 centred 65 out, the small bulb a circle of 20 centred 26 out and rounded in below by a circle of 12, and a stem 12 wide. The waist and the neck are circles of 8 and 3 that touch the bulbs. The cell's three gourds differ by a few units and are drawn alike, a third of a turn apart. The 1891 book joins the three stems the same way.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, second row, third column from the right: 三ッがしはひようたん", ja: "右頁、二段目、右から三列目「三ッがしはひようたん」" }, read: "2026-11-26", measured: true },
  note: {
    en: "The last letter of がしは in the label is hard to read. As the three gourds are set like the three leaves of 三つ柏 (mitsugashiwa, three oak leaves), we read it as that word.",
    ja: "紋帳の「がしは」は、最後の字が読みにくくなっています。三つの瓢箪が三つ柏の葉と同じように並ぶので、「三つ柏」と読みました。",
  },
  build(c) {
    mitsuGashiwaHyotanBuild(c);
  },
});

export const mutsuHyotan = defineCrest({
  id: "mutsu-hyotan",
  name: { en: "Six gourds", ja: "六つ瓢箪" },
  reading: "むつひょうたん",
  romaji: "mutsu hyōtan",
  frame: "none",
  motifs: [{ motif: "bottle-gourd", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["六ッ瓢箪"],
  construction: {
    en: "Six gourds turn about the centre like a pinwheel, a sixth of a turn apart. Each is a round bulb on a neck that swells near the centre and is pinched before the bulb, and every two side by side share the S line between them, struck as two arcs.",
    ja: "瓢箪を六つ、六分の一回りずつずらして、風車のように真ん中のまわりに回します。どれも丸いふくらみから首が伸び、ふくらみの手前でくびれます。となり合う二つは、二つの弧でできたS字の線を分け合います。",
  },
  measured: "Read from the cell, and the 1891 book's cell draws the same: each bulb is a circle of radius 33 about a point 63 out, so that the six reach the layout circle and cross about 64 out; the pinwheel stands 25 degrees left of upright. Each line from the centre to a crossing is an S of two arcs that leave their chords by 32 degrees, the first 0.58 of the way.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, first row, fourth column from the right: 六ッ瓢箪", ja: "右頁、一段目、右から四列目「六ッ瓢箪」" }, read: "2026-11-28", measured: true },
  build: mutsuHyotanBuild,
});

export const mukaiHyotan = defineCrest({
  id: "mukai-hyotan",
  name: { en: "Facing gourds", ja: "向かい瓢箪" },
  reading: "むかいひょうたん",
  romaji: "mukai hyōtan",
  frame: "none",
  motifs: [{ motif: "bottle-gourd", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["むかひひようたん"],
  construction: {
    en: "Two gourds stand back to back, their narrow tops joined in a band over the middle. Each bulges out at its upper and lower rounds and is hollowed on its inner side, the two hollows nearly meeting at the foot.",
    ja: "瓢箪を二つ背中合わせに立て、細い上の端を真ん中の上で帯のようにつなぎます。どちらも上と下のふくらみで外へ張り出し、内側はくぼんで、二つのくぼみは下の端で近づきます。",
  },
  measured: "The book's cell, in its pixels from the middle of the pair: the band over the middle from 134 to 146 up; each gourd's outside out to 52 at 125 up, 133 at 48 up and 139 at 80 down, its foot to 158 down; its hollow side in to 33 at 90 up, out to 61 at 5 down, and in to 4 at 118 down.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, third row, third column from the right: むかひひようたん", ja: "右頁、三段目、右から三列目「むかひひようたん」" }, read: "2026-11-28", measured: true },
  build: musubiHyotanBuild,
});
