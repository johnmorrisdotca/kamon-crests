// Kerria, measured from the labelled cells in the 1892 crest book.
import { SHINSEN_MONCHO } from "./books.ts";
import { hanaYamabukiBuild, mitsuYamabukiBuild, uraYamabukiBuild, yamabukiNoMaruBuild } from "./drawn/yamabuki.ts";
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
    ja: "山吹の花を裏から見た形です。縁はぎざぎざで、両側がまっすぐな花びらのとがった先が十二あり、その間が切れ込みになります。切れ込みごとに、両側が少しへこんだ小さなとがったがくを置き、先を花びらの先の少し外に出すので、外形の先は二十四になります。中央に六つの先がある星形のがくを置き、その先から縁の近くまで、白い筋を一本ずつ残します。中央のがくと小さながくのまわりに細い白い線を残します。",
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
    ja: "横から見た山吹の花を三つ、付け根を中央に向け、三分の一回転ずつ離して置き、一つを真上に向けます。花は広い杯の形で、縁に丸い山が九つあり、縁の両端から付け根へ、まっすぐな辺が二本下ります。杯の中をぎざぎざの線が横切り、その中央に先が三つある冠の形を置き、付け根の上に、小さな先が三つと、とがった羽が二つあるがくを重ねます。三つの杯の間は、腕が三本ある形で埋めます。ぎざぎざの線、冠の輪郭、がくの輪郭、杯と杯の間の線は白く残します。",
  },
  measured: "Frame 29, in hundredths of 150 pixels, the three flowers averaged; the drawing reaches about 104. The rim's hollows are about 97 out and its bumps about 104, nine to a flower. The cup's sides run from the rim's ends, a third of a turn apart, to a foot about 25 out. The zigzag runs between about 61 and 72 out, twelve strokes across the cup. The crown's points reach about 89 out and 18 to each side. The calyx runs from about 10 to 52 out, and its wings reach 28 to each side at 46 out. In the cell the three flowers differ: the lower two are larger than the upper, the calyxes end in different hooks at the middle, the bumps and strokes are uneven, and the two lower flowers meet on one line toward the bottom where the upper pairs part in a narrow wedge. Here one flower is drawn the same on both sides and turned three times, each calyx ends in a point, and the same wedge lies between each pair. The cell's outlines are white gaps here.",
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "right page, fourth row, third column from the right: 三ッ山吹", ja: "右頁、四段目、右から三列目「三ッ山吹」" }, read: "2026-11-29", measured: true },
  build: mitsuYamabukiBuild,
});

export const yamabukiNoMaru = defineCrest({
  id: "yamabuki-no-maru",
  name: { en: "Kerria in a ring", ja: "山吹の丸" },
  reading: "やまぶきのまる",
  romaji: "yamabuki no maru",
  frame: "none",
  motifs: [{ motif: "kerria", count: 1, arrangement: "single" }],
  families: [],
  aliases: [],
  construction: {
    en: "A spray of kerria inside a thin ring that is the branch itself. A double flower stands a little right of and below the middle: ten pointed petals, eight shorter ones inside them, and a round heart with three dots. Its stout stalk rises from the foot of the ring. Three toothed leaves with white veins spread from the ring: one on the left pointing down, one from the foot to the lower left and one from the foot up the right side, with a narrow leaf beside the flower and a narrow leaf along the ring on each side of the foot. The two leaves from the foot are one leaf and its mirror image, and each lies over the narrow leaves beside it, with a white line round it. At the top a toothed leaf lies along the ring, a branch runs under it, and two half-open flowers hang from it, their narrow petals fanned to the lower left. A short branch curves down inside the upper left, and a branch and a tendril leave the ring on the upper right.",
    ja: "細い輪の中に山吹の枝を入れます。輪は枝そのものです。中央の少し右下に八重の花を置きます。先のとがった花びらが十枚、その内側に短い花びらが八枚、中央に点が三つある丸い芯があります。太い花の柄は輪の下から立ちます。白い葉脈のあるぎざぎざの葉を三枚、輪から出します。左に下向きの葉、下から左下へ向かう葉、下から右側を上る葉です。花の横に細い葉を一枚、下の左右に輪に沿う細い葉を一枚ずつ置きます。下から出る二枚の葉は同じ形の裏返しで、となりの細い葉の上に重なり、まわりに白い線を残します。上では、ぎざぎざの葉が輪に沿い、その下に枝が一本通り、半開きの花が二つ下がって、細い花びらを左下へ広げます。左上の内側に短い枝が下へ曲がり、右上では枝と蔓が輪から出ます。",
  },
  measured: "Frame 29, in hundredths of the ring's radius of about 154 pixels, with the centre of the ring as the middle. The flower's heart is 8 right and 12 down; its outer petals reach about 45 from the heart and its inner petals about 25. The left leaf runs from (-87, 47) to (-52, -27), the lower-left leaf from the foot to (-78, -34), and the right leaf from about (57, -75) to (83, 18); each is about 17 to a side. The half-open flowers hang from (8, 66) and (60, 66), their longest petals about 50 and 31. The top leaf lies along the ring from 22 degrees left of the top to 42 degrees right. In the cell everything is drawn freehand: the ring is a little wider than tall, the petals and the leaves' teeth are uneven, the three large leaves differ in size and outline, and the half-open flowers have pointed calyxes. Here the ring is round, the flower's petals are evenly spaced and alike, each large leaf has three teeth and two veins on each side, the right leaf is the lower-left leaf mirrored and turned a tenth of a turn, so it stands about 10 inside the cell's, and each half-open flower is a fan of narrow petals from a round calyx. The cell's outlines are white gaps here.",
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "right page, first row, fourth column from the right: 山吹の丸", ja: "右頁、一段目、右から四列目「山吹の丸」" }, read: "2026-11-29", measured: true },
  build: yamabukiNoMaruBuild,
});

export const dakiYamabuki = defineCrest({
  id: "daki-yamabuki",
  name: { en: "Embracing kerria", ja: "抱き山吹" },
  reading: "だきやまぶき",
  romaji: "daki yamabuki",
  frame: "none",
  motifs: [{ motif: "kerria", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["抱山ぶき"],
  construction: {
    en: "A kerria flower in full bloom, embraced by its leaves, the same on the left and the right. The double flower stands at the middle: twelve pointed petals, twelve shorter ones between them, and a round heart with seven dots. Above it an upright leaf rises to the top, narrow, with two teeth on each side and a white midrib. A long leaf sweeps round each side from the foot to the top, seven teeth on its outer edge and three long white veins along it. The flower stands in an open space between the leaves, round above and narrowing to a point at the foot, and five stalks run down it from the flower to the foot. A small tie of two loops and a knot closes the foot. White lines part the upright leaf from the side leaves.",
    ja: "葉に囲まれた満開の山吹の花で、左右は同じ形です。中央に八重の花を置きます。先のとがった花びらが十二枚、その間に短い花びらが十二枚、中央に点が七つある丸い芯があります。花の上に、細い立ち葉が上まで伸び、左右に二つずつぎざぎざがあり、中央に白い筋が通ります。左右には、長い葉が下から上まで回り、外側の縁にぎざぎざが七つ、葉に沿って長い白い葉脈が三本あります。花は葉の間の空きに置きます。空きは上が丸く、下へ細くなって先がとがり、その中を花から下まで茎が五本通ります。いちばん下を、輪が二つと結び目一つの小さな結びで留めます。立ち葉と左右の葉は白い線で分けます。",
  },
  measured: "Frame 29, in hundredths of 150 pixels about the flower's heart; the drawing reaches about 109 at the tie's loops. The flower's outer petals reach about 46 and its inner petals about 27, in a space 49 out above them. The side leaves' outer edge is about 103 out, and each tooth steps in about 10. The upright leaf's teeth are about 80 and 60 up, and it is about 26 to each side where it meets the open space. The stalks start 12 apart under the flower and close to 3 apart at the foot. In the cell the flower is wider than tall with about fourteen uneven outer petals, the teeth are uneven and differ left and right, the side leaves' veins are broken freehand lines and each side leaf has a further lobe near the foot, the stalk lines are uneven and number about six, and the tie hangs about 12 below the leaves. Here the flower is round with twelve petals in each row, the teeth are evenly spaced, the veins are arcs about the middle, the two sides are mirror images, the stalks are five straight lines, and the tie is drawn smaller and close under the foot. The cell's outlines are white gaps here.",
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "right page, second row, third column from the right: 抱山ぶき", ja: "右頁、二段目、右から三列目「抱山ぶき」" }, read: "2026-11-29", measured: true },
  build: hanaYamabukiBuild,
});
