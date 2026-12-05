import { mokkoNiUmeBachiBuild, uriNiChigaiTakanohaBuild } from "./drawn/mokko-variants.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const mokkoNiUmeBachi = defineCrest({
  id: "mokko-ni-ume-bachi",
  name: { en: "Plum bowl in a lobed frame", ja: "木瓜に梅鉢" },
  reading: "もっこうにうめばち",
  romaji: "mokkō ni umebachi",
  frame: "mokko",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["瓜に梅鉢", "瓜ニ梅ばち"],
  source: cell(28, "right page, row 2, second column from the right: 瓜ニ梅ばち", "右頁、二段目、右から二列目「瓜ニ梅ばち」"),
  measured: "Five circular petals sit around a small round heart with short filaments. The petals are about 60 pixels across, and their centres stand about 56 pixels out. Five broad lobes with curved shoulders surround them, and a band curls at both tips inside each lobe. The top lobe is centred above a round petal.",
  construction: {
    en: "Place five round petals around a small central disc. Short filaments stand in the gaps around the heart. Each petal has a rounded lobe and a hooked band beyond it, and the five outer pieces stand one fifth of a turn apart.",
    ja: "小さな円を囲んで丸い花びらを五枚置き、中心との間に短いしべを入れます。各花びらの外側に丸い裂片と両端を巻いた帯を置き、外の五組を5分の1回転ずつ離します。",
  },
  build: mokkoNiUmeBachiBuild,
});

export const uriNiChigaiTakanoha = defineCrest({
  id: "uri-ni-chigai-takanoha",
  name: { en: "Crossed hawk feathers in a melon", ja: "瓜に違い鷹の羽" },
  reading: "うりにちがいたかのは",
  romaji: "uri ni chigai takanoha",
  frame: "mokko",
  motifs: [{ motif: "hawk-feather", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["瓜ニ違鷹"],
  source: { ...cell(28, "right page, row 1, second column from the right: 瓜ニ違鷹", "右頁、一段目、右から二列目「瓜ニ違鷹」"), read: "2026-12-06" },
  measured: "The feathers are measured from 違鷹 in frame 21 of the 1892 crest book (right page, fourth row, first column from the right), and their size and place from this crest's own cell, 瓜ニ違鷹 in frame 28 (right page, first row, second column from the right). In that cell the pair is about 240 pixels of the frame from shaft end to shaft end, too small to read a feather's lines from: what can be read there, a feather about 97 wide in hundredths of half its length, two bars of about three chevrons at half a right angle and a quill end of three lines, agrees with 違鷹 (93 to 95 wide, two bars of three chevrons, a quill end of three lines), so the pair is drawn with 違鷹's numbers, which are given in full in that crest's note. From this cell: the shafts cross at the middle of the frame, half a right angle from upright, the feather whose tip is at the upper right in front, and the shaft ends stand 0.51 of the frame's outer radius from the middle, drawn 49 on the 96-radius layout. At that size the feathers' white lines are 0.82 wide on the page. The five lobes and their hooked bands follow the same arrangement as the plum bowl in the cell below.",
  construction: {
    en: "Set five lobes and their hooked bands around the centre. Inside them cross two feathers at right angles at their middles, each half a right angle from upright, the one whose tip is at the upper right in front. A feather is two ruled sides and two half circles of its own width. Its shaft is two white lines, and comes out past the quill end as a short bar. Two bars of three white chevrons cross it, their arms upright and level on the page, and two white arcs of down follow the quill end inside it.",
    ja: "中心のまわりに丸い裂片を五つ置き、内側に両端が巻いた帯を添えます。その中に、二枚の鷹の羽を真ん中で直角に交差させ、それぞれ垂直から45度傾け、先が右上を向く羽を手前にします。羽は、定規で引いた二本の辺と、羽と同じ幅の半円二つでできます。羽軸は二本の白線で表し、根元の外へ短い棒となって出ます。斑は二か所で、それぞれ三本の白い山形です。山形の腕は、紙面の縦と横に合わせます。根元の内側に、根元の円に沿った白い弧を二本、綿毛として抜きます。",
  },
  build: uriNiChigaiTakanohaBuild,
});
