import { SHINSEN_MONCHO } from "./books.ts";
import { choGurumaBuild } from "./drawn/cho-guruma.ts";
import { defineCrest } from "./util.ts";

export const choGuruma = defineCrest({
  id: "cho-guruma",
  name: { en: "Butterfly wheel", ja: "蝶車" },
  reading: "ちょうぐるま",
  romaji: "chō guruma",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["てふぐるま"],
  source: { ...SHINSEN_MONCHO, frame: 34, place: { en: "left page, third row, second column from the right: てふぐるま", ja: "左頁、三段目、右から二列目「てふぐるま」" }, read: "2026-12-22", measured: true },
  measured: "The top wing of the cell in frame 34 gives the outline: a tip 92 from the centre, three scallops on the outer edge, three eyes with two ripples beside each, a wavy band 6 wide and a fan of five ribs. The hub of the cell is open paper about 21.5 across inside an ink rim about 2 wide that the wing roots run into; it is drawn 21 across with a rim 2.1 wide. Counted from the top wing, the six printed wings sit on average 3 degrees anticlockwise of exact sixths and differ from one another by up to 8 degrees and 6 units, so one wing is turned by exact sixths and the whole wheel is set 3 degrees anticlockwise. The curl beside each wing is about 27 across in the cell. Chosen, not measured: the ribs are ruled straight at every 10 degrees where the print's bend a little, the curl is one circle of radius 13.5 with a round hollow of radius 9 and a tongue where the print's inner hooks are rounder, and the white lines are the package's 1.15.",
  construction: {
    en: "Draw one wing with compass arcs: three scallops outside, three eyes with ripples, a wavy band and a fan of ruled ribs. A curled feeler lies behind the next wing. Turn the wing by sixths to make six wings in total, their roots joined by an ink rim around the open centre.",
    ja: "コンパスの弧で羽を一枚描きます。外側に三つの山を作り、目を三つとその下の短い弧を入れ、波形の帯を置き、定規で引いた筋を扇のように並べます。巻いた触角はとなりの羽の下に入ります。同じ羽を六分の一ずつ回して全部で六枚にし、羽の根もとを、中をあけた細い輪でつなぎます。",
  },
  build: choGurumaBuild,
});
