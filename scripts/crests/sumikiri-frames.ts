// Motifs the 1892 crest book draws, set in the package's cut-corner square (rule 18). The book has no cell for any of them: its
// cut-corner squares hold only two sake flasks, three bars and the character three. Each is a variant built from two book cells.
import { R } from "../construct/geo.ts";
import { chigaiYa } from "./arms.ts";
import { nadeshiko } from "./dianthus.ts";
import { katabami, kenKatabami } from "./flowers.ts";
import { agariFuji } from "./fuji.ts";
import { mitsuBoshi } from "./geometric.ts";
import { dakiGashiwa } from "./great-leaves.ts";
import { kenHanabishi } from "./karahana.ts";
import { gosanNoKiri } from "./kiri.ts";
import { dakiMyoga, omodaka, tachiAoi, tsuta } from "./leaves.ts";
import { mokko } from "./mokko.ts";
import { agehacho, sagariFuji, sasaRindo, tachibana } from "./natural.ts";
import { chigaiTakanoha, hinomaruOgi } from "./objects.ts";
import { dakiOmodaka } from "./omodaka.ts";
import { inSumikiriKaku } from "./plain-forms.ts";
import { hanabishi } from "./shapes.ts";
import { suhama } from "./tier1.ts";
import { hidariMitsuTomoe } from "./tomoe.ts";
import type { CrestDef } from "./types.ts";
import { defineCrest } from "./util.ts";

/** A book cell's place with its closing note on how it was measured left off, so that it reads inside a sentence. */
const placeOf = (motif: CrestDef): { en: string; ja: string } => {
  const place = motif.source?.place as { en: string; ja: string };

  return { en: place.en.replace(/ \((?:[^()]*; )?measured[^()]*\)$/, ""), ja: place.ja.replace(/（[^（）]*寸法を測り[^（）]*）$/, "").replace(/（([^（）]*)）/g, "、$1") };
};

/**
 * The motif of a crest from the book in the package's 隅切り角. `reach` is how far the motif reaches in its own crest across the upright
 * and level lines and across the lines at half a right angle, where it is less than the layout circle's 96.
 */
const framed = (motif: CrestDef, more: { aliases?: string[]; reach?: [side: number, slant: number] } = {}): CrestDef => {
  const place = placeOf(motif);
  const frame = motif.source?.frame as number;
  const lower = motif.name.en[0].toLowerCase() + motif.name.en.slice(1);

  return defineCrest({
    id: `sumikiri-kaku-ni-${motif.id}`,
    variantSource: {
      en: `No cell of its own in the 1892 crest book: the book's cut-corner squares hold only two sake flasks (frame 10), three bars (frame 43) and the character three (frame 19). The motif is the package's ${motif.name.ja} ${motif.id} (frame ${frame}, ${place.en}), unchanged but for its size. The frame is the package's 隅切り角 sumikiri-kaku (frame 45, left page, third row, fourth column from the right: 角切), and the motif is as large as it can be with the package's white, 3.5, inside the frame's inner outline (rule 18).`,
      ja: `1892年の紋帳に、この紋そのものの図はありません。紋帳で隅切り角に入っている紋は、二つ瓶子（10コマ）、三つ引（43コマ）、三の字（19コマ）だけです。図柄は、このパッケージの「${motif.name.ja}」（紋帳の${frame}コマ、${place.ja}）で、大きさだけを変えています。枠は、このパッケージの「隅切り角」（紋帳の45コマ、左頁、三段目、右から四列目「角切」）です。図柄は、枠の内側の輪郭とのあいだに、このパッケージの白（3.5）を残して、できるだけ大きくしています（ルール18）。`,
    },
    name: { en: `${motif.name.en} in a cut-corner square`, ja: `隅切り角に${motif.name.ja}` },
    reading: `すみきりかくに${motif.reading}`,
    romaji: `sumikiri kaku ni ${motif.romaji.replace(/-/g, " ")}`,
    frame: "none",
    motifs: [...motif.motifs, { motif: "cut-corner-square", count: 1, arrangement: "single" }],
    families: [],
    aliases: [`隅切角に${motif.name.ja}`, `角切に${motif.name.ja}`, `${lower} in an octagon`, ...(more.aliases ?? [])],
    construction: {
      en: `The ${lower} scaled to fit a cut-corner square frame about a seventh of its width thick, a narrow gap inside it.`,
      ja: `${motif.name.ja}を縮めて、隅切り角の枠の中に、狭いすき間を残して収めます。枠の太さは幅の約7分の1です。`,
    },
    source: motif.source,
    build(c) {
      inSumikiriKaku(c, ...(more.reach ?? [R, R]));
      motif.build(c);
    },
  });
};

export const sumikiriKakuNiHidariMitsuTomoe = framed(hidariMitsuTomoe, { aliases: ["隅切り角に三つ巴"] });
export const sumikiriKakuNiAgariFuji = framed(agariFuji, { aliases: ["隅切り角に上り藤"], reach: [91.2, 90.1] });
export const sumikiriKakuNiSagariFuji = framed(sagariFuji, { aliases: ["隅切り角に下り藤"], reach: [91.2, 90.4] });
export const sumikiriKakuNiDakiGashiwa = framed(dakiGashiwa, { reach: [91.8, 90.6] });
export const sumikiriKakuNiTachibana = framed(tachibana, { reach: [93, 92.6] });
export const sumikiriKakuNiKatabami = framed(katabami, { reach: [86.1, 85.5] });
export const sumikiriKakuNiChigaiYa = framed(chigaiYa, { reach: [82.7, 94.8] });
export const sumikiriKakuNiMokko = framed(mokko, { reach: [96, 80.6] });
export const sumikiriKakuNiHanabishi = framed(hanabishi, { reach: [96, 73.3] });
export const sumikiriKakuNiKenHanabishi = framed(kenHanabishi, { reach: [96, 76.7] });
export const sumikiriKakuNiMitsuBoshi = framed(mitsuBoshi, { reach: [96, 94.3] });
export const sumikiriKakuNiChigaiTakanoha = framed(chigaiTakanoha, { reach: [77.1, 96] });
export const sumikiriKakuNiKenKatabami = framed(kenKatabami, { reach: [96, 92.8] });
export const sumikiriKakuNiAgehacho = framed(agehacho, { reach: [88.8, 95.6] });
export const sumikiriKakuNiTachiAoi = framed(tachiAoi, { reach: [90, 93.2] });
export const sumikiriKakuNiSasaRindo = framed(sasaRindo, { reach: [96, 90] });
export const sumikiriKakuNiGosanNoKiri = framed(gosanNoKiri, { reach: [81, 81.9] });
export const sumikiriKakuNiTsuta = framed(tsuta, { reach: [96, 93.5] });
export const sumikiriKakuNiDakiMyoga = framed(dakiMyoga);
export const sumikiriKakuNiDakiOmodaka = framed(dakiOmodaka, { reach: [94, 94.1] });
export const sumikiriKakuNiOmodaka = framed(omodaka, { reach: [94, 95.4] });
export const sumikiriKakuNiHinomaruOgi = framed(hinomaruOgi, { reach: [96, 74.9] });
export const sumikiriKakuNiNadeshiko = framed(nadeshiko, { reach: [94.8, 94.7] });
export const sumikiriKakuNiSuhama = framed(suhama, { aliases: ["隅切り角に洲浜"], reach: [95.9, 91.6] });
