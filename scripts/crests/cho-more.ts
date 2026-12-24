import { SHINSEN_MONCHO } from "./books.ts";
import { genjiChoBuild } from "./drawn/genji-cho.ts";
import { ikedaChoBuild } from "./drawn/ikeda-cho.ts";
import { kawariGenjiChoBuild } from "./drawn/kawari-genji-cho.ts";
import { korinChoBuild } from "./drawn/korin-cho.ts";
import { mitsuKochoBuild } from "./drawn/mitsu-kocho.ts";
import { mitsuYoseChoBuild } from "./drawn/mitsu-yose-cho.ts";
import { mukaiChoBuild } from "./drawn/mukai-cho.ts";
import { takebeChoBuild } from "./drawn/takebe-cho.ts";
import { sayuNoMukaiChoBuild } from "./drawn/sayu-no-mukai-cho.ts";
import { yoroiChoBishiBuild } from "./drawn/yoroi-cho-bishi.ts";
import { defineCrest } from "./util.ts";

export const yoroiChoBishi = defineCrest({
  id: "yoroi-cho-bishi",
  name: { en: "Armour butterfly diamond", ja: "鎧蝶菱" },
  reading: "よろいちょうびし",
  romaji: "yoroi chō bishi",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["よろひてふひし"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: { en: "right page, third row, fourth column from the right: よろひてふひし", ja: "右頁、三段目、右から四列目「よろひてふひし」" },
    read: "2026-12-22",
    measured: true,
  },
  measured: "Measured from the frame at its full size, where the crest is 315 pixels wide and 249 high. The print leans about 2 degrees; here it is upright. Its two wings are not quite alike, so each mark is the mean of the two sides and the halves are exact mirrors. Each wing keeps the print's four two-lobed bites in its edge, three ringed eyes, double jagged line and six short veins. The eyes beside the head are drawn as clear rings, where the print's right one is blotted.",
  construction: {
    en: "One wing fills half a diamond, its edge cut by four two-lobed bites, with three ringed eyes, two jagged white lines and six short veins. Its mirror makes the other half. Two feelers bend inward from the head and meet under a small opening at the top, and the head, two pointed body sections and a narrow collar lie down the middle.",
    ja: "羽一枚で菱の半分を作り、縁に二つ山の切れ込みを四か所入れます。輪の目を三つ、ぎざぎざの白い線を二本、短い筋を六本入れ、左右に写します。頭から伸びる二本の触角は内側へ曲がって上で合わさり、その上に小さな空きを残します。中央には頭と、二つに分かれた先のとがった胴を縦に並べ、その間に細い帯を置きます。",
  },
  build: yoroiChoBishiBuild,
});

export const mukaiCho = defineCrest({
  id: "mukai-cho",
  name: { en: "Facing butterflies", ja: "対い蝶" },
  reading: "むかいちょう",
  romaji: "mukai chō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["むかひてふ", "向かい蝶", "向い蝶"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: { en: "right page, first row, third column from the right: むかひてふ", ja: "右頁、一段目、右から三列目「むかひてふ」" },
    read: "2026-12-22",
    measured: true,
  },
  measured: "Measured from the frame at its full size. The two printed butterflies differ, so one is drawn from the mean of the two and mirrored exactly. Its hindwing, with two rounded tails, follows the right one; the left one's edge is only wavy. Its near wing has four veins, as on the right; the left one has five. The two short marks under each of its four ringed eyes are all of one size, and its three legs are one bent leg set three times.",
  construction: {
    en: "Two swallowtails stand face to face. In each, the tall near wing has three ringed eyes, a double wavy line and four veins, and the narrow far wing shows one eye beside it, toward the middle. The hindwing with its two tails lies behind. One feeler curls inward beside each wing, and below are the head with its rolled tongue and three bent legs. The second butterfly is the exact mirror of the first.",
    ja: "二羽の揚羽蝶を向かい合わせます。それぞれ、背の高い手前の羽に輪の目を三つ、波形の線を二本、筋を四本入れ、その内側に、輪の目が一つある細い奥の羽をのぞかせます。後ろには尾が二つある羽を置きます。二枚の羽のわきで触角を内側へ巻き、下には舌を巻いた頭と、曲がった脚を三本描きます。もう一羽は、これを左右に写したものです。",
  },
  placementBuild: { module: new URL("./drawn/mukai-cho.ts", import.meta.url), export: "mukaiChoBuild" },
  build: mukaiChoBuild,
});

export const kawariGenjiCho = defineCrest({
  id: "kawari-genji-cho",
  name: { en: "Variant Genji butterfly", ja: "変わり源氏蝶" },
  reading: "かわりげんじちょう",
  romaji: "kawari genji chō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["かはり源氏てふ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: { en: "right page, second row, fourth column from the right: かはり源氏てふ", ja: "右頁、二段目、右から四列目「かはり源氏てふ」" },
    read: "2026-12-22",
    measured: true,
  },
  measured: "Measured from the frame at its full size, where the butterfly is 294 pixels wide and 288 high. The print's body leans about 2 degrees; here it is upright, and each mark is the mean of the two sides. Each forewing has five dots, as on the left (the right has four and a speck), and six short strokes, as on the left (the right has five). The two dots in the body are drawn level, where the print sets one a little lower.",
  construction: {
    en: "The butterfly is seen from above with its wings spread. Each forewing sweeps up to a point and carries a white border line, five dots, six short strokes and a small double scroll near the body. Behind it the hindwing is a band with three hanging scales, and three long rounded tails fan out below, each with a white line inside. A crown with two side points, two ringed eyes and two curling feelers finish the head.",
    ja: "羽を広げた蝶を上から見た形です。前の羽は先をとがらせて上へ反らせ、縁の白い線、五つの点、短い筋六本、胴のそばの小さな渦二つを入れます。後ろの羽は帯の形で、下向きの丸い形を三つ下げ、その下に先の丸い長い尾を三本ずつ広げ、内側に白い線を入れます。頭には左右にとがった飾りと、輪の目二つと、先を巻いた触角二本をつけます。",
  },
  placementBuild: { module: new URL("./drawn/kawari-genji-cho.ts", import.meta.url), export: "kawariGenjiChoBuild" },
  build: kawariGenjiChoBuild,
});

export const ikedaCho = defineCrest({
  id: "ikeda-cho",
  name: { en: "Ikeda butterflies", ja: "池田蝶" },
  reading: "いけだちょう",
  romaji: "ikeda chō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["池田てふ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: { en: "right page, first row, first column from the right: 池田てふ", ja: "右頁、一段目、右から一列目「池田てふ」" },
    read: "2026-12-22",
    measured: true,
  },
  measured: "Measured from the frame at its full size. The clearest butterfly, the lower one, gives the unit, with each mark the mean of its two sides, and it is turned by exact thirds round an opening 52 units in radius. The upper two of the print stand 6 to 13 degrees off those thirds. The dots are all solid white, where a few of the print's are rings.",
  construction: {
    en: "Three butterflies sit round one large circle with their heads to the middle, each a third of a turn from the next and touching at the wing tips. Each wing has a scalloped edge, three dots, two veins and a line parting it from the hindwing. Two feelers follow the circle from the eyes and curl inward at their ends.",
    ja: "大きな円のまわりに三羽の蝶を置き、頭を中心へ向けます。三羽は円を三等分した位置にあり、となりの蝶と羽の先がふれ合います。羽の縁は弧をつないだ形で、点を三つ、筋を二本入れ、後ろの羽との間に白い線を残します。目から伸びる二本の触角は円に沿い、先を内側へ巻きます。",
  },
  placementBuild: { module: new URL("./drawn/ikeda-cho.ts", import.meta.url), export: "ikedaChoBuild" },
  build: ikedaChoBuild,
});

export const korinCho = defineCrest({
  id: "korin-cho",
  name: { en: "Kōrin butterfly", ja: "光琳蝶" },
  reading: "こうりんちょう",
  romaji: "kōrin chō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["こうりんてふ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 33,
    place: { en: "left page, second row, fourth column from the right: こうりんてふ", ja: "左頁、二段目、右から四列目「こうりんてふ」" },
    read: "2026-12-22",
    measured: true,
  },
  measured: "Measured from the frame at its full size, with the small wobbles of the outline smoothed. The paired lines inside each forewing, which nearly close on each other in the print, are drawn as two white blades. The three near legs are one leg set three times and the three far legs one claw set three times, so they do not follow each printed leg exactly.",
  construction: {
    en: "The butterfly is seen from the side with its wings raised. The tall near forewing has three ringed eyes and two white blades inside a line that follows its edge. The far forewing stands at the left with one eye and two blades, and the hindwing spreads at the right with a second tail behind it and five short lines. One feeler curls above, the other runs under the far wing. Below are the round head with a rolled tongue, three near legs and three thin far ones.",
    ja: "羽を立てた蝶を横から見た形です。背の高い手前の前の羽には、縁に沿う線の内側に輪の目を三つと白い葉の形を二つ入れます。左には輪の目が一つと葉の形が二つある奥の羽、右には短い線が五本ある後ろの羽を広げ、その後ろにもう一つの尾を見せます。触角は一本を上で巻き、もう一本を奥の羽の下に通します。下には舌を巻いた丸い頭、手前の脚三本、奥の細い脚三本を描きます。",
  },
  placementBuild: { module: new URL("./drawn/korin-cho.ts", import.meta.url), export: "korinChoBuild" },
  build: korinChoBuild,
});

export const mitsuKocho = defineCrest({
  id: "mitsu-kocho",
  name: { en: "Three small butterflies", ja: "三つ小蝶" },
  reading: "みつこちょう",
  romaji: "mitsu kochō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッこてふ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: { en: "right page, fourth row, fourth column from the right: 三ッこてふ", ja: "右頁、四段目、右から四列目「三ッこてふ」" },
    read: "2026-12-22",
    measured: true,
  },
  measured: "Measured from the frame at its full size. The three printed butterflies differ a little, so one is drawn from their mean, with its two sides alike, and turned by exact thirds. The cell's border cuts the lower hindwings, so those follow the upper two. Neighbouring wing tips come close without meeting, as printed.",
  construction: {
    en: "Three small butterflies sit round an open middle with their heads inward, each a third of a turn from the next, their wing tips close but not touching. Each has two plain pointed forewings with straight edges, two short hindwings, a round head with two ringed eyes, and a pointed body with one white line down it. Two feelers curl inward from the eyes.",
    ja: "三羽の小さな蝶を、円を三等分した位置に、頭を中へ向けて置きます。真ん中は広く空け、となり合う羽の先は、ふれる寸前まで近づけます。前の羽は模様のない、先のとがった形で、後ろに短い羽がつきます。丸い頭に輪の目を二つ、先のとがった胴に白い線を一本入れ、目から伸びる二本の触角は先を内側へ巻きます。",
  },
  build: mitsuKochoBuild,
});

export const sayuNoMukaiCho = defineCrest({
  id: "sayu-no-mukai-cho",
  name: { en: "Left and right facing butterflies", ja: "左右の対い蝶" },
  reading: "さゆうのむかいちょう",
  romaji: "sayū no mukai chō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["むかひてふ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: { en: "left page, first row, third column from the right: むかひてふ", ja: "左頁、一段目、右から三列目「むかひてふ」" },
    read: "2026-12-22",
    measured: true,
  },
  measured: "Measured from the frame at its full size. The print's four quarters differ a little, so each mark is their mean, and the two butterflies and their two sides are exact mirrors. Every printed quarter has two ringed eyes with two short arcs each, a double wavy line, four veins in the forewing and four in the hindwing. The book labels this cell むかひてふ, as it does the side-view pair on its right page; the name here adds 左右 (left and right), after 上下 (upper and lower) in the cell below it.",
  construction: {
    en: "Two butterflies seen from above face each other across an open middle, one at the left and one at the right, and their wings make a circle. Each forewing has two ringed eyes with two short arcs below them, a double wavy line and four veins. The hindwing has a scalloped edge and four veins. Two feelers follow the front edges of the wings, and their curled ends meet those of the other butterfly. The book's label reads むかひてふ (facing butterflies); 左右 (left and right) is our addition to tell it from 対い蝶, the other pair of facing butterflies.",
    ja: "上から見た二羽の蝶を左右に置き、広く空けた真ん中をはさんで向かい合わせ、羽で円を作ります。前の羽には、短い弧を二本ずつそえた輪の目を二つ、波形の線を二本、筋を四本入れます。後ろの羽は縁を波形にし、筋を四本入れます。二本の触角は羽の前の縁に沿い、巻いた先が相手の蝶の触角の先と合わさります。紋帳の名前は「むかひてふ」（対い蝶）です。「左右」は、対い蝶と区別するために、こちらで付け足した言葉です。",
  },
  placementBuild: { module: new URL("./drawn/sayu-no-mukai-cho.ts", import.meta.url), export: "sayuNoMukaiChoBuild" },
  build: sayuNoMukaiChoBuild,
});

export const takebeCho = defineCrest({
  id: "takebe-cho",
  name: { en: "Takebe butterflies", ja: "建部蝶" },
  reading: "たけべちょう",
  romaji: "takebe chō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["建部てふ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: { en: "right page, fourth row, first column from the right: 建部てふ", ja: "右頁、四段目、右から一列目「建部てふ」" },
    read: "2026-12-22",
    measured: true,
  },
  measured: "Measured from the frame at its full size. The bodies in the print lean about 3 degrees and its four quarters differ, so each mark is their mean, upright, and the two butterflies and their sides are exact mirrors. Each forewing has two ringed eyes with two short strokes each and five veins; the print's lower right wing has four. Each hindwing has five veins; the print's lower right one has six. The first letter of the label is very cursive and could be taken for 遠; it is read as 建, after the Takebe house (建部), which used a butterfly crest.",
  construction: {
    en: "Two butterflies seen from above meet head to head, one upright and one upside down, and their wings make a diamond. Each forewing has two ringed eyes with two short strokes beside them, a double wavy line and five veins, and each hindwing has five veins. The feelers of the two cross at the left and right of the heads and reach the other's wings.",
    ja: "上から見た二羽の蝶を、頭を向かい合わせて上下に置き、羽で菱の形を作ります。前の羽には、短い線を二本ずつそえた輪の目を二つ、波形の線を二本、筋を五本入れ、後ろの羽にも筋を五本入れます。二羽の触角は頭の左右で交わり、相手の羽までとどきます。",
  },
  placementBuild: { module: new URL("./drawn/takebe-cho.ts", import.meta.url), export: "takebeChoBuild" },
  build: takebeChoBuild,
});

export const genjiCho = defineCrest({
  id: "genji-cho",
  name: { en: "Genji butterfly", ja: "源氏蝶" },
  reading: "げんじちょう",
  romaji: "genji chō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["源氏てふ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: { en: "right page, fourth row, third column from the right: 源氏てふ", ja: "右頁、四段目、右から三列目「源氏てふ」" },
    read: "2026-12-22",
    measured: true,
  },
  measured: "Measured from the frame at its full size. The print's tail leans about 4 degrees to the right and its two sides differ, so each mark is their mean, upright and mirrored. Both printed sides have, in each forewing, one heart, four round spots, two two-lobed bites in the edge, a double wavy line and four double bars. The curl at the top of each middle wing is open to the outside, as on the print's left. In the print the wing's edge line closes the upper bite on both sides; in ours that bite is open.",
  construction: {
    en: "The butterfly is seen from above with its head at the bottom and its tail fanned out at the top. Each forewing has a heart, four round spots, two two-lobed bites in its edge, a double wavy line and four long bars by the body. Behind it are a narrow hindwing, a wing that curls over at its end, and one spreading tail with a scalloped top. The body is two rounded sections with arches inside, and below are the flared head, two ringed eyes and two curling feelers.",
    ja: "頭を下に、尾を上に広げた蝶を、上から見た形です。前の羽には、ハートの形を一つ、丸い点を四つ、縁に二つ山の切れ込みを二か所、波形の線を二本、胴のそばに長い帯を四本入れます。その後ろに、細い羽と、先が巻いた羽と、上の縁が波形の尾を広げます。胴は丸い形を二つ重ね、中に弓形の線を入れます。下には、下が広がった形の頭、輪の目二つ、先を巻いた触角二本を描きます。",
  },
  placementBuild: { module: new URL("./drawn/genji-cho.ts", import.meta.url), export: "genjiChoBuild" },
  build: genjiChoBuild,
});

export const mitsuYoseCho = defineCrest({
  id: "mitsu-yose-cho",
  name: { en: "Three gathered butterflies", ja: "三つ寄せ蝶" },
  reading: "みつよせちょう",
  romaji: "mitsu yose chō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッよせてふ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: { en: "left page, first row, second column from the right: 三ッよせてふ", ja: "左頁、一段目、右から二列目「三ッよせてふ」" },
    read: "2026-12-22",
    measured: true,
  },
  measured: "Measured from the frame at its full size. The three printed butterflies differ, and one's legs are blotted, so one butterfly is drawn from the mean of the three and turned by exact thirds. The legs follow the two clear ones, four bent legs each, slightly shortened to stay clear of the next butterfly's feeler. One lower point of the hindwing, seen on one printed butterfly only, is left out. The first vein of the near wing ends short of the head, where the print runs it nearly to the head.",
  construction: {
    en: "Three swallowtails seen from the side gather with their heads at the middle and their wings outward, each a third of a turn from the next. Each has a near forewing with three ringed eyes, a far forewing with two, and a double wavy line in both. A lobed hindwing with four veins shows a second tail behind it. There are two curling feelers, four bent legs, and a round head with a rolled tongue.",
    ja: "横から見た三羽の揚羽蝶を、頭を真ん中に寄せ、羽を外へ向けて、円を三等分した位置に置きます。手前の前の羽には輪の目を三つ、奥の前の羽には二つ入れ、どちらにも波形の線を二本入れます。筋が四本ある後ろの羽の向こうに、もう一つの尾を見せます。どの蝶にも、先を巻いた触角が二本と曲がった脚が四本あり、丸い頭には巻いた舌がつきます。",
  },
  placementBuild: { module: new URL("./drawn/mitsu-yose-cho.ts", import.meta.url), export: "mitsuYoseChoBuild" },
  build: mitsuYoseChoBuild,
});
