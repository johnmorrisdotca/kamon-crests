import { SHINSEN_MONCHO } from "./books.ts";
import { hanaUsagiBuild } from "./traced/hana-usagi.ts";
import { defineCrest } from "./util.ts";

export const hanaUsagi = defineCrest({
  id: "hana-usagi",
  name: { en: "Hana-usagi rabbits", ja: "花兎" },
  reading: "はなうさぎ",
  romaji: "hana usagi",
  frame: "none",
  motifs: [{ motif: "rabbit", count: 2, arrangement: "stacked" }, { motif: "wave", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["花うさぎ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 25,
    place: { en: "left page, fourth row, first column from the right: 花うさぎ", ja: "左頁、四段目、右から一列目「花うさぎ」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "The arch is about 260 pixels wide and 305 high in the cell. It leans slightly in the print and is made even about its middle line. The rabbits and the waves are drawn where they are printed, with the wiggles smoothed. The printed lines become white cuts 2 units wide. The narrow second lines under the wave tips are drawn a little thicker than printed, and some very short ticks are left out.",
  construction: {
    en: "Curling waves rise on both sides and meet overhead inside an arch. At its foot one rabbit faces forward on the water, and a second sits behind it at the left with its back turned and its ears up.",
    ja: "波が左右から立ち上がり、上で巻き合ってアーチ形になります。アーチの下では、正面を向いた兎が水の上にいて、その左後ろに、背を向けて耳を立てた兎がいます。",
  },
  build: hanaUsagiBuild,
});
