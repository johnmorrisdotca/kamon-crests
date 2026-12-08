import { hooBuild } from "./drawn/hoo.ts";
import { namiNiTsubameBuild } from "./drawn/nami-ni-tsubame.ts";
import { niwaHiyodoriBuild } from "./drawn/niwa-hiyodori.ts";
import { tomariTakaBuild } from "./drawn/tomari-taka.ts";
// Crests of birds: the wild goose, the plover, the crane and the sparrow.
import { R } from "../construct/geo.ts";
import { chidoriBuild } from "./drawn/chidori.ts";
import { kariganeBuild, mukaiKariganeBuild } from "./drawn/karigane.ts";
import { suzumeBuild } from "./drawn/suzume.ts";
import { tsuruBuild } from "./drawn/tsuru.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const karigane = defineCrest({
  id: "karigane",
  name: { en: "Wild goose", ja: "雁金" },
  reading: "かりがね",
  romaji: "karigane",
  frame: "none",
  motifs: [{ motif: "goose", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["goose", "wild goose", "kari", "雁", "かり"],
  construction: {
    en: "A goose flying, seen from above with its head in profile. Two circles of one width struck from below give the wings' upper edges and cross on the axis; two more of one width give the hollows under the wings and meet in the point of the tail. The head is a circle on the axis, its lower part behind the wings, and the wings' upper edges run on across it as a white collar. The eye is a dot and a ring about one centre, with a cheek arc behind it. The beak is ruled from its point to the two places where a small circle crosses the head; that circle is its root, and the mouth is a white line ruled level from near the point to the root circle's centre.",
    ja: "上から見た、飛ぶ雁です。頭は横向きです。下から描いた同じ幅の円二つが翼の上の縁になり、中心線の上で交わります。別の同じ幅の円二つが翼の下のくぼみになり、尾の先で出会います。頭は中心線の上の円で、下の部分は翼の後ろに隠れます。翼の上の縁は頭を横切ってそのまま続き、白い襟になります。目は、一つの中心のまわりに置いた点と輪で、その後ろに頬の弧があります。くちばしは、先から、小さな円が頭の円と交わる二つの点へ直線を引きます。その小さな円がくちばしの付け根で、口は、先の近くから小さな円の中心まで、水平に引いた白い線です。",
  },
  measured: "The 雁金 of the 1892 crest book (frame 17, left page, fourth row, fourth column from the right), its outline read off the middles of the cell's printed lines along every column and fitted by least squares. In the cell's own units, measured from the bird's axis (the line through the tail and the head's centre), with the wing tips 97 out on either side: the wings' upper edges cross on the axis 4.5 above the tips and rise to about 11 above the crossing at 45 to 55 out; the hollows meet in the tail 75 below the crossing; the head is a circle of 39.3 (rms 0.8) whose centre is 6 above the crossing, its top 45 above it; the eye is a ring of about 6 with a dot, 13 left of the axis and 30.5 up; the cheek arc is a circle of 15 (rms 0.5) about a point 6 left of the axis and 27 up, running from where the print's stroke starts above the eye (62 degrees) to where it ends at the wing (-74 degrees); the beak's point is 52.5 left of the axis and 21.5 up, its mouth a level line starting 3.5 short of the point, and its root a small arc of about 7. On the page the bird is scaled by 0.984, so that its wing tips reach the layout circle, and moved up 14.8, so that its height is centred; each centre was then put on the nearest grid point and each radius made a whole number, which moves the tail 1.4 lower, the cheek's centre 0.5 lower and the tips 0.3 further out than the scaled figures. Construction rule 16: the print's two wings differ (the left tip 9 below the crossing's level and 101 from the axis, the right one 1 below and 93; the left hollow fits a circle of 79 and the right one of 97; the crossing stands 4 left of the axis). Read as the intent, the bird is level and exactly symmetric about its axis: each pair of circles was fitted to both wings together, mirrored, through the crossing, the tail and the mean wing tip. That is not a mean of the two hollows' radii: the hollows' circle, 98 on the page, lies close to the right hollow, and the left one moves most (up to about 5 units); the upper edges' circle is 2.2 from the print on average, at most about 8, at the left shoulder, which the print draws higher. The drawing published before took its proportions from pictures of the crest as drawn for NHK's デザインあ; none of its numbers is kept, and no published construction is followed, since the book's cell is the source. No number is taken from a Wikimedia Commons picture.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "left page, fourth row, fourth column from the right: 雁金", ja: "左頁、四段目、右から四列目「雁金」" }, read: "2026-12-06", measured: true },
  build(c) {
    kariganeBuild(c, R);
  },
});

export const mukaiHashiaiKarigane = defineCrest({
  id: "mukai-hashiai-karigane",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: its むかひかりがね (frame 18, right page, fourth row, first column) is two knotted geese set head to head, up and down, another form. Its proportions are not recorded as measured from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の「むかひかりがね」（18コマ、右頁、四段目、右から一列目）は、結んだ雁金を上下に頭を向け合わせた別の形です。寸法を紋帳から測った記録はありません。",
  },
  name: { en: "Facing geese, beaks joined", ja: "向かい嘴合い雁金" },
  reading: "むかいはしあいかりがね",
  romaji: "mukai hashiai karigane",
  frame: "none",
  motifs: [{ motif: "goose", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["two geese", "facing geese", "mukai karigane", "向かい雁金", "嘴合い雁金"],
  construction: {
    en: "The wild goose stood on end and set against its mirror image, so that the two beaks join on the centre. Each goose's wings run up and down: a circle struck from the side gives each wing's edge toward the other goose, and a wider one the hollow behind it, the two hollows meeting in the point of the tail at the side. The head is a circle on the level axis that all but touches the other head, with a ringed eye above a ruled beak, and the collar is two white lines. The left goose is struck first and the right one in its place as its mirror image.",
    ja: "雁金を縦に立て、左右対称に向かい合わせて、くちばしを中心で合わせます。翼は上下に伸びます。横から描いた円が、相手側の翼の縁になり、それより幅の広い円が翼の後ろのくぼみになって、二つのくぼみは、横にある尾の先で出会います。頭は横の中心線の上の円で、相手の頭にほとんど触れます。引いた直線のくちばしの上に、輪のある目を置き、襟は白い線二本です。左の雁を先に描き、右の雁は、その場所に左右対称に描きます。",
  },
  build(c) {
    mukaiKariganeBuild(c, R);
  },
});

export const chidori = defineCrest({
  id: "chidori",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book has the plover only with waves, 浪に千鳥 (frame 23, left page, first row, second column), and no plover alone. Its proportions were measured from present-day pictures (NOTICE.md), not from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の千鳥は、波と組んだ「浪に千鳥」（23コマ、左頁、一段目、右から二列目）だけで、千鳥だけの図はありません。寸法は今の絵から測ったもので（NOTICE.md）、紋帳からではありません。",
  },
  name: { en: "Plover", ja: "千鳥" },
  reading: "ちどり",
  romaji: "chidori",
  frame: "none",
  motifs: [{ motif: "plover", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["plover", "chidori", "shore bird", "ちどり"],
  note: {
    en: "Its construction re-strikes the compass construction shown in a modern crest-drawing manual; it will be rebuilt from a public-domain source when one with a plain plover is found.",
    ja: "この千鳥の作図は、現代の家紋の作図の本にあるコンパスの作図と、同じ手順で描き直したものです。飾りのない千鳥がのっている、著作権の切れた資料が見つかったら、それをもとに作り直します。",
  },
  construction: {
    en: "A plump plover in flight, looking to the left, set out as the drawing manuals do: compass circles of set widths, each placed against the ones before, and the outline inked from their arcs. The head, the wing and the belly are three circles, and one long arc runs down the breast to the tail. Four circles are struck from outside: the saddle of the back, which touches the head and the wing; the bite under the wing tip; the notch of the tail; and the throat, through the point of the beak. The beak's upper edge is ruled from its point to touch the head. The eye is a white disc, the wing's line the white crescent between two circles, and each of the four claws the crescent between two circles that cross at its point.",
    ja: "左を向いて飛ぶ、ふっくらした千鳥です。作図の本のとおり、決まった幅のコンパスの円を、前の円に合わせて順に置き、その弧をなぞって輪郭にします。頭、翼、腹は三つの円で、胸から尾までは長い弧一本です。外から描く円は四つあります。頭と翼に接する背のくぼみ、翼の先の下の切れ込み、尾の切れ込み、くちばしの先を通るのどです。くちばしの上の線は、先から、頭の円に接する直線にします。目は白い円、翼の線は二つの円の間に残る白い三日月で、四本の爪は、それぞれ先で交わる二つの円の間の三日月です。",
  },
  build(c) {
    chidoriBuild(c, R);
  },
});

export const tsuruNoMaru = defineCrest({
  id: "tsuru-no-maru",
  measured: "Measured in the labelled 1892 鶴の丸 cell at 21 L3 C4. The outer circle has a radius of 161 pixels around the centre (174, 176) in the registered crop. The low head looks to the left, with the beak inclined downward. The two wings follow different rows around the head and breast. The stepped breast scales, broad tail and short toes follow their positions in the print.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 21,
    place: { en: "left page, third row, fourth column from the right: 鶴の丸", ja: "左頁、三段目、右から四列目「鶴の丸」" },
    read: "2026-11-29",
    measured: true,
  },
  note: {
    en: "Redrawn from the labelled 鶴の丸 in the 1892 crest book, frame 21, left page, third row, fourth column from the right.",
    ja: "一八九二年の『伊呂波分新撰紋帳』の第二十一コマ、左頁三段目、右から四列目の「鶴の丸」をもとに描き直しました。",
  },
  name: { en: "Crane in a circle", ja: "鶴の丸" },
  reading: "つるのまる",
  romaji: "tsuru no maru",
  frame: "none",
  motifs: [{ motif: "crane", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["crane", "crane circle", "tsurumaru", "鶴丸", "つるまる"],
  construction: {
    en: "The two wings arc around the circle and cross above the opening. The crane turns its head to the left, with a ringed eye and a downward-pointing beak. Bowed feather divisions meet the wing roots, and shallow rows of scales descend to the tail and feet.",
    ja: "左右の翼を円に沿わせ、頭のまわりの空きの上で交差させます。鶴は左を向き、輪のある目と斜め下を向いたくちばしを置きます。弧で翼の羽を分け、胸の羽を浅い列に重ねて、尾と足につなぎます。",
  },
  placementBuild: { module: new URL("./drawn/tsuru.ts", import.meta.url), export: "tsuruBuild" },
  build: tsuruBuild,
});

export const fukuraSuzume = defineCrest({
  id: "fukura-suzume",
  measured: "The ふくらすゞめ of the 1892 crest book (frame 45, left page, row 1, column 2 from the right), measured as numbers only, in units of the radius of the fan of its wings and tail. The fan, the back and the belly are circles about one point: the back 0.59 and the belly 0.51 of the fan. The tail is ten or eleven feathers over the back; each wing has five lines along it and its lower edge runs from the fan back to the belly a third of a turn from upright. The head is a circle 0.26 in radius, its middle 0.1 over the fan's, drawn only round its top; the eyes are rings 0.06 in radius, 0.17 each side of the axis, and the beak is a triangle 0.18 wide and 0.12 tall. In its cell the fan's middle stands 0.22 under the middle of the whole bird; ours stands 0.1 of the layout circle under the crest's centre, so that the wing tips stay inside the circle. The book draws it in outline; ours is solid, as a crest is worn, the left half the mirror of the right, with ten tail feathers a thirtieth of a turn each, four white lines along each wing, white discs with a dot for the eyes and a white beak.",
  name: { en: "Puffed sparrow", ja: "ふくら雀" },
  reading: "ふくらすずめ",
  romaji: "fukura suzume",
  frame: "none",
  motifs: [{ motif: "sparrow", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["suzume", "sparrow", "fukura-suzume", "雀", "すずめ", "福良雀"],
  construction: {
    en: "A plump sparrow seen from the front, its wings and tail spread into a fan. The belly, the back and the fan are circles about one point on the axis. The tail is ten feathers, a thirtieth of a turn each, with a white line between any two; each wing is as wide as five feathers, with four white lines along it, and its lower edge is ruled from the same point. A white line parts the tail from each wing, another runs along the top of each wing to the head, and a white line goes round the top of the head down to the level line through its middle. The eyes are white discs with a dot, and the beak is a white triangle. The right half of the tail is built in full, then the body with both wings, then the left half of the tail where it stands.",
    ja: "正面から見た、ふっくらした雀です。翼と尾を扇のように広げています。腹、背、扇は、中心線の上の一点を中心にした円です。尾は羽根十枚で、一枚は一周の三十分の一、羽根の間に白い線があります。翼は羽根五枚分の広さで、白い線が四本あります。翼の下の縁は、同じ点から引いた直線です。尾と翼の間に白い線が一本、翼の上の縁から頭まで白い線が一本あります。頭の上半分のまわりにも白い線があり、頭の中心を通る横の線で終わります。目は点のある白い円、くちばしは白い三角です。尾の右半分を作図し、次に体と両方の翼を作図し、尾の左半分はその場で作図します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 45, place: { en: "left page, first row, second column counted from the right: ふくらすゞめ (measured, and drawn with compass and ruler)", ja: "左頁、一段目、右から二列目「ふくらすゞめ」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-25", measured: true },
  build(c) {
    suzumeBuild(c, "sparrow", R);
  },
});

export const hoo = defineCrest({
  id: "hoo",
  name: { en: "Phoenix", ja: "鳳凰" },
  reading: "ほうおう",
  romaji: "hōō",
  frame: "none",
  motifs: [{ motif: "phoenix", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["houou", "hoo", "hou-ou", "phoenix bird", "ほうおう"],
  note: {
    en: "The long feathers above the head are paired. The head and lower wings keep their separate profiles.",
    ja: "頭の上の長い羽を左右対称にそろえました。頭と下の翼はそれぞれの形を残しています。",
  },
  construction: {
    en: "Four tall curved plumes on each side cradle a right-facing head and its comb. Close to the head the smaller feather ends overlap the two lower fans. The head's eye, its raised curl and the breast are retained as three separate details. The shallow cuts in the breast follow the arc of each row, and the lower fans keep the print's flattening at left and lifted tips at right.",
    ja: "左右四枚ずつの長く曲がる羽が、右向きの頭ととさかを囲みます。頭の近くでは短い羽が下の翼に重なります。目、目の上の巻き、胸をそれぞれ描き分けます。胸の細い切れ込みは段ごとの弧に沿わせ、下の翼は左の平らな先と右の上がった先を残します。",
  },
  measured: "Frame 10, in crop pixels. The upper pair of tips lie about 11 and 19 pixels either side of x = 171, with the next tips about 31 and 26 pixels from it. Four upward feather paths were read from the left side, with tips in crop rows 17, 38, 61 and 80. The opposing train is their mirror, tightened from the irregular outlines in the print. The left lower fan's ends run from crop (35, 201) to (121, 294) and the right from about (308, 197) to (224, 292). Their side contours are measured separately. The eye is centred near (183, 172); its gap reaches 9.2 pixels and its dark centre 5.2. The adjacent curl is regularised to a 9-pixel circle, and the breast and feather cuts are 2.1–4.2 pixels wide. The bands of breast cuts keep the five discernible rows. The drawing uses 0.61 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 10, place: { en: "left page, first row, first column from the right: 鳳凰", ja: "左頁、一段目、右から一列目「鳳凰」" }, read: "2026-12-09", measured: true },
  build: hooBuild,
});

export const namiNiTsubame = defineCrest({
  id: "nami-ni-tsubame",
  name: { en: "Swallows in waves", ja: "波に燕" },
  reading: "なみにつばめ",
  romaji: "nami ni tsubame",
  frame: "none",
  motifs: [{ motif: "swallow", count: 2, arrangement: "rows" }, { motif: "wave", count: 3, arrangement: "ring" }],
  families: [],
  aliases: ["浪につばめ", "燕", "つばめ", "tsubame", "swallow on waves"],
  note: {
    en: "Two swallows fly between curling waves. Foam and droplets keep open gaps around the birds.",
    ja: "二羽の燕が巻く波の間を飛びます。白い波筋としぶきの間にすき間を残しました。",
  },
  construction: {
    en: "The upper swallow flies across the waves. The lower one has an upright wing and a long divided tail. Three broad shapes carry the curls of the waves, with bands of open paper and four rounded droplets. A small clearance keeps the bird outlines visible where they cross the waves.",
    ja: "上の燕は波を横切って飛びます。下の燕は翼を立て、長い尾が二つに分かれています。三つの波に白い筋を入れ、丸いしぶきを四つ置きます。燕が波と重なる所は細いすき間を残し、燕の輪郭を見せます。",
  },
  measured: "From frame 23, in crop pixels. The topmost wave curls are near (148, 5) and (196, 5); the western and eastern crests reach x = 9 and x = 323. The birds were measured separately. The upper beak reaches (309, 113), and the lower forked tail reaches about (208, 277). The foam follows the measured curves and was opened to 4 crop pixels. The drawing uses 0.597 units per pixel and a chosen clearance of 2.1 units around the birds.",
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "left page, first row, third column from the right: 浪につばめ", ja: "左頁、一段目、右から三列目「浪につばめ」" }, read: "2026-12-09", measured: true },
  build: namiNiTsubameBuild,
});

export const niwaHiyodori = defineCrest({
  id: "niwa-hiyodori",
  name: { en: "Two bulbuls", ja: "二羽鵯" },
  reading: "にわひよどり",
  romaji: "niwa hiyodori",
  frame: "none",
  motifs: [{ motif: "bulbul", count: 2, arrangement: "rows" }],
  families: [],
  aliases: ["二ひきひよとり", "二羽ひよどり", "ひよどり", "hiyodori", "bulbul"],
  note: {
    en: "The birds turn toward each other with their heads at different heights. Their breast and folded feathers retain the open lines of the print.",
    ja: "二羽は頭の高さを変えて向き合います。胸とたたんだ羽に紋帳の白い部分を残しました。",
  },
  construction: {
    en: "The left bird holds its neck upright and lifts one foot. The right bird stretches its neck, showing a small crest on its head and an open tail. Each wing has bands and feather divisions measured separately from its part of the cell.",
    ja: "左の鳥は首を立てて片足を上げます。右の鳥は首を伸ばし、小さな冠羽と開いた尾を見せます。翼の横筋と羽の分かれ目は、紋帳の左右から別々に測りました。",
  },
  measured: "From frame 44, in crop pixels. The upright bird's head reaches y = 23 and its beak reaches x = 172. The bird at the right has its beak at (174, 152) and its tail reaches x = 335. The intervening space and the unequal positions of each bird's feet were kept. The drawing uses 0.503 units per pixel, with most ruled and arced bands 3.2–5.0 crop pixels wide.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, fourth row, fourth column from the right: 二ひきひよとり", ja: "右頁、四段目、右から四列目「二ひきひよとり」" }, read: "2026-12-09", measured: true },
  build: niwaHiyodoriBuild,
});

export const tomariTaka = defineCrest({
  id: "tomari-taka",
  name: { en: "Perched hawk", ja: "止まり鷹" },
  reading: "とまりたか",
  romaji: "tomari taka",
  frame: "none",
  motifs: [{ motif: "hawk", count: 1, arrangement: "single" }, { motif: "perch", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["とまりたか", "鷹", "たか", "taka", "hawk"],
  note: {
    en: "The hawk leans over a perch with its wings unevenly raised. Two cords loop below the perch.",
    ja: "鷹は翼を違う高さに広げて止まり木の上で身をかがめます。その下にひもが垂れます。",
  },
  construction: {
    en: "One pointed wing rises at the left and the wider fan opens to the right. The printed rows of small feathers are made equal within each row. The hooked beak and small eye sit lower in a white cheek. Loops of cord hang below the rocking line of the perch and two knots at its right end.",
    ja: "左には先の尖った翼が上がり、右には幅広い羽が扇状に開きます。小さな羽は段ごとに同じ形にそろえます。白い頬の下に曲がったくちばしと小さな目を置きます。止まり木の下にひもが垂れ、右端に二つの結び目があります。",
  },
  measured: "From frame 21, in crop pixels. The upright wing reaches about (144, 17); the rounded right fan runs from (170, 104) to about x = 348. The eye is near (194, 183). The perch is about x = 52–294 at y = 195–211, and the upright continues to y = 323. The back feathers follow the print's rows, with the small arcs regularised to a 7-pixel radius. The drawing uses 0.547 units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "right page, third row, fourth column from the right: とまりたか", ja: "右頁、三段目、右から四列目「とまりたか」" }, read: "2026-12-09", measured: true },
  build: tomariTakaBuild,
});
