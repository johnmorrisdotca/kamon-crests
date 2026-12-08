// Mistletoe, measured from the labelled cell in the 1892 crest book.
import { SHINSEN_MONCHO } from "./books.ts";
import { hoyaBuild } from "./drawn/hoya.ts";
import { defineCrest } from "./util.ts";

export const hoya = defineCrest({
  id: "hoya",
  name: { en: "Mistletoe", ja: "寄生木" },
  reading: "ほや",
  romaji: "hoya",
  frame: "none",
  motifs: [{ motif: "mistletoe", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ほや"],
  construction: {
    en: "A round rosette of two rows of eight petals about an open middle, one petal of each row upright. Each inner petal ends in one bulging arc and has three radial veins left white. Each outer petal starts a line's width outside that arc, has seven radial veins left white, and ends in six shallow scallops, so the rim is wavy. The outer petals' sides are arcs that bow into the petal: neighbours meet at the rim and part towards the middle, and the narrow wedge between them is white paper, cut away.",
    ja: "開いた中心のまわりに、花びらを八枚ずつ二段に並べた丸い形です。どちらの段も一枚を真上に向けます。内側の花びらは先を一本のふくらんだ弧で閉じ、白い筋を三本、放射状に残します。外側の花びらはその弧の線一本ぶん外から始まり、白い筋を七本残し、先を浅い弧六つで閉じて、縁を波形にします。外側の花びらの両側は内へ反る弧で、となりどうしは縁で出会い、中心へ向かって離れます。その間の細いくさび形は、白く抜きます。",
  },
  measured: "Frame 10, in hundredths of a reach of about 152 pixels: the open middle is about 14 out, the inner row ends about 42 to 46 out and the wavy rim stands about 94 to 97 out. Traced on circles from 88 down to 48 out, the outer row's petals meet at the rim about 23, 67, 107, 158, 207, 260, 295 and 340 degrees round from the top, about an eighth of a turn apart, so eight petals are drawn; a ninth line at about 232 degrees is taken for a slip of the hand. At five of the eight meetings two lines part towards the middle by 11 to 20 degrees, and at three there is one line; here every meeting has two sides that part by 9 degrees (one equal value for the eight, as the cell's differ from meeting to meeting), and the wedge between them is white paper. The cell's six or seven veins a petal are seven here and three in the inner row. The cell's veins and the line between the rows are white lines here, as in the rest of the package, and the middle, which the cell leaves without a line round it, stays open.",
  source: { ...SHINSEN_MONCHO, frame: 10, place: { en: "right page, third row, fourth column from the right: ほや", ja: "右頁、三段目、右から四列目「ほや」" }, read: "2026-11-29", measured: true },
  build: hoyaBuild,
});
