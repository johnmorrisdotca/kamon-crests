import { dakiHyotanBuild } from "./drawn/daki-hyotan.ts";
import { itsutsuHyotanBuild, maruNiHyotanBuild, mitsuChigaiHyotanBuild } from "./drawn/hyotan.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { mutsuHyotanBuild } from "./drawn/mutsu-hyotan.ts";
import { defineCrest } from "./util.ts";
import { musubiHyotanBuild } from "./drawn/musubi-hyotan.ts";

export const dakiHyotan = defineCrest({
  id: "daki-hyotan",
  name: { en: "Embracing gourds", ja: "抱き瓢箪" },
  reading: "だきひょうたん",
  romaji: "daki hyōtan",
  frame: "none",
  motifs: [{ motif: "bottle-gourd", count: 2, arrangement: "facing" }],
  families: [],
  construction: {
    en: "In the crop the two rounded shoulders approach the axis near (189, 95). The right bulb reaches about 143 pixels out, and the two stalk tips reach about 52 and 77 pixels left and right of the axis. We mirror the fruit outline and give both free tips a 65-pixel reach. Each stalk continues from its fruit. The right fruit's stalk passes in front, and its edge circles are widened by 3.5 pixels to clear the stalk behind. The leaf rises between the bulbs and has a 16-pixel stem to the crossing. Its halves are mirrored and its veins are cut 3.5 pixels wide, stopping at the printed ends. One crop pixel is 0.6 page units.",
    ja: "切り抜き画像では、二つの丸い肩が軸の (189, 95) あたりで近づきます。右の実は軸から約143ピクセル、左右の茎の先はそれぞれ約52、77ピクセル離れています。実の輪郭は左右対称にし、茎の先は軸から65ピクセルにそろえました。茎は実からつながり、右の実の茎が手前を通ります。その縁と同心の円を3.5ピクセル広げて、奥の茎との間に白を残しました。実の間には葉が立ち、幅16ピクセルの柄が交差するところまでのびます。葉は左右対称にし、葉脈は幅3.5ピクセルの白で、紋帳の線が止まるところまで入れました。画像の1ピクセルを作図の0.6としました。",
  },
  note: { en: "The curved stalks cross below the leaf.", ja: "葉の下で茎が交差します。" },
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, second row, fourth column from the right: だきひようたん", ja: "右頁、二段目、右から四列目「だきひようたん」" }, read: "2026-12-08", measured: true },
  build: dakiHyotanBuild,
});

export const itsutsuHyotan = defineCrest({
  id: "itsutsu-hyotan",
  name: { en: "Five gourds", ja: "五つ瓢箪" },
  reading: "いつつひょうたん",
  romaji: "itsutsu hyōtan",
  frame: "none",
  motifs: [{ motif: "bottle-gourd", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッ瓢箪"],
  construction: { en: "Five rounded gourds point their narrow stems toward the open middle.", ja: "丸い瓢箪を五つ並べ、細い茎を中央のあきへ向けます。" },
  measured: "Five axes are spaced one fifth of a circle apart, with the large bulbs toward the rim.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, first row, third column from the right: 五ッ瓢箪", ja: "右頁、一段目、右から三列目「五ッ瓢箪」" }, read: "2026-11-26", measured: true },
  build(c) {
    itsutsuHyotanBuild(c);
  },
});

export const maruNiHyotan = defineCrest({
  id: "maru-ni-hyotan",
  name: { en: "Gourd in a circle", ja: "丸に瓢箪" },
  reading: "まるにひょうたん",
  romaji: "maru ni hyōtan",
  frame: "ring-medium",
  motifs: [{ motif: "bottle-gourd", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸にひようたん"],
  construction: { en: "One upright bottle gourd sits nearly the full height inside the ring.", ja: "輪の内側のほぼいっぱいの高さに、瓢箪を一つ立てて収めます。" },
  measured: "The two unequal bulbs share the ring's central vertical axis.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, fourth row, third column from the right: 丸にひようたん", ja: "右頁、四段目、右から三列目「丸にひようたん」" }, read: "2026-11-26", measured: true },
  build(c) {
    maruNiHyotanBuild(c, c.ring("ring-medium"));
  },
});

export const mitsuChigaiHyotan = defineCrest({
  id: "mitsu-chigai-hyotan",
  name: { en: "Three angled gourds", ja: "三つ違い瓢箪" },
  reading: "みつちがいひょうたん",
  romaji: "mitsu chigai hyōtan",
  frame: "none",
  motifs: [{ motif: "bottle-gourd", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッちがひひようたん"],
  construction: { en: "Three broad bottle gourds turn their narrow stems in toward the same point.", ja: "幅広の瓢箪を三つ並べ、細い茎を同じ中心へ向けます。" },
  measured: "Three axes from the open centre meet the wide ends of the bottles.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, second row, third column from the right: 三ッちがひひようたん", ja: "右頁、二段目、右から三列目「三ッちがひひようたん」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsuChigaiHyotanBuild(c);
  },
});

export const mutsuHyotan = defineCrest({
  id: "mutsu-hyotan",
  name: { en: "Six gourds", ja: "六つ瓢箪" },
  reading: "むつひょうたん",
  romaji: "mutsu hyōtan",
  frame: "none",
  motifs: [{ motif: "bottle-gourd", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["六ッ瓢箪"],
  construction: {
    en: "Six gourds turn about the centre like a pinwheel, a sixth of a turn apart. Each is a round bulb narrowing to the middle, and every two side by side share the curved line between them.",
    ja: "瓢箪を六つ、六分の一回りずつずらして、風車のように真ん中のまわりに回します。どれも丸いふくらみが真ん中へ細くなり、となり合う二つは間の曲線を分け合います。",
  },
  measured: "The book's cell, in its pixels from the centre: each line between two gourds from the centre through 61.7 across at 48.3 up to 92.9 across at 67.1 up; each bulb round through 149.2 and 123.3 up at 45 and 97 across, reaching about 158 from the centre.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, first row, fourth column from the right: 六ッ瓢箪", ja: "右頁、一段目、右から四列目「六ッ瓢箪」" }, read: "2026-11-28", measured: true },
  build: mutsuHyotanBuild,
});

export const musubiHyotan = defineCrest({
  id: "musubi-hyotan",
  name: { en: "Tied gourds", ja: "結び瓢箪" },
  reading: "むすびひょうたん",
  romaji: "musubi hyōtan",
  frame: "none",
  motifs: [{ motif: "bottle-gourd", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["むすびひようたん"],
  construction: {
    en: "Two gourds stand back to back, their narrow tops joined in a band over the middle. Each bulges out at its upper and lower rounds and is hollowed on its inner side, the two hollows nearly meeting at the foot.",
    ja: "瓢箪を二つ背中合わせに立て、細い上の端を真ん中の上で帯のようにつなぎます。どちらも上と下のふくらみで外へ張り出し、内側はくぼんで、二つのくぼみは下の端で近づきます。",
  },
  measured: "The book's cell, in its pixels from the middle of the pair: the band over the middle from 134 to 146 up; each gourd's outside out to 52 at 125 up, 133 at 48 up and 139 at 80 down, its foot to 158 down; its hollow side in to 33 at 90 up, out to 61 at 5 down, and in to 4 at 118 down.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, third row, third column from the right: むすびひようたん", ja: "右頁、三段目、右から三列目「むすびひようたん」" }, read: "2026-11-28", measured: true },
  build: musubiHyotanBuild,
});
