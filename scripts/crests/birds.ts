import { namiNiTsubameBuild } from "./traced/nami-ni-tsubame.ts";
import { hooBuild } from "./drawn/hoo.ts";
import { niwaHiyodoriBuild } from "./drawn/niwa-hiyodori.ts";
import { tomariTakaBuild } from "./drawn/tomari-taka.ts";
// Crests of birds: the wild goose, the plover, the crane and the sparrow.
import { namiNiChidoriBuild } from "./drawn/nami-ni-chidori.ts";
import { R } from "../construct/geo.ts";
import { chidoriBuild } from "./drawn/chidori.ts";
import { hachimanBatoBuild } from "./drawn/hachiman-bato.ts";
import { mukaiBatoBuild } from "./drawn/mukai-bato.ts";
import { kariganeBuild, mukaiKariganeBuild } from "./drawn/karigane.ts";
import { suzumeBuild } from "./drawn/suzume.ts";
import { tsuruBuild } from "./drawn/tsuru.ts";
import { maruNiTsueBatoBuild } from "./drawn/maru-ni-tsue-bato.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const hachimanBato = defineCrest({
  id: "hachiman-bato",
  name: { en: "Hachiman doves", ja: "八幡鳩" },
  reading: "はちまんばと",
  romaji: "hachimanbato",
  frame: "none",
  motifs: [{ motif: "dove", count: 2, arrangement: "facing" }, { motif: "torii", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["八幡はと"],
  construction: {
    en: "Two doves meet beak to beak below the curved cap of a torii gate. The gate has two posts, a crossbar and a small central plaque. The print's cap spans about 188 pixels, and the left and right tails reach about 94 and 105 pixels below the beaks. The wings have small pale marks above long divided feathers. The drawing levels the gate, using a 184-pixel span and posts splayed at about 7° each. It gives the birds exact mirror outlines with equal tail reach and uses 3.4–3.6-pixel feather cuts. The small eye marks are left white in the inked heads.",
    ja: "鳥居の下で、二羽の鳩が向かい合ってくちばしを合わせます。鳥居には、反った笠木、二本の柱、横木、中央の小さな額があります。紋帳では笠木の幅が約188ピクセルで、くちばしから尾の先まで左は約94ピクセル、右は約105ピクセルです。翼には、小さな白い模様と長い羽のすき間があります。作図では鳥居を水平にし、笠木の幅を184ピクセルに、柱の傾きを左右とも約7度にそろえます。鳩は左右対称にして尾の長さをそろえ、羽のすき間は原寸で幅3.4〜3.6ピクセルにします。黒く塗った頭には目を白く残します。",
  },
  note: {
    en: "The left dove, with the shorter tail, is mirrored. The print's outline is drawn solid.",
    ja: "尾の短い左の鳩を鏡写しにしました。紋帳の輪郭線は黒く塗りました。",
  },
  measured: "Read from the cell, in print pixels: the cap is about 188 wide, the left tail reaches about 94 below the beak and the right about 105, and the print's posts lean about 10 degrees on the left and 4 on the right. Chosen: the left bird is taken and mirrored, so the tails are equal at 94 and not at their mean; the cap 184 wide and the posts splayed 7 degrees each, the mean lean; a scale that puts the tail tips at 94 of the layout radius 96 (a different 94 from the print's); feather cuts 3.4 to 3.6 wide; the wing scales and feather lines as white gaps; and the posts passing in front of the crossbar. The outer wing edge is a little rounder than the print's.",
  source: { ...SHINSEN_MONCHO, frame: 8, place: { en: "right page, fourth row, third column from the right: 八幡はと", ja: "右頁、四段目、右から三列目「八幡はと」" }, read: "2026-12-08", measured: true },
  build: hachimanBatoBuild,
});

export const mukaiBato = defineCrest({
  id: "mukai-bato",
  name: { en: "Facing doves", ja: "向かい鳩" },
  reading: "むかいばと",
  romaji: "mukai bato",
  frame: "none",
  motifs: [{ motif: "dove", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["向ひ鳩"],
  note: {
    en: "The left dove of the print is drawn and mirrored. The print's doves differ a little: the right one holds the tips of its wing and its tail a little higher.",
    ja: "紋帳の図の左の鳩を描き、鏡写しにしました。紋帳の図では二羽が少しちがい、右の鳩は翼の先と尾の先が少し高くなっています。",
  },
  construction: {
    en: "Two doves stand beak to beak, the one the mirror image of the other. A dove has a round head with a white ring round its pupil, a short pointed beak, a hollow throat and a full breast. Its folded wing lies over its body with a white line round it; two white lines cross the wing's shoulder and three run down its long feathers. The tail comes out from under the wing as four feathers parted by three white lines, and two small feet stand under the belly.",
    ja: "二羽の鳩が向かい合い、くちばしを寄せます。一羽はもう一羽の鏡写しです。鳩は丸い頭に白い輪のある目、短くとがったくちばし、へこんだのど、ふくらんだ胸を持ちます。たたんだ翼は胴の上に重ね、まわりに白い線を残します。翼の肩には二本、長い羽には三本の白い線を入れます。尾は翼の下から出て、三本の白い線で四枚の羽に分かれます。腹の下に小さな足が二本あります。",
  },
  measured:
    "Read from the cell in its pixels, from the middle of its lines, on the left dove. The head is about 54 across and its crown stands 30 above the beak's tip; the eye is a ring 16 across round a pupil of 7, the beak 18 long and 8 high at its root. The breast swells about 21 beyond the throat; the dove is 135 from crown to belly. The wing is 103 from shoulder to tip and about 44 at its widest; the tail's end is 51 across, and its tip lies 164 below the crown and 96 to the left of it. The beak's tip stands 2.5 from the upright line between the doves. The print's right dove differs: its wing's tip stands about 6 higher, and its tail's tip about 7 higher and 5 further out. The cell is in outline and is drawn here as solid black with white lines: 1.9 units wide in the feathers and 2.5 round the wing and the body. The print's scalloped shoulder feathers are two straight white lines here; its long feathers, five or six lines in the wing and five in the tail, are three lines each; and the small ticks on its breast and belly are left out. Straight edges are turned to the nearest whole degree. The middle of the doves' height is the centre, and the tails' tips, 168.7 pixels from it, are set at 95 of the page's 96.",
  source: { ...SHINSEN_MONCHO, frame: 8, place: { en: "right page, fourth row, second column from the right: 向ひ鳩", ja: "右頁、四段目、右から二列目「向ひ鳩」" }, read: "2026-12-21", measured: true },
  build: mukaiBatoBuild,
});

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
    en: "No cell of its own in the 1892 crest book: the book has the plover only with waves, 浪に千鳥 (frame 23, left page, first row, second column from the right), and no plover alone. This is one bird of that cell, the lower right of its three, drawn without the waves.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の千鳥は、波と組んだ「浪に千鳥」（23コマ、左頁、一段目、右から二列目）だけで、千鳥だけの図はありません。この紋は、その図の三羽のうち右下の一羽を、波を除いて描いたものです。",
  },
  name: { en: "Plover", ja: "千鳥" },
  reading: "ちどり",
  romaji: "chidori",
  frame: "none",
  motifs: [{ motif: "plover", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["plover", "chidori", "shore bird", "ちどり"],
  note: {
    en: "The bird keeps its pose from the book, with its head up to the left. The book draws it in outline, and here it is solid with a white eye.",
    ja: "頭を左上に向けた姿は、紋帳の図のままです。紋帳では輪郭だけの図ですが、ここでは塗りつぶし、目を白く抜きました。",
  },
  construction: {
    en: "A plover in flight, looking up to the left. Eleven arcs go round the bird, each running smoothly into the next, with corners only at the beak, the tip of the wing and the tail. From the beak they pass over the head, the hollow of the neck and the long back to the wing tip, go round the bite under the wing, and return along the belly, the hollow before the tail, the breast and the throat. The eye is a white disc. Two legs stand below, each with two toes, as wide as the book's printed line.",
    ja: "左上を向いて飛ぶ千鳥です。鳥の輪郭は、十一本の弧でできています。弧は次の弧へなめらかにつながり、角になるのは、くちばし、翼の先、尾の三か所だけです。輪郭は、くちばしから頭、首のくぼみ、長い背を通って翼の先へ進みます。そこから翼の下の切れ込みを回り、腹、尾の手前のくぼみ、胸、のどを経て、くちばしに戻ります。目は白い円です。下に足が二本あり、それぞれに指が二本あります。足と指の太さは、紋帳の図の線と同じです。",
  },
  measured: "From frame 23 in crop pixels, the lower right bird of the three. The beak is at (198.5, 212), the tip of the wing at (297, 264), the tail at (174.5, 274.8) and the eye at (218, 225.5), with a radius of 3.2. The arcs stay within 0.4 pixels of the middle of the printed line. The legs and toes are 4.4 pixels wide, as the line is. The circle round the bird has a radius of 62 pixels.",
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "left page, first row, second column from the right: 浪に千鳥, its lower right bird", ja: "左頁、一段目、右から二列目「浪に千鳥」の右下の一羽" }, read: "2026-12-30", measured: true },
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

export const namiNiTsubame = defineCrest({
  id: "nami-ni-tsubame",
  name: { en: "Swallows in waves", ja: "浪に燕" },
  reading: "なみにつばめ",
  romaji: "nami ni tsubame",
  frame: "none",
  motifs: [{ motif: "swallow", count: 3, arrangement: "rows" }, { motif: "wave", count: 3, arrangement: "ring" }],
  families: [],
  aliases: ["波に燕", "浪につばめ", "燕", "つばめ", "tsubame", "swallow on waves"],
  note: {
    en: "Two swallows overlap above the third. Five droplets lie between the curls.",
    ja: "上の二羽が重なり、下に一羽が飛びます。波の間には五つのしぶきがあります。",
  },
  construction: {
    en: "The printed lines of frame 23 are the ink: waves in line curl round three swallows. The two at the upper right overlap, each with its own eye, and the one below raises a wing. Five ring droplets lie between the curls; the fifth touches a line of the upper swallows.",
    ja: "23コマの図の線をそのまま墨にしました。波の線が三羽の燕を囲みます。右上の二羽は重なり、それぞれに目があります。下の一羽は翼を立てています。波の間に輪のしぶきが五つあり、五つ目は上の燕の線に触れています。",
  },
  measured: "Frame 23, in crop pixels. The drawing sits in a circle 323 pixels across, set to 192 units (0.594 units per pixel). Adopted: the printed lines as vectorised, each line's width evened along its length and kept at 1.2 units or more, with isolated flecks removed. The round dot in the wave head at the upper left, as large as the lower swallow's eye, and the smaller one at the far left are kept as printed. The swallows' lines and the waves' lines are separate shapes that overlap by 1.5 pixels where they meet. Counted as swallow: the three heads with their eyes, the wings, the feather strokes, the two pointed shapes left of the lower bird's raised wing and the pair of long lines below its head. Counted as wave: everything else, the five rings and the rounded lobe beside the raised wing included.",
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "left page, first row, third column from the right, indexed as 浪につばめ", ja: "左頁、一段目、右から三列目（目録では「浪につばめ」）" }, read: "2026-12-21", vectorised: true },
  build: namiNiTsubameBuild,
});

export const namiNiChidori = defineCrest({
  id: "nami-ni-chidori",
  name: { en: "Plovers in waves", ja: "浪に千鳥" },
  reading: "なみにちどり",
  romaji: "nami ni chidori",
  frame: "none",
  motifs: [{ motif: "plover", count: 3, arrangement: "triangle" }, { motif: "wave", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["波に千鳥", "plover over waves", "plover", "chidori"],
  note: {
    en: "Three plovers fly among rolling waves. Each bird keeps its pose from the book.",
    ja: "巻き上がる波の間を千鳥が三羽飛びます。それぞれの向きと姿は紋帳の図に合わせました。",
  },
  construction: {
    en: "Set the small bird at the top and the two larger birds on opposing diagonals. Strike the wave crests, inner curls and shoreward sweeps as separate arcs, then leave white around the birds and their eyes.",
    ja: "上に小さい千鳥を置き、下に大きな二羽を向きを変えて置きます。波頭と内側の巻き、下の長い波を弧で描き、千鳥のまわりと目を白く抜きます。",
  },
  measured: "From frame 23 in crop pixels. The wave field spans about 320 pixels. The eye positions are (165, 29), (85, 171) and (212, 203), with their sizes equalised to a 3.6-pixel radius. The scrolls follow separate arc measurements from the cell with a common 4.4-pixel weight. One crop pixel is 0.57 page units.",
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "left page, first row, second column from the right: 浪に千鳥", ja: "左頁、一段目、右から二列目「浪に千鳥」" }, read: "2026-12-09", measured: true },
  build: namiNiChidoriBuild,
});

export const hoo = defineCrest({
  id: "hoo",
  name: { en: "Phoenix", ja: "鳳凰" },
  reading: "ほうおう",
  romaji: "hōō",
  frame: "none",
  motifs: [{ motif: "phoenix", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["houou", "hoo", "hou-ou", "phoenix bird"],
  note: {
    en: "The four long plumes on each side are made exactly symmetric. The tuft by the neck, the barbs of the plumes and the breast are simplified.",
    ja: "左右四枚ずつの長い羽は、きっちり左右対称にしました。首のわきの羽と羽の細かい筋、胸は簡単にしてあります。",
  },
  construction: {
    en: "Four tall curved plumes on each side cradle a right-facing head and its comb. Close to the head the smaller feather ends overlap the two lower fans. The head's eye, its raised curl and the breast are retained as three separate details. The shallow cuts in the breast follow the arc of each row, and the lower fans keep the print's flattening at left and lifted tips at right.",
    ja: "左右四枚ずつの長く曲がる羽が、右向きの頭ととさかを囲みます。頭の近くでは短い羽が下の翼に重なります。目、目の上の巻き、胸をそれぞれ描き分けます。胸の細い切れ込みは段ごとの弧に沿わせ、下の翼は左の平らな先と右の上がった先を残します。",
  },
  measured: "Frame 10, in crop pixels. The upper pair of tips lie about 11 and 19 pixels either side of x = 171, with the next tips about 31 and 26 pixels from it. Four upward feather paths were read from the left side, with tips in crop rows 17, 38, 61 and 80. The opposing train is their mirror (rule 16): the left side is taken as the intent because the print's right plumes are the more irregular. In the print the first tips lie 11 right and 19 left of x = 171, so the right tip moves 8 pixels (about 4.9 units), and the second tips lie about 26 and 31 pixels out, so the right moves 5 pixels; the third and fourth tips are also set to the left side's positions. The print's right plumes are broader with herringbone barbs and are drawn as narrow blades with ladder ribs, and the tuft and hatched crescent at the left of the neck are drawn as one small blob. The shoulder feathers and the head are filled over the lower fans without a white gap. The left lower fan's ends run from crop (35, 201) to (121, 294) and the right from about (308, 197) to (224, 292). Their side contours are measured separately and their uneven spacing is kept as printed; nothing in the fans was made equal. The eye is centred near (183, 172); its gap reaches 9.2 pixels and its dark centre 5.2. The adjacent curl is regularised to a 9-pixel circle, and the breast and feather cuts are 2.1–4.2 pixels wide. The bands of breast cuts keep the five discernible rows. The drawing uses 0.61 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 10, place: { en: "left page, first row, first column from the right: 鳳凰", ja: "左頁、一段目、右から一列目「鳳凰」" }, read: "2026-12-09", measured: true },
  build: hooBuild,
});

export const nihikiHiyoko = defineCrest({
  id: "nihiki-hiyoko",
  name: { en: "Two chicks", ja: "二匹ひよこ" },
  reading: "にひきひよこ",
  romaji: "nihiki hiyoko",
  frame: "none",
  motifs: [{ motif: "chick", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["二ひきひよこ", "ひよこ"],
  note: {
    en: "The chicks turn toward each other with their heads at different heights. The left chick's head tuft is left out.",
    ja: "二羽は頭の高さを変えて向き合います。左のひよこの頭の毛は描いていません。",
  },
  construction: {
    en: "The left chick holds its neck upright and lifts one foot. The right chick stretches its neck, showing a small tuft on its head and an open tail. The print also gives the left chick a head tuft, which is not drawn. Each wing has bands and feather divisions measured separately from its part of the cell.",
    ja: "左のひよこは首を立てて片足を上げます。右のひよこは首を伸ばし、頭の小さな毛と開いた尾を見せます。左のひよこにも紋帳では頭の毛がありますが、描いていません。翼の横筋と羽の分かれ目は、左右別々に測りました。",
  },
  measured: "From frame 44, in crop pixels. The upright chick's head reaches y = 23 and its beak reaches x = 172. The chick at the right has its beak at (174, 152) and its tail reaches x = 335. The intervening space and the unequal positions of each chick's feet were kept. The two chicks are not repeats and nothing was made equal: the band and tail-bar widths of 3.2 to 5.0 pixels are as measured. The print's wing hatching (about 7 to 8 fine lines against 4 broad bands here), the open beaks, the left chick's head tuft and the toed feet are simplified or left out. The drawing uses 0.503 units per pixel, with most ruled and arced bands 3.2–5.0 crop pixels wide.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, fourth row, fourth column from the right: 二ひきひよこ", ja: "右頁、四段目、右から四列目「二ひきひよこ」" }, read: "2026-12-09", measured: true },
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
    en: "One pointed wing rises at the left and the wider fan opens to the right. The small feathers keep the print's rows, each with a common size. The hooked beak and small eye sit in a white cheek. Loops of cord hang below the perch and two knots at its right end.",
    ja: "左には先のとがった翼が上がり、右には幅広い羽が扇状に開きます。小さな羽は紋帳の段のとおりに並べ、どれも同じ大きさにします。白い頬の中に曲がったくちばしと小さな目を置きます。止まり木の下にひもが垂れ、右端に二つの結び目があります。",
  },
  measured: "From frame 21, in crop pixels. The upright wing reaches about (144, 17); the rounded right fan runs from (170, 104) to about x = 348. The eye is near (194, 183). The perch is about x = 52–294 at y = 195–211, and the upright continues to y = 323. The back feathers follow the print's rows, with the body's small arcs set to a 7-pixel radius and the wing's to 6, and their placement left as printed (about an 18-pixel pitch, not made exact, so rows are uneven by up to 4 pixels). The wing and fan interiors are reduced to solid black with a few white cuts where the print is densely textured, the body shows about six rows where the print shows seven or eight, the cord loops are thin where the print has a heavy band, and the beak and brow are simplified. The drawing uses 0.547 units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "right page, third row, fourth column from the right: とまりたか", ja: "右頁、三段目、右から四列目「とまりたか」" }, read: "2026-12-09", measured: true },
  build: tomariTakaBuild,
});

export const maruNiTsueBato = defineCrest({
  id: "maru-ni-tsue-bato",
  name: { en: "Dove on a staff in a ring", ja: "丸に杖鳩" },
  reading: "まるにつえばと",
  romaji: "maru ni tsue bato",
  frame: "ring-medium",
  motifs: [{ motif: "dove", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸ニつえ鳩"],
  note: {
    en: "The ring is the package's standard ring, heavier than the print's two lines, and the dove is set so that its longest feather reaches the white inside it. The staff is drawn solid and joins the ring.",
    ja: "輪は標準の丸輪で、紋帳の二本の線の輪より太くなっています。鳩は、いちばん長い羽の先が輪の内側の白に届く大きさです。杖は黒く塗り、輪につなげました。",
  },
  construction: {
    en: "A dove sits on the top of a straight staff that stands on the inside of the standard ring, on the upright line through its centre. The dove looks left: a square head with a white eye, a small beak at the foot of its face, a full breast and a belly that rises to the right. Its wing is spread to the right over its body, with a white line round it; four white lines part its five feathers and run out through their ends. The dove lies over the top of the staff with a white line between them.",
    ja: "標準の丸輪の中に、まっすぐな杖を縦の中心線の上に立て、その上に鳩をとまらせます。鳩は左を向きます。四角ばった頭に白い目、顔の下に小さなくちばし、ふくらんだ胸、右へ上がる腹を持ちます。翼は胴の上で右へ広げ、まわりに白い線を残します。四本の白い線で五枚の羽に分け、線は羽の先まで通します。鳩は杖の先に重ね、間に白い線を残します。",
  },
  measured:
    "Read from the cell in its pixels, from the middle of its lines. The ring's outer line is 145.5 in radius about (160.5, 166) and its inner line 127.5. The staff is 23.5 wide between its lines, its middle 1.5 left of the ring's centre; the drawing stands it on the centre line and keeps the dove where it sits on the staff. The dove is 179 from the tip of its beak to the end of its longest feather and 81 from crown to belly; the belly's lowest point stands 6 above the ring's centre. The head is 48 across and the face 23.5 high above the beak; the beak is 6 long. The eye is a dot about 5 across, drawn as a white dot 6 across. The wing is 119 from shoulder to the end of its longest feather and about 55 across its feathers' ends; its upper edge rises 17 above the shoulder. The longest feather's end is about 115 from the ring's centre, 12 short of the inner line; here it is set at the white inside the standard ring (16.8 wide, with 3.5 of white). The cell is in outline and is drawn here as solid black with white lines: 2 units wide between the feathers and 2.5 round the wing and the body. The print's feathers end in steps; here their ends lie on three arcs. Straight edges are turned to the nearest whole degree.",
  source: { ...SHINSEN_MONCHO, frame: 8, place: { en: "right page, third row, third column from the right: 丸ニつえ鳩", ja: "右頁、三段目、右から三列目「丸ニつえ鳩」" }, read: "2026-12-21", measured: true },
  build: maruNiTsueBatoBuild,
});
