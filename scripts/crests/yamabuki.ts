// Kerria, measured from the labelled cells in the 1892 crest book.
import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuYamabukiBuild, uraYamabukiBuild } from "./drawn/yamabuki.ts";
import { defineCrest } from "./util.ts";

export const uraYamabuki = defineCrest({
  id: "ura-yamabuki",
  name: { en: "Back-view kerria", ja: "裏山吹" },
  reading: "うらやまぶき",
  romaji: "ura yamabuki",
  frame: "none",
  motifs: [{ motif: "kerria", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["うら山吹"],
  construction: {
    en: "A kerria flower seen from behind. Its rim is toothed: twelve straight-sided petal points, and a notch between each two. A small pointed sepal with slightly hollow sides stands in each notch, its point just outside the petal points, so the outline has twenty-four points. In the middle is the calyx, a star of six points, and a crease left white runs from each point most of the way to the rim. A narrow paper line surrounds the calyx and each sepal.",
    ja: "山吹の花を裏から見た形です。縁はぎざぎざで、両側がまっすぐな花びらのとがった先が十二あり、その間が切れ込みになります。切れ込みごとに、両側が少しへこんだ小さなとがった萼を置き、先を花びらの先の少し外に出すので、外形の先は二十四になります。中央に六つの先がある星形の萼を置き、その先から縁の近くまで、白い筋を一本ずつ残します。中央の萼と小さな萼のまわりに細い白い線を残します。",
  },
  measured: "Frame 29, in hundredths of a reach of about 160 pixels: the petal edge between two sepals rises to one point about 96 out and falls about 10 to meet each sepal at its side corner, about 86 out; the twelve sepals stand a twelfth of a turn apart, from about 72 to 98 out and about 18 wide; the calyx's points reach about 28 out and its hollows about 13; the creases run to about 64 out. In the cell the flower is wider than it is tall, it is turned about 10 degrees from this, its sepals and petal points are uneven, some points lean to one side, and its creases wave; here it is round, and a crease lies level on each side so the flower is the same left and right. The cell's outlines are white gaps here.",
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "right page, second row, fourth column from the right: うら山吹", ja: "右頁、二段目、右から四列目「うら山吹」" }, read: "2026-11-29", measured: true },
  build: uraYamabukiBuild,
});

export const mitsuYamabuki = defineCrest({
  id: "mitsu-yamabuki",
  name: { en: "Three kerria", ja: "三つ山吹" },
  reading: "みつやまぶき",
  romaji: "mitsu yamabuki",
  frame: "none",
  motifs: [{ motif: "kerria", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ山吹"],
  construction: {
    en: "Three kerria flowers seen from the side, their feet at the middle and a third of a turn apart, one upright. Each flower is a wide cup: nine round bumps on its rim, and two straight sides that fall from the ends of the rim to its foot. A zigzag line crosses the cup, a crown of three points stands on the zigzag's middle, and a calyx with three small points and two pointed wings sits over the foot. A three-armed piece fills the space between the three cups. The zigzag, the crown's outline, the calyx's outline and the lines between the cups are left white.",
    ja: "横から見た山吹の花を三つ、付け根を中央に向け、三分の一回転ずつ離して置き、一つを真上に向けます。花は広い杯の形で、縁に丸い山が九つあり、縁の両端から付け根へ、まっすぐな辺が二本下ります。杯の中をぎざぎざの線が横切り、その中央に先が三つある冠の形を置き、付け根の上に、小さな先が三つと、とがった羽が二つある萼を重ねます。三つの杯の間は、腕が三本ある形で埋めます。ぎざぎざの線、冠の輪郭、萼の輪郭、杯と杯の間の線は白く残します。",
  },
  measured: "Frame 29, in hundredths of 150 pixels, the three flowers averaged; the drawing reaches about 104. The rim's hollows are about 97 out and its bumps about 104, nine to a flower. The cup's sides run from the rim's ends, a third of a turn apart, to a foot about 25 out. The zigzag runs between about 61 and 72 out, twelve strokes across the cup. The crown's points reach about 89 out and 18 to each side. The calyx runs from about 10 to 52 out, and its wings reach 28 to each side at 46 out. In the cell the three flowers differ: the lower two are larger than the upper, the calyxes end in different hooks at the middle, the bumps and strokes are uneven, and the two lower flowers meet on one line toward the bottom where the upper pairs part in a narrow wedge. Here one flower is drawn the same on both sides and turned three times, each calyx ends in a point, and the same wedge lies between each pair. The cell's outlines are white gaps here.",
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "right page, fourth row, third column from the right: 三ッ山吹", ja: "右頁、四段目、右から三列目「三ッ山吹」" }, read: "2026-11-29", measured: true },
  build: mitsuYamabukiBuild,
});
