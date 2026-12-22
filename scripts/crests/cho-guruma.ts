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
  measured: "The top wing of the cell in frame 34 gives the outline: a tip 92 from the centre, three scallops on the outer edge, three eyes with two ripples beside each, a wavy band 6 wide and a fan of five ribs. The curl beside each wing is about 27 across. The six wings of the print differ by a few units and are drawn as one wing turned by exact sixths. The printed hub is an open ring and is drawn solid, like the wings.",
  construction: {
    en: "Draw one wing with compass arcs: three scallops outside, three eyes with ripples, a wavy band and a fan of ruled ribs. A curled feeler lies behind the next wing. Turn the wing six times around the round hub.",
    ja: "コンパスの弧で羽を一枚描きます。外側に三つの山を作り、目を三つとその下の短い弧を入れ、波形の帯と直線の筋を置きます。巻いた触角はとなりの羽の下に入ります。丸い中心のまわりに六枚並べます。",
  },
  build: choGurumaBuild,
});
