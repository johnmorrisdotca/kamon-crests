// Where each crest stands in the books' order: its chapter, its family (the motif it is a version of), the plain form of that family
// (its base), what sort of variant it is and its place among those of its sort. Written here as the editorial part: the chapters, the
// families with their base crests, and the few crests whose place the parts cannot say. Everything else is derived from the parts
// (frame, motifs, counts, arrangement, turn) by `placeAll()`, which `pnpm data` runs, so a new crest of a known motif needs nothing here.
//
// The order is the one 日本家紋大図鑑 keeps: chapter, then families by the reading of their name (gojūon),
// then in a family the base, the forms, the tones, the counts, the frames, the arrangements, the combinations with other motifs and the
// named houses' variants.
import type { VariantKind } from "../../src/manifest.types.ts";
import { expandTags, type TagId } from "./tags.ts";
import type { CrestDef } from "./types.ts";

/** The seven chapters of the crest books, in their order (the coverage list's chapters). */
export const CHAPTERS = [
  { id: "plants", ja: "植物紋", en: "Plants" },
  { id: "animals", ja: "動物紋", en: "Animals" },
  { id: "nature", ja: "自然紋・天文紋", en: "Nature and sky" },
  { id: "objects", ja: "器物紋", en: "Objects and tools" },
  { id: "buildings", ja: "建造物紋", en: "Buildings" },
  { id: "patterns", ja: "文様紋・図形紋", en: "Patterns and shapes" },
  { id: "characters", ja: "文字紋", en: "Characters and writing" },
] as const;

/** What sort of variant of its family's plain form a crest is, in the order the books give them. */
export const VARIANT_KINDS: readonly VariantKind[] = ["base", "form", "tone", "count", "frame", "arrangement", "combination", "house"];

export interface FamilyDef {
  /** The family's id: the romaji of its reading. */
  id: string;
  /** The chapter's id. */
  chapter: (typeof CHAPTERS)[number]["id"];
  /** Its name as the coverage list writes it (docs/coverage/kamon.json), so that browsing and coverage agree: a test holds them to it. */
  ja: string;
  reading: string;
  en: string;
  /** The crest that is the family's plain form: the first of it, and what the others are variants of. */
  base: string;
  /** The family's own tags, before their parents are added. */
  tags: readonly [TagId, ...TagId[]];
}

const family = (id: string, chapter: FamilyDef["chapter"], ja: string, reading: string, en: string, base: string, ...tags: FamilyDef["tags"]): FamilyDef =>
  ({ id, chapter, ja, reading, en, base, tags });

export const FAMILIES: readonly FamilyDef[] = [
  family("kai", "animals", "貝", "かい", "Shell", "mitsu-hamaguri", "fish-and-shellfish"),
  family("awa", "plants", "粟", "あわ", "Millet", "awa-no-maru", "grain"),
  family("makuwa", "plants", "真桑", "まくわ", "Makuwa melon", "mitsu-tsuru-makuwa", "fruit-and-vegetable"),
  family("nanten", "plants", "南天", "なんてん", "Nandina", "mitsu-nanten", "grass-and-leaf"),
  family("mokko", "plants", "木瓜", "もっこう", "Quince blossom (mokko)", "mokko", "flower", "geometric-shape"),
  family("kashiwa", "plants", "柏", "かしわ", "Oak leaf (kashiwa)", "mitsu-gashiwa", "tree", "grass-and-leaf"),
  family("kiri", "plants", "桐", "きり", "Paulownia", "gosan-no-kiri", "flower", "tree"),
  family("kikyo", "plants", "桔梗", "ききょう", "Balloon flower", "kikyo", "flower"),
  family("sakura", "plants", "桜", "さくら", "Cherry blossom", "yamazakura", "flower", "tree"),
  family("ume", "plants", "梅", "うめ", "Plum", "ume-bachi", "flower", "tree"),
  family("kaede", "plants", "楓", "かえで", "Maple", "momiji", "tree", "grass-and-leaf"),
  family("tachibana", "plants", "橘", "たちばな", "Tachibana citrus", "tachibana", "fruit-and-vegetable", "tree"),
  family("cha-no-mi", "plants", "茶の実", "ちゃのみ", "Tea fruit", "muko-cha-no-mi", "fruit-and-vegetable"),
  family("kohone", "plants", "河骨", "こうほね", "Spatterdock (kōhone)", "mitsu-kohone", "flower"),
  family("tsuta", "plants", "蔦", "つた", "Ivy", "tsuta", "grass-and-leaf"),
  family("kuchinashi", "plants", "梔子", "くちなし", "Gardenia", "mitsuwari-kuchinashi", "flower", "tree"),
  family("kurumi", "plants", "胡桃", "くるみ", "Walnut", "mitsu-kurumi", "fruit-and-vegetable", "tree"),
  family("warabi", "plants", "蕨", "わらび", "Bracken", "mitsu-tachi-warabi", "grass-and-leaf"),
  family("sugi", "plants", "杉", "すぎ", "Cedar", "maru-ni-ippon-sugi", "tree"),
  family("sumire", "plants", "菫", "すみれ", "Violet", "daki-sumire", "flower"),
  family("hasu", "plants", "蓮", "はす", "Lotus", "itsutsu-renge", "flower"),
  family("nashi", "plants", "梨", "なし", "Pear", "nashi-no-kiriguchi", "fruit-and-vegetable", "tree"),
  family("hyotan", "plants", "瓢箪", "ひょうたん", "Gourd", "itsutsu-hyotan", "fruit-and-vegetable"),
  family("tessen", "plants", "鉄線", "てっせん", "Clematis", "tessen", "flower"),
  family("nadeshiko", "plants", "撫子", "なでしこ", "Pink (dianthus)", "nadeshiko", "flower"),
  family("sekichiku", "plants", "石竹", "せきちく", "China pink", "sekichiku", "flower"),
  family("myoga", "plants", "茗荷", "みょうが", "Myoga ginger", "daki-myoga", "fruit-and-vegetable"),
  family("omodaka", "plants", "沢瀉", "おもだか", "Arrowhead (omodaka)", "omodaka", "grass-and-leaf"),
  family("hiiragi", "plants", "柊", "ひいらぎ", "Holly osmanthus", "maru-ni-narabi-hiiragi", "tree", "grass-and-leaf"),
  family("sasa", "plants", "笹", "ささ", "Bamboo grass", "kumai-zasa", "grass-and-leaf"),
  family("take", "plants", "竹", "たけ", "Bamboo", "nihon-take", "grass-and-leaf"),
  family("matsu", "plants", "松", "まつ", "Pine", "hitotsu-matsu", "tree"),
  family("choji", "plants", "丁子", "ちょうじ", "Clove", "hitotsu-choji", "flower"),
  family("hoya", "plants", "寄生木", "ほや", "Mistletoe", "hoya", "grass-and-leaf"),
  family("yamabuki", "plants", "山吹", "やまぶき", "Kerria", "ura-yamabuki", "flower"),
  family("basho", "plants", "芭蕉", "ばしょう", "Banana plant", "daki-basho", "grass-and-leaf"),
  family("daikon", "plants", "大根", "だいこん", "Radish (daikon)", "wari-daikon", "fruit-and-vegetable"),
  family("nasu", "plants", "茄子", "なす", "Eggplant", "nasu-kiri", "fruit-and-vegetable"),
  family("fusen-ryo", "patterns", "浮線綾", "ふせんりょう", "Woven-ribbon pattern", "fusen-ryo", "pattern"),
  family("ebi", "animals", "海老", "えび", "Lobster / shrimp", "ise-ebi", "fish-and-shellfish"),
  family("tsubame", "animals", "燕", "つばめ", "Swallow", "nami-ni-tsubame", "bird"),
  family("kakitsubata", "plants", "杜若", "かきつばた", "Rock iris (kakitsubata)", "mukai-kakitsubata-bishi", "flower"),
  family("shuro", "plants", "棕櫚", "しゅろ", "Palm", "daki-shuro", "tree"),
  family("ine", "plants", "稲", "いね", "Rice", "chigai-ine", "grain"),
  family("ran", "plants", "蘭", "らん", "Orchid", "ran-no-eda", "flower"),
  family("togarashi", "plants", "唐辛子", "とうがらし", "Chili pepper", "mitsu-togarashi", "fruit-and-vegetable"),
  family("kaji", "plants", "梶", "かじ", "Paper mulberry (kaji)", "kaji-no-ha", "tree", "grass-and-leaf"),
  family("katabami", "plants", "片喰", "かたばみ", "Wood sorrel", "katabami", "grass-and-leaf"),
  family("karahana", "plants", "唐花", "からはな", "Karahana (arabesque flower)", "karahana", "flower", "pattern"),
  family("rindo", "plants", "竜胆", "りんどう", "Gentian", "sasa-rindo", "flower"),
  family("kiku", "plants", "菊", "きく", "Chrysanthemum", "juroku-yae-giku", "flower"),
  family("botan", "plants", "牡丹", "ぼたん", "Peony", "ichiyo-botan", "flower"),
  family("aoi", "plants", "葵", "あおい", "Aoi (hollyhock leaf)", "mitsuba-aoi", "grass-and-leaf"),
  family("fuji", "plants", "藤", "ふじ", "Wisteria", "sagari-fuji", "flower"),
  family("icho", "plants", "銀杏", "いちょう", "Ginkgo", "mitsu-icho", "tree", "grass-and-leaf"),
  family("asa", "plants", "麻", "あさ", "Hemp", "asa-no-ha", "grass-and-leaf"),
  family("hoo", "animals", "鳳凰", "ほうおう", "Phoenix", "hoo", "bird", "mythical-creature"),
  family("hiyoko", "animals", "ひよこ", "ひよこ", "Chick", "nihiki-hiyoko", "bird"),
  family("taka", "animals", "鷹", "たか", "Hawk", "tomari-taka", "bird"),
  family("usagi", "animals", "兎", "うさぎ", "Rabbit", "usagi", "animal"),
  family("tsuno", "animals", "角", "つの", "Horn", "hoso-daki-tsuno", "animal"),
  family("kame", "animals", "亀", "かめ", "Turtle", "komonji-kame", "animal"),
  family("suzume", "animals", "雀", "すずめ", "Sparrow", "fukura-suzume", "bird"),
  family("chidori", "animals", "千鳥", "ちどり", "Plover", "chidori", "bird"),
  family("hato", "animals", "鳩", "はと", "Dove", "hachiman-bato", "bird"),
  family("tsuru", "animals", "鶴", "つる", "Crane", "tsuru-no-maru", "bird"),
  family("ryu", "animals", "龍", "りゅう", "Dragon", "amaryo-no-maru", "mythical-creature"),
  family("tonbo", "animals", "蜻蛉", "とんぼ", "Dragonfly", "tonbo", "insect"),
  family("cho", "animals", "蝶", "ちょう", "Butterfly", "agehacho", "insect"),
  family("karigane", "animals", "雁金", "かりがね", "Wild goose", "karigane", "bird"),
  family("takanoha", "animals", "鷹の羽", "たかのは", "Hawk feather", "chigai-takanoha", "bird"),
  family("shichiyo", "nature", "七曜", "しちよう", "Seven luminaries", "shichiyo", "sun-moon-and-stars"),
  family("kuyo", "nature", "九曜", "くよう", "Nine luminaries", "kuyo", "sun-moon-and-stars"),
  family("hoshi", "nature", "星", "ほし", "Star", "mitsu-boshi", "sun-moon-and-stars"),
  family("tsuki", "nature", "月", "つき", "Moon", "mikazuki", "sun-moon-and-stars"),
  family("yukiwa", "nature", "雪輪", "ゆきわ", "Snow ring", "yukiwa", "sky-and-weather"),
  family("uchiwa", "objects", "団扇", "うちわ", "Round fan", "uchiwa", "object"),
  family("ogi", "objects", "扇", "おうぎ", "Folding fan", "ogi", "object"),
  family("ya", "objects", "矢", "や", "Arrow", "chigai-ya", "weapon"),
  family("fune", "objects", "船", "ふね", "Boat", "hokake-bune", "vehicle"),
  family("ikari", "objects", "錨", "いかり", "Anchor", "chuwa-ni-hitotsu-ikari", "vehicle"),
  family("kuruma", "objects", "車", "くるま", "Wheel", "genji-guruma", "vehicle"),
  family("kuginuki", "objects", "釘抜", "くぎぬき", "Nail puller", "kuginuki", "tool"),
  family("zeni", "objects", "銭", "ぜに", "Coin", "roku-mon-sen", "object"),
  family("suzu", "objects", "鈴", "すず", "Bell", "chuwa-ni-futatsu-suzu", "object"),
  family("kagi", "objects", "鍵", "かぎ", "Key", "kagi-bishi", "tool"),
  family("hoju", "objects", "宝珠", "ほうじゅ", "Sacred jewel", "itsutsu-tama", "object", "religious-or-lucky-motif"),
  family("fundo", "objects", "分銅", "ふんどう", "Scale weight", "fundo", "tool"),
  family("noshi", "objects", "熨斗", "のし", "Noshi (ceremonial strip)", "mitsu-tabane-noshi", "object", "religious-or-lucky-motif"),
  family("tsuchi", "objects", "槌", "つち", "Mallet", "itowa-ni-tsuchi", "tool"),
  family("heishi", "objects", "瓶子", "へいし", "Sake flask", "futatsu-heishi", "vessel"),
  family("kasa", "objects", "笠", "かさ", "Hat", "maru-ni-kasa", "clothing"),
  family("karakasa", "objects", "傘", "かさ", "Umbrella", "maru-ni-sanbon-gasa", "object"),
  family("kase", "objects", "桛", "かせ", "Thread reel", "kase", "tool"),
  family("koma", "objects", "独楽", "こま", "Spinning top", "itsutsu-goma", "toy-and-game"),
  family("mamezo", "objects", "豆蔵", "まめぞう", "Balancing doll (mamezō)", "mitsu-mamezo", "toy-and-game"),
  family("gotoku", "objects", "五徳", "ごとく", "Brazier trivet", "gotoku", "tool"),
  family("rinpo", "objects", "輪宝", "りんぽう", "Dharma wheel (rinpo)", "rinpo-kuzushi", "object", "religious-or-lucky-motif"),
  family("ryugo", "objects", "輪鼓", "りゅうご", "String-spun spool (ryūgo)", "ryugo", "toy-and-game"),
  family("kamashiki", "objects", "釜敷", "かましき", "Pot stand", "tatami-kamashiki", "tool"),
  family("musubi-bumi", "objects", "結び文", "むすびぶみ", "Folded letter", "tamazusa", "object"),
  family("yumi", "objects", "弓", "ゆみ", "Bow", "itsutsu-yumi", "weapon"),
  family("fukuro", "objects", "袋", "ふくろ", "Bag", "fukuro", "vessel"),
  family("choban", "objects", "打板", "ちょうばん", "Temple gong plate", "choban", "object", "religious-or-lucky-motif"),
  family("hagoita", "objects", "羽子板", "はごいた", "Battledore", "maru-ni-mitsu-hagoita", "toy-and-game"),
  family("ami", "objects", "網", "あみ", "Net", "mitsu-ami", "tool"),
  family("gyoyo", "objects", "杏葉", "ぎょうよう", "Horse-harness leaf", "hana-gyoyo", "object"),
  family("sumi", "objects", "炭", "すみ", "Charcoal", "sumi-no-kirikuchi", "object"),
  family("chigiri", "objects", "榺", "ちぎり", "Weaving beam", "mitsu-chigiri", "tool"),
  family("kutsuwa", "objects", "轡", "くつわ", "Horse bit", "futo-kutsuwa", "vehicle", "tool"),
  family("shogi-koma", "objects", "将棋駒", "しょうぎごま", "Shogi piece", "shogi-koma", "toy-and-game"),
  family("gunbai", "objects", "軍配", "ぐんばい", "War fan", "gunbai-uchiwa", "tool"),
  family("jigami", "objects", "地紙", "じがみ", "Fan paper", "sangai-jigami", "object"),
  family("maribasami", "objects", "鞠挟", "まりばさみ", "Ball clamp", "maribasami-ni-mari", "toy-and-game"),
  family("kai-paddle", "objects", "櫂", "かい", "Oar", "itowa-ni-chigai-kai", "vehicle", "tool"),
  family("hane", "objects", "羽根", "はね", "Shuttlecock", "mitsuwari-hane", "toy-and-game"),
  family("haboki", "objects", "羽箒", "はぼうき", "Feather brush", "chigai-haboki", "tool"),
  family("itomaki", "objects", "糸巻", "いとまき", "Thread spool", "mitsu-kasane-itomaki", "tool"),
  family("ho", "objects", "帆", "ほ", "Sail", "maru-ni-ho", "vehicle"),
  family("masu", "objects", "枡", "ます", "Measuring box", "kage-no-masu", "vessel", "tool"),
  family("kama", "objects", "鎌", "かま", "Sickle", "futatsu-kama", "tool"),
  family("shamigoma", "objects", "三味駒", "しゃみごま", "Shamisen bridge", "mitsu-shamigoma", "musical-instrument"),
  family("hei", "objects", "幣", "へい", "Ritual paper streamer", "ippon-hei", "object", "religious-or-lucky-motif"),
  family("tsuzumi", "objects", "鼓", "つづみ", "Hand drum", "himotsuki-tsuzumi", "musical-instrument"),
  family("kotoji", "objects", "琴柱", "ことじ", "Koto bridge", "kotoji", "musical-instrument"),
  family("kabuto", "objects", "兜", "かぶと", "Helmet", "hoshi-kabuto", "armour"),
  family("eboshi", "objects", "烏帽子", "えぼし", "Court cap", "taisho-eboshi", "clothing"),
  family("zukin", "objects", "頭巾", "ずきん", "Hood", "mitsu-zukin", "clothing"),
  family("kane", "objects", "鐘", "かね", "Bell (temple)", "hansho", "object"),
  family("suhama", "objects", "州浜", "すはま", "Sandbar tray", "suhama", "vessel", "mountain-and-land"),
  family("takara-musubi", "objects", "宝結び", "たからむすび", "Treasure knot", "takara-musubi", "object", "religious-or-lucky-motif"),
  family("masakari", "objects", "鉞", "まさかり", "Battle axe", "chigai-masakari", "weapon"),
  family("kuwagata", "objects", "鍬形", "くわがた", "Helmet horns", "mitsu-chigai-kuwagata", "armour"),
  family("fuji-yama", "nature", "富士", "ふじ", "Mount Fuji", "fuji-no-yama", "mountain-and-land"),
  family("yama", "nature", "山", "やま", "Mountain", "mitsu-yama", "mountain-and-land"),
  family("yamagata", "nature", "山形", "やまがた", "Mountain form", "maru-ni-yamamichi", "mountain-and-land"),
  family("inazuma", "nature", "稲妻", "いなずま", "Lightning", "mitsu-inazuma", "sky-and-weather"),
  family("nami", "nature", "波", "なみ", "Wave", "maru-ni-daki-nami", "water"),
  family("kumo", "nature", "雲", "くも", "Cloud", "ama-gumo", "sky-and-weather"),
  family("gion-mamori", "objects", "祇園守", "ぎおんまもり", "Gion amulet", "gion-mamori", "object", "religious-or-lucky-motif"),
  family("gaku", "objects", "額", "がく", "Framed plaque", "sonobe-gaku", "object"),
  family("yuiwata", "objects", "結綿", "ゆいわた", "Knotted cotton", "yuiwata", "object"),
  family("torii", "buildings", "鳥居", "とりい", "Torii gate", "torii", "building", "religious-or-lucky-motif"),
  family("iori", "buildings", "庵", "いおり", "Hermitage", "iori", "building"),
  family("igeta", "buildings", "井桁", "いげた", "Well frame (square lattice)", "igeta", "building"),
  family("izutsu", "buildings", "井筒", "いづつ", "Well curb (diamond frame)", "izutsu", "building"),
  family("ichimonji", "patterns", "一文字", "いちもんじ", "Single bar", "ichimonji", "geometric-shape"),
  family("shippo", "patterns", "七宝", "しっぽう", "Seven treasures", "shippo", "pattern", "geometric-shape"),
  family("kikko", "patterns", "亀甲", "きっこう", "Tortoise shell", "kikko", "pattern", "geometric-shape"),
  family("juji", "patterns", "十字", "じゅうじ", "Cross", "jumonji", "geometric-shape"),
  family("ju-no-ji", "characters", "十の字", "じゅうのじ", "Character ten", "maru-ni-ju-no-ji", "number"),
  family("manji", "patterns", "卍", "まんじ", "Manji", "hidari-manji", "pattern", "geometric-shape", "religious-or-lucky-motif"),
  family("tomoe", "patterns", "巴", "ともえ", "Tomoe", "hidari-hitotsu-tomoe", "pattern", "geometric-shape"),
  family("kan", "patterns", "環", "かん", "Curled band", "mitsu-kan", "pattern", "geometric-shape"),
  family("hikiryo", "patterns", "引両", "ひきりょう", "Bar", "futatsu-hikiryo", "pattern", "geometric-shape"),
  family("meyui", "patterns", "目結", "めゆい", "Knot-eye", "yotsume-yui", "pattern", "geometric-shape"),
  family("kagome", "patterns", "籠目", "かごめ", "Basket eye", "kagome", "pattern", "geometric-shape"),
  family("hishi", "patterns", "菱", "ひし", "Lozenge", "hitotsu-bishi", "geometric-shape"),
  family("hanabishi", "patterns", "花菱", "はなびし", "Flower lozenge", "hanabishi", "flower", "geometric-shape"),
  family("janome", "patterns", "蛇の目", "じゃのめ", "Snake's eye", "janome", "geometric-shape"),
  family("ishidatami", "patterns", "石畳", "いしだたみ", "Paving stones", "ishidatami-guruma", "pattern", "geometric-shape"),
  family("kaku", "patterns", "角", "かく", "Square", "sumikiri-kaku", "geometric-shape"),
  family("wa", "patterns", "輪", "わ", "Ring", "itowa", "geometric-shape"),
  family("kanawa", "objects", "金輪", "かなわ", "Metal ring", "mitsu-narabi-kanawa", "object"),
  family("wachigai", "patterns", "輪違い", "わちがい", "Linked rings", "wachigai", "geometric-shape"),
  family("uroko", "patterns", "鱗", "うろこ", "Scale", "mitsu-uroko", "pattern", "geometric-shape"),
  family("yama-no-ji", "characters", "山", "やま", "Character \"mountain\"", "hosowa-ni-yama-no-ji", "written-character"),
  family("hon-no-ji", "characters", "本", "ほん", "Character \"origin\"", "maru-ni-hon-no-ji", "written-character"),
  family("i-no-kanji", "characters", "井", "い", "Character \"well\"", "maru-ni-i-no-kanji", "written-character"),
  family("tomoe-no-ji", "characters", "巴の字", "ともえのじ", "Character \"tomoe\"", "mitsu-tomoe-ji", "written-character"),
  family("hiragana", "characters", "ひらがな", "ひらがな", "Hiragana", "maru-ni-i-no-ji", "written-character"),
  family("go-no-ji", "characters", "五の字", "ごのじ", "Character \"five\"", "go-no-ji-ringo", "number"),
  family("sho-no-ji", "characters", "小", "しょう", "Character \"small\"", "sho-no-ji-bishi", "written-character"),
  family("san-no-ji", "characters", "三の字", "さんのじ", "Character \"three\"", "sumikiri-kaku-ni-san-no-ji", "number"),
];

const FAMILIES_BY_ID = new Map(FAMILIES.map((one) => [one.id, one]));

/** A crest's family when it is not the family of its first motif's: stars are the 星, the 七曜 and the 九曜 by their count and set. */
const FAMILY_OF: Record<string, string> = {
  "kagi-giri": "kiri",
  "uchiwa-giri": "kiri",
  "sagi-giri": "kiri",
  "ryo-mitsu-uroko": "ryu",
  "ryo-mitsu-ken-ni-ichi-no-ji": "ryu",
  "kan-mokko": "mokko",
  "karakusa-wa": "wa",
  "kikko-hanabishi": "kikko",
  "kiku-wa": "wa",
  "mitsu-narabi-kanawa": "kanawa",
  "chigai-kanawa": "kanawa",
  "itowa-ni-chigai-kanawa": "kanawa",
  "maru-ni-wari-kanawa": "kanawa",
  "yotsume-i": "izutsu",
  "kara-izutsu": "izutsu",
  "wachigai-i": "izutsu",
  "chuwa-ni-musubi-i": "izutsu",
  "orikumi-i": "izutsu",
  "orikomi-izutsu": "izutsu",
  "mitsu-yama": "yama",
  "wari-iri-mitsu-yama": "yama",
  yamagata: "yamagata",
  "iri-yamagata": "yamagata",
  "sashiawase-iri-yamagata": "yamagata",
  "itsutsu-yamagata": "yamagata",
  "itsutsu-yamagata-guruma": "yamagata",
  "mitsu-chigai-yamagata": "yamagata",
  "mitsu-kashira-awase-yamagata": "yamagata",
  "hana-yamagata": "yamagata",
  "chigai-mitsu-yamagata": "yamagata",
  "yotsu-yamagata": "yamagata",
  "yotsu-yamagata-ori": "yamagata",
  "yotsu-ireko-yamabishi": "yamagata",
  "itsutsu-yama": "yama",
  shichiyo: "shichiyo",
  "maru-ni-shichiyo": "shichiyo",
  kuyo: "kuyo",
  "oboro-kuyo": "kuyo",
  "wari-kuyo": "kuyo",
  "kage-kasane-kuyo": "kuyo",
  "maru-ni-kuyo": "kuyo",
  "kaku-kuyo": "kuyo",
  "sasa-rindo": "rindo",
  "shochikubai-rindo": "rindo",
  "maru-ni-sasa-rindo": "rindo",
  "oda-mokko": "mokko",
  "mokko-ni-ume-bachi": "mokko",
  "uri-ni-chigai-takanoha": "mokko",
  "hotta-mokko": "mokko",
  ka: "mokko",
  "hananashi-kan-mokko": "mokko",
  "kokumochi-uri": "mokko",
  izutsu: "izutsu",
  "maru-ni-izutsu": "izutsu",
  "hanagata-izutsu": "izutsu",
  "izutsu-kuzushi": "izutsu",
  "sumitate-izutsu": "izutsu",
  "sumitate-hoso-izutsu": "izutsu",
  "maru-ni-sumitate-izutsu": "izutsu",
};

/** The family of a crest whose first motif is such a motif. */
const MOTIF_FAMILY: Record<string, string> = {
  swallow: "tsubame",
  "spiny-lobster": "ebi",
  "woven-ribbon": "fusen-ryo",
  eggplant: "nasu",
  daikon: "daikon",
  "basho-leaf": "basho",
  hawk: "taka",
  "dharma-wheel": "rinpo",
  "cotton-bundle": "yuiwata",
  "san-no-ji": "san-no-ji",
  "quince-lobes": "mokko",
  paulownia: "kiri",
  chrysanthemum: "kiku",
  peony: "botan",
  shell: "kai",
  plum: "ume",
  cherry: "sakura",
  wisteria: "fuji",
  "wood-sorrel": "katabami",
  hollyhock: "aoi",
  gentian: "rindo",
  bellflower: "kikyo",
  "bellflower-side": "kikyo",
  karahana: "karahana",
  "sword-leaf": "omodaka",
  oak: "kashiwa",
  millet: "awa",
  "makuwa-melon": "makuwa",
  nanten: "nanten",
  tachibana: "tachibana",
  ginkgo: "icho",
  maple: "kaede",
  ivy: "tsuta",
  "ivy-flower": "tsuta",
  gardenia: "kuchinashi",
  bracken: "warabi",
  "pear-section": "nashi",
  "pear-blossom": "nashi",
  "bottle-gourd": "hyotan",
  clematis: "tessen",
  walnut: "kurumi",
  cedar: "sugi",
  violet: "sumire",
  lotus: "hasu",
  hood: "zukin",
  "fire-bell": "kane",
  dianthus: "nadeshiko",
  "china-pink": "sekichiku",
  "tea-fruit": "cha-no-mi",
  spatterdock: "kohone",
  "bamboo-grass": "sasa",
  bamboo: "take",
  pine: "matsu",
  clove: "choji",
  "chili-pepper": "togarashi",
  mistletoe: "hoya",
  kerria: "yamabuki",
  "rock-iris": "kakitsubata",
  holly: "hiiragi",
  palm: "shuro",
  rice: "ine",
  orchid: "ran",
  "paper-mulberry": "kaji",
  ginger: "myoga",
  "ginger-whirl": "myoga",
  "tortoise-shell": "kikko",
  butterfly: "cho",
  dragon: "ryu",
  dragonfly: "tonbo",
  rabbit: "usagi",
  goose: "karigane",
  plover: "chidori",
  chick: "hiyoko",
  dove: "hato",
  phoenix: "hoo",
  sparrow: "suzume",
  turtle: "kame",
  horn: "tsuno",
  crane: "tsuru",
  tomoe: "tomoe",
  "hawk-feather": "takanoha",
  arrow: "ya",
  "arrow-nock": "ya",
  "round-fan": "uchiwa",
  "conical-hat": "kasa",
  umbrella: "karakasa",
  "kara-uchiwa": "uchiwa",
  fan: "ogi",
  wheel: "kuruma",
  ship: "fune",
  anchor: "ikari",
  coin: "zeni",
  bell: "suzu",
  key: "kagi",
  "sacred-jewel": "hoju",
  weight: "fundo",
  noshi: "noshi",
  mallet: "tsuchi",
  "sake-flask": "heishi",
  "skein-frame": "kase",
  "spinning-top": "koma",
  "brazier-trivet": "gotoku",
  "pot-stand": "kamashiki",
  "folded-letter": "musubi-bumi",
  bow: "yumi",
  bag: "fukuro",
  "mamezo-doll": "mamezo",
  "spool-toy": "ryugo",
  "weaving-beam": "chigiri",
  "horse-bit": "kutsuwa",
  "shogi-piece": "shogi-koma",
  "promoted-shogi-pawn": "shogi-koma",
  "war-fan": "gunbai",
  "eboshi-cap": "eboshi",
  "kabuto-helmet": "kabuto",
  "fan-paper": "jigami",
  "ball-holder": "maribasami",
  paddle: "kai-paddle",
  "shuttlecock": "hane",
  "feather-brush": "haboki",
  "thread-spool": "itomaki",
  battledore: "hagoita",
  "gong-plate": "choban",
  net: "ami",
  "harness-leaf": "gyoyo",
  charcoal: "sumi",
  sail: "ho",
  "measuring-box": "masu",
  sickle: "kama",
  "shamisen-bridge": "shamigoma",
  hei: "hei",
  "hand-drum": "tsuzumi",
  "koto-bridge": "kotoji",
  "koto-plectrum": "kotoji",
  sandbar: "suhama",
  torii: "torii",
  hermitage: "iori",
  "framed-plaque": "gaku",
  "gion-amulet": "gion-mamori",
  "well-frame": "igeta",
  "nail-puller": "kuginuki",
  bar: "ichimonji",
  knot: "takara-musubi",
  axe: "masakari",
  "helmet-horn": "kuwagata",
  "mount-fuji": "fuji-yama",
  "mountain-path": "yamagata",
  lightning: "inazuma",
  wave: "nami",
  cloud: "kumo",
  "curled-band": "kan",
  line: "hikiryo",
  "linked-rings": "wachigai",
  "seven-treasures": "shippo",
  "snake-eye": "janome",
  "plain-ring": "wa",
  "black-disc": "wa",
  "cut-corner-square": "kaku",
  "paving-square": "ishidatami",
  "square-frame": "kaku",
  "knot-eye": "meyui",
  manji: "manji",
  cross: "juji",
  "ju-no-ji": "ju-no-ji",
  "yama-no-ji": "yama-no-ji",
  "hon-no-ji": "hon-no-ji",
  "i-no-kanji": "i-no-kanji",
  "tomoe-no-ji": "tomoe-no-ji",
  "i-no-ji": "hiragana",
  "go-no-ji": "go-no-ji",
  "sho-no-ji": "sho-no-ji",
  star: "hoshi",
  diamond: "hishi",
  "flower-lozenge": "hanabishi",
  scale: "uroko",
  hexagram: "kagome",
  "hemp-leaf": "asa",
  "hemp-foliage": "asa",
  "hemp-flower": "asa",
  "four-eyes": "meyui",
  crescent: "tsuki",
  "snow-ring": "yukiwa",
};

// Parts used in combinations that have no separate entry in MOTIF_FAMILY.
const MOTIF_TAGS: Readonly<Record<string, readonly TagId[]>> = {
  sword: ["weapon"],
  stream: ["water"],
  perch: ["object"],
  heron: ["bird"],
  mountain: ["mountain-and-land"],
  "sun-disc": ["sun-moon-and-stars"],
};

// The lozenge family includes a katakana form whose sole recorded motif is the lozenge.
const CREST_TAGS: Readonly<Record<string, readonly TagId[]>> = {
  "i-no-ji-bishi": ["written-character"],
};

/** The tags of the crest's own family, the families of its motifs and any other depicted parts. */
export function tagsForCrest(def: CrestDef, family: string): TagId[] {
  return expandTags([
    ...(FAMILIES_BY_ID.get(family)?.tags ?? []),
    ...def.motifs.flatMap(({ motif }) => FAMILIES_BY_ID.get(MOTIF_FAMILY[motif])?.tags ?? MOTIF_TAGS[motif] ?? []),
    ...(CREST_TAGS[def.id] ?? []),
  ]);
}

/**
 * A crest whose kind the parts cannot say. 丸に菊 is a simpler chrysanthemum than 十六八重表菊 (its motif has half the shapes), not that
 * one in a ring; the two 竪 crests set their bars upright, which the parts do not record; 丸に一つ引両 has one bar where its family
 * has two; 松皮菱 is a lozenge cut in steps, not a count of three; 加賀梅鉢 is the Maeda house's plum bowl. The rim of
 * 永楽銭 is part of the coin, whose inscription differs from 四文銭. 丸に梅鉢's own cell has a small middle disc and five small pentagons
 * that the plain 梅鉢's has not. 三つ割り菊 is drawn in its cell's thin ring, so 丸に三つ割り菊 has no plain twin without a frame.
 */
const KIND_OF: Record<string, VariantKind> = {
  "itowa-ni-mitsu-wari-hanabishi": "form",
  "itowa-ni-sangai-bishi": "form",
  "inome-katabami": "form",
  "ota-kikyo": "form",
  "futowa-ni-kage-yahazu": "form",
  "maru-ni-de-futatsu-hiki": "form",
  "maru-ni-wari-kanawa": "arrangement",
  "maru-ni-itsutsu-ishi": "arrangement",
  "maru-ni-heishi": "arrangement",
  "maru-ni-mitsu-ho": "arrangement",
  "maru-ni-itsutsu-kaku-ishi": "arrangement",
  "futowa-ni-heishi": "arrangement",
  "maru-ni-mitsu-ryugo": "arrangement",
  "maru-ni-mukai-omodaka": "arrangement",
  "maru-ni-ichimai-gashiwa": "count",
  "maru-ni-ore-choji": "form",
  "maru-ni-masu": "form",
  "maru-ni-mitsu-cha-no-mi": "form",
  "mamuki-kakitsubata": "form",
  // The ringed irises point inwards. The three unframed flowers point outwards.
  "hosowa-ni-mitsu-kakitsubata": "arrangement",
  "mitsu-hi-ogi": "form",
  "maru-ni-tsue-bato": "arrangement",
  "nozoki-umebachi": "arrangement",
  "nozoki-muko-ume": "arrangement",
  "chu-mitsu-tsuru-tsuta": "arrangement",
  "hana-suhama": "form",
  "maru-ni-demitsu-kashiwa": "form",
  "tsuyo-itowa-tosa-gashiwa": "form",
  "maru-ni-ume-bachi": "form",
  "maru-ni-agehacho": "form",
  "itowa-ni-musubi-manji": "form",
  "maru-ni-karahana-fusen-ryo": "form",
  "maru-ni-hitotsu-kama": "form",
  "maru-ni-kasa": "form",
  "maru-ni-takara-musubi": "form",
  "maru-ni-omodaka": "form",
  "itowa-ni-omodaka": "form",
  "chuwa-ni-daki-omodaka": "form",
  "inshu-cho": "form",
  "eda-maru-nanten": "form",
  "maru-ni-hidari-mitsu-tomoe": "form",
  "maru-ni-migi-mitsu-tomoe": "form",
  "neji-tomoe": "form",
  "kanawa-tomoe": "arrangement",
  "itowa-ni-hobishi": "arrangement",
  "rokkaku-kumai-zasa": "arrangement",
  "maru-ni-chukage-kiri": "form",
  "chuwa-ni-choban-giri": "form",
  "maru-ni-hitotsu-gyoyo": "count",
  "itowa-ni-mitsuwari-igeta": "arrangement",
  "itowa-ni-wari-yotsume": "arrangement",
  "maru-ni-hitotsu-takanoha": "arrangement",
  "kabuto-gai": "form",
  "yotsume-hanabishi": "form",
  "maru-ni-daki-tsuno": "arrangement",
  "musubi-tomoe": "arrangement",
  "maru-ni-mitsu-rinpo-kuzushi": "arrangement",
  "chuwa-ni-mitsu-yotsume-bishi": "arrangement",
  "hosowa-ni-hoshitsuki-mitsu-kuwagata": "arrangement",
  "kokumochi-chigai-takanoha": "tone",
  "uri-ni-chigai-takanoha": "combination",
  "chigai-kanawa": "arrangement",
  "itowa-ni-chigai-kanawa": "arrangement",
  "maru-ni-sori-bishi": "arrangement",
  "itowa-ni-mitsu-sangai-bishi": "arrangement",
  "mamezo-kiri": "arrangement",
  "futokage-hanabishi": "tone",
  "kage-kiku-bishi": "tone",
  "kage-mitsu-wari-giku": "tone",
  "maru-ni-mitsu-ishi": "arrangement",
  "maru-ni-sumitate-yotsume-ishi": "arrangement",
  "maru-ni-kumiawase-igeta": "arrangement",
  "wachigai-tomoe": "arrangement",
  "maru-ni-oni-hanabishi": "arrangement",
  "chuwa-ni-musubi-i": "arrangement",
  "chu-kage-hanabishi-kuzushi": "tone",
  "maru-ni-kumai-zasa-kuzushi": "arrangement",
  "maru-ni-hitotsu-matsuba": "arrangement",
  "chuwa-ni-itsutsu-boshi": "arrangement",
  "chuwa-itsutsu-matsu": "arrangement",
  "chuwa-ni-mitsu-boshi-ni-ichi-no-ji": "arrangement",
  "itowa-ni-itsutsu-ura-aoi": "arrangement",
  "itowa-ni-choji-giri": "arrangement",
  "futowa-ni-tsuru-choji": "form",
  "maru-ni-ippon-ya": "arrangement",
  "itowa-ni-mitsu-ya": "arrangement",
  "maru-ni-chigai-yahazu": "arrangement",
  "maru-ni-mitsu-chigai-ya": "arrangement",
  "maru-ni-sanmai-takanoha": "arrangement",
  "chuwa-ni-futatsu-uroko": "arrangement",
  "hosowa-ni-itsutsu-uroko": "arrangement",
  "hosowa-mitsu-matsu": "arrangement",
  "itowa-ni-matsu-bishi": "arrangement",
  "kage-no-kutsuwa": "tone",
  "chuwa-ni-mitsu-tama": "arrangement",
  "chuwa-ni-hitotsu-zukin": "arrangement",
  "futowa-ni-hitotsu-koma": "arrangement",
  "futowa-ni-katamomi-cha-no-mi": "arrangement",
  "rokkaku-hane": "arrangement",
  "futowa-ni-choban": "arrangement",
  "mitsu-ryugo": "arrangement",
  "hosowa-ni-futatsu-fukuro": "arrangement",
  "itowa-ni-kaku-fukuro": "form",
  "chuwa-ni-tachi-fukuro": "form",
  "itowa-ni-maru-fukuro": "form",
  "chuwa-ni-futatsu-kasane-masu": "arrangement",
  "maru-ni-mitsu-kuchinashi": "arrangement",
  "kuwagata-bishi": "form",
  "hosowa-ni-asa-no-ha": "arrangement",
  "futatsu-tsuru-kohone": "arrangement",
  "chuwa-ni-nanbu-zuru": "arrangement",
  "chuwa-ni-tsukuri-zuru": "form",
  "daki-kohone": "arrangement",
  "maru-ni-wari-hiiragi": "arrangement",
  "maru-ni-hitotsu-kohone": "arrangement",
  "itowa-ni-tachibana": "arrangement",
  "maru-ni-hyotan": "arrangement",
  "nozoki-sekichiku": "arrangement",
  "itowa-ni-mitsu-wari-rindo": "arrangement",
  "itowa-ni-mitsu-momiji": "arrangement",
  "maru-ni-mitsu-sasa": "arrangement",
  "mitsu-suehiro": "arrangement",
  "maru-ni-maribasami": "form",
  "maru-ni-chigai-chigiri": "arrangement",
  "sakai-katabami": "house",
  "abe-takanoha": "form",
  "todo-tsuta": "house",
  "okubo-fuji": "house",
  "hosokawa-sakura": "house",
  "naito-fuji": "house",
  "toki-kikyo": "house",
  "hikone-tachibana": "house",
  "ando-fuji": "house",
  "chuwa-ni-oni-tsuta": "arrangement",
  "maru-ni-kiku": "form",
  "maru-ni-mitsu-inazuma": "form",
  "maru-ni-sumitate-manji": "form",
  "chuwa-ni-yase-manji": "form",
  "itowa-ni-yotsu-inazumabishi": "form",
  "itowa-ni-itsutsu-kaku-chigai": "arrangement",
  "mitsu-wari-giku": "form",
  "maru-ni-futatsu-hamaguri": "form",
  "maru-ni-mitsu-hamaguri": "form",
  "maru-ni-tate-futatsu-hikiryo": "arrangement",
  "maru-ni-tate-mitsu-hikiryo": "arrangement",
  "maru-ni-hitotsu-hikiryo": "count",
  "matsukawa-bishi": "form",
  "kaga-umebachi": "house",
  "inagaki-myoga": "house",
  "hoso-mitsu-domoe": "form",
  "kikyo-eda-maru": "form",
  "hojo-uroko": "house",
  "hotta-mokko": "house",
  "hirado-kaji": "house",
  "maru-ni-sangai-matsu": "form",
  "shiho-hanabishi": "form",
  "maru-ni-kutsuwa": "form",
  "maru-ni-mitsu-kotoji": "count",
  "maru-ni-mitsu-hane": "arrangement",
  "hitotsu-shamigoma": "count",
  "eiraku-sen": "form",
  "chukage-fundo": "tone",
  "maru-ni-hana-fundo": "form",
  "chuwa-ni-masu": "form",
  "ran-no-maru": "form",
  "itowa-ni-e-botan": "form",
  "itowa-ni-choban-bishi": "form",
  "maru-ni-hashiki-eda-botan": "form",
  "kiku-no-maru": "form",
  "kiku-eda-maru": "form",
  "hashiki-giku": "form",
  "maru-ni-mitsu-wari-giku": "form",
  "maru-ni-kikko-ni-hanabishi": "form",
  "chuwa-ni-wari-kikko": "form",
  "chuwa-kirikomi": "form",
  "mokko-ni-agehacho": "form",
  kurusu: "form",
  "mitsu-kurusu": "form",
  "maru-ni-fumi": "form",
  "maru-ni-yatsu-wari-myoga": "form",
};

/** A frame variant's plain twin, where the parts name two crests: the left and the right manji, the 五三桐 and the 五七桐, the fan and the five-rib fan, and the plain and the Kaga plum bowl have the same parts. */
const TWIN_OF: Record<string, string> = {
  "hosowa-ni-hishi-yotsume": "hishi-yotsume",
  "mitsu-ogi": "mitsu-shiri-awase-ogi",
  "chuwa-ni-tama": "kokumochi-hoju",
  "futowa-ni-tsuru-katabami": "tsuru-katabami",
  "maru-ni-ken-katabami": "ken-katabami",
  "maru-ni-jakushu-katabami": "ken-katabami",
  "maru-ni-kaji-no-ha": "kaji-no-ha",
  "maru-ni-daki-kaji-no-ha": "daki-kaji-no-ha",
  "chuwa-ni-hitotsu-itayagai": "itayagai",
  "itowa-ni-takara-musubi": "kaku-takara-musubi",
  "chuwa-ni-mitsu-karigane": "kumiawase-mitsu-karigane",
  "maru-ni-igeta": "igeta",
  "maru-ni-jumonji": "jumonji",
  "maru-ni-juji": "jumonji",
  "maru-ni-asa-no-ha": "asa-no-ha",
  "maru-ni-kiku-bishi": "kiku-bishi",
  "maru-ni-juroku-yae-giku": "juroku-yae-giku",
  "itowa-ni-kiku-bishi": "kiku-bishi",
  "maru-ni-chigai-takanoha": "chigai-takanoha",
  "maru-ni-chigai-ya": "chigai-ya",
  "maru-ni-hitotsu-matsu": "hitotsu-matsu",
  "maru-ni-hitotsu-bishi": "hitotsu-bishi",
  "maru-ni-mitsuba-aoi": "mitsuba-aoi",
  "maru-ni-izutsu": "izutsu",
  "itowa-ni-hanabishi": "hanabishi",
  "maru-ni-kuginuki": "kuginuki",
  "maru-ni-chigai-kuginuki": "chigai-kuginuki",
  "maru-ni-yae-ume": "yae-ume",
  "maru-ni-yukimochi-ne-zasa": "yukimochi-ne-zasa",
  "maru-ni-kasane-sangai-bishi": "kasane-sangai-bishi",
  "maru-ni-chigai-ogi": "chigai-ogi",
  "maru-ni-sumitate-izutsu": "sumitate-izutsu",
  "maru-ni-mitsu-rinpo": "mitsu-rinpo",
  "maru-ni-inazumabishi": "inazumabishi",
  "maru-ni-sumitate-inazuma": "sumitate-inazuma",
  "maru-ni-tachi-aoi": "tachi-aoi",
  "hosowa-ni-hana-warabi": "hana-warabi",
  "maru-ni-hana-warabi": "hana-warabi",
  "maru-ni-kuyo": "kuyo", "maru-ni-yamazakura": "yamazakura", "maru-ni-fundo": "fundo", "maru-ni-roku-mon-sen": "roku-mon-sen", "maru-ni-hinomaru-ogi": "hinomaru-ogi", "maru-ni-yae-kikyo": "yae-kikyo", "maru-ni-tsuru-gashiwa": "tsuru-gashiwa", "maru-ni-shiho-hanabishi": "shiho-hanabishi", "maru-ni-hira-yotsume": "hira-yotsume", "maru-ni-edo-nadeshiko": "edo-nadeshiko", "maru-ni-kara-mokko": "kara-mokko", "maru-ni-nadeshiko": "nadeshiko", "maru-ni-matsukawa-bishi": "matsukawa-bishi", "itowa-ni-mutsu-karahana": "mutsu-karahana", "itowa-ni-tsuta": "tsuta", "itowa-ni-itsutsu-tsuchi": "itsutsu-tsuchi", "hosowa-ni-yotsu-inazuma": "yotsu-inazuma", "maru-ni-itsutsu-choji": "itsutsu-choji", "maru-ni-mitsu-goma": "mitsu-goma", "maru-ni-mitsume": "mitsume", "maru-ni-hitotsu-cha-no-mi": "hitotsu-cha-no-mi", "maru-ni-chigai-gashiwa": "chigai-gashiwa", "maru-ni-ken-mokko": "ken-mokko", "maru-ni-genji-guruma": "genji-guruma", "maru-ni-yatsu-yaguruma": "yatsu-yaguruma", "maru-ni-hanabishi": "hanabishi", "maru-ni-agari-fuji": "agari-fuji", "maru-ni-chigai-kama": "chigai-kama", "maru-ni-daki-omodaka": "daki-omodaka", "maru-ni-sakura": "sakura", "maru-ni-sasa-rindo": "sasa-rindo", "maru-ni-ken-umebachi": "ken-umebachi", "maru-ni-daki-gashiwa": "daki-gashiwa", "maru-ni-sagari-fuji": "sagari-fuji", "chuwa-ni-karahana": "karahana", "maru-ni-kikyo": "kikyo", "maru-ni-mokko": "mokko", "iori-mokko": "mokko", "maru-ni-hidari-manji": "hidari-manji", "maru-ni-gosan-no-kiri": "gosan-no-kiri", "maru-ni-goshichi-no-kiri": "goshichi-no-kiri", "maru-ni-gosan-oni-kiri": "gosan-oni-kiri", "maru-ni-gohonbone-ogi": "gohonbone-ogi", "maru-ni-ume-bachi": "ume-bachi", "maru-ni-wari-bishi": "wari-bishi", "maru-ni-mitsu-uroko": "mitsu-uroko", "kikko-ni-hanabishi": "hanabishi", "maru-ni-tsuta": "tsuta", "maru-ni-daki-myoga": "daki-myoga", "maru-ni-yatsu-wari-myoga": "daki-myoga", "maru-ni-yotsume": "yoko-yotsume", "maru-ni-uchiwa": "uchiwa", "maru-ni-karigane": "karigane", "maru-ni-agehacho": "agehacho", "maru-ni-katabami": "katabami", "kikko-ni-katabami": "katabami", "maru-ni-mitsu-icho": "mitsu-icho", "maru-ni-mitsu-gashiwa": "mitsu-gashiwa", "kikko-ni-mitsu-gashiwa": "mitsu-gashiwa", "hosowa-ni-imo-kashiwa": "imo-kashiwa", "maru-ni-mitsu-chigiri": "mitsu-chigiri", "maru-ni-nashi-no-kiriguchi": "nashi-no-kiriguchi", "maru-ni-tachibana": "tachibana", "maru-ni-suhama": "suhama", "maru-ni-sekichiku": "sekichiku", "maru-ni-ryugo": "ryugo", "itowa-ni-hitotsu-cha-no-mi": "hitotsu-cha-no-mi", "maru-ni-choban": "choban", "hosowa-ni-musubi-yotsume": "musubi-yotsume", "maru-ni-musubi-karigane": "musubi-karigane", "maru-ni-toki-kikyo": "toki-kikyo", "maru-ni-migi-manji": "migi-manji", "maru-ni-mitsu-kohone": "mitsu-kohone" };

/** A place among the crests of one kind and one count where the parts would put it elsewhere: the rings by their weight, the stacked lozenges plain first. */
const ORDER_HINT: Record<string, number> = { "hyojun-hosowa": 0.9, hosowa: 1, chuwa: 2, "hyojun-futowa": 2.4, futowa: 2.5, kokumochi: 3, "sangai-bishi": 1, "kasane-sangai-bishi": 2, "inari-bato": 1, "horai-kame": 1, "eda-maru-no-hisago": 1 };

/** The order of the frames among those of one crest: the thin ring, the medium ring, then the shaped frames. */
const FRAME_ORDER = ["none", "ring-thread", "ring-thin", "ring-medium", "ring-thick", "zigzag", "hexagon", "mokko"];

/** An arrangement that is only the count's way of being set out: one alone, or turned about the centre. */
const NEUTRAL = new Set(["single", "radial"]);

/** Where a crest stands. */
export interface Placement {
  family: string;
  /** The crest this is a variant of: for a frame variant its twin with no frame, for every other crest the family's base. */
  base: string;
  variantKind: VariantKind;
  /** Its place among the crests of its kind in its family, from 1. */
  variantRank: number;
  /** Where it stands among the crests of its family, from 0: the order of the books, which `variantKind` and `variantRank` give but for a frame variant of a crest that stands after the frames (see `placeAll`). */
  position: number;
}

const sameMotifs = (a: CrestDef, b: CrestDef): boolean => JSON.stringify(a.motifs) === JSON.stringify(b.motifs);
const countOf = (def: CrestDef): number => def.motifs[0].count;
const turnOf = (def: CrestDef): number => (def.motifs[0].turn === "right" ? 1 : 0);

/** The family of a crest, or a problem. */
export const familyOf = (def: CrestDef): string | undefined => FAMILY_OF[def.id] ?? MOTIF_FAMILY[def.motifs[0].motif];

/**
 * Every crest's place, with the problems found. A crest is a frame variant when a crest of its family has the same motifs and no frame
 * (its twin) and nothing says otherwise; else it is a combination when it has a motif the base has not, an arrangement when it is set
 * out differently from the base, a count when it has more or fewer of the motif, and a form when only its turn or its drawing differs.
 */
export const placeAll = (defs: readonly CrestDef[]): { places: Map<string, Placement>; problems: string[] } => {
  const problems: string[] = [];
  const byId = new Map(defs.map((def) => [def.id, def]));
  const home = new Map<string, string>();
  for (const def of defs) {
    const id = familyOf(def);
    if (id === undefined || !FAMILIES_BY_ID.has(id)) problems.push(`${def.id}: no family for its motif ${def.motifs[0].motif}: add it to MOTIF_FAMILY or FAMILY_OF in scripts/crests/families.ts`);
    else home.set(def.id, id);
  }
  for (const one of FAMILIES) {
    const base = byId.get(one.base);
    if (base === undefined) problems.push(`family ${one.id}: its base ${one.base} is not a crest`);
    else if (home.get(base.id) !== one.id) problems.push(`family ${one.id}: its base ${one.base} is in ${home.get(base.id)}`);
    if (![...home.values()].includes(one.id)) problems.push(`family ${one.id}: no crest is in it`);
  }
  if (problems.length > 0) return { places: new Map(), problems };

  const members = (id: string): CrestDef[] => defs.filter((def) => home.get(def.id) === id);
  const twinOf = (def: CrestDef): CrestDef | undefined => {
    if (def.frame === "none") return undefined;
    const named = TWIN_OF[def.id];
    if (named !== undefined) return byId.get(named);
    const twins = members(home.get(def.id) as string).filter((other) => other.frame === "none" && sameMotifs(other, def));
    if (twins.length > 1) problems.push(`${def.id}: more than one twin (${twins.map((one) => one.id).join(", ")}): name one in TWIN_OF`);

    return twins[0];
  };
  const kindOf = (def: CrestDef, base: CrestDef): VariantKind => {
    if (def.id === base.id) return "base";
    const set = (one: CrestDef): Set<string> => new Set(one.motifs.map((use) => use.motif));
    const mine = set(def);
    const theirs = set(base);
    if (KIND_OF[def.id] !== undefined) return KIND_OF[def.id];
    if (twinOf(def) !== undefined) return "frame";
    if ([...theirs].every((motif) => mine.has(motif)) && mine.size > theirs.size) return "combination";
    if ([...mine].some((motif) => !theirs.has(motif))) return "form";
    const here = def.motifs[0];
    const there = base.motifs[0];
    if (here.arrangement !== there.arrangement && !(NEUTRAL.has(here.arrangement) && NEUTRAL.has(there.arrangement))) return "arrangement";
    if (here.count !== there.count) return "count";

    return "form";
  };

  const places = new Map<string, Placement>();
  const order = (these: CrestDef[], keyOf: (def: CrestDef) => number[]): CrestDef[] =>
    these.sort((a, b) => {
      const ka = keyOf(a);
      const kb = keyOf(b);
      for (let at = 0; at < ka.length; at += 1) if (ka[at] !== kb[at]) return ka[at] - kb[at];

      return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
    });
  for (const one of FAMILIES) {
    const base = byId.get(one.base) as CrestDef;
    const all = members(one.id);
    const kinds = new Map(all.map((def) => [def.id, kindOf(def, base)]));
    const sorted = new Map<VariantKind, CrestDef[]>();
    // The crests that are not frame variants first, each kind by the hint, the count and the turn; where each stands in the whole family is its standing.
    const standing = new Map<string, number>();
    for (const kind of VARIANT_KINDS.filter((one) => one !== "frame")) {
      const these = order(all.filter((def) => kinds.get(def.id) === kind), (def) => [countOf(def), ORDER_HINT[def.id] ?? 0, turnOf(def)]);
      sorted.set(kind, these);
      these.forEach((def, at) => standing.set(def.id, VARIANT_KINDS.indexOf(kind) * 1000 + at + 1));
    }
    // A frame variant stands where its plain twin does, then by its frame: the thin ring, the medium ring, the shaped frames.
    sorted.set("frame", order(all.filter((def) => kinds.get(def.id) === "frame"), (def) => [standing.get((twinOf(def) as CrestDef).id) ?? 0, FRAME_ORDER.indexOf(def.frame)]));
    // The books' order, but a frame variant never stands before its own plain twin: where the twin stands after the frames (an arrangement,
    // a combination, a house's variant), the frame variants follow it, the thin ring first.
    const late = (def: CrestDef): boolean => VARIANT_KINDS.indexOf(kinds.get((twinOf(def) as CrestDef).id) as VariantKind) > VARIANT_KINDS.indexOf("frame");
    const frames = sorted.get("frame") as CrestDef[];
    const sequence: CrestDef[] = [];
    for (const kind of VARIANT_KINDS) {
      if (kind === "frame") sequence.push(...frames.filter((def) => !late(def)));
      else for (const def of sorted.get(kind) as CrestDef[]) sequence.push(def, ...frames.filter((frame) => late(frame) && (twinOf(frame) as CrestDef).id === def.id));
    }
    for (const [kind, these] of sorted) these.forEach((def, at) => places.set(def.id, { family: one.id, base: kind === "frame" ? (twinOf(def) as CrestDef).id : one.base, variantKind: kind, variantRank: at + 1, position: sequence.indexOf(def) }));
  }

  return { places, problems };
};
