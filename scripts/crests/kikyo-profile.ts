import { SHINSEN_MONCHO } from "./books.ts";
import { maruNiHitotsuKikyoBuild } from "./drawn/kikyo-profile.ts";
import { kikyoNoChiruEdaBuild } from "./drawn/kikyo-no-chiru-eda.ts";
import { kikyoEdaMaruBuild } from "./traced/kikyo-eda-maru.ts";
import { chigaiKikyoBuild } from "./traced/chigai-kikyo.ts";
import { mitsuYoseKikyoProfileBuild } from "./traced/mitsu-yose-kikyo-profile.ts";
import { hirakisakiKikyoBuild } from "./drawn/hirakisaki-kikyo.ts";
import { yokomiHanaKikyoBuild } from "./traced/yokomi-hana-kikyo.ts";
import { kakuKobanaKikyoBuild } from "./traced/kaku-kobana-kikyo.ts";
import { kasaneTachiKikyoBuild } from "./traced/kasane-tachi-kikyo.ts";
import { tachiHanaKikyoBuild } from "./traced/tachi-hana-kikyo.ts";
import { defineCrest } from "./util.ts";

export const maruNiHitotsuKikyo = defineCrest({
  id: "maru-ni-hitotsu-kikyo",
  name: { en: "One balloon flower in a circle", ja: "丸に一つ桔梗" },
  reading: "まるにひとつききょう",
  romaji: "maru ni hitotsu kikyō",
  frame: "ring-medium",
  motifs: [{ motif: "bellflower", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸ニ一ッききやう"],
  construction: {
    en: "A single side-view flower stands inside a ring. Pointed rear petals rise around a short curl. The two front petals fan from a chalice-shaped base, which curves down to a short foot.",
    ja: "輪の中に、横から見た桔梗を一輪立てます。短い巻きのまわりに、先のとがった奥の花びらが立ちます。手前の二枚は杯のような形から広がり、下には短い曲がった足を置きます。",
  },
  measured: "The ring spans approximately 306 pixels. Its two ruled boundaries are about 20 pixels apart where they meet the horizontal centre line, or about 0.065 of the span. The package ring is 16.8 on a span of 192. The flower extends about 177 pixels across, and from 44 to 301 vertically. Its swept foot and broad front cup are retained. The fan of dark lines becomes seven short ruled white rays.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 41,
    place: { en: "right page, first row, fourth column from the right: 丸ニ一ッききやう", ja: "右頁、一段目、右から四列目「丸ニ一ッききやう」" },
    read: "2026-11-26",
    measured: true,
  },
  build: maruNiHitotsuKikyoBuild,
});

export const kikyoNoChiruEda = defineCrest({
  id: "kikyo-no-chiru-eda",
  name: { en: "Bellflower sprig", ja: "桔梗の散る枝" },
  reading: "ききょうのちるえだ",
  romaji: "kikyō no chiru eda",
  frame: "none",
  motifs: [{ motif: "bellflower", count: 3, arrangement: "single" }],
  families: [],
  aliases: ["桔梗のちる枝"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 40,
    place: {
      en: "left page, second row, third column from the right: 桔梗のちる枝",
      ja: "左頁、二段目、右から三列目「桔梗のちる枝」",
    },
    read: "2026-11-27",
    measured: true,
  },
  measured: "The three open bellflowers, the two long-stalked buds and the three shorter tips follow the printed cell. The three cups and all five buds reuse their own shared outline.",
  construction: {
    en: "Set three solid bellflower cups at different sizes and turns. Cut the rays and stalk seam in one paper width. Five buds sit on the tapering branches.",
    ja: "墨で描いた桔梗を、大きさと向きを変えて三つ置きます。花の筋と枝のすき間を同じ幅で切り、先細りの枝に蕾を五つ置きます。",
  },
  placementBuild: { module: new URL("./drawn/kikyo-no-chiru-eda.ts", import.meta.url), export: "kikyoNoChiruEdaBuild" },
  build: kikyoNoChiruEdaBuild,
});

export const kikyoEdaMaru = defineCrest({
  id: "kikyo-eda-maru",
  name: { en: "Balloon flower branch round", ja: "桔梗枝丸" },
  reading: "ききょうえだまる",
  romaji: "kikyō eda maru",
  frame: "ring-thin",
  motifs: [{ motif: "bellflower", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["桔梗枝丸"],
  construction: {
    en: "One open flower stands among leaves and curved branches within a thin ring.",
    ja: "細い輪の中で、葉と曲がった枝の間に花が一輪開きます。",
  },
  note: {
    en: "Keep the irregular bends of the branches, and leave a paper gap inside the thin ring. The smaller curves and petals follow the cell.",
    ja: "枝のそれぞれの曲がり方を残し、細い輪の内側を白くあけます。細い曲線と花びらは紋帳に従います。",
  },
  measured: "The printed ring is about 315 pixels across with a narrow band about 9 pixels wide. Use a 5.5-unit band and scale the traced branches to .91 to clear it.",
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "left page, first row, first column from the right: 桔梗枝丸", ja: "左頁、一段目、右から一列目「桔梗枝丸」" }, read: "2026-12-09", vectorised: true },
  build: kikyoEdaMaruBuild,
});

export const chigaiKikyo = defineCrest({
  id: "chigai-kikyo",
  name: { en: "Crossed balloon flowers", ja: "違い桔梗" },
  reading: "ちがいききょう",
  romaji: "chigai kikyō",
  frame: "none",
  motifs: [{ motif: "bellflower", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["ちがひききやう"],
  construction: {
    en: "Two bent flowering stalks cross between the fan of petals and the low curled feet. The front bloom keeps its radiating stamens.",
    ja: "花びらが扇状に開く下で、曲がった茎が交わります。手前の花には放射状のおしべを残します。",
  },
  note: {
    en: "Keep the unequal crossings and the two curved feet. The small spaces beneath the stems remain open.",
    ja: "交差する形と、曲がった二つの足は紋帳のまま残します。茎の下にあきができます。",
  },
  measured: "The frame 41 cell shows two distinct curved feet and a front bloom with a group of radiating stamens. Clean the outline and the cut at the crossing without imposing a mirror.",
  source: { ...SHINSEN_MONCHO, frame: 41, place: { en: "right page, third row, fourth column from the right: ちがひききやう", ja: "右頁、三段目、右から四列目「ちがひききやう」" }, read: "2026-12-09", vectorised: true },
  build: chigaiKikyoBuild,
});

export const mitsuYoseKikyoProfile = defineCrest({
  id: "mitsu-yose-kikyo-profile",
  name: { en: "Three gathered balloon flower backs", ja: "三つ寄せ元見桔梗" },
  reading: "みつよせもとみききょう",
  romaji: "mitsu yose motomi kikyō",
  frame: "none",
  motifs: [{ motif: "bellflower", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッよせもと見ききやう"],
  construction: {
    en: "Three flowers gather round curled calyxes. The pointed petal tips and the seams between the groups turn together.",
    ja: "巻いたがくのまわりに三つの桔梗が寄ります。とがった花びらと、組の境を一緒に回します。",
  },
  note: {
    en: "Read もと見 as a view of the flower from the base. Turn the upper group through exact thirds.",
    ja: "もと見は花の付け根から見た形と読みました。上の一組を120度ずつ回します。",
  },
  measured: "The print shows three gathered profiles with white separations and curved calyx edges. The upper sector establishes the shared profile and is turned at 120° and 240°.",
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "left page, second row, first column from the right: 三ッよせもと見ききやう", ja: "左頁、二段目、右から一列目「三ッよせもと見ききやう」" }, read: "2026-12-09", vectorised: true },
  build: mitsuYoseKikyoProfileBuild,
});

export const hirakisakiKikyo = defineCrest({
  id: "hirakisaki-kikyo",
  name: { en: "Open balloon flower", ja: "開き咲き桔梗" },
  reading: "ひらきさきききょう",
  romaji: "hirakisaki kikyō",
  frame: "none",
  motifs: [{ motif: "bellflower", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["ひらきさきききやう"],
  construction: {
    en: "Five open petals surround a folded middle with a short curved stem. The outer petals are struck from the upright petal.",
    ja: "開いた花びら五枚が、短い曲がった茎のある中心を囲みます。外の花びらは上の一枚をもとに作ります。",
  },
  note: {
    en: "Turn the petal 72° at each place. The folded centre keeps the lean of the printed stem.",
    ja: "花びらを72度ずつ回します。折れた中心には紋帳の茎の傾きを残します。",
  },
  measured: "The frame 40 cell sets the upright petal reach at about 148 pixels from the lower centre, and shows five outer petals. Use a reach of 92 units and a 1.7-unit separation from the folded centre.",
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "left page, second row, second column from the right: ひらきさきききやう", ja: "左頁、二段目、右から二列目「ひらきさきききやう」" }, read: "2026-12-09", measured: true },
  build: hirakisakiKikyoBuild,
});

export const yokomiHanaKikyo = defineCrest({
  id: "yokomi-hana-kikyo",
  name: { en: "Balloon flower seen from the side", ja: "横見花桔梗" },
  reading: "よこみはなききょう",
  romaji: "yokomi hana kikyō",
  frame: "none",
  motifs: [{ motif: "bellflower-side", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["よこ見花ききやう"],
  construction: {
    en: "The side view has wide petals above a calyx and a short bent stem. The fan of stamens stays visible at the upper fold.",
    ja: "横から見た花の広い花びらの下に、がくと短く曲がった茎が続きます。上の折れ目には扇状のおしべが見えます。",
  },
  note: {
    en: "Keep the lean of the stem and the unequal folds of the paired edges. Clear isolated marks on the paper.",
    ja: "茎の傾きと、左右で違う花びらの折れ方を残します。紙の小さな汚れは取り除きました。",
  },
  measured: "The side-facing bloom is about 290 pixels across in frame 40 L r3c1. Keep the calyx, curved foot and white cuts at the stamens at their positions in the cell.",
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "left page, third row, first column from the right: よこ見花ききやう", ja: "左頁、三段目、右から一列目「よこ見花ききやう」" }, read: "2026-12-09", vectorised: true },
  build: yokomiHanaKikyoBuild,
});

export const kakuKobanaKikyo = defineCrest({
  id: "kaku-kobana-kikyo",
  name: { en: "Small balloon flowers in a stepped frame", ja: "角枠に小花桔梗" },
  reading: "かくわくにこばなききょう",
  romaji: "kakuwaku ni kobana kikyō",
  frame: "none",
  motifs: [{ motif: "bellflower", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["小花□ききやう"],
  construction: {
    en: "Two small open flowers face up, side by side, in a stepped rounded frame. Each shows six stamens, white lines with round heads that fan out from one point. Between and below the flowers are a pointed middle petal, a petal on each side of it and two long sepals that sweep out to the sides. Above them stands a crown of petals: a pointed one and a rolled one on the left, a rounded one and pointed ones on the right. Every printed line is left white. The four corners of the frame have pairs of compass arcs.",
    ja: "丸い段のある角枠に、上を向いて開いた小さな花を二輪、左右に並べます。花にはそれぞれ六本のしべがあり、先の丸い白い線が一点から扇の形に広がります。二輪の間と下には、先のとがった中央の花びら、その両わきの花びら、左右に長く伸びるがくを置きます。上には花びらを重ねます。左はとがった花びらと巻いた花びら、右は丸い花びらととがった花びらです。紋帳の線はすべて白く残します。枠の四隅はコンパスの弧を二つずつ使います。",
  },
  note: {
    en: "The working name describes the frame and flowers. The print's caption remains partly unread. The two flowers and the parts below them are exact mirror images. The crown of petals is as printed and differs from left to right.",
    ja: "枠と花を表す仮の名を付けました。紋帳の名には読めない字が残ります。二輪の花とその下の部分は、左右をまったく同じ形にしました。上の花びらは紋帳のとおりで、左右で形が違います。",
  },
  measured: "The print gives a frame about 268 pixels across with paired 14-unit corner arcs at the adopted scale. Its nested limits are set at .95 and .855 of the construction. The flowers are vectorised from a crop whose corner is at (2100, 570) of the full-size frame, at 0.575 units to the pixel, with the crop's pixel (157, 161.5) at the centre: the print's flowers sit about 5 pixels left of the middle of its frame and are centred here. Each part between the printed lines is one shape, 0.8 pixels larger all round, so a printed line stays as a white line about 2 units wide. The sepals and the middle petal are the mean of the print's left side and its right side mirrored. The open flowers, the small part under the stamens and the side petals are set out between them, with the top edge of the two flowers averaged (the print's two differ by up to 8 pixels) and the lower edge of the crown moved to meet it. The stamens fan from a point 8 pixels below the flower, at -53 degrees and five steps of 19.8 degrees, and reach 30 pixels; their lines are 1.65 units wide and their heads 1.6 units in radius. The extra seam in the print's right flower is left out. The crown is as printed.",
  source: { ...SHINSEN_MONCHO, frame: 41, place: { en: "right page, second row, fourth column from the right: 小花□ききやう", ja: "右頁、二段目、右から四列目「小花□ききやう」" }, read: "2026-12-21", vectorised: true },
  build: kakuKobanaKikyoBuild,
});

export const kasaneTachiKikyo = defineCrest({
  id: "kasane-tachi-kikyo",
  name: { en: "Layered standing balloon flowers", ja: "重ね立ち桔梗" },
  reading: "かさねたちききょう",
  romaji: "kasane tachi kikyō",
  frame: "none",
  motifs: [{ motif: "bellflower", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["□しまききやう"],
  construction: {
    en: "Fine white ribs fill the layered petals above two curled feet. The broad lobes at the foot stand apart from the smaller scales above.",
    ja: "曲がった二つの足の上に花びらを重ね、細い白い筋を入れます。足元の幅の広い葉は、上の細かい重なりと分けます。",
  },
  note: {
    en: "The working name describes the tiers and upright arrangement. The left contours and rib groups repeat on the right.",
    ja: "重なりと立った形を表す仮の名を付けました。左の輪郭と筋を右にも写しました。",
  },
  measured: "The flower crown rises about 300 pixels above the paired feet in its own frame 41 cell. Keep the fine printed ribs and mirror the left outline along the upright axis.",
  source: { ...SHINSEN_MONCHO, frame: 41, place: { en: "right page, third row, third column from the right: □しまききやう", ja: "右頁、三段目、右から三列目「□しまききやう」" }, read: "2026-12-09", vectorised: true },
  build: kasaneTachiKikyoBuild,
});

export const tachiHanaKikyo = defineCrest({
  id: "tachi-hana-kikyo",
  name: { en: "Standing balloon flowers", ja: "立ち花桔梗" },
  reading: "たちはなききょう",
  romaji: "tachi hana kikyō",
  frame: "none",
  motifs: [{ motif: "bellflower", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["立花ききやう"],
  construction: {
    en: "Two open flowers flank a crown of layered petals. Their stamens fan outward and the lower lobes curve into two round feet.",
    ja: "重なる花びらの左右に二輪が開きます。おしべは扇状に広がり、下の葉は曲がって丸い足になります。",
  },
  note: {
    en: "Reflect the flowers and their fan-shaped cuts. Keep the thin opening down the upright centre.",
    ja: "花と扇状の切れ込みを左右でそろえます。中心を通る細いあきを残します。",
  },
  measured: "The cell shows two open cups and a layered upright centre. Trace the left cup, its leaf, and the curled foot. Reflect the half, maintaining the layer breaks and the white fans.",
  source: { ...SHINSEN_MONCHO, frame: 41, place: { en: "right page, fourth row, third column from the right: 立花ききやう", ja: "右頁、四段目、右から三列目「立花ききやう」" }, read: "2026-12-09", vectorised: true },
  build: tachiHanaKikyoBuild,
});
