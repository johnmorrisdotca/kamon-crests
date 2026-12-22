// Warrior houses with recorded use of crests in the catalogue. Each link cites the record of that use.
import type { WarriorHouse } from "../../src/manifest.types.ts";

const WIKIPEDIA = { en: "Japanese Wikipedia", ja: "日本語版ウィキペディア" };
const HARIMAYA = { en: "Harimaya", ja: "播磨屋" };

export const WARRIOR_HOUSES: readonly WarriorHouse[] = [
  {
    id: "akechi", en: "Akechi", ja: "明智", reading: "あけち",
    about: { en: "A branch of the Mino Toki that included Akechi Mitsuhide.", ja: "美濃の土岐家の分家で、明智光秀を出しました。" },
    crests: [
      { id: "kikyo", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%98%8E%E6%99%BA%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "akiyama", en: "Akiyama", ja: "秋山", reading: "あきやま",
    about: { en: "A Kai Genji house that included the Takeda general Akiyama Nobutomo.", ja: "甲斐源氏の一族で、武田の武将の秋山信友を出しました。" },
    crests: [
      { id: "sangai-bishi", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E7%A7%8B%E5%B1%B1%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "amago", en: "Amago", ja: "尼子", reading: "あまご",
    about: { en: "Sengoku lords of Izumo, a branch of the Kyogoku.", ja: "出雲を治めた戦国大名で、京極家の分家です。" },
    crests: [
      { id: "hira-yotsume", sources: [
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/amago_k.html" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%B0%BC%E5%AD%90%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "ando", en: "Ando", ja: "安藤", reading: "あんどう",
    about: { en: "A house with one line as fudai daimyo of Iwakitaira and another as senior retainers of Kii at Tanabe.", ja: "磐城平の譜代大名になった家と、紀州藩の家老として田辺を治めた家があります。" },
    crests: [
      { id: "agari-fuji", sources: [
        { title: { en: "Kisetsu Mimiyori Information", ja: "季節の耳より情報局" }, url: "https://kisetsumimiyori.com/iwakitairahan/" },
        { title: HARIMAYA, url: "http://www.harimaya.com/o_kamon1/daimyo/dm_mon/table.html" },
      ] },
    ],
  },
  {
    id: "asano", en: "Asano", ja: "浅野", reading: "あさの",
    about: { en: "Daimyo of Hiroshima, with a branch that ruled Ako until 1701.", ja: "広島藩主の家で、分家は1701年まで赤穂を治めました。" },
    crests: [
      { id: "chigai-takanoha", sources: [
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/asano_k.html" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%B5%85%E9%87%8E%E6%B0%8F" },
      ] },
      { id: "maru-ni-chigai-takanoha", sources: [
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/asano_k.html" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E9%B7%B9%E3%81%AE%E7%BE%BD" },
      ] },
      { id: "geishu-takanoha", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%B5%85%E9%87%8E%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/asano_k.html" },
      ] },
    ],
  },
  {
    id: "ashikaga", en: "Ashikaga", ja: "足利", reading: "あしかが",
    about: { en: "The house that led the Muromachi shogunate.", ja: "室町幕府の将軍を出した家です。" },
    crests: [
      { id: "futatsu-hikiryo", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E8%B6%B3%E5%88%A9%E6%B0%8F" },
      ] },
      { id: "ni-hikiryo", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E8%B6%B3%E5%88%A9%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "azai", en: "Azai", ja: "浅井", reading: "あざい",
    about: { en: "Sengoku lords of northern Omi based at Odani Castle.", ja: "戦国時代に小谷城を拠点に近江の北部を治めました。" },
    crests: [
      { id: "mitsumori-kikko-ni-hanabishi", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%B5%85%E4%BA%95%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/asai_k.html" },
      ] },
    ],
  },
  {
    id: "chiba", en: "Chiba", ja: "千葉", reading: "ちば",
    about: { en: "Lords of Shimosa from the Kamakura through the Sengoku period.", ja: "鎌倉時代から戦国時代にかけて下総を治めました。" },
    crests: [
      { id: "kuyo", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%8D%83%E8%91%89%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/tiba_k.html" },
        { title: { en: "Chiba City", ja: "千葉市" }, url: "https://www.city.chiba.jp/chiba-shi/about/qa.html" },
      ] },
      { id: "tsuki-hoshi", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%8D%83%E8%91%89%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/tiba_k.html" },
      ] },
    ],
  },
  {
    id: "date", en: "Date", ja: "伊達", reading: "だて",
    about: { en: "Daimyo of Sendai through the Edo period.", ja: "江戸時代に仙台藩を治めた大名の家です。" },
    crests: [
      { id: "kuyo", sources: [
        { title: { en: "Japanese Heraldry (National Diet Library)", ja: "日本紋章学（国立国会図書館）" }, url: "https://dl.ndl.go.jp/pid/1879378/1/195" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/date_k.html" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E4%BC%8A%E9%81%94%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "endo", en: "Endo", ja: "遠藤", reading: "えんどう",
    about: { en: "Daimyo of Gujo and later Mikami.", ja: "郡上藩を治め、のちに三上藩の藩主となりました。" },
    crests: [
      { id: "kikko-hanabishi", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E9%81%A0%E8%97%A4%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/endou_k.html" },
      ] },
    ],
  },
  {
    id: "fukushima", en: "Fukushima", ja: "福島", reading: "ふくしま",
    about: { en: "The house of Fukushima Masanori, daimyo of Hiroshima until 1619.", ja: "1619年まで広島を治めた福島正則の家です。" },
    crests: [
      // Unconfirmed: the sources show a water plantain, and the house's own form (福島沢瀉) may differ from this one.
      { id: "omodaka", sources: [
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/hukusima.html" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%B2%A2%E7%80%89%E7%B4%8B" },
      ] },
      { id: "gosan-no-kiri", sources: [
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/hukusima.html" },
        { title: { en: "Japanese Heraldry (National Diet Library)", ja: "日本紋章学（国立国会図書館）" }, url: "https://dl.ndl.go.jp/pid/1879378/1/253" },
      ] },
    ],
  },
  {
    id: "hachisuka", en: "Hachisuka", ja: "蜂須賀", reading: "はちすか",
    about: { en: "Tozama daimyo of Tokushima.", ja: "徳島藩を治めた外様大名の家です。" },
    crests: [
      { id: "maru-ni-hidari-manji", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E8%9C%82%E9%A0%88%E8%B3%80%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/hatisuka.html" },
      ] },
    ],
  },
  {
    id: "hatakeyama", en: "Hatakeyama", ja: "畠山", reading: "はたけやま",
    about: { en: "An Ashikaga branch that served as deputies to the Muromachi shogun.", ja: "足利家の分家で、室町幕府で将軍を補佐する管領を務めました。" },
    crests: [
      { id: "futatsu-hikiryo", sources: [
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/hatake.html" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E7%95%A0%E5%B1%B1%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "hirano", en: "Hirano", ja: "平野", reading: "ひらの",
    about: { en: "The house of Hirano Nagayasu, lords of Tawaramoto.", ja: "平野長泰の家で、田原本を治めました。" },
    crests: [
      { id: "kuyo", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%B9%B3%E9%87%8E%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "hojo-kamakura", en: "Hojo (Kamakura)", ja: "北条", reading: "ほうじょう",
    about: { en: "The regents of the Kamakura shogunate.", ja: "鎌倉幕府で執権を務めた家です。" },
    crests: [
      { id: "mitsu-uroko", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%8C%97%E6%9D%A1%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www.harimaya.com/kamon/column/uroko.html" },
      ] },
    ],
  },
  {
    id: "hojo-odawara", en: "Hojo (Odawara)", ja: "後北条", reading: "ごほうじょう",
    about: { en: "Sengoku lords who ruled much of the Kanto from Odawara.", ja: "戦国時代に小田原を拠点に関東の広い地域を治めました。" },
    crests: [
      { id: "hojo-uroko", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%BE%8C%E5%8C%97%E6%9D%A1%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "honda", en: "Honda", ja: "本多", reading: "ほんだ",
    about: { en: "The house of Honda Tadakatsu, with fudai daimyo at Okazaki and elsewhere.", ja: "本多忠勝の家で、岡崎などを治めた譜代大名を出しました。" },
    crests: [
      { id: "tachi-aoi", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%9C%AC%E5%A4%9A%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/honda.html" },
      ] },
      { id: "maru-ni-tachi-aoi", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%9C%AC%E5%A4%9A%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "hori", en: "Hori", ja: "堀", reading: "ほり",
    about: { en: "The line of Hori Naomasa, with daimyo at Muramatsu, Suzaka, and Shiiya.", ja: "堀直政の系統で、村松藩、須坂藩、椎谷藩の藩主を出しました。" },
    crests: [
      { id: "kikko-hanabishi", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%A0%80%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "hosokawa", en: "Hosokawa", ja: "細川", reading: "ほそかわ",
    about: { en: "Muromachi shogunal deputies and later daimyo of Kumamoto.", ja: "室町幕府で管領を務め、のちに熊本藩を治めました。" },
    crests: [
      { id: "hosokawa-kuyo", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E7%B4%B0%E5%B7%9D%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www.harimaya.com/o_kamon1/daimyo/dm_mon/table.html" },
      ] },
    ],
  },
  {
    id: "hotta", en: "Hotta", ja: "堀田", reading: "ほった",
    about: { en: "Fudai daimyo of Sakura and councillors to the Tokugawa shoguns.", ja: "佐倉などを治めた譜代大名の家で、江戸幕府で老中を務めました。" },
    crests: [
      { id: "hotta-mokko", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%A0%80%E7%94%B0%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "ii", en: "Ii", ja: "井伊", reading: "いい",
    about: { en: "Fudai daimyo of Hikone.", ja: "彦根藩を治めた譜代大名の家です。" },
    crests: [
      { id: "hikone-tachibana", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E4%BA%95%E4%BC%8A%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/ii_k.html" },
      ] },
    ],
  },
  {
    id: "ikeda", en: "Ikeda", ja: "池田", reading: "いけだ",
    about: { en: "Tozama daimyo of Okayama and Tottori.", ja: "岡山藩と鳥取藩を治めた外様大名の家です。" },
    crests: [
      { id: "agehacho", sources: [
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/ikeda.html" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%B1%A0%E7%94%B0%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "imagawa", en: "Imagawa", ja: "今川", reading: "いまがわ",
    about: { en: "Lords of Suruga, a branch of the Ashikaga line.", ja: "駿河を治めた大名で、足利一門の家です。" },
    crests: [
      { id: "futatsu-hikiryo", sources: [
        { title: { en: "Japanese Heraldry (National Diet Library)", ja: "日本紋章学（国立国会図書館）" }, url: "https://dl.ndl.go.jp/pid/1879378/1/668" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/imaga_k.html" },
      ] },
    ],
  },
  {
    id: "inagaki", en: "Inagaki", ja: "稲垣", reading: "いながき",
    about: { en: "Fudai daimyo of Toba and other domains.", ja: "鳥羽藩などを治めた譜代大名の家です。" },
    crests: [
      { id: "inagaki-myoga", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E7%A8%B2%E5%9E%A3%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/inagaki.html" },
      ] },
    ],
  },
  {
    id: "ishibashi", en: "Ishibashi", ja: "石橋", reading: "いしばし",
    about: { en: "A branch of the Shiba line of the Ashikaga in the Muromachi period.", ja: "室町時代の足利一族で、斯波家から分かれました。" },
    crests: [
      { id: "futatsu-hikiryo", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E7%9F%B3%E6%A9%8B%E6%B0%8F" },
        { title: { en: "Japanese Heraldry (National Diet Library)", ja: "日本紋章学（国立国会図書館）" }, url: "https://dl.ndl.go.jp/pid/1879378/1/668" },
      ] },
    ],
  },
  {
    id: "ishida", en: "Ishida", ja: "石田", reading: "いしだ",
    about: { en: "The house of Ishida Mitsunari, lords of Sawayama.", ja: "佐和山を治めた石田三成の家です。" },
    crests: [
      { id: "kuyo", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E7%9F%B3%E7%94%B0%E4%B8%89%E6%88%90" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/isida_k.html" },
      ] },
    ],
  },
  {
    id: "ishikawa", en: "Ishikawa", ja: "石川", reading: "いしかわ",
    about: { en: "A family that included fudai daimyo of Ise-Kameyama and many shogunal retainers.", ja: "伊勢亀山藩の譜代大名や多くの旗本を出した家です。" },
    crests: [
      { id: "maru-ni-sasa-rindo", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E7%9F%B3%E5%B7%9D%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "itakura", en: "Itakura", ja: "板倉", reading: "いたくら",
    about: { en: "Fudai daimyo at Bitchu-Matsuyama and officials in Kyoto.", ja: "備中松山などを治めた譜代大名の家で、京都の守りも任されました。" },
    crests: [
      { id: "itakura-tomoe", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%9D%BF%E5%80%89%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/itakura.html" },
      ] },
    ],
  },
  {
    id: "ito", en: "Ito", ja: "伊東", reading: "いとう",
    about: { en: "Daimyo of Obi.", ja: "飫肥藩を治めた家です。" },
    crests: [
      { id: "iori-mokko", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E4%BC%8A%E6%9D%B1%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/itou_k.html" },
      ] },
    ],
  },
  {
    id: "kato", en: "Kato", ja: "加藤", reading: "かとう",
    about: { en: "Two distinct daimyo houses led by Kato Kiyomasa in Kumamoto and Kato Yoshiaki in Aizu.", ja: "熊本の加藤清正と会津の加藤嘉明は、別々の大名家を興しました。" },
    crests: [
      { id: "sagari-fuji", sources: [
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/katou.html" },
      ] },
      { id: "janome", sources: [
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/katou.html" },
        { title: { en: "Yatsushiro Municipal Museum", ja: "八代市立博物館" }, url: "https://www.city.yatsushiro.kumamoto.jp/museum/search/dtl.jsp?cgid=83&kid=94583&searchstr=" },
      ] },
    ],
  },
  {
    id: "kikuchi", en: "Kikuchi", ja: "菊池", reading: "きくち",
    about: { en: "Medieval lords of Higo whose northern branches used these crests.", ja: "中世に肥後を治めた一族で、ここに載せた紋は北の分家が使いました。" },
    crests: [
      { id: "maru-ni-chigai-takanoha", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E8%8F%8A%E6%B1%A0%E6%B0%8F" },
      ] },
      { id: "maru-ni-narabi-takanoha", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E8%8F%8A%E6%B1%A0%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/kikuti_k.html" },
      ] },
    ],
  },
  {
    id: "kinoshita", en: "Kinoshita", ja: "木下", reading: "きのした",
    about: { en: "Relatives of Hideyoshi's wife who became daimyo of Hiji and Ashimori.", ja: "秀吉の妻の親族で、日出藩と足守藩を治めました。" },
    crests: [
      { id: "daki-omodaka", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%B2%A2%E7%80%89%E7%B4%8B" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%9C%A8%E4%B8%8B%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "kudo", en: "Kudo", ja: "工藤", reading: "くどう",
    about: { en: "A warrior house with branches in Izu and Mutsu.", ja: "伊豆と陸奥に分かれていた武家です。" },
    crests: [
      { id: "iori-mokko", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%B7%A5%E8%97%A4%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/o_kudo_k.html" },
      ] },
    ],
  },
  {
    id: "kuroda", en: "Kuroda", ja: "黒田", reading: "くろだ",
    about: { en: "Tozama daimyo of Fukuoka.", ja: "福岡藩を治めた外様大名の家です。" },
    crests: [
      { id: "kokumochi", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E9%BB%92%E7%94%B0%E6%B0%8F" },
        { title: { en: "Fukuoka City Museum", ja: "福岡市博物館" }, url: "https://museum.city.fukuoka.jp/archives/collection/20/" },
      ] },
    ],
  },
  {
    id: "kyogoku", en: "Kyogoku", ja: "京極", reading: "きょうごく",
    about: { en: "A Sasaki branch that ruled Marugame and other domains.", ja: "佐々木一族の分家で、丸亀藩などを治めました。" },
    crests: [
      { id: "yotsume-yui", sources: [
        { title: { en: "Japanese Heraldry (National Diet Library)", ja: "日本紋章学（国立国会図書館）" }, url: "https://dl.ndl.go.jp/pid/1879378/1/692" },
      ] },
    ],
  },
  {
    id: "maeda", en: "Maeda", ja: "前田", reading: "まえだ",
    about: { en: "Tozama daimyo based at Kanazawa in Kaga.", ja: "金沢を拠点に加賀藩を治めた外様大名の家です。" },
    crests: [
      { id: "ken-umebachi", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%AF%8C%E5%B1%B1%E8%97%A9" },
      ] },
      { id: "kaga-umebachi", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%89%8D%E7%94%B0%E6%B0%8F" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%A4%A7%E8%81%96%E5%AF%BA%E8%97%A9" },
      ] },
    ],
  },
  {
    id: "matsudaira", en: "Matsudaira", ja: "松平", reading: "まつだいら",
    about: { en: "A clan that included Tokugawa relatives and fudai daimyo.", ja: "徳川家の親族や譜代大名を出した一族です。" },
    crests: [
      // Unconfirmed: the cited article shows the ringed form (丸に三つ葉葵) only.
      { id: "mitsuba-aoi", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%9D%BE%E5%B9%B3%E6%B0%8F" },
      ] },
      { id: "maru-ni-mitsuba-aoi", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%9D%BE%E5%B9%B3%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "matsura", en: "Matsura", ja: "松浦", reading: "まつら",
    about: { en: "Tozama daimyo of Hirado.", ja: "平戸藩を治めた外様大名の家です。" },
    crests: [
      { id: "hirado-kaji", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%9D%BE%E6%B5%A6%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/matura.html" },
      ] },
    ],
  },
  {
    id: "miura", en: "Miura", ja: "三浦", reading: "みうら",
    about: { en: "Medieval lords in Sagami with later daimyo branches.", ja: "中世に相模で力を持ち、のちに大名も出した一族です。" },
    crests: [
      { id: "mitsu-hikiryo", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E4%B8%89%E6%B5%A6%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/miura_k.html" },
      ] },
      { id: "maru-ni-mitsu-hikiryo", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E4%B8%89%E6%B5%A6%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "mizuno", en: "Mizuno", ja: "水野", reading: "みずの",
    about: { en: "Fudai daimyo at Fukuyama, Okazaki, and other domains.", ja: "福山藩や岡崎藩などを治めた譜代大名の家です。" },
    crests: [
      { id: "omodaka", sources: [
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/mizuno.html" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%B0%B4%E9%87%8E%E6%B0%8F" },
        { title: { en: "Japanese Heraldry (National Diet Library)", ja: "日本紋章学（国立国会図書館）" }, url: "https://dl.ndl.go.jp/pid/1879378/1/322" },
      ] },
    ],
  },
  {
    id: "mochizuki", en: "Mochizuki", ja: "望月", reading: "もちづき",
    about: { en: "A Shinano warrior house of the Shigeno clan.", ja: "信濃の滋野一族に属する武家です。" },
    crests: [
      { id: "sagari-fuji", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%9C%9B%E6%9C%88%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/motizuki.html" },
      ] },
    ],
  },
  {
    id: "mori-choshu", en: "Mori (Choshu)", ja: "毛利", reading: "もうり",
    about: { en: "Tozama daimyo of Choshu based at Hagi.", ja: "萩を拠点に長州藩を治めた外様大名の家です。" },
    crests: [
      { id: "ichimonji-mitsuboshi", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%AF%9B%E5%88%A9%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/mouri.html" },
      ] },
    ],
  },
  {
    id: "mori-mino", en: "Mori (Mino)", ja: "森", reading: "もり",
    about: { en: "A Mino house that served Oda Nobunaga and later held the Ako domain.", ja: "美濃の家で織田信長に仕え、のちに赤穂藩を治めました。" },
    crests: [
      { id: "tsuru-no-maru", sources: [
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/mori_k.html" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%A3%AE%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "nakagawa", en: "Nakagawa", ja: "中川", reading: "なかがわ",
    about: { en: "Tozama daimyo of Oka.", ja: "岡藩を治めた外様大名の家です。" },
    crests: [
      { id: "daki-gashiwa", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E4%B8%AD%E5%B7%9D%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/nakagawa.html" },
      ] },
    ],
  },
  {
    id: "niwa", en: "Niwa", ja: "丹羽", reading: "にわ",
    about: { en: "The house of Niwa Nagahide, later daimyo of Nihonmatsu.", ja: "丹羽長秀の家で、のちに二本松藩を治めました。" },
    crests: [
      { id: "niwa-chigai-bo", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E4%B8%B9%E7%BE%BD%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/niwa_k.html" },
      ] },
    ],
  },
  {
    id: "oda-owari", en: "Oda", ja: "織田", reading: "おだ",
    about: { en: "Nobunaga's house in Owari, with later daimyo branches.", ja: "尾張の織田信長の家で、のちに分家から大名も出ました。" },
    crests: [
      { id: "oda-mokko", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E7%B9%94%E7%94%B0%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "oda-hitachi", en: "Oda (Hitachi)", ja: "小田", reading: "おだ",
    about: { en: "Lords in Hitachi from the Kamakura through the Sengoku period.", ja: "鎌倉時代から戦国時代にかけて常陸にいた領主の家です。" },
    crests: [
      { id: "suhama", sources: [
        { title: HARIMAYA, url: "http://www.harimaya.com/kamon/column/suhama.html" },
      ] },
    ],
  },
  {
    id: "ogasawara", en: "Ogasawara", ja: "小笠原", reading: "おがさわら",
    about: { en: "Shugo of Shinano who later ruled Kokura as daimyo.", ja: "信濃の守護を務め、江戸時代には小倉藩を治めました。" },
    crests: [
      { id: "sangai-bishi", sources: [
        { title: { en: "Japanese Heraldry (National Diet Library)", ja: "日本紋章学（国立国会図書館）" }, url: "https://dl.ndl.go.jp/pid/1879378/1/656" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/ogasa_k.html" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%B0%8F%E7%AC%A0%E5%8E%9F%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "okubo", en: "Okubo", ja: "大久保", reading: "おおくぼ",
    about: { en: "Fudai daimyo of Odawara.", ja: "小田原藩を治めた譜代大名の家です。" },
    crests: [
      { id: "okubo-fuji", sources: [
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/okubo_k.html" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%A4%A7%E4%B9%85%E4%BF%9D%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "ota", en: "Ota", ja: "太田", reading: "おおた",
    about: { en: "The line of Ota Dokan, with fudai daimyo at Kakegawa.", ja: "太田道灌の系統で、掛川藩を治めた譜代大名を出しました。" },
    crests: [
      { id: "kikyo", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%A4%AA%E7%94%B0%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/ota_k.html" },
      ] },
    ],
  },
  {
    id: "saito-mino", en: "Saito (Mino)", ja: "斎藤", reading: "さいとう",
    about: { en: "Deputy governors of Mino in the Muromachi period.", ja: "室町時代に美濃の守護代を務めた家です。" },
    crests: [
      { id: "nadeshiko", sources: [
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/saito_k.html" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%96%8E%E8%97%A4%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "sakai", en: "Sakai", ja: "酒井", reading: "さかい",
    about: { en: "Fudai daimyo of Shonai, Himeji, Obama, and other domains.", ja: "庄内藩、姫路藩、小浜藩などを治めた譜代大名の家です。" },
    crests: [
      { id: "ken-katabami", sources: [
        { title: HARIMAYA, url: "http://www.harimaya.com/kamon/column/katabami.html" },
        { title: { en: "Japanese Heraldry (National Diet Library)", ja: "日本紋章学（国立国会図書館）" }, url: "https://dl.ndl.go.jp/pid/1879378/1/316" },
      ] },
      { id: "sakai-katabami", sources: [
        { title: { en: "German Wikipedia", ja: "ドイツ語版ウィキペディア" }, url: "https://de.wikipedia.org/wiki/Sakai_%28Klan%29" },
      ] },
    ],
  },
  {
    id: "sanada", en: "Sanada", ja: "真田", reading: "さなだ",
    about: { en: "A Sengoku house of Shinano that later ruled Matsushiro.", ja: "信濃の戦国時代の武家で、のちに松代藩を治めました。" },
    crests: [
      { id: "musubi-karigane", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E7%9C%9F%E7%94%B0%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/sanada_k.html" },
      ] },
      { id: "roku-mon-sen", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E7%9C%9F%E7%94%B0%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/sanada_k.html" },
      ] },
    ],
  },
  {
    id: "sasaki", en: "Sasaki", ja: "佐々木", reading: "ささき",
    about: { en: "An Omi Genji clan that included the Rokkaku and Kyogoku lines.", ja: "近江の源氏の一族で、六角家や京極家が出ました。" },
    crests: [
      { id: "yotsume-yui", sources: [
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/rokkaku.html" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E4%BD%90%E3%80%85%E6%9C%A8%E6%B0%8F" },
      ] },
      { id: "hira-yotsume", sources: [
        { title: { en: "Japanese Heraldry (National Diet Library)", ja: "日本紋章学（国立国会図書館）" }, url: "https://dl.ndl.go.jp/pid/1879378/1/692" },
      ] },
    ],
  },
  {
    id: "satake", en: "Satake", ja: "佐竹", reading: "さたけ",
    about: { en: "Lords of Hitachi who later ruled Kubota in Akita.", ja: "常陸の領主で、のちに秋田の久保田藩を治めました。" },
    crests: [
      { id: "hinomaru-ogi", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E4%BD%90%E7%AB%B9%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/satake_k.html" },
      ] },
    ],
  },
  {
    id: "shimazu", en: "Shimazu", ja: "島津", reading: "しまづ",
    about: { en: "Tozama daimyo of Satsuma.", ja: "薩摩藩を治めた外様大名の家です。" },
    crests: [
      { id: "maru-ni-juji", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%B3%B6%E6%B4%A5%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/simazu.html" },
      ] },
      { id: "maru-ni-jumonji", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%B3%B6%E6%B4%A5%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "so", en: "So", ja: "宗", reading: "そう",
    about: { en: "Lords of Tsushima, including through the Edo period.", ja: "対馬を治めた家で、江戸時代も藩主を務めました。" },
    crests: [
      { id: "yotsume-yui", sources: [
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/sou_k.html" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%AE%97%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "soma", en: "Soma", ja: "相馬", reading: "そうま",
    about: { en: "A branch of the Chiba that ruled the Nakamura domain in Mutsu.", ja: "千葉家の分家で、陸奥の中村藩を治めました。" },
    crests: [
      { id: "kuyo", sources: [
        { title: { en: "Japanese Heraldry (National Diet Library)", ja: "日本紋章学（国立国会図書館）" }, url: "https://dl.ndl.go.jp/pid/1879378/1/195" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/souma_k.html" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E7%9B%B8%E9%A6%AC%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "tachibana", en: "Tachibana", ja: "立花", reading: "たちばな",
    about: { en: "Daimyo of Yanagawa.", ja: "柳川藩を治めた家です。" },
    crests: [
      { id: "gion-mamori", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E7%AB%8B%E8%8A%B1%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/tati_k.html" },
      ] },
    ],
  },
  {
    id: "takeda", en: "Takeda", ja: "武田", reading: "たけだ",
    about: { en: "Lords of Kai whose leaders included Takeda Shingen.", ja: "甲斐を治めた家で、武田信玄を出しました。" },
    crests: [
      { id: "hanabishi", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E7%94%B2%E6%96%90%E6%AD%A6%E7%94%B0%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/takeda.html" },
      ] },
      { id: "takeda-bishi", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E7%94%B2%E6%96%90%E6%AD%A6%E7%94%B0%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/takeda.html" },
      ] },
    ],
  },
  {
    id: "todo", en: "Todo", ja: "藤堂", reading: "とうどう",
    about: { en: "The house of Todo Takatora, daimyo of Tsu in Ise.", ja: "藤堂高虎の家で、伊勢の津藩を治めました。" },
    crests: [
      { id: "todo-tsuta", sources: [
        { title: HARIMAYA, url: "http://www.harimaya.com/kamon/column/tsuta.html" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E8%97%A4%E5%A0%82%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "toki", en: "Toki", ja: "土岐", reading: "とき",
    about: { en: "Governors of Mino in the Muromachi period and later daimyo of Numata.", ja: "室町時代に美濃の守護を務め、のちに沼田藩を治めました。" },
    crests: [
      { id: "kikyo", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%A1%94%E6%A2%97%E7%B4%8B" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%9C%9F%E5%B2%90%E6%B0%8F" },
      ] },
      { id: "toki-kikyo", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%9C%9F%E5%B2%90%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/toki_k.html" },
      ] },
    ],
  },
  {
    id: "tokugawa", en: "Tokugawa", ja: "徳川", reading: "とくがわ",
    about: { en: "The house that led the Edo shogunate.", ja: "江戸幕府の将軍を出した家です。" },
    crests: [
      // Unconfirmed: the cited article shows the house's crest without saying it is used unringed.
      { id: "mitsuba-aoi", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%BE%B3%E5%B7%9D%E6%B0%8F" },
      ] },
      { id: "maru-ni-mitsuba-aoi", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%BE%B3%E5%B7%9D%E6%B0%8F" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%9D%BE%E5%B9%B3%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "toyotomi", en: "Toyotomi", ja: "豊臣", reading: "とよとみ",
    about: { en: "The house founded by Toyotomi Hideyoshi.", ja: "豊臣秀吉が興した家です。" },
    crests: [
      { id: "gosan-no-kiri", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%A1%90%E7%B4%8B" },
      ] },
      { id: "goshichi-no-kiri", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%A1%90%E7%B4%8B" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E8%B1%8A%E8%87%A3%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/toyo_k.html" },
      ] },
    ],
  },
  {
    id: "tsuchiya", en: "Tsuchiya", ja: "土屋", reading: "つちや",
    about: { en: "Daimyo of Tsuchiura.", ja: "土浦藩を治めた家です。" },
    crests: [
      { id: "kuyo", sources: [
        { title: { en: "Tsuchiura City", ja: "土浦市" }, url: "https://www.city.tsuchiura.lg.jp/data/doc/1672041727_doc_159_0.pdf" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%9C%9F%E5%B1%8B%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "tsutsui", en: "Tsutsui", ja: "筒井", reading: "つつい",
    about: { en: "Sengoku lords of Yamato whose leaders included Tsutsui Junkei.", ja: "戦国時代に大和を治めた家で、筒井順慶を出しました。" },
    crests: [
      { id: "ume-bachi", sources: [
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/tutui_k.html" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E7%AD%92%E4%BA%95%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "uchida", en: "Uchida", ja: "内田", reading: "うちだ",
    about: { en: "Daimyo of Omigawa.", ja: "小見川藩を治めた家です。" },
    crests: [
      { id: "uchida-kutsuwa", sources: [
        { title: { en: "Kisetsu Mimiyori Information", ja: "季節の耳より情報局" }, url: "https://kisetsumimiyori.com/omigawahan/" },
        { title: { en: "Meimeihata Family Crest Dictionary", ja: "命名旗の家紋事典" }, url: "https://meimeihata.com/blog/home/topic-monyo/syoubumon/kutuwa/" },
      ] },
    ],
  },
  {
    id: "uesugi", en: "Uesugi", ja: "上杉", reading: "うえすぎ",
    about: { en: "Deputies in the Muromachi Kanto, then lords of Echigo and Yonezawa.", ja: "室町時代に関東管領を務め、越後や米沢を治めました。" },
    crests: [
      { id: "uesugi-zasa", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E4%B8%8A%E6%9D%89%E6%B0%8F" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/e_uesugi.html" },
      ] },
    ],
  },
  {
    id: "wada", en: "Wada", ja: "和田", reading: "わだ",
    about: { en: "The Koka house of Wada Koremasa, later retainers of the Tokugawa.", ja: "甲賀の和田惟政の家で、のちに徳川家に仕えました。" },
    crests: [
      { id: "shichiyo", sources: [
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/wada_k.html" },
      ] },
    ],
  },
  {
    id: "wakisaka", en: "Wakisaka", ja: "脇坂", reading: "わきさか",
    about: { en: "Daimyo of Tatsuno in Harima from 1672 to the Meiji Restoration.", ja: "1672年から明治維新まで、播磨の龍野藩を治めました。" },
    crests: [
      { id: "wachigai", sources: [
        { title: { en: "Japanese Heraldry (National Diet Library)", ja: "日本紋章学（国立国会図書館）" }, url: "https://dl.ndl.go.jp/pid/1879378/1/697" },
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/wakisa_k.html" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E8%84%87%E5%9D%82%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "watanabe", en: "Watanabe", ja: "渡辺", reading: "わたなべ",
    about: { en: "A warrior clan of the Saga Genji based in Settsu.", ja: "摂津を拠点とした嵯峨源氏の武家です。" },
    crests: [
      // Unconfirmed: the cited article shows 三つ星に一文字 and does not say it has this ring.
      { id: "chuwa-ni-mitsu-boshi-ni-ichi-no-ji", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%B8%A1%E8%BE%BA%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "yagyu", en: "Yagyu", ja: "柳生", reading: "やぎゅう",
    about: { en: "Daimyo of Yagyu in Yamato and sword teachers to the Tokugawa shoguns.", ja: "大和の柳生藩主で、徳川将軍家の剣術の指南役を務めました。" },
    crests: [
      { id: "yagyu-gasa", sources: [
        { title: HARIMAYA, url: "http://www2.harimaya.com/sengoku/html/yagyu_k.html" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%9F%B3%E7%94%9F%E6%B0%8F" },
      ] },
    ],
  },
  {
    id: "yamauchi-tosa", en: "Yamauchi (Tosa)", ja: "山内", reading: "やまうち",
    about: { en: "Tozama daimyo of Tosa.", ja: "土佐藩を治めた外様大名の家です。" },
    crests: [
      { id: "mitsu-gashiwa", sources: [
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E6%9F%8F%E7%B4%8B" },
        { title: WIKIPEDIA, url: "https://ja.wikipedia.org/wiki/%E5%B1%B1%E5%86%85%E4%B8%80%E8%B1%8A" },
      ] },
    ],
  },
];
