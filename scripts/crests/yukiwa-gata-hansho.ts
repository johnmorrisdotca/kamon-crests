import { yukiwaGataHanshoBuild } from "./drawn/yukiwa-gata-hansho.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const yukiwaGataHansho = defineCrest({
  id: "yukiwa-gata-hansho",
  name: { en: "Small bell with a snow-ring rim", ja: "雪輪形半鐘" },
  reading: "ゆきわがたはんしょう",
  romaji: "yukiwa-gata hanshō",
  frame: "none",
  motifs: [{ motif: "fire-bell", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["雪わがたはん"],
  note: {
    en: "The book gives only the name 雪わがたはん, and does not show what word はん is. As the drawing is a bell, we took it as short for 半鐘 (hanshō, a small hanging bell).",
    ja: "紋帳に書かれた名前は「雪わがたはん」だけで、「はん」がどんな言葉かは分かりません。図が鐘の形なので、半鐘（はんしょう、小さなつり鐘）の略と考えました。",
  },
  source: { ...cell(8, "right page, fourth row, fourth column from the right: 雪わがたはん", "右頁、四段目、右から四列目「雪わがたはん」"), read: "2026-12-23" },
  measured: "Read with half the width of the flared rim at 91 units and drawn at 0.87 of that, so the whole bell fits the page. The two printed halves differ by up to 5 units and the bell leans a little; each mark is their mean, so the halves are exact mirrors. The body is ink and every printed line is a white line; the fifteen printed rings on the body, three of them filled in, are plain white studs. The row of small dots has nine; one more on each side, half lost in the outline, is left out. The printed hanger has a thin inner line that is partly blotted; here it is solid. The four beads under the collar are evenly set; the print has them 3 units to one side.",
  construction: {
    en: "A bell hangs from a round loop with a small knob inside it. Seven petals lie over its shoulders, with a line of four beads and a row of nine dots below them. Pairs of white lines cross the body, with five columns of three studs between them. Under the studs stand a half-flower seat and a cloud on each side. The rim flares wide and is cut like a snow ring: rounded steps with a round notch on each side, and a white line follows it inside.",
    ja: "丸い吊り輪で下がり、輪の中に小さなつまみがある鐘です。肩に花びらを七枚かぶせ、その下に玉を四つ付けた線と、九つの点を並べます。胴には二本ずつの白い線を渡し、その間に粒を三つずつ五列に置きます。粒の下には半分の花の座と、左右の雲があります。裾は大きく広がり、縁は雪輪のように丸い段と丸い切れ込みを付け、その内側に白い線を沿わせます。",
  },
  build: yukiwaGataHanshoBuild,
  placementBuild: { module: new URL("./drawn/yukiwa-gata-hansho.ts", import.meta.url), export: "yukiwaGataHanshoBuild" },
});
