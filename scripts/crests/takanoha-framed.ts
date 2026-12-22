import { SHINSEN_MONCHO } from "./books.ts";
import { kokumochiChigaiTakanohaBuild } from "./drawn/takanoha.ts";
import { fusenTakanohaBuild } from "./drawn/fusen-takanoha.ts";
import { dakiIriTakanohaBuild, geishuTakanohaBuild } from "./drawn/takanoha-spots.ts";
import { defineCrest, fam } from "./util.ts";

const READ = "2026-11-27";

export const geishuTakanoha = defineCrest({
  id: "geishu-takanoha",
  name: { en: "Geishū crossed hawk feathers", ja: "芸州鷹の羽" },
  reading: "げいしゅうたかのは",
  romaji: "geishū taka no ha",
  frame: "ring-thin",
  motifs: [{ motif: "hawk-feather", count: 2, arrangement: "crossed" }],
  families: [fam("Asano", "浅野", "あさの")],
  familySources: [
    { en: "Asano of Hiroshima — Japanese Wikipedia, Asano clan, names the Geishu hawk feathers for the main house",
      ja: "広島の浅野家 — 日本語版ウィキペディア「浅野氏」に本家の紋として芸州鷹の羽が載っています。", url: "https://ja.wikipedia.org/wiki/%E6%B5%85%E9%87%8E%E6%B0%8F" },
  ],
  aliases: ["げいしう鷹", "藝州鷹の羽", "げいしゅうたかのはもん"],
  construction: {
    en: "The ring is about 322 pixels across and its band about 15 pixels thick, set to 9.2 units. The two feathers cross at a right angle, with 5.5- to 22-pixel arcs repeating in the panels between the ruled divisions.",
    ja: "紋帳の輪は直径約322画素、幅約15画素なので、幅を9.2単位にします。二枚の羽を直角に重ね、線で区切った羽弁に半径5.5〜22画素の弧で渦を作ります。",
  },
  measured: "Frame 21 gives the separately measured tips and bases, the shaft and bar positions, the curl diameters and the narrow rim. Coordinates are read about the crossing at (167, 159) in the cell crop and scaled at 0.595 units per pixel.",
  note: { en: "Two feathers cross inside the ring. Curled marks fill the panels between the white divisions.", ja: "輪の中で羽が二枚交差します。白い線で区切った羽弁に渦を入れます。" },
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "right page, third row, first column from the right, げいしう鷹 (likely)", ja: "右頁、三段目、右から一列目、げいしう鷹（と思われる）" }, read: "2026-12-09", measured: true },
  placementBuild: { module: new URL("./drawn/takanoha-spots.ts", import.meta.url), export: "geishuTakanohaBuild" },
  build: geishuTakanohaBuild,
});

export const dakiIriTakanoha = defineCrest({
  id: "daki-iri-takanoha",
  name: { en: "Crossed spotted hawk feathers with folded ends", ja: "抱き入り鷹の羽" },
  reading: "だきいりたかのは",
  romaji: "daki iri taka no ha",
  frame: "none",
  motifs: [{ motif: "hawk-feather", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["抱入たか", "抱き入鷹の羽", "抱入鷹の羽"],
  construction: {
    en: "Frame 21 gives the two profiles and their diagonal shafts, with two curved fold lines at each left end. The spots measure about 12–15 pixels across and use a common 6.3-pixel radius, with the longest reach of 164 pixels fitted inside the 96-unit layout circle.",
    ja: "21コマの図から羽二枚の輪郭と斜めの軸を測り、左の両端に二本ずつ折り返しの弧を置きます。斑の直径は約12〜15画素なので半径6.3画素にそろえ、中心から最長164画素の図柄を半径96単位の円に収めます。",
  },
  measured: "Frame 21 gives the uneven end profiles, two folds, ruled panel boundaries and the separate spot positions. The dividing lines and crossing are cut once.",
  note: { en: "Round spots fill the panels of two crossed feathers. The two folded ends remain visible on the left.", ja: "交差した二枚の羽の区切りに丸い斑を入れます。左には二つの折り返しが見えます。" },
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "right page, first row, second column from the right, 抱入たか", ja: "右頁、一段目、右から二列目、抱入たか" }, read: "2026-12-09", measured: true },
  placementBuild: { module: new URL("./drawn/takanoha-spots.ts", import.meta.url), export: "dakiIriTakanohaBuild" },
  build: dakiIriTakanohaBuild,
});

export const fusenTakanoha = defineCrest({
  id: "fusen-takanoha",
  name: { en: "Floating-line hawk feathers", ja: "浮線鷹の羽" },
  reading: "ふせんたかのは",
  romaji: "fusen taka no ha",
  frame: "none",
  motifs: [{ motif: "hawk-feather", count: 3, arrangement: "stacked" }],
  families: [],
  aliases: ["ふせんたかの羽"],
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "right page, fourth row, second column from the right: ふせんたかの羽", ja: "右頁、四段目、右から二列目「ふせんたかの羽」" }, read: READ, measured: true },
  measured: "Two large curved vanes meet at the top of a round outline. Their inward curls face each other above a short, upright front feather. Repeated sets of diagonal lines and the slender feather shafts remain visible.",
  construction: {
    en: "Strike the curved outer vanes and the two curled tips. Rule paired bars across each vane. Place a shorter feather in front, striking its two rounded ends and ruling its shaft and diagonal stripes.",
    ja: "外側の曲がった羽弁と内側に巻く二つの先を弧で打ちます。各羽弁に二本ずつ斜めの筋を引きます。手前には短い羽を置き、丸い両端を打ち、軸と斜めの筋を引きます。",
  },
  build: fusenTakanohaBuild,
});

export const kokumochiChigaiTakanoha = defineCrest({
  id: "kokumochi-chigai-takanoha",
  name: { en: "Crossed hawk feathers in a solid disc", ja: "石持ち違い鷹の羽" },
  reading: "こくもちちがいたかのは",
  romaji: "kokumochi chigai taka no ha",
  frame: "none",
  motifs: [{ motif: "hawk-feather", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["石持違鷹"],
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "right page, third row, second column from the right: 石持違鷹", ja: "右頁、三段目、右から二列目「石持違鷹」" }, read: "2026-12-06", measured: true },
  measured: "Measured from 石持違鷹 in frame 21 of the 1892 crest book (right page, third row, second column from the right), at the frame's full size. The book prints the crest in outline: a circle with the crossed pair in it. 石持 names a solid disc, so the disc is drawn black, the feathers white, and each of the book's lines inside the feathers as a black line of the package's hair weight, 1.6 on the page. The unit is a hundredth of the disc's radius, 1.49 pixels of the frame. The two shafts cross at the disc's middle, half a right angle from upright, the feather whose tip is at the upper right in front. The numbers are read from that feather. It is 94 to 95 wide with straight sides and round ends: half its width is drawn 47 and each end a half circle of that radius. Its tip stands 97 from the crossing and its quill end 90, and the shaft runs on past the quill end to 97, so tips and shaft ends stand just inside the disc's edge as in the book. The quill end's circle is struck three more times inside the feather, 6.5 apart, as three lines of down that stop a tenth short of the sides. The shaft is two lines 7 apart; in the book it lies 2 to 4 off the feather's middle, and it is drawn on the middle. Each of the two bars is four chevrons with their points on the shaft 10 apart, 22 to 52 from the crossing on either side of it, their arms at half a right angle to the shaft, so upright and level on the page. The book's bars have three or four lines and stand 9 to 11 apart: drawn four and 10. A black line of the same weight parts the feather behind from the one in front.",
  construction: {
    en: "A solid disc with two crossed feathers left white in it, crossed at right angles at the disc's middle, each half a right angle from upright, the one whose tip is at the upper right in front. A feather is two ruled sides and two half circles of its own width, its tip and the end of its shaft just inside the disc's edge. The shaft is two black lines, and two bars of four black chevrons cross the feather, their arms upright and level on the page. The quill end's circle is struck three more times inside the feather, as three black arcs of down.",
    ja: "黒い円の中に、二枚の鷹の羽を白く抜きます。羽は円の真ん中で直角に交差させ、それぞれ垂直から45度傾け、先が右上を向く羽を手前にします。羽は、定規で引いた二本の辺と、羽と同じ幅の半円二つでできます。羽先と羽軸の端は、円のふちのすぐ内側に置きます。羽軸は二本の黒い線で表します。斑は二か所で、それぞれ四本の黒い山形です。山形の腕は、紙面の縦と横に合わせます。根元の円を羽の内側にあと三回描き、その三本の弧を、綿毛として黒い線で入れます。",
  },
  build: kokumochiChigaiTakanohaBuild,
});
