import { hanadakiMyogaBuild } from "./drawn/myoga.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { inagakiMyogaBuild } from "./traced/inagaki-myoga.ts";
import { chigaiMyogaBuild } from "./traced/chigai-myoga.ts";
import { myogaTomoeBuild } from "./traced/myoga-tomoe.ts";
import { musubiMitsuMyogaBuild } from "./traced/musubi-mitsu-myoga.ts";
import { mitsuOiMyogaBuild } from "./traced/mitsu-oi-myoga.ts";
import { hitotsuMyogaTomoeBuild } from "./traced/hitotsu-myoga-tomoe.ts";
import { mitsuMyogaKuzushiBuild } from "./traced/mitsu-myoga-kuzushi.ts";
import { myogaBishiBuild } from "./traced/myoga-bishi.ts";
import { mitsuYoseMyogaBuild } from "./traced/mitsu-yose-myoga.ts";
import { defineCrest } from "./util.ts";

export const hanadakiMyoga = defineCrest({
  id: "hanadaki-myoga",
  name: { en: "Two flowering ginger shoots", ja: "花抱き茗荷" },
  reading: "はなだきみょうが",
  romaji: "hanadaki myōga",
  frame: "none",
  motifs: [{ motif: "ginger", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["花抱めうが"],
  construction: { en: "Two arched ginger shoots frame an opening and carry round flowers low on either side.", ja: "弧を描く二本の茗荷で中央のあきを囲み、両側の低い位置に丸い花をつけます。" },
  measured: "Both flowers follow the same layout, reflected along with their stalks and broad bracts.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "right page, third row, third column from the right: 花抱めうが", ja: "右頁、三段目、右から三列目「花抱めうが」" }, read: "2026-11-26", measured: true },
  build(c) {
    hanadakiMyogaBuild(c);
  },
});

export const inagakiMyoga = defineCrest({
  id: "inagaki-myoga",
  name: { en: "Inagaki myoga", ja: "稲垣茗荷" },
  reading: "いながきみょうが",
  romaji: "inagaki myōga",
  frame: "ring-thin",
  motifs: [{ motif: "ginger", count: 2, arrangement: "facing" }],
  families: [{"en": "Inagaki", "ja": "稲垣", "reading": "いながき"}],
  aliases: ["いながきめうが"],
  construction: {
    en: "Two flowering myoga shoots face each other within a thin circle. Each has a curved foot and a crown of three flowers on forked stems.",
    ja: "細輪の中で花の付いた二本の茗荷が向かい合います。それぞれ足が曲がり、枝分かれする茎に三輪の花が付きます。",
  },
  note: {
    en: "Mirror the shoots and retain the narrow ring read from the print. Keep the leaf divisions and leave the space between the feet open.",
    ja: "左右の茗荷をそろえ、紋帳で測った細い輪を残します。葉を白で分け、二つの足の間をあけます。",
  },
  measured: "The ring in frame 42 L r1c1 is about 320 pixels across with a 15-pixel band. Use a 9-unit band and reflect the left shoot at 0.93 of the full drawing so the motif clears the ring. The forked stalk carries three flowers on each side, as in the cell.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "left page, first row, first column from the right: いながきめうが", ja: "左頁、一段目、右から一列目「いながきめうが」" }, read: "2026-12-09", vectorised: true },
  build: inagakiMyogaBuild,
});

export const chigaiMyoga = defineCrest({
  id: "chigai-myoga",
  name: { en: "Crossed myoga", ja: "違い茗荷" },
  reading: "ちがいみょうが",
  romaji: "chigai myōga",
  frame: "none",
  motifs: [{ motif: "ginger", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["違ひめうが"],
  construction: {
    en: "The shoots cross beneath the fan of pointed scales. The front shoot keeps the uninterrupted curve and the rear shoot resumes below the cut.",
    ja: "とがった葉が扇状に広がる下で、茗荷が交わります。手前は曲がった茎がつながり、奥の茎は白い切れ目の下に続きます。",
  },
  note: {
    en: "The two curled feet and their overlap follow the cell. Small woodblock flecks are cleared.",
    ja: "二つの曲がった足と重なりは紋帳に従います。版の小さな汚れを取り除きました。",
  },
  measured: "The print is approximately 300 pixels across its spreading crown and 225 pixels from the upper bract to the lowest foot. The separately outlined ends and the crossing remain in their printed positions.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "right page, third row, fourth column from the right: 違ひめうが", ja: "右頁、三段目、右から四列目「違ひめうが」" }, read: "2026-12-09", vectorised: true },
  build: chigaiMyogaBuild,
});

export const myogaTomoe = defineCrest({
  id: "myoga-tomoe",
  name: { en: "Myoga whirl", ja: "茗荷巴" },
  reading: "みょうがどもえ",
  romaji: "myōga domoe",
  frame: "none",
  motifs: [{ motif: "ginger", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["茗荷ともゑ"],
  construction: {
    en: "Three curling shoots form a round whirl. Pointed scales fill the spaces between their rounded inner ends.",
    ja: "曲がった茗荷を三つ回して丸い巴を作ります。丸い先の間にはとがった葉が並びます。",
  },
  note: {
    en: "Turn one sector by equal thirds and keep its fine white veins. Smooth the outer curve where the three places meet.",
    ja: "一つの部分を120度ずつ回し、葉の細い白を残します。三つの部分が合う外側の曲線を整えました。",
  },
  measured: "The book gives a roughly 300-pixel circle, three curling ends and nested pointed scales. Use one 120° sector of the print after clearing the page rules and use exact turns for the other two. The continuous printed edge is drawn at radii 95 and 91.5, close to the bract tips.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "right page, first row, third column from the right: 茗荷ともゑ", ja: "右頁、一段目、右から三列目「茗荷ともゑ」" }, read: "2026-12-09", vectorised: true },
  build: myogaTomoeBuild,
});

export const musubiMitsuMyoga = defineCrest({
  id: "musubi-mitsu-myoga",
  name: { en: "Knotted three myoga", ja: "結び三つ茗荷" },
  reading: "むすびみつみょうが",
  romaji: "musubi mitsu myōga",
  frame: "none",
  motifs: [{ motif: "ginger", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["むすび三ッめうが"],
  construction: {
    en: "Three broad curling shoots turn toward a small open middle. Smaller pointed scales crowd between and behind them.",
    ja: "幅広く曲がった茗荷を三つ置き、小さくあいた中心を囲みます。その間と後ろに小さなとがった葉を詰めます。",
  },
  note: {
    en: "Use equal thirds for the three curling shoots. The small openings between their ends stay white.",
    ja: "三つの茗荷を120度ずつ回します。曲がった先の間にできる小さなすき間は白く残します。",
  },
  measured: "The lower repeat reaches about 145 print pixels from the central opening. The upright group is made of two curled branches with white veins and a fringed crown. The shapes from the lower sector repeat at 120° intervals.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "right page, first row, fourth column from the right: むすび三ッめうが", ja: "右頁、一段目、右から四列目「むすび三ッめうが」" }, read: "2026-12-09", vectorised: true },
  build: musubiMitsuMyogaBuild,
});

export const mitsuOiMyoga = defineCrest({
  id: "mitsu-oi-myoga",
  name: { en: "Three chasing myoga", ja: "三つ追い茗荷" },
  reading: "みつおいみょうが",
  romaji: "mitsu oi myōga",
  frame: "none",
  motifs: [{ motif: "ginger", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッおひめうが"],
  construction: {
    en: "Three long ginger shoots run round a triangular opening. The broad curled end of each faces the narrow tail of the next.",
    ja: "細長い茗荷が三角のあきを囲んで三つ回ります。幅広く曲がった先が、次の細い先に向き合います。",
  },
  note: {
    en: "Keep the pointed scales and the opening from the print. The shoots turn by exact thirds.",
    ja: "とがった葉と中央のあきは紋帳に従います。三本を120度ずつ回します。",
  },
  measured: "The print's shoots are about 225–245 pixels long at their widest reach. Keep one row of overlapping pointed scales and its rounded leading end, repeating the 120° sector around the centre.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "right page, second row, third column from the right: 三ッおひめうが", ja: "右頁、二段目、右から三列目「三ッおひめうが」" }, read: "2026-12-09", vectorised: true },
  build: mitsuOiMyogaBuild,
});

export const hitotsuMyogaTomoe = defineCrest({
  id: "hitotsu-myoga-tomoe",
  name: { en: "Single myoga whirl", ja: "一つ茗荷巴" },
  reading: "ひとつみょうがどもえ",
  romaji: "hitotsu myōga domoe",
  frame: "none",
  motifs: [{ motif: "ginger-whirl", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一ッめうがともゑ"],
  construction: {
    en: "One broad ginger shoot curls inward near the bottom of the round design. Unequal scales and a small frilled tail follow the outer arc.",
    ja: "丸い紋の下で、幅広い茗荷一つが内側へ巻きます。外側の弧に、大きさの違う葉とひだのある小さな先が続きます。",
  },
  note: {
    en: "Keep the rounded foot and the uneven order of the printed scales. The opening inside the curl stays clear.",
    ja: "丸い足と、大きさの違う葉の並びを紋帳のまま残します。巻いた茎の内側はあけます。",
  },
  measured: "The print gives a roughly 320-pixel round outline where a broad curled foot ends below the centre. The scale contours and the narrow opening are cleaned directly from this cell.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "right page, second row, fourth column from the right: 一ッめうがともゑ", ja: "右頁、二段目、右から四列目「一ッめうがともゑ」" }, read: "2026-12-09", vectorised: true },
  build: hitotsuMyogaTomoeBuild,
});

export const mitsuMyogaKuzushi = defineCrest({
  id: "mitsu-myoga-kuzushi",
  name: { en: "Three stylized myoga", ja: "三つ茗荷崩し" },
  reading: "みつみょうがくずし",
  romaji: "mitsu myōga kuzushi",
  frame: "none",
  motifs: [{ motif: "ginger", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッめうがくづし"],
  construction: {
    en: "Short round hooks curl into an open centre, with rows of pointed bracts behind. The three groups turn at equal angles.",
    ja: "短い丸い先を巻いて、あいた中心を囲みます。後ろにはとがった葉が列を作り、三組を同じ角度で回します。",
  },
  note: {
    en: "The white centre follows the rounded hooks. Equal thirds take the place of the slightly uneven printed arrangement.",
    ja: "丸い先の形に沿って中心を白く残します。紋帳で少しずれた三組を120度ずつにそろえました。",
  },
  measured: "The cell has groups of pointed scales between the curling inner ends. Use the upright 120° sector at exact thirds and remove the tiny detached print specks.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "right page, third row, second column from the right: 三ッめうがくづし", ja: "右頁、三段目、右から二列目「三ッめうがくづし」" }, read: "2026-12-09", vectorised: true },
  build: mitsuMyogaKuzushiBuild,
});

export const myogaBishi = defineCrest({
  id: "myoga-bishi",
  name: { en: "Myoga lozenge", ja: "茗荷菱" },
  reading: "みょうがびし",
  romaji: "myōga bishi",
  frame: "none",
  motifs: [{ motif: "ginger", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["茗荷ひし"],
  construction: {
    en: "Two curved sprays spread out to the tips of a lozenge. Their narrow leaves and white veins gather toward the top point.",
    ja: "曲がった茗荷二本が菱の左右の先へ広がります。細い葉と白い葉脈は上の角に集まります。",
  },
  note: {
    en: "Reflect the leaves and keep the paired feet below. Straighten the lozenge axis while preserving the tiers of bracts.",
    ja: "左右の葉をそろえ、下の二つの足を残します。菱の軸を整え、葉の重なりは紋帳に従います。",
  },
  measured: "The outline of the cell spans about 325 pixels across and 265 along its axis. Reflect the left half on the upright axis and keep each separately printed vein and scale.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "right page, fourth row, second column from the right: 茗荷ひし", ja: "右頁、四段目、右から二列目「茗荷ひし」" }, read: "2026-12-09", vectorised: true },
  build: myogaBishiBuild,
});

export const mitsuYoseMyoga = defineCrest({
  id: "mitsu-yose-myoga",
  name: { en: "Three gathered myoga", ja: "三つ寄せ茗荷" },
  reading: "みつよせみょうが",
  romaji: "mitsu yose myōga",
  frame: "none",
  motifs: [{ motif: "ginger", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッよせめうが"],
  construction: {
    en: "Three leafy shoots gather at a round centre. Broad paired scales lead out from the disc toward frilled ends.",
    ja: "三本の茗荷が丸い中心に集まります。幅広い葉が二枚ずつ、中心からひだのある先へ伸びます。",
  },
  note: {
    en: "Turn the upper shoot by equal thirds and give the hub a true circle. Keep the cuts on the pointed bracts.",
    ja: "上の茗荷を120度ずつ回し、中心を真円にします。とがった葉の切れ込みを残します。",
  },
  measured: "The hub is about 65 pixels across in the print. Strike it at radius 17 in the chosen scale, keep the paper gap around it and repeat the upper leaf group at exact 120° turns.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "right page, fourth row, fourth column from the right: 三ッよせめうが", ja: "右頁、四段目、右から四列目「三ッよせめうが」" }, read: "2026-12-09", vectorised: true },
  build: mitsuYoseMyogaBuild,
});
