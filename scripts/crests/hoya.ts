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
    en: "A round rosette of two rows of nine petals about an open middle, one petal of each row upright. Each inner petal ends in one bulging arc and has three radial veins left white. Each outer petal starts a line's width outside that arc, has five radial veins left white, and ends in six shallow scallops, so the rim is frilled. A narrow paper line parts each petal from the next.",
    ja: "開いた中心のまわりに、花びらを九枚ずつ二段に並べた丸い形です。どちらの段も一枚を真上に向けます。内側の花びらは先を一本のふくらんだ弧で閉じ、白い筋を三本、放射状に残します。外側の花びらはその弧の線一本ぶん外から始まり、白い筋を五本残し、先を浅い弧六つで閉じて、縁を波形にします。となりの花びらとの間に細い白い線を残します。",
  },
  measured: "Frame 10, in hundredths of a reach of about 152 pixels: the open middle is about 14 out, the inner row ends about 42 to 46 out and the wavy rim stands about 94 to 97 out. The cell's outer row has nine petals drawn by hand: five on the right about 45 degrees wide and four on the left about 26 to 36 degrees wide, their edges a little off the radius. Here the nine are alike, 40 degrees each, with radial edges, and the inner row follows them. The cell's six or seven veins a petal are five here and three in the inner row. The cell's outlines are white gaps here.",
  source: { ...SHINSEN_MONCHO, frame: 10, place: { en: "right page, third row, fourth column from the right: ほや", ja: "右頁、三段目、右から四列目「ほや」" }, read: "2026-11-29", measured: true },
  build: hoyaBuild,
});
