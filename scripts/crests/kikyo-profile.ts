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

export const maruNiHitotsuGyoyo = defineCrest({
  id: "maru-ni-hitotsu-gyoyo",
  name: { en: "One harness leaf in a circle", ja: "丸に一つ杏葉" },
  reading: "まるにひとつぎょうよう",
  romaji: "maru ni hitotsu gyōyō",
  frame: "ring-medium",
  motifs: [{ motif: "harness-leaf", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸ニ一ツきやうよう"],
  construction: {
    en: "A single harness leaf stands inside a ring. Two front parts rise from a foot that turns to the left, with the flower's stamens between them. Behind them are five pointed parts, two on the left and three on the right, and at the top a curl on a stalk.",
    ja: "輪の中に、杏葉を一つ立てます。左へ曲がった足から手前の二枚が広がり、その間に雄しべを置きます。奥には先のとがった部分が左に二つ、右に三つ重なり、いちばん上に、茎の先の巻きがあります。",
  },
  measured: "Frame 41 of the 1892 book, read from the middle of the cell's ring. Each printed line is an arc through three points of it: the outline as the edge of the ink, the lines inside it as white of the thread weight. The six stamens beside the middle line are ruled. The package's ring and white (rule 6) hold the leaf, which reaches 75.5 from the centre, so its foot clears the ring where the cell's foot touches it.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 41,
    place: { en: "right page, first row, fourth column from the right: 丸ニ一ツきやうよう", ja: "右頁、一段目、右から四列目「丸ニ一ツきやうよう」" },
    read: "2026-11-26",
    measured: true,
  },
  build: maruNiHitotsuKikyoBuild,
});

export const kikyoNoHanaZuru = defineCrest({
  id: "kikyo-no-hana-zuru",
  name: { en: "Balloon-flower blossom crane", ja: "桔梗の花鶴" },
  reading: "ききょうのはなづる",
  romaji: "kikyō no hana zuru",
  frame: "none",
  motifs: [{ motif: "bellflower", count: 3, arrangement: "single" }],
  families: [],
  aliases: ["桔梗のはな津る"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 40,
    place: {
      en: "left page, second row, third column from the right: 桔梗のはな津る",
      ja: "左頁、二段目、右から三列目「桔梗のはな津る」",
    },
    read: "2026-11-27",
    measured: true,
  },
  measured: "The three open bellflowers, the two long-stalked buds and the three shorter tips follow the printed cell. The three cups and all five buds reuse their own shared outline.",
  construction: {
    en: "The label calls this a crane made of balloon flowers. Set three solid bellflower cups at different sizes and turns. Cut the rays and stalk seam in one paper width. Five buds sit on the tapering branches.",
    ja: "桔梗の花で鶴をかたどった紋です。墨で描いた桔梗を、大きさと向きを変えて三つ置きます。花の筋と枝のすき間を同じ幅で切り、先細りの枝に蕾を五つ置きます。",
  },
  placementBuild: { module: new URL("./drawn/kikyo-no-chiru-eda.ts", import.meta.url), export: "kikyoNoChiruEdaBuild" },
  note: {
    en: "The book writes つる in kana, which can be a crane or a vine. As the flowers and buds are set out like a flying crane, we took it as 鶴 (crane).",
    ja: "紋帳の「つる」はかな書きで、鶴とも蔓とも読めます。花とつぼみが飛ぶ鶴のように並ぶので、「鶴」と考えました。",
  },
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

export const chigaiGyoyo = defineCrest({
  id: "chigai-gyoyo",
  name: { en: "Crossed harness leaves", ja: "違い杏葉" },
  reading: "ちがいぎょうよう",
  romaji: "chigai gyōyō",
  frame: "none",
  motifs: [{ motif: "harness-leaf", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["ちがひきやうよう"],
  construction: {
    en: "Two bent harness leaves cross above the low curled feet. The front one keeps its radiating stamens.",
    ja: "曲がった二枚の杏葉が、低い巻いた足の上で交わります。手前の葉には放射状のしべを残します。",
  },
  note: {
    en: "Keep the unequal crossings and the two curved feet. The small spaces beneath the stems remain open.",
    ja: "交差する形と、曲がった二つの足は紋帳のまま残します。茎の下にあきができます。",
  },
  measured: "The frame 41 cell shows two distinct curved feet and a front flower with a group of radiating stamens. Clean the outline and the cut at the crossing without imposing a mirror.",
  source: { ...SHINSEN_MONCHO, frame: 41, place: { en: "right page, third row, fourth column from the right: ちがひきやうよう", ja: "右頁、三段目、右から四列目「ちがひきやうよう」" }, read: "2026-12-09", vectorised: true },
  build: chigaiKikyoBuild,
});

export const mitsuYoseYokomiKikyo = defineCrest({
  id: "mitsu-yose-yokomi-kikyo",
  name: { en: "Three gathered bellflowers seen from the side", ja: "三つ寄せ横見桔梗" },
  reading: "みつよせよこみききょう",
  romaji: "mitsuyose yokomi kikyō",
  frame: "none",
  motifs: [{ motif: "bellflower-side", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツよせよこ見きゝやう"],
  construction: {
    en: "Three flowers gather round curled calyxes. The pointed petal tips and the seams between the groups turn together.",
    ja: "巻いたがくのまわりに三つの桔梗が寄ります。とがった花びらと、組の境を一緒に回します。",
  },
  note: {
    en: "Turn the upper group through exact thirds.",
    ja: "上の一組を120度ずつ回します。",
  },
  measured: "The print shows three gathered profiles with white separations and curved calyx edges. The upper sector establishes the shared profile and is turned at 120° and 240°.",
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "left page, second row, first column from the right: 三ツよせよこ見きゝやう", ja: "左頁、二段目、右から一列目「三ツよせよこ見きゝやう」" }, read: "2026-12-09", vectorised: true },
  build: mitsuYoseKikyoProfileBuild,
});

export const hinataUraKikyo = defineCrest({
  id: "hinata-ura-kikyo",
  name: { en: "Balloon flower from behind, solid form", ja: "日向裏桔梗" },
  reading: "ひなたうらききょう",
  romaji: "hinata ura kikyō",
  frame: "none",
  motifs: [{ motif: "bellflower", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["ひなたうらきゝやう"],
  construction: {
    en: "Seen from behind, five open petals surround a folded middle with a short curved stem. The outer petals are struck from the upright petal.",
    ja: "裏から見た花です。開いた花びら五枚が、短い曲がった茎のある中心を囲みます。外の花びらは上の一枚をもとに作ります。",
  },
  note: {
    en: "Turn the petal 72° at each place. The folded centre keeps the lean of the printed stem.",
    ja: "花びらを72度ずつ回します。折れた中心には紋帳の茎の傾きを残します。",
  },
  measured: "The frame 40 cell sets the upright petal reach at about 148 pixels from the lower centre, and shows five outer petals. Use a reach of 92 units and a 1.7-unit separation from the folded centre.",
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "left page, second row, second column from the right: ひなたうらきゝやう", ja: "左頁、二段目、右から二列目「ひなたうらきゝやう」" }, read: "2026-12-09", measured: true },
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

export const konabeGyoyo = defineCrest({
  id: "konabe-gyoyo",
  name: { en: "Konabe harness leaf", ja: "小鍋杏葉" },
  reading: "こなべぎょうよう",
  romaji: "konabe gyōyō",
  frame: "none",
  motifs: [{ motif: "harness-leaf", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["小なべきやうよう"],
  construction: {
    en: "A harness leaf with a stepped rounded rim holds two small open flowers, side by side and facing up. Each shows six stamens, white lines with round heads that fan out from one point. Between and below the flowers are a pointed middle petal, a petal on each side of it and two long sepals that sweep out to the sides. Above them stands a crown of petals: a pointed one and a rolled one on the left, a rounded one and pointed ones on the right. Every printed line is left white. The four corners of the frame have pairs of compass arcs.",
    ja: "丸い段のある縁の杏葉の中に、上を向いて開いた小さな花を二輪、左右に並べます。花にはそれぞれ六本のしべがあり、先の丸い白い線が一点から扇の形に広がります。二輪の間と下には、先のとがった中央の花びら、その両わきの花びら、左右に長く伸びるがくを置きます。上には花びらを重ねます。左はとがった花びらと巻いた花びら、右は丸い花びらととがった花びらです。紋帳の線はすべて白く残します。枠の四隅は、それぞれコンパスの弧二つで描きます。",
  },
  note: {
    en: "The label calls this a Konabe harness leaf, a name we have found nowhere else. The two flowers and the parts below them are exact mirror images. The crown of petals is as printed and differs from left to right.",
    ja: "紋帳の名は小鍋杏葉です。この名前は、ほかの資料では見つかっていません。二輪の花とその下の部分は、左右をまったく同じ形にしました。上の花びらは紋帳のとおりで、左右で形が違います。",
  },
  measured: "The print gives a frame about 268 pixels across with paired 14-unit corner arcs at the adopted scale. Its nested limits are set at .95 and .855 of the construction. The flowers are vectorised from a crop whose corner is at (2100, 570) of the full-size frame, at 0.575 units to the pixel, with the crop's pixel (157, 161.5) at the centre: the print's flowers sit about 5 pixels left of the middle of its frame and are centred here. Each part between the printed lines is one shape, 0.8 pixels larger all round, so a printed line stays as a white line about 2 units wide. The sepals and the middle petal are the mean of the print's left side and its right side mirrored. The open flowers, the small part under the stamens and the side petals are set out between them, with the top edge of the two flowers averaged (the print's two differ by up to 8 pixels) and the lower edge of the crown moved to meet it. The stamens fan from a point 8 pixels below the flower, at -53 degrees and five steps of 19.8 degrees, and reach 30 pixels; their lines are 1.65 units wide and their heads 1.6 units in radius. The extra seam in the print's right flower is left out. The crown is as printed.",
  source: { ...SHINSEN_MONCHO, frame: 41, place: { en: "right page, second row, fourth column from the right: 小なべきやうよう", ja: "右頁、二段目、右から四列目「小なべきやうよう」" }, read: "2026-12-21", vectorised: true },
  build: kakuKobanaKikyoBuild,
});

export const nabeshimaGyoyo = defineCrest({
  id: "nabeshima-gyoyo",
  name: { en: "Nabeshima harness leaf", ja: "鍋島杏葉" },
  reading: "なべしまぎょうよう",
  romaji: "nabeshima gyōyō",
  frame: "none",
  motifs: [{ motif: "harness-leaf", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["鍋しまきやうよう"],
  construction: {
    en: "Fine white ribs fill the layered leaves above two curled feet. The broad lobes at the foot stand apart from the smaller scales above.",
    ja: "曲がった二つの足の上に杏葉を重ね、細い白い筋を入れます。足元の幅の広い部分は、上の細かい重なりと分けます。",
  },
  measured: "The crown of leaves rises about 300 pixels above the paired feet in its own frame 41 cell. Keep the fine printed ribs and mirror the left outline along the upright axis.",
  source: { ...SHINSEN_MONCHO, frame: 41, place: { en: "right page, third row, third column from the right: 鍋しまきやうよう", ja: "右頁、三段目、右から三列目「鍋しまきやうよう」" }, read: "2026-12-09", vectorised: true },
  build: kasaneTachiKikyoBuild,
});

export const hanaGyoyo = defineCrest({
  id: "hana-gyoyo",
  name: { en: "Flowering harness leaf", ja: "花杏葉" },
  reading: "はなぎょうよう",
  romaji: "hana gyōyō",
  frame: "none",
  motifs: [{ motif: "harness-leaf", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["はなきやうよう"],
  construction: {
    en: "Two flowers flank a crown of layered harness leaves. Their stamens fan outward and the lower lobes curve into two round feet.",
    ja: "重なる杏葉の左右に花が二輪開きます。雄しべは扇状に広がり、下の部分は曲がって丸い足になります。",
  },
  note: {
    en: "Reflect the leaves and their fan-shaped cuts. Keep the thin opening down the upright centre.",
    ja: "葉と扇状の切れ込みを左右でそろえます。中心を通る細いあきを残します。",
  },
  measured: "The cell shows two open flowers and a layered upright centre. Trace the left flower, its leaf, and the curled foot. Reflect the half, maintaining the layer breaks and the white fans.",
  source: { ...SHINSEN_MONCHO, frame: 41, place: { en: "right page, fourth row, third column from the right: はなきやうよう", ja: "右頁、四段目、右から三列目「はなきやうよう」" }, read: "2026-12-09", vectorised: true },
  build: tachiHanaKikyoBuild,
});
