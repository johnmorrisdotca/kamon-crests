# String changes (ja)

New and changed rows since `v1.30.0`.
[Review index](README.md).

| Where | 日本語 | English |
| --- | --- | --- |
| term `zigzag` | 山形の枠 (やまがたのわく) | Zigzag frame |
| term `zigzag` about | 山と谷を交互に並べて図柄を囲む枠です。 | A band of peaks and hollows surrounding the design. |
| demo `api_skip` | 本文へ移動 | Skip to the content |
| demo `api_docs` | Kamon Crests のドキュメント | Kamon Crests documentation |
| demo `api_title` | Kamon Crests APIの全エクスポート | Kamon Crests API: every export |
| demo `api_description` | 各エントリーポイントのエクスポートを一覧にし、個別のページにリンクしています。以前のリファレンスのアドレスも使えます。 | Every export of every entry point, each with its own page. This page keeps the addresses the old one-page reference had. |
| demo `api_crests` | 全{n}点の家紋に、IDを名前にしたモジュールが一つずつあります。SVG文字列をデフォルトと svg の両方でエクスポートします。同じSVGを /svg/<id>.svg から取得できます。作図手順を表示するときは /steps/<id> を読み込みます。 | One module for each of the {n} crests, named by its id. Each exports the crest’s SVG string as its default export and as svg. The same SVG is a file at /svg/<id>.svg. Load /steps/<id> to draw the crest step by step. |
| demo `example_steps` | 作図の手順を一つずつ見る | how it is constructed, step by step |
| demo `example_ring` | 輪の中に同じ図柄が三つある家紋を探す | ringed crests with three of something |
| demo `example_motif` | 桐を使った家紋をすべて探す | every crest with paulownia |
| demo `example_load` | 必要なときに読み込む | loaded when asked |
| demo `example_module` | 家紋ごとに独立したモジュール | one crest, one module |
| demo `searchFrame` | 家紋の検索 | Search the crests |
| demo `searchDescription` | 名前、読み、部品、一族、紋帳のページから家紋を探します。 | Find a crest by its name, reading, parts, clan or book page. |
| demo `buildFrame` | 家紋の組み立て | Build a crest |
| demo `buildDescription` | 枠と図柄を組み合わせて、家紋が描かれていく様子を見られます。 | Put a frame and a motif together and watch the crest draw itself. |
| demo `coverageFrame` | 収録状況 | Drawn and still to draw |
| demo `coverageDescription` | 紋帳に載る家紋のうち、描いたものとこれから描くものを示します。 | The crests the crest books list, with the ones drawn and the ones still to draw. |
| demo `foot` | 家紋を部品から探し、作図の過程を一手ずつ見られます。 | Find a crest by its parts and watch it draw itself step by step. |
| demo `credits` | 家紋の図は、1892年と1891年の紋帳をもとに、このパッケージのために描いたものです（MIT）。 | Crest drawings made for this package (MIT), from crest books of 1892 and 1891. |
| demo `browse_views` | 家紋一覧の表示 | Catalogue views |
| demo `bld_form` | 形 | Form |
| demo `bld_solid` | 日向 | Solid |
| demo `bld_kage` | 陰 | Outline |
| demo `bld_chukage` | 中陰 | Thick outline |
| demo `bld_peek` | 覗き | Peeping |
| demo `bld_about_solid` | 図柄をそのまま描きます。 | Use the motif as drawn. |
| demo `bld_about_kage` | 図柄の輪郭を細い線で描きます。 | Draw the edges with a fine line. |
| demo `bld_about_chukage` | 図柄の輪郭を太い線で描きます。 | Draw the edges with a heavier line. |
| demo `bld_about_peek` | 図柄の上半分を見せます。 | Show the upper half of the design. |
| demo `bld_angle` | 右回りの角度 | Clockwise turn |
| demo `bld_cut_error` | この切り方では描けませんでした。角度や並べ方を変えてみてください。 | This cut could not be drawn. Try another angle or arrangement. |
| demo `bld_use_drawing` | この図で描く | Use this drawing |
| demo `bld_use_own` | 自分の図に戻す | Use my drawing |
| demo `bld_embed` | この家紋づくりを自分のページに置くには、次の二行をHTMLに貼り付けます。 | To add this builder to your page, paste these two lines into the HTML. |
| demo `bld_lozenge` | 菱 | Lozenge |
| demo `bld_lozenge_about` | 四辺が同じ長さで、上に角がくる枠です。 | Four equal sides with a point at the top. |
| demo `bld_triangle` | 三つ盛り | Three stacked |
| demo `bld_head-in` | 頭合わせ | Heads in |
| demo `bld_tail-in` | 尻合わせ | Tails in |
| demo `bld_opposed` | 対い | Opposed |
| demo `bld_apart` | 離れ | Apart |
| demo `bld_chasing` | 追い | Chasing |
| demo `bld_split` | 割り | Split |
| demo `bld_how_triangle` | 上に一つ、下に二つ置き、それぞれその場で回します。 | Place one motif above two. Turn each in place. |
| demo `bld_how_head-in` | 頭を中央に向けて寄せます。 | Turn the heads towards the centre. |
| demo `bld_how_tail-in` | 尾を中央に向けて寄せます。 | Turn the tails towards the centre. |
| demo `bld_how_crossed` | 二つを直角に交差させ、手前の図柄のまわりに白いすき間を残します。 | Cross two copies at right angles, with a gap behind the front one. |
| demo `bld_how_opposed` | 二つの図柄を向かい合わせに置きます。 | Turn the two copies towards each other. |
| demo `bld_how_apart` | 上向きの図柄を少し離して並べます。 | Leave space between the upright copies. |
| demo `bld_how_chasing` | 円に沿って、一つずつ次の図柄に向けて置きます。 | Turn each copy towards the next around the circle. |
| demo `bld_how_split` | 図柄を中央で縦に割り、左右に少し離します。 | Divide the motif down the middle and move the halves apart. |
| demo `bld_how_stacked` | 下の図柄を上の図柄に少し重ねます。 | Set the lower copy partly over the upper one. |
| demo `bn_triangle` | 三つ盛り{name} | Three {name} stacked |
| demo `bn_head-in` | {n}つ頭合わせ{name} | {name}, {n} gathered head first |
| demo `bn_tail-in` | {n}つ尻合わせ{name} | {name}, {n} gathered tail first |
| demo `bn_crossed` | 違い{name} | {name}, a crossed pair |
| demo `bn_opposed` | 対い{name} | {name}, an opposed pair |
| demo `bn_apart` | {n}つ離れ{name} | {name}, {n} set apart |
| demo `bn_chasing` | {n}つ追い{name} | {name}, {n} chasing each other |
| demo `bn_split` | 割り{name} | Split {name} |
| demo `bn_stacked` | 重ね{name} | {name}, a stacked pair |
| demo `bn_angle` | {name}（{angle}度回転） | {name} turned {angle}° |
| demo `bn_kage` | 陰{name} | {name} in outline |
| demo `bn_chukage` | 中陰{name} | {name} in thick outline |
| demo `bn_peek` | 覗き{name} | Peeping {name} |
| demo `bn_frame_ring` | 丸に{name} | {name} in a ring |
| demo `bn_frame_ring-thread` | 糸輪に{name} | {name} in a thread ring |
| demo `bn_frame_ring-thick` | 太輪に{name} | {name} in a thick ring |
| demo `bn_frame_lozenge` | 菱に{name} | {name} in a lozenge |
| demo `bn_frame_hexagon` | 亀甲に{name} | {name} in a hexagon |
| demo `bn_frame_iori` | 庵に{name} | {name} in a hut frame |
| demo `bn_frame_mokko` | 木瓜に{name} | {name} in a lobed frame |
| demo `bld_turn_same` | この図柄は左右反転しても同じ形です。 | This motif looks the same mirrored. |
| demo `bld_match_gathered` | 家紋一覧の{name}で、この図柄の寄せ方を見られます。 | See how the catalogue gathers these motifs in {name}. |
| demo `download_pdf` | 描き方のPDFを保存 | Download PDF worksheet |
| demo `worksheet_paper` | 印刷する用紙のサイズ | Worksheet paper size |
| demo `worksheet_letter` | USレター | US Letter |
| `wari-tachi-aoi` name | 割り立ち葵 (わりたちあおい) | Split standing hollyhock |
| `wari-tachi-aoi` construction | 立てた葵の葉を左右に分け、間に細長いつぼみを置きます。左右の葉には曲がった葉脈と先のとがった細い葉が二枚ずつあり、葉の巻いた端まで伸びます。茎の間に花びらが四枚の小さな花を置き、中心に丸い穴を空けます。その下から短い巻きひげを二本伸ばします。 | Two halves of a standing hollyhock leaf flank a long bud. Curved veins and two pointed blades on each side run down to the rolled ends of the leaves. A small flower with four petals and a round opening sits between the stems. Two short curls rise below it. |
| `wari-tachi-aoi` source, place | 右頁、二段目、右から三列目「わりたちあふひ」 | right page, second row, third column from the right: わりたちあふひ |
| `janome-icho` name | 蛇の目銀杏 (じゃのめいちょう) | Snake-eye ginkgo |
| `janome-icho` construction | 丸い中心のまわりに幅の広い銀杏の葉を三枚巡らせます。葉に白い葉脈を三本入れ、波形の縁に小さな丸い切れ込みを一つ作ります。短い柄が中央の丸に付き、葉と葉の間に白い弧のすき間を残します。 | Three broad ginkgo leaves turn around a round disc. Each has three white veins and a small round cleft in its scalloped edge. A short stalk joins the disc, and a curved white gap separates each leaf from the next. |
| `janome-icho` source, place | 右頁、一段目、右から五列目「蛇目いてふ」 | right page, first row, fifth column from the right: 蛇目いてふ |
| `kikko-mitsu-icho` name | 亀甲三つ銀杏 (きっこうみついちょう) | Three ginkgo leaves in a tortoise-shell shape |
| `kikko-mitsu-icho` construction | 銀杏の葉を三枚並べ、辺の内側がくぼんだ六角形を作ります。短い節のある角と、二枚の葉の先が一点で合う角が交互に並びます。葉には白い葉脈を三本入れ、中央に向いた波形の縁に丸い切れ込みを二つ作ります。 | Three ginkgo leaves make a hexagon with hollow sides. A short collar alternates with a point where two leaf tips meet. Each leaf has three white veins and two small round clefts in the scalloped edge facing the middle. |
| `kikko-mitsu-icho` source, place | 右頁、一段目、右から三列目「亀甲三ツいてふ」 | right page, first row, third column from the right: 亀甲三ツいてふ |
| `mitsuwari-icho` name | 三つ割り銀杏 (みつわりいちょう) | Three-part ginkgo |
| `mitsuwari-icho` construction | 銀杏の葉を三枚、中央を空けて巡らせます。扇形の葉に白い弧の葉脈を三本入れ、波形の縁に丸い切れ込みを一つ作ります。幅の広い柄は円の縁に沿って次の葉まで伸びます。 | Three ginkgo leaves circle an open middle. Each fan has three curved white veins and a round cleft in its scalloped edge. Its broad stalk follows the rim to the next leaf. |
| `mitsuwari-icho` source, place | 右頁、一段目、右から二列目「三ツわりいてふ」 | right page, first row, second column from the right: 三ツわりいてふ |
| `kasane-icho` name | 重ね銀杏 (かさねいちょう) | Overlapping ginkgo leaves |
| `kasane-icho` construction | 銀杏の葉を三枚重ね、中央で小さく組み合わせます。どの葉にも長い弧の葉脈を二本、付け根に短い線を一本、中心の近くに短い葉脈を一本入れ、波形の縁に丸い切れ込みを一つ作ります。三枚の外側の縁で円を作ります。 | Three overlapping ginkgo leaves turn around a small knot. Each has two long curved veins, a short line at the foot, a short vein near the knot and one round cleft on the scalloped edge. The outer edges form a circle. |
| `kasane-icho` source, place | 右頁、二段目、右から二列目「かさねいてふ」 | right page, second row, second column from the right: かさねいてふ |
| `ken-icho` name | 剣銀杏 (けんいちょう) | Ginkgo with swords |
| `ken-icho` construction | 丸い中心のまわりに銀杏の葉と剣を三つずつ交互に並べます。扇形の葉に白い葉脈を三本、丸い切れ込みを二つ入れます。丸い切れ込みはそれぞれ短い筋で葉の縁につなげます。剣の両側をくぼませ、剣と葉の間に細長い白いすき間を残します。 | Three ginkgo leaves alternate with three swords around a round disc. Each fan has three white veins and two round clefts, each joined to the edge by a short slit. The hollow sides of the swords leave a long white opening on each side of each blade. |
| `ken-icho` source, place | 右頁、二段目、右から一列目「けんいてふ」 | right page, second row, first column from the right: けんいてふ |
| `ine-ho` name | いあわ (いあわ) | Three ears of grain |
| `ine-ho` construction | 曲がった茎に穂が三本つきます。一本は上に立ち、二本は左右に垂れます。茎から細長い葉が六枚広がり、そのうち一枚は右の穂の上に弧を描きます。右下で茎の短い枝が左へ伸び、茎の先は上を向きます。 | Three ears of grain grow from a bent stalk. One stands upright and two droop to the sides. Six long leaves sweep out from the stalk. One arches over the right ear. Near the lower right, a short fork points left and the end of the stalk turns up. |
| `ine-ho` source, place | 左頁、二段目、右から一列目「いあわ」 | left page, second row, first column from the right: いあわ |
| `chu-kage-hoshi-umebachi` name | 中陰星梅鉢 (ちゅうかげほしうめばち) | Mid-shadow star plum bowl |
| `chu-kage-hoshi-umebachi` construction | 同じ大きさの輪五つで、小さな輪を一つ囲みます。どの輪も中を白く抜き、隣り合う輪の間に細い白いすき間を残します。 | Five equal rings surround a smaller ring. The middle of each ring is open, and a narrow white gap separates each from its neighbours. |
| `chu-kage-hoshi-umebachi` source, place | 左頁、二段目、右から四列目「中蔭ほしむめはち」 | left page, second row, fourth column from the right: 中蔭ほしむめはち |
| `kamashiki-ume` name | 釜敷梅 (かましきうめ) | Pot-stand plum blossom |
| `kamashiki-ume` construction | 五つの輪を中央を空けて回しながら並べます。どの輪も一つ前の輪の上を通り、次の輪の後ろに隠れます。 | Five rings turn around an open centre. Each ring passes over the one before it and disappears behind the next. |
| `kamashiki-ume` source, place | 右頁、二段目、右から二列目「かましき梅」 | right page, second row, second column from the right: かましき梅 |
| `kamashiki-umebachi` name | 釜敷梅鉢 (かましきうめばち) | Pot-stand plum bowl |
| `kamashiki-umebachi` construction | 五つの輪を円形に並べ、中央にもう一つの輪を通します。外側の輪は左右の隣の輪と二か所ずつ交わり、一度は上を、一度は下を通ります。中央の輪も外側の五つの輪のそれぞれの上と下を一度ずつ通ります。 | Five rings surround a sixth ring in the middle. Each outer ring passes over each neighbour once and under it once. The middle ring also passes over and under each of the five. |
| `kamashiki-umebachi` source, place | 左頁、一段目、右から三列目「かましきむめはち」 | left page, first row, third column from the right: かましきむめはち |
| `kasane-ume` name | 重ね梅 (かさねうめ) | Layered plum |
| `kasane-ume` construction | 丸い花びら五枚を一点のまわりに回して並べます。それぞれ一つ前の花びらに重なり、中央から縁まで白い曲線が一本ずつ通ります。 | Five round petals turn around a single point. Each overlaps the one before it, leaving a curved white line from the middle to the edge. |
| `kasane-ume` source, place | 右頁、一段目、右から三列目「かさねむめ」 | right page, first row, third column from the right: かさねむめ |
| `korin-ura-ume` name | 光琳裏梅 (こうりんうらうめ) | Kōrin reverse plum |
| `korin-ura-ume` construction | 横に広い梅の花の輪郭に、丸いふくらみが五つあります。中央に先が五つに分かれたがくが一つあります。がくには白い曲線が二本あり、短い柄の先は右を向いています。 | One outline forms five soft lobes on a broad plum blossom. A single five-pointed calyx sits in the middle. It has two curved white lines and a short stalk that ends to the right. |
| `korin-ura-ume` source, place | 右頁、二段目、右から一列目「光林うらむめ」 | right page, second row, first column from the right: 光林うらむめ |
| `nioi-ume` name | 匂い梅 (においうめ) | Fragrant plum |
| `nioi-ume` construction | 横から見た梅の花には、上に丸いふくらみが三つ、下に二つあります。下の二つが合うところから、先の丸い白いしべが十四本、扇形に広がります。 | A plum blossom seen from the side has three rounded lobes above and two below. Fourteen white stamens with round tips fan out from where the lower pair meet. |
| `nioi-ume` source, place | 右頁、二段目、右から三列目「匂ひむめ」 | right page, second row, third column from the right: 匂ひむめ |
| `ume-no-hana` name | 梅の花 (うめのはな) | Plum blossom |
| `ume-no-hana` construction | 小さな丸い中心のまわりに丸い花びらを五枚並べます。それぞれに先の丸い短い白いしべを一本入れ、花びらを細い白線五本で分けます。 | Five rounded petals meet around a small round centre. Each has one short white stamen with a rounded end. Five fine white lines divide the petals. |
| `ume-no-hana` source, place | 左頁、一段目、右から五列目「むめのはな」 | left page, first row, fifth column from the right: むめのはな |
| `ura-umebachi` name | 裏梅鉢 (うらうめばち) | Reverse plum bowl |
| `ura-umebachi` construction | 丸い花びら五枚を、中央を空けて円形に並べます。隣り合う花びらの間に細いすき間を残します。 | Five round petals stand in a circle around an open centre. A narrow gap separates each petal from the next. |
| `ura-umebachi` source, place | 左頁、一段目、右から二列目「うらむめはち」 | left page, first row, second column from the right: うらむめはち |
| `inyo-ura-ume` name | 陰陽裏梅 (いんよううらうめ) | Yin-yang reverse plum |
| `inyo-ura-ume` construction | 手前の丸い花びら五枚が一つにつながり、奥からさらに五枚の花びらがのぞきます。中央に先が五つに分かれたがくを一つ重ねます。がくには白い曲線が二本あり、短い柄が右に曲がります。 | Five rounded petals join in front, with five more peeking out behind them. A single five-pointed calyx lies over the middle. It has two curved white lines and a short stalk that bends to the right. |
| `inyo-ura-ume` source, place | 右頁、一段目、右から一列目「いんやううら梅」 | right page, first row, first column from the right: いんやううら梅 |
| `kokumochi-umebachi` name | 石持ち梅鉢 (こくもちうめばち) | Plum bowl on a black disc |
| `kokumochi-umebachi` construction | 黒い円から梅鉢を白く抜きます。丸い花びら五枚を細い筋五本で小さな丸い中心につなぎます。筋の間に短いとがった形を五つ置き、中央に黒い点を一つ入れます。 | A white plum bowl is cut out of a black disc. Five round petals join a small round centre by five narrow spokes. Five short points stand between the spokes, and a black dot marks the centre. |
| `kokumochi-umebachi` source, place | 右頁、二段目、右から四列目「石持むめはち」 | right page, second row, fourth column from the right: 石持むめはち |
| `mitsu-yose-omodaka` name | 三つ寄せ沢瀉 (みつよせおもだか) | Three gathered arrowheads |
| `mitsu-yose-omodaka` construction | 幅広い沢瀉の葉を三枚、中心に寄せます。葉には白い葉脈を三本と丸い節を一つずつ入れます。葉の後ろに曲がった茎が二本ずつのぞきます。葉と葉の間に、茎の先が曲がった小さな花を一つずつ置きます。 | Three broad arrowhead leaves come together at the centre. Each has three white veins and a round joint. Two curved stalks show behind each leaf. A small flower with a bent stalk sits between each pair of leaves. |
| `mitsu-yose-omodaka` source, place | 左頁、二段目、右から四列目「三ツよせ沢瀉」 | left page, second row, fourth column from the right: 三ツよせ沢瀉 |
| `ozeki-omodaka` name | 大関沢瀉 (おおぜきおもだか) | Ōzeki arrowhead |
| `ozeki-omodaka` construction | 沢瀉を一株立て、左右に花を五つずつ、下に茎を三本置きます。とがった山が十六ある帯で囲みます。 | A standing arrowhead with a spray of five flowers on each side and three stems below. A band of sixteen sharp peaks surrounds it. |
| `ozeki-omodaka` source, place | 右頁、一段目、右から五列目「大関沢瀉」 | right page, first row, fifth column from the right: 大関沢瀉 |
| `daki-omodaka` construction | 二枚の沢瀉の葉で、まっすぐ立つ花の茎を丸く囲みます。それぞれの葉の外側の縁は、一つの円の上にあります。葉の長い上の裂片は、上へ行くほど細くなり、いちばん上で二枚の葉先が合います。下では、二つの裂片のうち一方の先が茎の方へ曲がり、もう一方は円に沿って下へ伸びます。二つの間は切れ込みにします。外側の縁の近くに小さな白い丸を置き、そこから白い葉脈を三本引きます。長い一本は弧を描いて葉先まで、残りの二本は定規でそれぞれの裂片の先まで引きます。切れ込みから茎の根元へ、定規で葉の柄を引きます。茎には、いちばん上に三つの円でできたつぼみを一つ、短い枝の先に四つの円でできた小さな花を二対、下のほうには、重なる円でできた横長の大きな花を一つ、茎にかぶせて置きます。花の左右の半分に弧の白い線を一本ずつ入れ、花の下の両わきに小さな半円を付けます。左の葉を作図し、右の葉はその鏡写しにします。 | Two arrowhead leaves close a round about an upright flowering stem. Each leaf's outer edge lies on the round. Its long upper lobe narrows to a tip at the top, where the two leaves' tips touch; below, one barb turns in toward the stem and the other runs on down the round, with a notch between them. Three white ribs run from a small white round near the outer edge: a long curved one to the tip, and one ruled to each barb's point. A stalk is ruled from each notch down to the foot of the stem. On the stem are a bud of three circles at the top, two pairs of small blossoms of four circles on short branches, and one broad flower lying across the stem, built of overlapping circles with a curved white stroke in each half and a small half round below it on each side. The left leaf is struck and the right leaf is its mirror. |
| `maru-ni-daki-omodaka` source, place | 左頁、二段目、右から二列目「中わにだきおもたか」 | left page, second row, second column from the right: 中わにだきおもたか |
| `maru-ni-mukai-omodaka` name | 丸に向かい沢瀉 (まるにむかいおもだか) | Facing arrowheads in a circle |
| `maru-ni-mukai-omodaka` construction | 輪の中で沢瀉の葉を二枚向かい合わせます。それぞれに白い丸を置き、上下に通る葉脈と内側へ伸びる葉脈を一本ずつ入れ、下に短い曲がった茎を添えます。 | Two arrowhead leaves face each other in a circle. Each has a white round joint, a vein running from top to bottom, a second vein pointing inwards and a short curved stalk. |
| `maru-ni-mukai-omodaka` source, place | 左頁、一段目、右から三列目「丸に向ひ沢だか」 | left page, first row, third column from the right: 丸に向ひ沢だか |
| `mitsu-tachi-omodaka-sanmai` name | 三つ立ち沢瀉（三枚葉） (みつたちおもだか) | Three standing arrowheads (three leaves) |
| `mitsu-tachi-omodaka-sanmai` construction | 沢瀉の葉を一枚立て、その後ろに二枚の葉を低く置きます。どの葉も先が三つに分かれ、三本の白い葉脈が丸い中心で合わさります。真ん中にまっすぐな茎を通し、左右の葉に短い曲がった茎を添えます。 | One arrowhead leaf stands in front of two lower ones. Each has three points and three white veins meeting at a round joint. A straight stem runs down the middle and a short curved stalk hangs from each side leaf. |
| `mitsu-tachi-omodaka-sanmai` source, place | 左頁、二段目、右から三列目「三ツたちおもたか」 | left page, second row, third column from the right: 三ツたちおもたか |
| `mamuki-kakitsubata` name | 真向き杜若 (まむきかきつばた) | Front-facing iris |
| `mamuki-kakitsubata` construction | 三枚の広い花びらに枝分かれした筋を入れ、中央の点を囲む三角形のすき間を残します。広い花びらの間から、とがった花びらが一枚ずつのぞきます。花を細輪で囲みます。 | Three broad petals with branching veins surround a triangular opening with a dot in the middle. A pointed petal shows between each pair. A thin ring surrounds the flower. |
| `mamuki-kakitsubata` source, place | 右頁、一段目、右から五列目「真向かきつバた」 | right page, first row, fifth column from the right: 真向かきつバた |
| `mukai-kakitsubata` name | 向かい杜若 (むかいかきつばた) | Facing irises |
| `mukai-kakitsubata` construction | 二輪の杜若が向かい合い、ハート形の花びらの先に小さな葉が一枚ずつ付きます。どの花も左右に広い花びらを一枚ずつ置き、後ろに細い花びらを七枚、扇のように広げます。左右の花びらの先から短い葉が伸び、花には白い折れ目が三本あります。 | Two irises face each other, with a small leaf at each heart-shaped point. Each flower has two wide side petals and seven narrow petals fanning out behind them. A short leaf extends from each side petal. Three white folds mark each flower. |
| `mukai-kakitsubata` source, place | 右頁、二段目、右から五列目「むかひかきつばた」 | right page, second row, fifth column from the right: むかひかきつばた |
| `nebiki-nirin-kakitsubata` name | 根引き杜若（扇なし） (ねびきかきつばたおうぎなし) | Uprooted iris (no fan) |
| `nebiki-nirin-kakitsubata` construction | 太い根が右下へ曲がり、そこから二本の茎が立ちます。左の花は丸い花びら二枚の間にハート形の花びらを置き、右の花は半開きです。葉は二枚が左へ流れ、一枚が開いた花の後ろを斜めに上がり、一枚が茎の間に立ち、二枚が右へ広がります。 | A broad root curves down to the right. Two stalks rise from it. The flower on the left has a heart-shaped petal between two round petals. The flower on the right is half closed. Two blades sweep left, one rises diagonally behind the open flower, one stands between the stalks and two spread to the right. |
| `nebiki-nirin-kakitsubata` source, place | 左頁、一段目、右から一列目「根引杜若」 | left page, first row, first column from the right: 根引杜若 |
| `mitsu-kakitsubata` name | 三つ杜若 (みつかきつばた) | Three irises |
| `mitsu-kakitsubata` construction | 三輪の杜若が、中央を空けて外向きに並びます。どの花もハート形の花びらの左右に広い花びらを一枚ずつ置き、ハート形の花びらの左上と左右の花びらの先に小さな葉を一枚ずつ付けます。中央側には細い花びらを七枚並べ、広い花びらには白い折れ目を一本ずつ入れます。 | Three irises point outwards around an open centre. Each has a heart-shaped petal between two broad side petals, a small leaf on the heart's upper-left shoulder and one at each side tip and a row of seven narrow petals towards the middle. A white fold marks each of the three broad petals. |
| `mitsu-kakitsubata` source, place | 右頁、二段目、右から三列目「三ツかきつばた」 | right page, second row, third column from the right: 三ツかきつばた |
| `futokage-kaji-no-ha` name | 太陰梶の葉 (ふとかげかじのは) | Broad-shadow paper-mulberry leaf |
| `futokage-kaji-no-ha` construction | 五つの裂片の縁が波打つ梶の葉を、太い黒の輪郭で描きます。黒い葉脈を中央に立てて左右の裂片に分けます。下ではもう一本の葉脈を弧にして、左右の下の裂片まで伸ばします。 | A paper-mulberry leaf with a broad black rim around five scalloped lobes. A black vein rises through the middle and forks into the two side lobes. Another curves across the foot and ends in the two lower lobes. |
| `futokage-kaji-no-ha` source, place | 左頁、一段目、右から五列目「太かげかぢのは」 | left page, first row, fifth column from the right: 太かげかぢのは |
| `kawari-hana-kaji` name | 変わり花梶 (かわりはなかじ) | Variant paper-mulberry flower |
| `kawari-hana-kaji` construction | ふちが波打つ広い花びらを奥に三枚広げ、手前に二枚垂らした梶の花です。どれにも長いひだが白く入り、手前の二枚の間から軸が出ています。 | A paper-mulberry flower with three broad, wavy-edged petals spread behind and two hanging in front, all with long white folds. A stalk comes out between the two front petals. |
| `kawari-hana-kaji` source, place | 左頁、二段目、右から四列目「花かち」 | left page, second row, fourth column from the right: 花かち |
| `nimai-kaji-no-ha` name | 二枚梶の葉 (にまいかじのは) | Two paper-mulberry leaves |
| `nimai-kaji-no-ha` construction | 梶の葉を上下に二枚並べ、上の葉は左、下の葉は右に向けます。葉はそれぞれ五つの裂片に分かれ、曲がる白い主脈から細い葉脈を出します。反対側の端に短い柄を付けます。 | Two paper-mulberry leaves lie one above the other. The upper leaf points left and the lower one points right. Each has five lobes, a curved white midrib with branching veins and a short stalk at the other end. |
| `nimai-kaji-no-ha` source, place | 左頁、二段目、右から五列目「二枚かぢのは」 | left page, second row, fifth column from the right: 二枚かぢのは |
| `mitsu-oi-kaji-no-ha` name | 三つ追い梶の葉 (みつおいかじのは) | Three chasing paper-mulberry leaves |
| `mitsu-oi-kaji-no-ha` construction | 梶の葉を三枚、中央を空けて追いかけるように並べます。葉はそれぞれ五つの裂片に分かれ、短い丸い柄が付いています。長い白い葉脈を次の葉の柄のほうへ曲げ、左右の裂片に四本の太い枝を伸ばします。 | Three paper-mulberry leaves chase one another around an open middle. Each has five lobes and a short rounded stalk. A long white vein curves towards the next stalk, with four main branches spreading into the side lobes. |
| `mitsu-oi-kaji-no-ha` source, place | 左頁、一段目、右から四列目「三ツおひかぢのは」 | left page, first row, fourth column from the right: 三ツおひかぢのは |
| `wari-kaji-no-ha` name | 割り梶の葉 (わりかじのは) | Split paper-mulberry leaves |
| `wari-kaji-no-ha` construction | 梶の葉を二つに分けて向かい合わせます。それぞれに外側を回る長い裂片が一つ、中央へ伸びる小さい裂片が二つあります。白い葉脈を左右から枝分かれさせ、下のすき間に二つに割れた柄を置きます。 | Two halves of a paper-mulberry leaf face each other. Each has a long lobe round the outside and two smaller lobes reaching into the middle. The white veins branch from the sides. A split stalk fills the space at the foot. |
| `wari-kaji-no-ha` source, place | 左頁、一段目、右から三列目「わりかぢのは」 | left page, first row, third column from the right: わりかぢのは |
| `gotoku-gashiwa` name | 五徳柏 (ごとくがしわ) | Trivet oak |
| `gotoku-gashiwa` construction | 幅広い柏の葉を三枚、中央の丸い形に寄せます。葉の後ろに弧を描く帯を通し、葉と葉の間に太い巻きを一つずつ出して、五徳のような三本の足を作ります。 | Three broad oak leaves meet at a round centre. A band curves behind the leaves. Between each pair it carries one thick curl, making three feet like those of a trivet. |
| `gotoku-gashiwa` source, place | 右頁、二段目、右から一列目「五とくかしは」 | right page, second row, first column from the right: 五とくかしは |
| `kawari-tsuru-gashiwa` name | 変わり蔓柏 (かわりつるがしわ) | Variant trailing oak leaves |
| `kawari-tsuru-gashiwa` construction | 丸い中心のまわりに葉脈のある柏の葉を三枚置き、葉と葉の間から蔓を一本ずつ伸ばして、同じ向きに巻きます。 | Three veined oak leaves turn about a round hub, and between each pair a tendril runs out and winds into a coil, all three the same way. |
| `kawari-tsuru-gashiwa` note | 紋帳の図の名は、くずし字の「□てつるかしは」です。最初の一字が読めないため、このパッケージでは「変わり蔓柏」と呼んでいます。 | The book's label is □てつるかしは in cursive script. We cannot read its first character, so this package calls the crest 変わり蔓柏, variant trailing oak leaves. |
| `kawari-tsuru-gashiwa` source, place | 右頁、一段目、右から五列目「□てつるかしは」 | right page, first row, fifth column from the right: □てつるかしは |
| `mitsuwari-tsuru-gashiwa` name | 三つ割り蔓柏 (みつわりつるがしわ) | Three-part vine oak |
| `mitsuwari-tsuru-gashiwa` construction | 円の縁に丸い根元を三つ置き、それぞれの左右に柏の葉を一枚ずつ、内側に蔓を一本伸ばします。蔓の先は二つに分かれて巻きます。六枚の葉は円に沿い、それぞれに弧を描く白い葉脈が四本あります。 | Three round bases on the rim carry an oak leaf on either side and a vine reaching inward. Each vine forks into two curls. The six leaves follow the circle, with four curved white veins apiece. |
| `mitsuwari-tsuru-gashiwa` source, place | 右頁、二段目、右から五列目「三ツわりつる柏」 | right page, second row, fifth column from the right: 三ツわりつる柏 |
| `hitotsu-tsuru-gashiwa` name | 一つ蔓柏 (ひとつつるがしわ) | One vine oak |
| `hitotsu-tsuru-gashiwa` construction | 折り返した柏の葉を一枚、自分の蔓の中に下げます。蔓は根元から葉のまわりをめぐり、上で二つの丸い巻きになります。葉先は葉脈のある裏に重なって左下に向きます。 | A single folded oak leaf hangs inside its own vine. The vine runs round the leaf from the foot and ends in two rounded curls at the top. The point of the leaf turns down to the left across the veined back. |
| `hitotsu-tsuru-gashiwa` source, place | 左頁、一段目、右から五列目「一ツつるかしは」 | left page, first row, fifth column from the right: 一ツつるかしは |
| `ore-gashiwa` name | 折れ柏 (おれがしわ) | Folded oak leaf |
| `ore-gashiwa` construction | 一枚の柏の葉を折り返します。先のとがった半分が左の手前に重なり、裏の部分は右下で細くなって、斜めに出た短い柄につながります。 | One oak leaf folds across itself. The pointed half lies in front at the left, and the back narrows to a short slanting stalk at the lower right. |
| `ore-gashiwa` source, place | 左頁、二段目、右から五列目「折かしは」 | left page, second row, fifth column from the right: 折かしは |
| `kashiwa-bishi` name | 柏菱 (かしわびし) | Oak-leaf lozenge |
| `kashiwa-bishi` construction | 柏の葉を二枚折り返し、中央の空いた菱形に並べます。葉先はそれぞれ相手の短い柄に向きます。折り返した縁が葉の裏の葉脈を横切ります。 | Two folded oak leaves form a lozenge with an open middle. Each leaf points towards the other leaf’s short stalk. The turned edge crosses the veins on the back of the leaf. |
| `kashiwa-bishi` source, place | 左頁、二段目、右から五列目「かしはひし」 | left page, second row, fifth column from the right: かしはひし |
| `sanmai-gashiwa-narabi` name | 三枚柏（並び） (さんまいがしわ) | Three oak leaves (in a row) |
| `sanmai-gashiwa-narabi` construction | 柏の葉を三枚、横一列に立てます。どの葉にも短く四角い柄があり、まっすぐな主脈から白い葉脈が左右四組、上へ曲がって伸びます。 | Three upright oak leaves stand in a row. Each has a short square-cut stalk and four pairs of white veins curving up from a straight midrib. |
| `sanmai-gashiwa-narabi` source, place | 右頁、一段目、右から一列目「三まいかしは」 | right page, first row, first column from the right: 三まいかしは |
| `maru-ni-ken-mitsu-gashiwa` name | 丸に剣三つ柏 (まるにけんみつがしわ) | Three oak leaves with swords in a circle |
| `maru-ni-ken-mitsu-gashiwa` construction | 中輪の中で、三枚の柏の葉を小さな円に寄せます。葉と葉の間に剣を一本ずつ置き、両肩を広げて先を輪のほうへ向けます。 | Three oak leaves meet at a small disc inside a medium ring. A sword between each pair opens out to two shoulders and a point at the rim. |
| `maru-ni-ken-mitsu-gashiwa` source, place | 右頁、二段目、右から四列目「丸ニけん三ツ柏」 | right page, second row, fourth column from the right: 丸ニけん三ツ柏 |
| `chukage-katabami` name | 中陰片喰 (ちゅうかげかたばみ) | Mid-shadow wood sorrel |
| `chukage-katabami` construction | 太い黒い縁が三枚の白いハート形の葉を囲みます。小さな白い円から各葉に先のとがった黒いがくを伸ばします。 | A broad black band surrounds three white heart-shaped leaves. A pointed black sepal rises into each leaf from a small white circle. |
| `chukage-katabami` source, place | 左頁、一段目、右から二列目「中かげのかたばミ」 | left page, first row, second column from the right: 中かげのかたばミ |
| `futokage-katabami` name | 太陰片喰 (ふとかげかたばみ) | Broad-shadow wood sorrel |
| `futokage-katabami` construction | 大きな片喰の中に小さな白い片喰を置きます。白い円から三枚の白い葉に先のとがった黒いがくを一つずつ伸ばします。 | A small white sorrel sits inside a much larger one. Three pointed black sepals rise from a white circle into the three white leaves. |
| `futokage-katabami` source, place | 左頁、二段目、右から三列目「ふとかげかたばミ」 | left page, second row, third column from the right: ふとかげかたばミ |
| `inome-katabami` name | 猪の目片喰 (いのめかたばみ) | Heart-eye wood sorrel |
| `inome-katabami` construction | 輪の中で三枚のハート形の葉が脇を寄せ合います。丸い芯から各葉に白いしずくを伸ばし、先を幅広く丸めます。 | Three heart-shaped leaves almost meet along their sides inside a ring. A white drop runs from the round centre into each leaf, widening to a rounded end. |
| `inome-katabami` source, place | 右頁、二段目、右から五列目「いの目片ばミ」 | right page, second row, fifth column from the right: いの目片ばミ |
| `kasane-ken-katabami` name | 重ね剣片喰 (かさねけんかたばみ) | Layered sword wood sorrel |
| `kasane-ken-katabami` construction | 太い縁が三枚のハート形の葉と三本の剣を囲みます。各葉に黒いがくを一つ置き、丸い芯、葉、剣を白く抜きます。 | A broad border runs around three heart-shaped leaves and three swords. Each leaf has a dark pointed sepal. The round centre, the leaves and the blades are white. |
| `kasane-ken-katabami` source, place | 左頁、二段目、右から二列目「かさねツてふ」 | left page, second row, second column from the right: かさねツてふ |
| `rokkaku-kumichigai-katabami` name | 六角組み違い片喰 (ろっかくくみちがいかたばみ) | Hexagonal interlocked wood sorrel |
| `rokkaku-kumichigai-katabami` construction | 六角形の角に一つおきに丸い根元を置きます。そこから三枚の葉を内側に向け、各葉の片側に白いがく、反対側に細い空きを入れます。 | A round base sits in every other corner of the hexagon. Three leaves turn inwards from those bases, each with a white sepal on one side and a narrow opening on the other. |
| `rokkaku-kumichigai-katabami` source, place | 右頁、一段目、右から一列目「六角組違片喰」 | right page, first row, first column from the right: 六角組違片喰 |
| `yotsu-katabami` name | 四つ片喰 (よつかたばみ) | Four-leaf wood sorrel |
| `yotsu-katabami` construction | 丸い芯を四枚のハート形の葉が囲みます。各葉には先のとがった白いがくが一つあり、隣り合う葉の間には細い空きがあります。 | Four heart-shaped leaves surround a round centre. Each has a pointed white sepal. A narrow opening lies between each pair of leaves. |
| `yotsu-katabami` source, place | 左頁、一段目、右から三列目「四ツかたばミ」 | left page, first row, third column from the right: 四ツかたばミ |
| `ken-kawari-katabami` name | 剣変り片喰 (けんかわりかたばみ) | Wood sorrel with fan-shaped swords |
| `ken-kawari-katabami` construction | 丸い芯を囲んで、ハート形の葉と扇形の剣を三つずつ交互に並べます。剣の先は中央が丸く、両脇に角があります。全体を細い円で囲みます。 | Three heart-shaped leaves and three fan-shaped blades alternate round a disc. Each blade has a rounded middle and two outer tips. A fine circle surrounds the design. |
| `ken-kawari-katabami` source, place | 右頁、二段目、右から一列目「けんかハりかたばミ」 | right page, second row, first column from the right: けんかハりかたばミ |
| `ken-tsuru-katabami` name | 剣蔓片喰 (けんつるかたばみ) | Vine wood sorrel with swords |
| `ken-tsuru-katabami` construction | 丸い芯のまわりに三枚の葉と幅広い剣を三本交互に置きます。各葉の両脇に白い巻きを一つずつ伸ばし、間に先のとがったがくを置きます。 | Three leaves alternate with three broad swords around a disc. A pair of white curls runs up the sides of each leaf and a pointed sepal lies between them. |
| `ken-tsuru-katabami` source, place | 左頁、二段目、右から一列目「けんツてふ」 | left page, second row, first column from the right: けんツてふ |
| `mitsu-ken-katabami` name | 三つ剣片喰 (みつけんかたばみ) | Three-part wood sorrel with swords |
| `mitsu-ken-katabami` construction | 輪の縁から三枚のハート形の葉を内側に向けます。各葉の根元に半円と白いがくを置き、葉の間から三本の剣先を外側に向けます。 | Three heart-shaped leaves face inward from the rim. A half-circle and a white sepal sit at the base of each. Three swords point out between them. |
| `mitsu-ken-katabami` source, place | 左頁、一段目、右から四列目「三ツ剣〔?〕かたばミ」 | left page, first row, fourth column from the right: 三ツ剣〔?〕かたばミ |
| `yae-karahana` name | 八重唐花 (やえからはな) | Double arabesque flower |
| `yae-karahana` construction | 中央の丸と幅の広い花びら五枚で八重の花の手前を作ります。どの花びらにも丸いふくらみを三つ、短い白いしべを一本入れます。その後ろに花びらが五枚あり、手前の花びらの間から一枚ずつのぞきます。 | A round disc and five broad petals form the front of a double flower. Each petal has three rounded lobes and one short white stamen. Five more petals show behind them, one in each gap. |
| `yae-karahana` source, place | 右頁、一段目、右から一列目「八重から花」 | right page, first row, first column from the right: 八重から花 |
| `itowa-ni-ken-mitsu-karahana` name | 糸輪に剣三つ唐花 (いとわにけんみつからはな) | Three-petalled sword arabesque flower in a thread ring |
| `itowa-ni-ken-mitsu-karahana` construction | 糸輪の中に幅の広い花びらを三枚並べ、どの花びらにも丸いふくらみを三つ、短い白いしべを一本入れます。花びらの間に剣先を三つ置き、一つを真下に向けます。中央には丸を一つ置きます。 | A thread ring surrounds a flower with three broad petals, each with three rounded lobes and a short white stamen. Three sword points stand between the petals, one pointing down. A round disc sits in the middle. |
| `itowa-ni-ken-mitsu-karahana` source, place | 左頁、二段目、右から四列目「糸わけん三ツから花」 | left page, second row, fourth column from the right: 糸わけん三ツから花 |
| `ken-yotsu-karahana` name | 剣四つ唐花 (けんよつからはな) | Four-petalled sword arabesque flower |
| `ken-yotsu-karahana` construction | 丸い中心のまわりに花びらを四枚並べ、一枚を真上に向けます。どの花びらにも丸いふくらみを三つ、短い白いしべを一本入れます。花びらの間に剣先を斜めに四つ置きます。 | Four petals surround a round disc, with one petal pointing up. Each has three rounded lobes and a short white stamen. Four sword points lie diagonally between the petals. |
| `ken-yotsu-karahana` source, place | 左頁、二段目、右から五列目「けん四ツから花」 | left page, second row, fifth column from the right: けん四ツから花 |
| `kikyo` construction | 花弁は五枚です。花弁の両側は、花弁の間の切れ込みから始まる円の弧（丸い肩）と、その外側で接する小さい円の弧でできていて、先に向かって内へ反り、細く尖ります。切れ込みから下の辺は、中心への直線です。隣どうしは白い隙間で分け、各花弁の中央に短い白い線を一本入れます。中心には、白い線で囲んだ丸を置きます。 | Five petals. On each side of a petal a round shoulder, the arc of a circle from the notch between petals, and touching it from outside a smaller circle that hollows the edge up to a drawn-out tip; below the notches its sides are ruled to the centre. A white gap parts neighbours, a short white ray runs up the middle of each petal, and in the centre is a plain round disc with a white line round it. |
| `kikyo` source, place | 右頁、二段目、右から五列目「きゝやう」 | right page, second row, fifth column from the right: きゝやう |
| `ota-kikyo` name | 太田桔梗 (おおたききょう) | Ōta bellflower |
| `ota-kikyo` construction | 中輪の中で、小さな丸い中心から先のとがった細い花びらを五枚広げます。花びらは互いに離れ、それぞれに中心から短い白いしべを一本伸ばします。 | Five narrow pointed petals spread from a small round centre inside a medium ring. A short white stamen runs along each petal from the centre. The five petals stand apart. |
| `ota-kikyo` source, place | 右頁、一段目、右から四列目「太田きゝやう」 | right page, first row, fourth column from the right: 太田きゝやう |
| `maru-ni-kikyo` source, place | 左頁、一段目、右から一列目「丸に桔梗」 | left page, first row, first column from the right: 丸に桔梗 |
| `chukage-kiri` construction | 白く抜いた葉を三枚広げ、その上に花穂を三本立てます。葉の外の縁も、抜いたところの縁も、丸く刻みます。三枚の葉が集まるところに丸い節を置きます。 | Three flower spikes rise above three hollow leaves. The leaves are scalloped outside and inside, each opening following the edge in small rounds, with a round joint where all three leaves meet. |
| `chukage-oni-kiri` name | 中陰鬼桐 (ちゅうかげおにきり) | Mid-shadow demon paulownia |
| `gosan-oni-kiri` name | 五三鬼桐 (ごさんおにきり) | Demon paulownia, three-five-three |
| `gosan-oni-kiri` construction | 五七鬼桐の、鋭く刻んだ三枚の葉はそのままで、ぎざぎざの花穂の花を減らします。中央の花穂は、いちばん上の花の下に二対で五つ、左右の花穂は、いちばん上の花の下に一対で三つずつです。左右の花穂は、五七鬼桐より短くなります。 | The five-seven demon paulownia's three sharp-toothed leaves, with fewer florets on its jagged spikes: on the middle spike two pairs below the top one, five in all, and on each side spike one pair below the top one, three in all. The side spikes are shorter than the five-seven's. |
| `gosan-oni-kiri` variant source | 1892年の紋帳に、この紋そのものの図はありません。紋帳の桐が並ぶ38コマと39コマで、鬼桐は、ふつうの形では五七（「五七おに桐」）しかなく、五三の花穂の鬼桐は中陰の形（「中陰おに桐」）だけです。葉は、紋帳の「五七おに桐」（38コマ、左頁、二段目、右から三列目）から測った、このパッケージの「五七鬼桐」の葉と同じです。花穂は、同じ紋のぎざぎざの花穂を一段ずつ減らしたもので、紋帳の「中陰おに桐」（39コマ、右頁、四段目、右から一列目）と同じく、中央に花を五つ、左右に三つずつつけます。中央の花穂は、五七鬼桐の左右の花穂を、中央の花穂と同じ大きさにしたものです。左右の花穂は、その花穂から下の一段を除き、根元が左右の葉の下に隠れるように、少し下げて立てたものです。 | No cell of its own in the 1892 crest book: frames 38 and 39, where the book prints its paulownias, have the demon paulownia plain only as the five-seven (五七おに桐), and as the five-three only in mid-shadow (中陰おに桐). Its leaves are the package's 五七鬼桐 goshichi-oni-kiri's, measured from frame 38, left page, second row, third column (五七おに桐), unchanged. Its spikes are that crest's serrated spikes with a tier fewer each: five florets on the middle one and three on each side one, as the book's 中陰おに桐 (frame 39, right page, fourth row, first column) has them; the middle spike is 五七鬼桐's side spike at the middle spike's size, and a side spike is the same spike with its lower tier left off, standing a little lower so that its foot is still under the side leaf. |
| `goshichi-oni-kiri` name | 五七鬼桐 (ごしちおにきり) | Demon paulownia, five-seven-five |
| `korin-kiri` construction | 小さな丸い節を中心に、なめらかな葉を三枚広げ、一枚ずつ内側を白く抜きます。節からは、左右の抜きへ長い葉脈を、下の抜きへ短い葉脈を伸ばします。その上に花穂を三本立て、中央に五つ、左右に三つずつ丸いつぼみをつけます。 | Three smooth wings curve around a small round joint, with a white opening inside each. A long vein runs from the joint into each side opening and a short one into the lower one. Above them stand three branches with five round buds in the middle and three on each side. |
| `maru-ni-chukage-kiri` construction | 白く抜いた葉を三枚、小さな節のまわりに広げます。抜いたところは節まで伸ばし、それぞれに葉脈を一本ずつ置きます。上には花穂を三本立てます。全体を丸い輪に収めます。 | Three hollow scalloped leaves spread around a small joint. Each opening reaches the joint and holds one centre vein. Three flower spikes rise above. A round frame encloses the plant. |
| `maru-ni-gosan-oni-kiri` name | 丸に五三鬼桐 (まるにごさんおにきり) | Demon paulownia, three-five-three, in a circle |
| `maru-ni-gosan-oni-kiri` construction | 五三鬼桐を縮めて、直径の約10分の1の太さの輪の中に、狭く均一なすき間を残して収めます。 | The five-three demon paulownia scaled to fill a ring about a tenth of the diameter thick, a narrow even gap inside it. |
| `maru-ni-gosan-oni-kiri` variant source | 1892年の紋帳に、この紋そのものの図はありません。紋帳の桐が並ぶ38コマと39コマで、輪に入っているのは、ふつうの五三桐（「丸に五三きり」）と中陰桐（「丸ニ中かげきり」）だけで、鬼桐はありません。このパッケージの「五三鬼桐」を、このパッケージの「丸に五三桐」と同じように、大きさだけを変え、このパッケージの中輪（ルール6）の中に、輪の内側の白を残して入れています。葉は、紋帳の「五七おに桐」（38コマ、左頁、二段目、右から三列目）から測った、このパッケージの「五七鬼桐」の葉と同じです。花穂は、同じ紋のぎざぎざの花穂を一段ずつ減らしたもので、紋帳の「中陰おに桐」（39コマ、右頁、四段目、右から一列目）と同じく、中央に花を五つ、左右に三つずつつけます。中央の花穂は、五七鬼桐の左右の花穂を、中央の花穂と同じ大きさにしたものです。左右の花穂は、その花穂から下の一段を除き、根元が左右の葉の下に隠れるように、少し下げて立てたものです。 | No cell of its own in the 1892 crest book: frames 38 and 39, where the book prints its paulownias, ring only the plain five-three paulownia (丸に五三きり) and the mid-shadow one (丸ニ中かげきり), never a demon one. It is the package's 五三鬼桐 gosan-oni-kiri, unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6), as the package's 丸に五三桐 is. Its leaves are the package's 五七鬼桐 goshichi-oni-kiri's, measured from frame 38, left page, second row, third column (五七おに桐), unchanged. Its spikes are that crest's serrated spikes with a tier fewer each: five florets on the middle one and three on each side one, as the book's 中陰おに桐 (frame 39, right page, fourth row, first column) has them; the middle spike is 五七鬼桐's side spike at the middle spike's size, and a side spike is the same spike with its lower tier left off, standing a little lower so that its foot is still under the side leaf. |
| `choban-giri` name | 打板桐 (ちょうばんぎり) | Gong-plate paulownia |
| `choban-giri` construction | 先のとがった頂に白い穴を三つ空け、その下に内へ巻く形を二つ置きます。一方の巻きから下の丸い段に沿って、もう一方の巻きまで同じ幅の白い線を残します。二つの巻きの下の中央は塗りつぶします。 | A pointed crown with three white openings rises above two inward curls. Leave a white line of even width from one curl around the scalloped foot to the other. The middle below the curls is solid. |
| `choban-giri` source, place | 左頁、二段目、右から五列目「ちやうはんきり」 | left page, second row, fifth column from the right: ちやうはんきり |
| `mitsu-oni-kiri` name | 三つ鬼桐 (みつおにきり) | Three demon paulownias |
| `mitsu-oni-kiri` construction | 三つの鬼桐を、中心のまわりに三等分の角度で回して置きます。どの桐も、付け根の小さな白い輪を、中心から同じ距離に置きます。付け根から、白い主脈と葉脈のある広い葉を外へ向け、細長い左右の葉を横へ伸ばして、先をとなりの桐の葉のすぐ近くまで届かせます。花穂は三本で、中心へ向けます。中央の花穂はぎざぎざで、まん中に白い線があります。左右の花穂は小さな花の房です。紋帳の図と同じ大きさの、ぎざぎざした黒い形ひとつにします。房の二つの花のあいだには細い黒い茎を通し、その両側に細い白い線を引きます。茎は、横の葉のふちの白い線をこえて葉につなげます。葉と花穂は黒く塗り、葉と中央の花穂の中の印刷された線はどれも、幅2の白い線にします。上の桐の右半分（全体の六分の一）を作図し、ほかは、それを左右反転させたものと、回したものです。 | Three demon paulownias stand round the centre, turned by equal thirds, each with its joint, a small white ring, the same way out from the centre. From each joint a broad middle leaf with a white midrib and veins points outward, two long side leaves reach sideways until their tips come close to the neighbouring paulownias' leaves, and three spikes point in to the centre: a toothed middle spike with a white middle line, and a cluster of florets on each side: two florets in one black toothed shape at the print's size, parted by a thin black stalk with a fine white line on either side, the stalk running up across the white of the side leaf's edge into the leaf. Leaves and spikes are black on the paper, and every printed line inside a leaf or the middle spike is a white line 2 wide. One sixth is drawn, the right half of the upper paulownia, and the rest is that sixth mirrored and turned. |
| `mitsuwari-kuchinashi` construction | 丸の中を、中央の近くから縁まで届く三つの曲がった菱で分けます。その間の縁を三か所、丸く白く抜きます。 | Three curved diamonds divide the roundel, each running from near the middle out to the rim. Between them three round bites open in the rim. |
| `itowa-ni-muko-kuchinashi` name | 糸輪に向こう梔子 (いとわにむこうくちなし) | Front-facing gardenia in a thread ring |
| `itowa-ni-muko-kuchinashi` construction | 糸輪の中に、正面から見た梔子の花を一つ描きます。先のとがった同じ形の花びらを六枚、一枚を真上に向けて開き、真ん中に白い円を一本入れて花の芯にします。 | One gardenia seen from the front, inside a thread ring. Six equal pointed petals spread from the middle, one of them straight up, and a white circle marks the heart. |
| `itowa-ni-muko-kuchinashi` source, place | 左頁、一段目、右から二列目「糸わむかふくちなし」 | left page, first row, second column from the right: 糸わむかふくちなし |
| `kawari-yae-sakura` name | 変わり八重桜 (かわりやえざくら) | Variant double cherry blossom |
| `kawari-yae-sakura` construction | 先を鋭く割った手前の花びら五枚に、先の丸い雄しべを一本ずつ置きます。奥の花びら五枚は、先を直線でぎざぎざに切ります。 | Five front petals, each cut by a sharp cleft and holding a round-tipped stamen, lie over five rear petals whose tips are cut in ruled points. |
| `kawari-yae-sakura` source, place | 左頁、一段目、右から二列目「八重さくら」 | left page, first row, second column from the right: 八重さくら |
| `ura-zakura` name | 裏桜 (うらざくら) | Back of a cherry blossom |
| `ura-zakura` construction | 桜の花を裏から見た形です。先に切れ込みのある花びら五枚が、五つの先を持つがくを囲みます。短い茎が右下へ曲がります。 | A cherry blossom seen from behind. Five petals with notched tips surround a five-pointed calyx. A short stalk bends down to the right. |
| `ura-zakura` source, place | 左頁、二段目、右から二列目「うらさくら」 | left page, second row, second column from the right: うらさくら |
| `yukimochi-ne-zasa` construction | 丸い刻みのある雪を、斜めに長く伸びる笹の葉の後ろに置きます。下には細い茎を三本出します。 | A scalloped snow cap rises behind long diagonal leaves. Three narrow stalks extend below them. |
| `kamei-zasa-take` name | 亀井笹（竹の幹） (かめいざさ) | Kamei bamboo grass (bamboo cane) |
| `kamei-zasa-take` construction | 太い竹の幹から出た短い枝に雀が一羽ずつ止まり、向かい合います。枝にはそれぞれ白い筋が一本通っています。どちらの雀も翼をたたみ、尾に筋があります。幹の正面に五対の葉を持つ白い小枝を入れます。上から葉を五枚垂らし、輪の左右から五枚ずつ広げます。いちばん下の葉は雀の頭と肩の後ろに一部隠れます。 | Two sparrows face each other on short branches of a thick bamboo cane. A white line runs along each branch. Each sparrow has a folded wing and a striped tail. A white shoot with five pairs of leaves runs down the front of the cane. Five leaves hang above it. Five spread from each side of the ring, with the lowest partly hidden behind the bird’s head and shoulder. |
| `kamei-zasa-take` source, place | 右頁、二段目、右から一列目「亀井さゝ」 | right page, second row, first column from the right: 亀井さゝ |
| `sugi-no-maru` name | 杉の丸 (すぎのまる) | Cedar circle |
| `sugi-no-maru` construction | 杉を円いっぱいに広げます。真ん中には先のとがった小さな形を七段並べ、下に広がる幹につなげます。左右の枝は縁から内側へ曲がります。木の丸い足もとには三日月形を添えます。 | A cedar fills a circle. Seven small pointed tiers run down the middle to a flaring trunk. On both sides the branches curve in from the edge. A crescent of ink follows the round foot of the tree. |
| `sugi-no-maru` source, place | 左頁、二段目、右から四列目「すぎのまる」 | left page, second row, fourth column from the right: すぎのまる |
| `sumire` name | 菫 (すみれ) | Violet |
| `sumire` construction | 正面から見た菫を一輪描きます。花は五つの丸い花びらで、真ん中に短い弓形の白い線を入れます。花の両脇から茎が一本ずつ下り、どちらの茎も上のほうで、先が三つに分かれた小さな葉を外へ出します。花の下にはまっすぐな葉を一枚立て、左右に幅の広い葉を一枚ずつ広げます。この三枚の葉には真ん中に白い筋を入れます。根もとは短く太くします。 | One violet seen from the front. The flower has five round petals and a short curved white line on its face. A stalk comes down from each side of it, and near the top of each stalk a small leaf with three teeth forks outwards. A tall leaf stands under the flower, between two broad leaves that rise to the left and right. All three have a white line down the middle, and all of them grow from a short thick foot. |
| `sumire` source, place | 左頁、二段目、右から五列目「すみれ」 | left page, second row, fifth column from the right: すみれ |
| `kawari-tachibana` name | 変わり橘 (かわりたちばな) | Variant tachibana orange |
| `kawari-tachibana` construction | 丸い実の上に葉を一枚立て、左右に一枚ずつ、下にも二枚の葉を置きます。茎からは、下の葉へ短い枝を一本ずつ出します。実の中には長い弓形の房が三つ並び、肩の間のくぼみに小さなとがったつぼみがのります。実の下のほうには、白いしずく形を三つ入れます。 | A round fruit with a leaf standing above it, a leaf to each side, two leaves below and a stem with a twig to each of them. Three long arches stand in the fruit, a small pointed bud sits in the dip of its shoulders, and three white drops stand at its foot. |
| `kawari-tachibana` source, place | 左頁、一段目、右から五列目「立花」 | left page, first row, fifth column from the right: 立花 |
| `mitsuba-tachibana` name | 三つ葉橘 (みつばたちばな) | Three-leaf tachibana |
| `mitsuba-tachibana` construction | 先のとがった長い葉を丸い二つのふくらみの間に立て、それぞれのふくらみに白い弧を一本入れます。下の短い茎から葉を二枚広げます。 | A tall pointed leaf stands between two round lobes, each with a curved white line. Two more leaves spread out from a short stem below. |
| `mitsuba-tachibana` source, place | 右頁、一段目、右から二列目「三ツは立花」 | right page, first row, second column from the right: 三ツは立花 |
| `itsutsu-tachibana` name | 五つ橘 (いつつたちばな) | Five tachibanas |
| `itsutsu-tachibana` construction | 丸い中心から短い茎を五本伸ばし、橘の実を一つずつ置きます。実の後ろから先のとがった葉が三枚ずつのぞき、実と実の間に長い葉を一枚ずつ入れます。 | Five tachibana fruits stand on short stems around a round centre. Three pointed leaves show behind each fruit and one long leaf fills each space between fruits. |
| `itsutsu-tachibana` source, place | 左頁、二段目、右から一列目「五ツたちはな」 | left page, second row, first column from the right: 五ツたちはな |
| `maru-ni-mitsu-cha-no-mi` name | 丸に三つ茶の実 (まるにみつちゃのみ) | Three tea fruits in a circle |
| `maru-ni-mitsu-cha-no-mi` construction | 輪の中に三つの茶の実を中央へ向けて並べます。どの実も輪のほうに短い茎を、中央のほうに丸い先を付け、とがった折れ目の左右に白い鉤形を一つずつ入れます。 | Three tea fruits point inwards inside a ring. Each has a short stalk facing the ring, a rounded cap towards the centre and a pair of white hooks on either side of a pointed fold. |
| `maru-ni-mitsu-cha-no-mi` source, place | 右頁、一段目、右から四列目「りんとうくるま」 | right page, first row, fourth column from the right: りんとうくるま |
| `kikko-cha-no-mi` name | 亀甲茶の実 (きっこうちゃのみ) | Tortoiseshell tea fruits |
| `kikko-cha-no-mi` construction | 三つの茶の実を中央へ向けます。どの実にも丸い小さな先と短い茎があり、葉を二枚付けて白い葉脈を一本ずつ入れます。六枚の葉と茎の端で六角形を作ります。 | Three tea fruits point towards the centre. Each has a small round cap, a short stalk and two leaves with a white vein apiece. The six leaves and the ends of the stalks form a hexagon. |
| `kikko-cha-no-mi` source, place | 右頁、二段目、右から三列目「亀甲茶のみ」 | right page, second row, third column from the right: 亀甲茶のみ |
| `mitsu-rindo-cha-no-mi` name | 三つ竜胆茶の実 (みつりんどうちゃのみ) | Three tea fruits set like gentian |
| `mitsu-rindo-cha-no-mi` construction | 丸い中心に短い茎を三本集め、その先に茶の実を置きます。実と実の間には、とがった大きめの葉を一枚ずつ添え、葉脈を白く抜きます。葉の一部は実の下に隠れます。 | Three tea fruits gather round a round hub on short stalks, and one broad pointed leaf with a white vein lies between each pair, partly under the fruit heads. |
| `mitsu-rindo-cha-no-mi` note | 紋帳の図の名は「三ッりんとう茶のミ」です。「りんとう」は竜胆（りんどう）のことです。 | The book writes this cell's name as 三ッりんとう茶のミ. りんとう means gentian (竜胆, rindō). |
| `mitsu-rindo-cha-no-mi` source, place | 右頁、一段目、右から三列目「三ッりんとう茶のミ」 | right page, first row, third column from the right: 三ッりんとう茶のミ |
| `cha-no-mi-bishi` name | 茶の実菱 (ちゃのみびし) | Tea-fruit lozenge |
| `cha-no-mi-bishi` construction | 菱の中央で二つの茶の実が向かい合います。どの実も内側に丸い先を置き、白い鉤形を二つ入れ、外側に短い茎を付けます。二本の茎から葉脈のある葉が四枚、左右の角へ伸びます。 | Two tea fruits face each other across the middle of a lozenge. Each has a rounded cap between the fruits, two white hooks and a short stalk. Four veined leaves spread from the two stalks to the side corners. |
| `cha-no-mi-bishi` source, place | 右頁、二段目、右から二列目「茶のみひし」 | right page, second row, second column from the right: 茶のみひし |
| `maru-ni-ore-choji` name | 丸に折れ丁子 (まるにおれちょうじ) | Bent clove in a circle |
| `maru-ni-ore-choji` construction | 中輪の中に丁子を一つ横に置きます。つぼみの左と下に花びらを三枚開きます。柄は右で下に折れ、先に向かって細くとがります。 | One clove lies across a medium ring. Three petals open to the left and below the bud. The stalk bends down on the right and narrows to a point. |
| `maru-ni-ore-choji` source, place | 左頁、二段目、右から四列目「丸ニ折丁字」 | left page, second row, fourth column from the right: 丸ニ折丁字 |
| `mitsu-hanagata-choji` name | 三つ花形丁子 (みつはながたちょうじ) | Three flower-shaped cloves |
| `mitsu-hanagata-choji` construction | 丸みのある幅広い丁子を三つ、小さな円のまわりに並べます。それぞれのつぼみから波形の縁の花びらを三枚開き、一枚ずつ短い白い筋を入れます。 | Three broad, rounded cloves surround a small disc. Three scalloped petals open from each bud, each petal bearing a short white line. |
| `mitsu-hanagata-choji` source, place | 左頁、一段目、右から一列目「三ツ花かたちやうじ」 | left page, first row, first column from the right: 三ツ花かたちやうじ |
| `mitsuwari-choji` name | 三つ割り丁子 (みつわりちょうじ) | Three-part split cloves |
| `mitsuwari-choji` construction | 円の中に丁子を三つ並べます。丸いつぼみを内側に向け、円の縁に幅広い花びらを一枚、左右に短い白い筋のある花びらを一枚ずつ置きます。つぼみの間に小さな空きを残します。 | Three cloves fill a circle. Each has a rounded bud pointing inward, a broad cap along the rim and two side petals with a short white line apiece. A small opening separates the buds. |
| `mitsuwari-choji` source, place | 左頁、二段目、右から二列目「三ツわり丁字」 | left page, second row, second column from the right: 三ツわり丁字 |
| `migi-hitotsu-choji-tomoe` name | 右一つ丁子巴 (みぎひとつちょうじともえ) | Right single clove comma |
| `migi-hitotsu-choji-tomoe` construction | 右へ回る一つの巴が、丸い丁子の花びら三枚を巻きます。花びらには短い白い筋が一本ずつあり、白いすき間はその下で細くなって一点に集まります。 | One right-turning comma wraps around three rounded clove petals. Each petal has a short white cut. A white channel narrows to a point below them. |
| `migi-hitotsu-choji-tomoe` source, place | 右頁、二段目、右から二列目「右一ツ丁子巴」 | right page, second row, second column from the right: 右一ツ丁子巴 |
| `migi-futatsu-choji-tomoe` name | 右二つ丁子巴 (みぎふたつちょうじともえ) | Right pair of clove commas |
| `migi-futatsu-choji-tomoe` construction | 右へ回る二つの巴で円を埋めます。巴の間の白いすき間に、それぞれの頭から丸い丁子の花びらを三枚開きます。花びらには短い白い筋が一本ずつあります。 | Two right-turning commas fill the circle. Three rounded clove petals open from each head into the white channel between them. Each petal has a short white cut. |
| `migi-futatsu-choji-tomoe` source, place | 右頁、一段目、右から五列目「右二ツ丁子巴」 | right page, first row, fifth column from the right: 右二ツ丁子巴 |
| `chukage-oni-tsuta` name | 中陰鬼蔦 (ちゅうかげおにつた) | Mid-shadow demon ivy |
| `chukage-oni-tsuta` construction | 丸い節を囲むように、とがった白抜きを五つ置きます。上の二つには三つずつ、左右の二つには四つずつ、下の一つには五つの歯があります。葉の外側には、ぎざぎざのある太い縁を残します。 | Five pointed openings surround a round joint. The two upper openings have three teeth each, the two at the sides have four each and the one below has five. A broad, jagged edge follows the outside of the leaf. |
| `chukage-oni-tsuta` source, place | 右頁、一段目、右から四列目「中陰おにつた」 | right page, first row, fourth column from the right: 中陰おにつた |
| `korin-tsuta` construction | 丸い五つの大きな葉先が、小さな丸い中心のまわりで一枚の葉になります。葉先はそれぞれ中を白く抜き、葉の縁の帯と、中心へ集まる五本の筋を残します。 | Five broad rounded lobes make one leaf round a small heart. Each lobe is opened, which leaves a band along the edge of the leaf and five stems of ink drawn in to the heart. |
| `oni-tsuta` name | 鬼蔦 (おにつた) | Demon ivy |
| `shakujo-tsuta` name | 錫杖蔦 (しゃくじょうつた) | Monk’s staff ivy |
| `shakujo-tsuta` construction | 丸い刻みのある蔦の葉に、七つの白抜きを入れます。上に二つ、左右に一つずつ置き、その間に細く曲がる白抜きを二つと、上がとがって下が広がる長い白抜きを一つ置きます。丸い節はありません。 | A scalloped ivy leaf has seven white openings. Two lie above and two at the sides. Between them are two narrow curved slots and a long opening with a pointed top and a flared foot. There is no round joint. |
| `shakujo-tsuta` source, place | 右頁、一段目、右から五列目「しやくじゆうつた」 | right page, first row, fifth column from the right: しやくじゆうつた |
| `yukiwa-tsuta` name | 雪輪蔦 (ゆきわつた) | Snow-ring ivy |
| `yukiwa-tsuta` construction | 一枚の蔦の葉の縁を雪輪のように丸く刻みます。白いしずくの形を上に一つ、左右に一つずつ、下に二つ置きます。しずくのとがった先は外を向き、縁のくぼみに接します。 | A single ivy leaf has a scalloped edge like a snow ring. Five white drops point outwards from the leaf, one at the top, one on each side and two below. Their tips meet the notches in the edge. |
| `yukiwa-tsuta` source, place | 左頁、一段目、右から三列目「雪わつた」 | left page, first row, third column from the right: 雪わつた |
| `irichigai-wari-tsuta` name | 入り違い割り蔦 (いりちがいわりつた) | Interlocked split ivy |
| `irichigai-wari-tsuta` construction | 割り蔦を二枚、丸い形に収めます。丸い節は左下と右上にあり、外周で切れています。広い裂片は円周に沿い、小さい裂片は中央で互いに向かって伸びます。節から白い葉脈が弧を描いて広がります。 | Two split ivy leaves fill a circle. The round joints sit at the lower left and upper right, cut off by the rim. The broad outer lobes follow the circle and the smaller lobes reach towards each other in the middle. Curved white veins spread from the joints. |
| `irichigai-wari-tsuta` source, place | 右頁、二段目、右から五列目「入ちがひわりつた」 | right page, second row, fifth column from the right: 入ちがひわりつた |
| `mitsuwari-tsuta` name | 三つ割り蔦 (みつわりつた) | Three-part split ivy |
| `mitsuwari-tsuta` construction | 割り蔦を三枚、丸い形に収めます。どの葉にも外周で切れた小さな丸い節があります。葉脈は内側に向かって扇形に広がり、丸く刻んだ縁の間に三方へ伸びる白いすき間を残します。 | Three split ivy leaves fill a circle. Each has a small round joint cut off by the rim. The veins fan inwards and the scalloped edges leave a three-armed white space in the middle. |
| `mitsuwari-tsuta` source, place | 左頁、一段目、右から四列目「三ツわりつた」 | left page, first row, fourth column from the right: 三ツわりつた |
| `futatsu-kumiawase-tsuta` name | 二つ組み合わせ蔦 (ふたつくみあわせつた) | Two interlaced ivy leaves |
| `futatsu-kumiawase-tsuta` construction | 二枚の蔦の葉を向かい合わせ、左右に丸い節を一つずつ置きます。中央には丸い刻みのある帯を縦に通します。節から帯まで四本の弧で裂片を分け、左右の外側の裂片をそれぞれ二本の線で区切ります。 | Two ivy leaves face each other, with a round joint at the left and another at the right. A scalloped strip runs down the middle. Four curved lines divide the lobes between the joints and the strip, and two lines on each side mark the outer lobes. |
| `futatsu-kumiawase-tsuta` source, place | 左頁、一段目、右から一列目「二ツ組合つた」 | left page, first row, first column from the right: 二ツ組合つた |
| `goyo-tessen-nakabana` name | 五葉鉄線（中花） (ごようてっせん) | Five-petalled clematis with a flower at the centre |
| `goyo-tessen-nakabana` construction | 先のとがった幅広い花びら五枚で、六つの先を持つ小さな花を囲みます。五枚の花びらには、先が二つに分かれる白い筋を一本ずつ入れます。真ん中には短い弧を二本、向かい合わせに置きます。 | Five broad petals with pointed tips surround a smaller flower of six points. A forked white line runs along each of the five petals. Two short curved marks face each other in the middle. |
| `goyo-tessen-nakabana` source, place | 左頁、二段目、右から五列目「五ようてつせん」 | left page, second row, fifth column from the right: 五ようてつせん |
| `hana-yae-tessen` name | 八重花鉄線 (やえはなてっせん) | Double-flowered clematis |
| `hana-yae-tessen` construction | 二股の白い筋を入れた大きな花びら六枚を、小さな花びら六枚の上に重ね、間から先をのぞかせます。中心には先が十二にとがった雄しべを冠のように置き、まわりを白く抜きます。 | Six broad petals, each with a forked white vein, lie over six smaller points. A crown of twelve stamens stands at the middle with white round it. |
| `hana-yae-tessen` source, place | 左頁、一段目、右から五列目「八重花てつせん」 | left page, first row, fifth column from the right: 八重花てつせん |
| `mitsuwari-tessen` name | 三つ割り鉄線 (みつわりてっせん) | Three-part clematis |
| `mitsuwari-tessen` construction | 丸い形の中心で、先のとがった花びら三枚を合わせます。どの花びらも左右に角があり、先は縁に届きます。花びらの間に小さな杯の形を三つ、縁に沿って置きます。一つの杯から三本のしべが伸び、同じ向きに巻きます。 | Three pointed petals meet in the middle of a disc. Each has two corners on its sides and a tip at the rim. Between the petals three small cups sit against the rim. Three curling stamens grow from each cup and bend to the same side. |
| `mitsuwari-tessen` source, place | 左頁、一段目、右から四列目「三ツ割てつせん」 | left page, first row, fourth column from the right: 三ツ割てつせん |
| `mitsu-oikake-nasu` name | 三つ追いかけ茄子 (みつおいかけなすび) | Three chasing eggplants |
| `mitsu-oikake-nasu` construction | 太った茄子を三つ、三分の一回転ずつ回して、丸い形の中で追いかけ合うように並べます。外側の辺は円に沿います。内側の辺は、実のところでふくらみ、へたと茎のところで外へ寄って、次の茄子の丸い端でとがります。へたの境は白いぎざぎざの線で表し、真ん中は空けておきます。 | Three plump eggplants chase each other round a disc, a third of a turn apart. The outer edge of each lies on the disc, and its inner edge swings in under the fruit and out along the stem to a point at the next one's round end. A white zigzag line marks the calyx, and the middle stays open. |
| `mitsu-oikake-nasu` source, place | 右頁、一段目、右から二列目「三ツおひかけなすび」 | right page, first row, second column from the right: 三ツおひかけなすび |
| `nasu-to-giri` name | 茄子唐桐 (なすとうぎり) | Eggplant as a Chinese paulownia |
| `nasu-to-giri` construction | 葉脈を白く抜いた広い葉を三枚、桐の葉のように並べ、真ん中の葉を手前に置きます。その上に、先が二つに分かれた茎を一本立てます。茎には星の形の花を一つとつぼみを二つつけ、左右の葉からはつるを一本ずつ巻き上げます。 | Three broad leaves with white veins stand like the leaves of a paulownia, the middle one in front. Over them rises one stem with a forked tip. A five-pointed flower and two buds grow from it, and a tendril curls up from each side leaf. |
| `nasu-to-giri` source, place | 右頁、二段目、右から二列目「茄子とうきり」 | right page, second row, second column from the right: 茄子とうきり |
| `fusen-nanten` name | 浮線南天 (ふせんなんてん) | Floating-line nandina |
| `fusen-nanten` construction | 二枚の長い葉を円に沿って曲げ、内側の先に小さな実を一つずつ付けます。その下に実を四つ集め、一つを手前に置きます。房から下へ葉を三枚広げ、それぞれに白い葉脈を一本入れます。真ん中の葉を手前にします。 | Two long leaves arch around a circle, with a small berry at each inner tip. Four berries sit below them, one in front of the other three. Three leaves spread down from the bunch, each with a white vein. The middle leaf lies in front. |
| `fusen-nanten` source, place | 左頁、二段目、右から二列目「布仙南天」 | left page, second row, second column from the right: 布仙南天 |
| `nanten-bishi-hanare-fusa` name | 南天菱（離れ房） (なんてんびしはなれふさ) | Nandina lozenge (separate bunches) |
| `nanten-bishi-hanare-fusa` construction | 葉を四枚並べて菱形にし、上下の角に節を一つずつ置きます。それぞれの節から先の広がった軸を出し、実を七つ付けます。軸の先に実を一つ置き、その先に三つずつ二列に並べます。二つの房の間を広く空けます。 | Four leaves form a lozenge with a node at the top and another at the bottom. Each node has a flared stalk and a bunch of seven berries. One berry sits at the stalk and six more form two rows of three. A wide gap separates the two bunches. |
| `nanten-bishi-hanare-fusa` source, place | 左頁、二段目、右から一列目「南天びし」 | left page, second row, first column from the right: 南天びし |
| `mitsu-gashiwa-hyotan` construction | 瓢箪を三つ、細いほうを中心に向けて並べます。どれも大きなふくらみ、くびれ、小さなふくらみがあり、首はなめらかに曲がってまっすぐな茎になります。三本の茎は同じ太さで、中心でY字に合わさります。 | Three bottle gourds turn their narrow ends to the middle. Each has a large round bulb, a waist, a small bulb and a neck that curves into a straight stem. The three stems are equally wide and meet in a Y. |
| `mutsu-hyotan` construction | 瓢箪を六つ、六分の一回りずつずらして、風車のように真ん中のまわりに回します。どれも丸いふくらみから首が伸び、ふくらみの手前でくびれます。となり合う二つは、二つの弧でできたS字の線を分け合います。 | Six gourds turn about the centre like a pinwheel, a sixth of a turn apart. Each is a round bulb on a neck that swells near the centre and is pinched before the bulb, and every two side by side share the S line between them, struck as two arcs. |
| `futatsu-fuji-kuzushi` name | 二つ藤崩し (ふたつふじくずし) | Stylized wisteria |
| `futatsu-fuji-kuzushi` construction | 藤の花を三つ、中心に向けて並べます。それぞれの丸い付け根を円の縁に置き、左右に葉を一枚ずつ添え、花の中央に短い白い筋を入れます。 | Three wisteria flowers point inwards. Each has a round cap on the rim, two leaves along the edge and a short white slit down the middle. |
| `futatsu-fuji-kuzushi` source, place | 右頁、一段目、右から三列目「二ツふぢくづし」 | right page, first row, third column from the right: 二ツふぢくづし |
| `hatsuki-mitsu-fuji` name | 葉付き三つ藤 (はつきみつふじ) | Three wisteria flowers with leaves |
| `hatsuki-mitsu-fuji` construction | 小さな丸を囲んで、幅広い藤の花と葉を三つずつ交互に並べます。花の先は丸い山が三つあり、根元に短い白い筋を入れます。中心には白い点を一つ置きます。 | Three broad wisteria flowers alternate with three leaves around a small disc. Each flower has three rounded lobes and a short white slit. A white dot marks the centre. |
| `hatsuki-mitsu-fuji` source, place | 右頁、一段目、右から五列目「葉つき三ツふぢ」 | right page, first row, fifth column from the right: 葉つき三ツふぢ |
| `itowa-ni-matsu-bishi` name | 糸輪に松菱 (いとわにまつびし) | Pine lozenge in a thread ring |
| `itowa-ni-matsu-bishi` construction | 糸輪の中で松を二つ、根もとを合わせて置きます。葉のかたまりには丸いふくらみが五つずつあります。中央の縦の筋と曲がった松葉を、両端が鉤形に曲がる白い弧につなぎます。上の松は左右に松葉が十一本ずつあります。下の松は左に十一本、右には短く離れた一本を含めて十四本あります。ここでは上下とも左右に十一本ずつ描きます。根もとの間の白線に丸い穴を二つ置き、それぞれの上下に白い弧を一本ずつ入れます。 | Two pines stand foot to foot in a thread ring. Each crown has five round lobes. The upright rib and curved needles meet a white arch that hooks up at both ends. The upper crown has eleven needles on each side. The lower crown has eleven on the left and fourteen on the right, including one short, detached mark. Both crowns have eleven on each side here. Two round holes interrupt the white line between the feet. A white arc lies above and below each hole. |
| `itowa-ni-matsu-bishi` source, place | 左頁、二段目、右から二列目「糸わ松ひし」 | left page, second row, second column from the right: 糸わ松ひし |
| `takewa-ni-nikai-matsu` name | 竹輪に二蓋松 (たけわににかいまつ) | Two-tier pine in a bamboo ring |
| `takewa-ni-nikai-matsu` construction | 六本の竹で作る輪の中に、葉のかたまりが二段の松を立てます。竹の節には弧を描く帯を置き、竹一本ごとに白い筋を二本入れます。松の葉のかたまりには丸いふくらみを五つずつ作ります。松の葉のかたまりに、端のふくらみから反対側の端まで白い弧を一本ずつ描きます。中央の縦の筋と松葉をその弧につなぎます。二段の間に先の割れた枝を左右に出し、根もとに丸い切れ込みを二つ入れます。 | A pine with two crowns stands inside a ring of six lengths of bamboo. Each joint has a curved collar, and two white lines run along each length. Each crown has five round lobes. A white line curves across each crown from one end lobe to the other. The upright rib and the needles meet that line. Two forked branch tips show between the crowns, and two arches cut into the foot. |
| `takewa-ni-nikai-matsu` source, place | 左頁、一段目、右から二列目「竹わ二かい松」 | left page, first row, second column from the right: 竹わ二かい松 |
| `daki-myoga-kuzushi` name | 抱き茗荷崩し (だきみょうがくずし) | Stylized embracing myoga |
| `daki-myoga-kuzushi` construction | 茗荷のつぼみを二つ向かい合わせにします。それぞれ二枚の葉を重ね、その上に波形の弧を伸ばして先を巻きます。外側の葉は根元で内側に巻きます。 | Two myoga buds face each other. Each has a scalloped arch with a curled tip above two overlapping scales. The outer scales curl inward at the base. |
| `daki-myoga-kuzushi` source, place | 右頁、一段目、右から五列目「だきめうがくづし」 | right page, first row, fifth column from the right: だきめうがくづし |
| `korin-daki-myoga` name | 光琳抱き茗荷 (こうりんだきみょうが) | Korin embracing myoga |
| `korin-daki-myoga` construction | 茗荷のつぼみを二つ、根元で寄せます。それぞれの先には小さな丸い山があり、幅広く白く抜いた葉が重なります。外側の長い葉は下で内側へ巻きます。 | Two myoga buds meet at the foot. Each has a small lobed tip, overlapping scales with broad openings and a long outer scale that curls inward at the bottom. |
| `korin-daki-myoga` source, place | 左頁、一段目、右から一列目「光林だきめうが」 | left page, first row, first column from the right: 光林だきめうが |
| `ka-bishi` name | 窠菱 (かびし) | Melon-frame flower lozenge |
| `ka-bishi` construction | 菱形の中で窠の半分を二つ向かい合わせます。上下の先には丸い中心の一部が見え、その内側に短い白いしべのある花びら一枚と、左右に花びらの一部が二枚あります。花びらと幅広い裂片三つの間に、端の巻いた帯を三つ置きます。中央の二つの裂片を白い線で分けます。左右の白いすき間は細い線になり、菱形の先まで伸びます。 | Two halves of a melon-frame flower face each other in a lozenge. At each end, part of a round heart shows between one central petal with a short white stamen and two partial side petals. Three curled bands lie between the petals and three broad lobes. A white line separates the two central lobes. On each side, a white opening narrows to a line that reaches the point of the lozenge. |
| `ka-bishi` source, place | 左頁、一段目、右から四列目「くわひし」 | left page, first row, fourth column from the right: くわひし |
| `ken-uri-nuki` name | 剣瓜（外枠なし） (けんうり) | Sword melon without outer lobes |
| `ken-uri-nuki` construction | 小さな丸い中心から剣を五本広げ、一本を下に向けます。剣は曲線で幅を広げ、広い肩から短い剣先を出します。剣と剣の間には丸いふくらみが三つある花びらを一枚ずつ置き、白いしべを一本入れます。花びらの外側に両端の巻いた帯を一つずつ添えます。 | Five swords spread from a small round centre, one pointing down. Each blade curves out to broad shoulders and a short point. A petal with three rounded bumps and a white stamen lies between each pair of swords. A band with curled ends follows the outside of each petal. |
| `ken-uri-nuki` source, place | 左頁、一段目、右から三列目「けん瓜」 | left page, first row, third column from the right: けん瓜 |
| `ran-bishi` name | 蘭菱 (らんびし) | Orchid lozenge |
| `ran-bishi` construction | 菱の中で蘭の葉の房を二つ向かい合わせます。上から五枚が垂れ、下から五枚が立ち上がります。下の房の内側には小さく巻いた葉があります。左右では、二つの曲がった先が短い横棒に合わさります。 | Two sprays of orchid leaves face each other in a lozenge. Five leaves hang from the top and five rise from the foot, with a small curled leaf inside the lower spray. At each side two curved points meet a short horizontal bar. |
| `ran-bishi` source, place | 右頁、一段目、右から三列目「蘭ひし」 | right page, first row, third column from the right: 蘭ひし |
| `tabane-rindo` name | 束ね竜胆 (たばねりんどう) | Gentian with bundled stalks |
| `tabane-rindo` construction | 大きな竜胆の花を二輪の小さな花の間に置きます。花の下に先のとがった葉を五枚垂らし、中央の葉を手前に置きます。茎を十本束ね、下端をそろえます。 | A large gentian sits between two smaller flowers. Five pointed leaves hang below the flowers, with the middle leaf in front. Ten stalks form a bundle with a flat bottom. |
| `tabane-rindo` source, place | 左頁、二段目、右から一列目「うづりんどう」 | left page, second row, first column from the right: うづりんどう |
| `rindo-guruma` name | 竜胆車 (りんどうぐるま) | Gentian wheel |
| `rindo-guruma` construction | 小さな円のまわりに、まっすぐな茎のついた花五輪と先のとがった葉五枚を交互に並べます。各葉に白い筋を一本、各花に白い弧を一本と短い筋を三本入れます。 | Five flowers on straight stalks alternate with five pointed leaves around a small disc. A white line runs down each leaf. A curved white line and three short veins mark each flower. |
| `rindo-guruma` source, place | 右頁、一段目、右から五列目「りんとうくるま」 | right page, first row, fifth column from the right: りんとうくるま |
| `warabi-mokko` name | 蕨木瓜 (わらびもっこう) | Bracken quince blossom |
| `warabi-mokko` construction | 巻いた蕨の先を二つずつ四組にして木瓜の花を作ります。どの組も中心から外へ曲がり、先を内側に巻きます。小さな丸い中心から短い棒を四本出し、それぞれのすき間に向けます。 | Four pairs of curling bracken tips form a quince flower. Each pair bends out from the centre and turns inward at the end. A small round centre has a short bar pointing into each of the four openings. |
| `warabi-mokko` source, place | 左頁、一段目、右から三列目「わらび木瓜」 | left page, first row, third column from the right: わらび木瓜 |
| `hanare-mitsu-itayagai` name | 離れ三つ板屋貝 (はなれみついたやがい) | Three separate scallop shells |
| `hanare-mitsu-itayagai` construction | 小さな円のまわりに板屋貝を三つ広げます。貝には五本の筋があり、蝶番の左右に丸い耳が一つずつ付いています。蝶番を円の上に重ね、広がった先は互いに離します。 | Three scallops spread out from a small disc. Each has five ribs and a rounded ear on either side of its hinge. The hinges lie over the disc, and the wide ends of the shells stand apart. |
| `hanare-mitsu-itayagai` source, place | 左頁、一段目、右から四列目「はなれ三ツいたら貝」 | left page, first row, fourth column from the right: はなれ三ツいたら貝 |
| `mitsu-itayagai` name | 三つ板屋貝 (みついたやがい) | Three scallop shells |
| `mitsu-itayagai` construction | 三つの板屋貝を、小さな三角のすき間のまわりに蝶番を内側にして広げます。貝ごとに太い筋を五本並べます。中央の三本には白い弧を二本ずつ、両端の二本には二本ずつ二組入れます。貝と貝の境には先のとがったひれを一つずつ重ね、根元に短い折り目を二本入れます。 | Three scallops spread out from their hinges around a small triangular opening. Each shell has five broad ribs. The middle three ribs each carry a pair of white arcs, and the two outer ribs each carry two pairs. A pointed flap covers each join between shells, with two short folds at its base. |
| `mitsu-itayagai` source, place | 左頁、一段目、右から三列目「三ツいたら貝」 | left page, first row, third column from the right: 三ツいたら貝 |
| `hitotsu-hamaguri` name | 一つ蛤 (ひとつはまぐり) | One clam |
| `hitotsu-hamaguri` construction | 蛤の左端から上まで弧を引いて殻を分けます。小さい殻に点を二列並べ、殻の境に短い筋を添えます。大きい殻には白い短い筋を五列に広げ、下に行くほど長くします。右上には短い弧を三本ずつ二組入れます。 | A curved seam runs from the left edge of the clam to the top. Two rows of dots follow the smaller valve, and short marks fringe the seam. Five rows of white dashes spread across the larger valve. The dashes grow longer towards the foot. Two groups of three short curves sit at the upper right. |
| `hitotsu-hamaguri` source, place | 左頁、二段目、右から二列目「一ツはまぐり」 | left page, second row, second column from the right: 一ツはまぐり |
| `nobori-kame-no-maru-nihon-zuno` name | 登り亀の丸（中央の甲板五枚） (のぼりがめのまる) | Climbing turtle circle with five central shell plates |
| `nobori-kame-no-maru-nihon-zuno` construction | 長い蓑毛が作る円の中を、亀が上へ登ります。頭は左を向き、目の上にとがった角が二本あり、上下の顎の間にすき間があります。甲の左右から足が一つずつ出ます。甲の中央には甲板が五枚並び、いちばん下の一枚は小さくとがります。甲の下の縁にもとがった形を重ねます。 | A turtle climbs up inside a circle of long hair. Its head faces left with two pointed horns above the eye and a gap between the jaws. Two feet show beside the shell. Five plates run down the middle, the last one small and pointed. A second point follows the lower edge of the shell. |
| `nobori-kame-no-maru-nihon-zuno` source, place | 右頁、二段目、右から二列目「登り龜の丸」 | right page, second row, second column from the right: 登り龜の丸 |
| `futatsu-irechigai-game` name | 二つ入れ違い亀 (ふたついれちがいがめ) | Two turtles passing each other |
| `futatsu-irechigai-game` construction | 円の中で亀が二匹、すれ違います。上の亀は左を、下の亀は右を向きます。どちらにも爪のある足が一つと六角形の甲板を並べた甲が見え、長い蓑毛がもう一匹の甲のそばを通ります。二匹の間には曲がった白いすき間を残します。 | Two turtles pass each other inside a circle. The upper one faces left and the lower one faces right. Each shows a claw and a shell of hexagonal plates, with long hair sweeping past the other’s shell. A curved white space runs between them. |
| `futatsu-irechigai-game` source, place | 右頁、一段目、右から三列目「二ツ入ちがひ亀」 | right page, first row, third column from the right: 二ツ入ちがひ亀 |
| `kenjiri-karigane` name | 剣尻雁金 (けんじりかりがね) | Sword-tailed wild goose |
| `kenjiri-karigane` construction | 雁金が左右に翼を広げます。丸い目が一つあり、短いくちばしは左を向きます。翼の下で胴が細くなり、左右に広がって剣先のような一つのとがった尾で終わります。 | A wild goose spreads its wings to either side. It has one round eye and a short beak pointing left. Below the wings the body narrows, then flares out to a single sharp point like the tip of a sword. |
| `kenjiri-karigane` source, place | 左頁、一段目、右から一列目「けん尻厂金」 | left page, first row, first column from the right: けん尻厂金 |
| `karigane-bishi` name | 雁金菱 (かりがねびし) | Wild goose lozenge |
| `karigane-bishi` construction | 二羽の雁金の翼で菱形を作ります。上の雁は右を、下の雁は左を向き、丸い頭が中央でほとんど触れ合います。どちらも輪のある目が一つあり、短いくちばしに白い筋を一本入れます。 | The wings of two wild geese form a lozenge. The upper goose looks to the right and the lower one to the left, their round heads almost touching in the middle. Each has one ringed eye and a short beak divided by a white line. |
| `karigane-bishi` source, place | 右頁、二段目、右から三列目「厂金びし」 | right page, second row, third column from the right: 厂金びし |
| `mitsu-karigane` name | 三つ雁金 (みつかりがね) | Three wild geese |
| `mitsu-karigane` construction | 三羽の雁金が翼を広げ、丸みのある三角形を作ります。頭は外側に出て、どれも輪のある目が一つと短いくちばしがあります。翼の重なりは三つの葉の形になり、中央で合わさります。 | Three wild geese spread their wings in a rounded triangle. The heads face out, each with one ringed eye and a short beak. Three almond-shaped overlaps between the wings meet at the centre. |
| `mitsu-karigane` source, place | 左頁、一段目、右から二列目「三ツ厂金」 | left page, first row, second column from the right: 三ツ厂金 |
| `maru-ni-itsutsu-takanoha` name | 丸に五つ鷹の羽 (まるにいつつたかのは) | Five hawk feathers in a circle |
| `maru-ni-itsutsu-takanoha` construction | 白い点のある丸い中心から、短い鷹の羽を五枚広げます。羽軸には白い線を二本通し、斜めの白い筋を三本ずつ三か所に入れます。まわりを中輪で囲みます。 | Five short hawk feathers spread from a round centre with a white dot. Each has a pair of white lines along its shaft and three groups of three angled lines across it. A medium ring surrounds them. |
| `maru-ni-itsutsu-takanoha` source, place | 左頁、二段目、右から五列目「丸に五ツ鷹」 | left page, second row, fifth column from the right: 丸に五ツ鷹 |
| `mutsu-takanoha` name | 六つ鷹の羽 (むつたかのは) | Six hawk feathers |
| `mutsu-takanoha` construction | 白い点のある小さな丸い中心から、先の丸い鷹の羽を六枚、放射状に広げます。羽は中心に向かって細くなります。羽軸を二本の白線で表し、中心に向かってとがる白い山形を三本ずつ三か所に入れます。 | Six rounded hawk feathers spread out from a small round centre with a white dot. Each feather narrows towards the centre. Two white lines mark the shaft and three sets of three white chevrons point towards the centre. |
| `mutsu-takanoha` source, place | 左頁、一段目、右から四列目「六ツたかの羽」 | left page, first row, fourth column from the right: 六ツたかの羽 |
| `chuwa-ni-tsukuri-zuru` name | 中輪に作り鶴 (ちゅうわにつくりづる) | Stylized crane in a medium ring |
| `chuwa-ni-tsukuri-zuru` construction | 中輪の中に左を向いた鶴を描きます。とがったくちばしは丸い空きの縁に届きます。首に沿って白い線を弓形の外縁の平らな足もとまで引き、尾の脇に短い弧を添えます。小さな輪で目を表します。 | In a medium ring a crane faces left. Its pointed beak reaches the edge of a round opening. A white line follows the neck down to the flat foot of the arch, with a short curve beside the tail. A small ring marks the eye. |
| `chuwa-ni-tsukuri-zuru` source, place | 左頁、二段目、右から二列目「中わつくりつる」 | left page, second row, second column from the right: 中わつくりつる |
| `kaku-amaryo` name | 角雨竜 (かくあまりょう) | Square rain dragon |
| `kaku-amaryo` construction | 雨竜が角の丸い四角形に巻きます。左上の角に筋のあるたてがみが広がり、その下に顔が垂れます。顔には丸い目が一つあり、鼻先が鉤の形に曲がります。胴は四辺に沿って続き、細い白い筋が入り、小さな鉤が中央の空きへ伸びます。 | A rain dragon curls into a rounded square. Its striped mane fills the upper left corner and its head hangs down, with one round eye and a hooked snout. The body follows the four sides, with narrow white lines and little hooks reaching into the open middle. |
| `kaku-amaryo` source, place | 右頁、一段目、右から四列目「角雨りう」 | right page, first row, fourth column from the right: 角雨りう |
| `ryu-no-tsume` construction | 中心のまわりに、輪の円を二つ描きます。中心の形は丸を三つ合わせた形で、爪と爪の間に一つずつあり、それぞれ中心から少し外にずらした点を中心にして描きます。ふくらみは丸を三つ合わせた形で、真ん中の丸がいちばん外に出ます。これを輪の上に重ねます。爪は、軸より少し左に置いた円の両わきから中心へ弧を引いた形で、三つとも同じ向きに曲がります。真ん中には、弧の白い筋を一本入れます。これをふくらみと中心の形の上に重ねます。上にふくらみと爪を作り、そのとなりに中心の丸を一つ作り、それぞれ三分の一回転ずつ回して、あと二か所にも作ります。 | Strike the two circles of the band about the centre. The heart is three round lobes, one in each gap between two claws, each struck about its own centre a little out from the middle. Each cap is three round lobes, the middle one farthest out, laid over the band. Each claw is a circle set a little left of the axis, with an arc from each side of it to the centre, so that all three curl the one way; a white vein follows the arc of its middle. It is laid over its cap and the heart. Build the cap and the claw at the top and one lobe of the heart beside them, then each again at each third turn. |
| `hira-inazuma` name | 稲妻 (いなづま) | Lightning spiral |
| `hira-inazuma` construction | 左下の角から太い帯が直角に折れて内側へ巻き込みます。外側の辺は水平と垂直です。細い白いすき間は中央の短い鉤で終わります。 | A broad band winds inward in right angles from the lower left corner. The outer sides are level and upright. A narrow white channel ends in a short hook at the centre. |
| `hira-inazuma` source, place | 右頁、一段目、右から五列目「いなづま」 | right page, first row, fifth column from the right: いなづま |
| `futatsu-oikake-gumo` name | 二つ追い掛け雲 (ふたつおいかけぐも) | Two chasing clouds |
| `futatsu-oikake-gumo` construction | 二つの雲が白い空きのまわりを追いかけ合います。右上には大きな雲の頭、左下には小さな雲の頭があり、どちらも内側へ巻きます。波打つ外縁に沿って長い白い筋を入れ、二つの頭のまわりには短い筋を巻きます。 | Two clouds chase each other round a white opening. The larger head curls in at the upper right and the smaller one at the lower left. Long white streaks follow the uneven outer edge and shorter ones curl round the two heads. |
| `futatsu-oikake-gumo` source, place | 右頁、二段目、右から二列目「くも」 | right page, second row, second column from the right: くも |
| `kaku-kuyo` construction | 同じ大きさの円を、三段に三つずつ、九つ並べます。中央に、円の中心どうしの間隔を半径とする円を描き、その円と縦横の中心線との交点を通る縦と横の直線を端から端まで引きます。九つの交点にそれぞれ、半径が間隔の0.44倍の円を置き、となり合う円の間に白を残します。四隅の円のいちばん外の点は、外円の上に置きます。 | Nine discs of one size in three rows of three. A circle of the spacing of the centres is struck about the middle, and the upright and level lines through its crossings with the two axes are ruled full length; a disc of radius 0.44 of the spacing is struck on each of the nine crossings, so a white lies between neighbours. The outermost points of the four corner discs stand on the outer circle. |
| `kaku-kuyo` source, place | 左頁、一段目、右から五列目「角九よう」 | left page, first row, fifth column from the right: 角九よう |
| `shichiyo` construction | 同じ大きさの円を七つ、一つを中央に、六つをそのまわりに置きます。半径0.703の円の上に、コンパスを同じ幅のまま12時から時計回りに進めて六つの中心を印します。円の半径はどれも0.297で、となりの円や中央の円との間に白を残します。 | A disc with six more round it, all of one size: the compass is stepped round the circle of 0.703 from the top to mark the six centres, and each disc is 0.297 across the radius, so each stands clear of its neighbours and of the middle one. |
| `shichiyo` source, place | 左頁、二段目、右から三列目「七ッぼし」 | left page, second row, third column from the right: 七ッぼし |
| `matsuda-nami` name | 松田波 (まつだなみ) | Matsuda waves |
| `matsuda-nami` construction | 中輪の中で三つの波が左へ巻きます。真ん中の波は左右の波より高く立ちます。真ん中の波に白い筋を四本、左右の波には三本ずつ入れます。波の下には水を表す水平の帯を三本置き、その下を白く空けます。 | Three waves curl to the left inside a medium ring. The middle wave rises above the other two. Four white streaks run up its face and three run up each side wave. Three straight bands of water run below the waves, with an open space under them. |
| `matsuda-nami` source, place | 右頁、二段目、右から五列目「松田なみ」 | right page, second row, fifth column from the right: 松田なみ |
| `maru-ni-kasane-futatsu-boshi` name | 丸に重ね二つ星 (まるにかさねふたつぼし) | Two overlapping stars in a circle |
| `maru-ni-kasane-futatsu-boshi` construction | 輪の中に丸い星を二つ、左右に並べます。右の星を左の星の上に重ね、その縁に細い白い弧を残します。 | Two round stars lie side by side in a ring. The right star overlaps the left, with a narrow white curve along its edge. |
| `maru-ni-kasane-futatsu-boshi` source, place | 右頁、二段目、右から四列目「丸ニかさね二ツぼし」 | right page, second row, fourth column from the right: 丸ニかさね二ツぼし |
| `maru-ni-yotsu-boshi` name | 丸に四つ星 (まるによつぼし) | Four stars in a circle |
| `maru-ni-yotsu-boshi` construction | 輪の中に丸い星を四つ、中央を空けて上下左右に並べます。どの星も同じ大きさで、中心から同じ距離に置きます。 | Four round stars stand above, below, left and right of an open middle, inside a ring. Each is the same size and the same distance from the centre. |
| `maru-ni-yotsu-boshi` source, place | 左頁、二段目、右から二列目「丸ニ四ツ星」 | left page, second row, second column from the right: 丸ニ四ツ星 |
| `yatsu-boshi` name | 八つ星 (やつぼし) | Eight stars |
| `yatsu-boshi` construction | 大きめの円を中央に置き、そのまわりに同じ大きさの円を七つ、一つ目を真上にして円周を七等分した位置に置きます。となりの円との間の白と、中央の円との間の白は、ほぼ同じ幅です。中央の円と合わせて八つになります。 | Seven equal discs stand round a larger one, the first straight up and the rest at equal sevenths. The white between two neighbours is as wide as the white between them and the middle disc. With the middle disc there are eight. |
| `yatsu-boshi` source, place | 左頁、一段目、右から四列目「八ツぼし」 | left page, first row, fourth column from the right: 八ツぼし |
| `kokumochi-mitsu-boshi` name | 石持ち三つ星 (こくもちみつぼし) | Three stars on a black disc |
| `kokumochi-mitsu-boshi` construction | 黒い円の中に白い丸を三つ、上に一つ、下に二つ置きます。三つの中心を正三角形の頂点に置き、丸の間にすき間を残します。 | Three white circles lie on a black disc, one above two. Their centres form an equilateral triangle and the circles stand apart. |
| `kokumochi-mitsu-boshi` source, place | 左頁、二段目、右から一列目「石持三ツぼし」 | left page, second row, first column from the right: 石持三ツぼし |
| `kiku-uchiwa` name | 菊団扇 (きくうちわ) | Chrysanthemum fan |
| `kiku-uchiwa` construction | 短い柄から先の丸い花びらを十一枚広げます。中央の一枚をまっすぐ立て、両脇に五対を並べます。柄に小さな巻きを二つ入れます。 | Eleven rounded petals spread from a short handle. The middle petal stands upright and five pairs open to either side. Two small scrolls curl into the handle. |
| `kiku-uchiwa` source, place | 左頁、一段目、右から五列目「きくうちは」 | left page, first row, fifth column from the right: きくうちは |
| `takanoha-uchiwa-misuji` name | 鷹の羽団扇（三筋） (たかのはうちわ) | Hawk-feather fan (triple bars) |
| `takanoha-uchiwa-misuji` construction | 二つの巻きのある短い柄から先の丸い羽を十一枚広げます。各羽に白い軸を入れ、斜めの筋を三本ずつ並べます。中央の羽には三組の筋が見えます。 | Eleven rounded feathers spread from a short handle with two scrolls. Each feather has a white shaft and sloping bars in groups of three. Three groups show on the upright feather. |
| `takanoha-uchiwa-misuji` source, place | 左頁、二段目、右から四列目「鷹羽うちは」 | left page, second row, fourth column from the right: 鷹羽うちは |
| `maru-ni-gohonbone-ogi` source, place | 左頁、二段目、右から一列目「丸にあふき」 | left page, second row, first column from the right: 丸にあふき |
| `maru-ni-chigai-ogi` construction | 「違い扇」を中輪の中に収めます。閉じた扇二本を交差させ、重なりには白いすき間を残します。 | A medium ring encloses the two crossed folding fans. The closed fans cross with a white gap at the overlap. |
| `maru-ni-chigai-ogi` source, place | 左頁、一段目、右から四列目「中わにちがひ扇」 | left page, first row, fourth column from the right: 中わにちがひ扇 |
| `chigai-ogi-bishi` name | 違い扇菱 (ちがいおうぎびし) | Crossed fan lozenge |
| `chigai-ogi-bishi` construction | 開いた扇を二本、逆向きに置いて菱形を作ります。上の扇は右に、下の扇は左に開きます。扇の紙の縁はまっすぐで、中骨が五本ずつ見えます。斜めの親骨が横の親骨二本の上に重なります。 | Two open fans face opposite ways to make a lozenge. The upper fan opens to the right and the lower one to the left. Each has a straight edge to its paper and five exposed ribs. The slanting guards cross over the two level ones. |
| `chigai-ogi-bishi` source, place | 右頁、一段目、右から五列目「ちかい扇びし」 | right page, first row, fifth column from the right: ちかい扇びし |
| `nihon-ogi` name | 二本扇 (にほんおうぎ) | Two folding fans |
| `nihon-ogi` construction | 畳んだ扇を二本、横に並べて立てます。中央のまっすぐな骨の両側に紙を置き、柄のほうへ細くします。丸い先のそばに要の穴を一つずつ白く抜きます。 | Two closed folding fans stand upright side by side. The paper narrows towards the handle on each side of a straight central rib. A white rivet hole shows near each rounded end. |
| `nihon-ogi` source, place | 左頁、二段目、右から五列目「二本あふき」 | left page, second row, fifth column from the right: 二本あふき |
| `sanbon-gasa` name | 三本傘 (さんぼんがさ) | Three umbrellas |
| `sanbon-gasa` construction | 開いた傘を一本、閉じた傘を二本描きます。開いた傘は真ん中に立て、少し下から見た形にします。てっぺんに丸い頭を置き、張った紙に十本の折り目を入れ、内側には骨と、骨を束ねる丸いろくろを見せます。柄はまっすぐ下ろします。その下に閉じた傘を二本、頭を左右の外へ向けて斜めに置き、口を並べて、柄を開いた傘の柄の後ろで交差させます。 | Three umbrellas, one open and two closed. The open one stands in the middle, seen a little from below: a round cap, a canopy with ten folds, the inside with its ribs round the hub, and a straight handle. Under it the two closed umbrellas lean outwards at the top, their mouths side by side, and their sticks cross behind the handle. |
| `sanbon-gasa` source, place | 左頁、一段目、右から一列目「三本傘」 | left page, first row, first column from the right: 三本傘 |
| `sangai-gasa` name | 三蓋笠 (さんがいがさ) | Three-tier hat |
| `sangai-gasa` construction | 笠を三つ、上下に重ねます。どの笠も、広く曲がったつばの上に丸い頭があります。笠の内側には紐が二本ずつ下がります。下の笠にはつばの下に交わる紐がさらに二本あり、左右に端が出ています。 | Three hats stand one above another. Each has a rounded crown over a broad curved brim. Two hanging cords show inside each hat. The lower hat has two more cords crossing under the brim, with a loose end on each side. |
| `sangai-gasa` source, place | 右頁、一段目、右から五列目「三かいがさ」 | right page, first row, fifth column from the right: 三かいがさ |
| `maru-ni-wari-kanawa` name | 丸に割り金輪 (まるにわりかなわ) | Split metal rings in a circle |
| `maru-ni-wari-kanawa` construction | 輪の中に、輪と同じ太さの半分の輪を二つ、背中合わせに置き、中心の上と下で交わらせます。上の交わりでは右の輪が、下の交わりでは左の輪が上になり、重なるところに白い線を入れます。どちらも、外の輪の少し手前で止めます。 | Two half rings stand back to back inside a ring of the same width and cross above and below the middle. The right one is on top at the upper crossing and the left one at the lower, with a white line where one passes over the other. Both stop just short of the ring. |
| `maru-ni-wari-kanawa` source, place | 左頁、一段目、右から三列目「丸ニわり金わ」 | left page, first row, third column from the right: 丸ニわり金わ |
| `jumonjigama` name | 十文字鎌 (じゅうもんじがま) | Cross of sickles |
| `jumonjigama` construction | 四枚の鎌の刃を円の縁に沿ってつなぎ、柄をまっすぐな十字にします。十字の腕と腕の間を三角形に白く抜きます。三角形の一つの角は円の縁に届き、あとの二つの角は円の内側にあります。 | Four sickle blades curve round the rim of a disc. Their handles form a straight cross. Between each pair of arms a white triangle reaches the rim at one corner, with its other two corners inside the disc. |
| `jumonjigama` source, place | 右頁、二段目、右から四列目「十文字かま」 | right page, second row, fourth column from the right: 十文字かま |
| `mutsu-kamashiki` name | 六つ釜敷 (むつかましき) | Six-loop pot stand |
| `mutsu-kamashiki` construction | 中心のまわりに同じ大きさの輪を六つ、となりの輪と交わるように並べ、真ん中にもう一つの輪を通して組みます。どの輪も、時計回りで一つ手前の輪の上に重なります。交わるところに白いすき間を空けて、上下を見せます。 | Six equal rings stand round the middle, each crossing its two neighbours, with a seventh ring round the middle woven through them. Each ring lies over the one before it, clockwise, and a white gap at every crossing shows which is on top. |
| `mutsu-kamashiki` source, place | 右頁、一段目、右から三列目「六ツかましき」 | right page, first row, third column from the right: 六ツかましき |
| `futasuji-tsutsu-mamori` name | 筒守（二筋） (つつまもりふたすじ) | Two crossed amulet tubes (two cords) |
| `futasuji-tsutsu-mamori` construction | 二つの輪の上で巻物二本を交差させ、後ろに横のひもを二本通します。右上がりの巻物が上に重なり、二本の帯で結びます。巻物の両端から短い軸が出ます。外の輪の上と下に玉を四つずつ置きます。 | Two scrolls cross on two rings with two level cords behind them. The scroll rising to the right lies on top, tied with two bands. A short pin projects from each end. Four beads sit at the top of the outer ring and four at the foot. |
| `futasuji-tsutsu-mamori` source, place | 右頁、一段目、右から一列目「つゝまもり」 | right page, first row, first column from the right: つゝまもり |
| `yosuji-icho-kuzushi-gion-mamori` name | 銀杏崩し祇園守（四筋） (いちょうくずしぎおんまもりよすじ) | Gion amulet with ginkgo leaves (four upper veins) |
| `yosuji-icho-kuzushi-gion-mamori` construction | 輪の上で二本の帯が交差し、右上がりの帯が上に重なります。帯の上の端は丸く、まわりに銀杏の葉が四枚あります。上の葉には白い弧が四本走り、上から二本目は左端で巻きます。左右の葉の縁は巻き、下の葉の中央は細長く伸びます。 | Two strips cross over a ring, the one rising to the right on top. Each has a rounded upper end. Four ginkgo leaves surround them. Four white curves run across the top leaf. The second from the top curls at the left end. The side leaves have curled edges and the lower one has a long narrow middle. |
| `yosuji-icho-kuzushi-gion-mamori` source, place | 右頁、二段目、右から一列目「いてうくづしぎをんまもり」 | right page, second row, first column from the right: いてうくづしぎをんまもり |
| `maru-ni-hitotsu-gyoyo` construction | 輪の中に、杏葉を一つ立てます。左へ曲がった足から手前の二枚が広がり、その間に雄しべを置きます。奥には先のとがった部分が左に二つ、右に三つ重なり、いちばん上に、茎の先の巻きがあります。 | A single harness leaf stands inside a ring. Two front parts rise from a foot that turns to the left, with the flower's stamens between them. Behind them are five pointed parts, two on the left and three on the right, and at the top a curl on a stalk. |
| `manji-kutsuwa` name | 万字轡 (まんじくつわ) | Manji horse bit |
| `manji-kutsuwa` construction | 丸い轡に太い十字を入れます。四本の腕の脇に、縁から弧のある穴まで切れ込みを入れます。腕は縁に沿って左に折れ、万字の形になります。 | A broad cross fills a round horse bit. A slit runs in from the rim beside each arm and opens into a curved space. The four arms bend to the left at the rim to make a manji. |
| `manji-kutsuwa` note | 卍（まんじ）は仏教のしるしで、古くから日本の家紋に使われてきました。ナチスのハーケンクロイツとは関係がありません。 | The manji (卍) is a Buddhist sign used as a Japanese family crest for centuries; it is unrelated to the Nazi swastika. |
| `manji-kutsuwa` source, place | 左頁、一段目、右から二列目「万字くつわ」 | left page, first row, second column from the right: 万字くつわ |
| `rokkaku-kutsuwa` name | 六角轡 (ろっかくくつわ) | Hexagonal horse bit |
| `rokkaku-kutsuwa` construction | 正方形の四隅を切り落とした形の轡です。三角の穴を四つ開け、縦横に太い十字を残します。三角の長い辺は、いちばん近い隅切りの辺と平行です。 | A horse bit with four corners cut off a square. Four triangular openings leave a broad upright cross. The long side of each opening runs parallel to the nearest cut corner. |
| `rokkaku-kutsuwa` note | 名前は六角ですが、紋帳の図には角が八つあります。 | The name says six corners. The book draws eight. |
| `rokkaku-kutsuwa` source, place | 左頁、二段目、右から三列目「六角くつわ」 | left page, second row, third column from the right: 六角くつわ |
| `mitsu-bishi-kutsuwa` name | 三つ菱轡 (みつびしくつわ) | Three lozenge horse bits |
| `mitsu-bishi-kutsuwa` construction | 菱を三つ、立方体の上面と左右の面のように並べます。菱ごとに三角の穴を四つ開け、間に十字の黒い部分を残します。三角の長い辺は菱の辺と平行です。 | Three lozenges meet like the top and two sides of a cube. Each has four triangular openings, with a cross of ink between them. The long sides of the triangles run parallel to the edges of the lozenge. |
| `mitsu-bishi-kutsuwa` source, place | 右頁、二段目、右から五列目「三ツひしくつわ」 | right page, second row, fifth column from the right: 三ツひしくつわ |
| `mutsu-wari-genji-guruma` construction | 外輪を六つに分け、その内側に輪木を六つ置きます。輪木と輪木の間には、外輪の一部を輪木の内側の円まで下ろして、外輪と輪木の継ぎ目を段にします。外輪の継ぎ目は、それぞれ輪木の真ん中の外に来ます。轂から外に向けて、幅の広がる輻を六本引きます。 | Divide the tyre into six pieces and set six felloe blocks inside it. Between each two blocks a tongue of the tyre reaches down to their inner circle, so that the joint between tyre and felloes is stepped; each join of the tyre stands over the middle of a block. Six widening spokes lead out from the hub. |
| `nanatsu-wari-genji-guruma` name | 七つ割り源氏車 (ななつわりげんじぐるま) | Seven-part Genji wheel |
| `nanatsu-wari-genji-guruma` construction | 丸い轂から七本の輻が外へ向かって広がり、七つの弧形の輪木につながります。まわりを幅広い外輪が囲み、輪木の一つ一つの真ん中に外輪の継ぎ目が来ます。上の輻はまっすぐ上を向きます。 | Seven spokes widen from a round hub to seven curved blocks. A broad rim runs round them, with one joint above the middle of each block. The top spoke points straight up. |
| `nanatsu-wari-genji-guruma` source, place | 右頁、一段目、右から二列目「七ツ割源氏車」 | right page, first row, second column from the right: 七ツ割源氏車 |
| `sue-kotoji` name | 据え琴柱 (すえことじ) | Set koto bridge |
| `sue-kotoji` construction | 幅の広い曲がった帯で琴柱の足もとを作ります。上の両端はとがって内側に曲がり、足もとから伸びた三つ目の先は右を向きます。三つの先の後ろに弧を描く横木を置き、下に二つのすき間を残します。 | A broad curved band makes the foot of a koto bridge. Two pointed ends curl inward above it, and a third rises from the foot and turns to the right. A curved bar behind the three ends leaves two openings below. |
| `sue-kotoji` source, place | 右頁、一段目、右から二列目「すへことじ」 | right page, first row, second column from the right: すへことじ |
| `kasane-jigami` name | 重ね地紙 (かさねじがみ) | Two overlapping fan papers |
| `kasane-jigami` construction | 同じ形の地紙を二枚、上下にずらして重ねます。下の一枚が手前で、全体が見えます。上の一枚は、手前の地紙の弧より上だけが見え、間に白い線を一本入れます。 | Two fan papers of one shape, one above the other. The lower one lies in front and is whole; the upper one shows above its arch, with a white line between them. |
| `kasane-jigami` source, place | 左頁、二段目、右から三列目「かさね地」 | left page, second row, third column from the right: かさね地 |
| `jigami` name | 地紙 (じがみ) | Fan paper |
| `jigami` construction | 扇の地紙を一枚、広い辺を上にして置きます。上の辺は浅い弧、下の辺は半円に近い弧で、左右の辺は定規で引きます。 | The paper of one folding fan, its broad edge up. The upper edge is a shallow arc, the lower edge nearly a half circle, and the two sides are ruled. |
| `jigami` source, place | 左頁、一段目、右から三列目「地紙」 | left page, first row, third column from the right: 地紙 |
| `kasane-suehiro` name | 重ね末広 (かさねすえひろ) | Overlapping suehiro fans |
| `kasane-suehiro` construction | 開いた扇を五枚、中心のまわりに五等分して回し、一枚目を真上に向けます。扇の先は丸くふくらみ、左右の辺は内側へ少しへこみます。どの扇も隣の扇の端に重なり、重なるところに白い線を一本入れます。真ん中は空けておきます。 | Five open fans turn about the middle at equal fifths, the first pointing straight up. Each fan has a rounded rim and two sides that bow inwards, and each covers the far end of the fan before it, with a white line between them. The middle stays open. |
| `kasane-suehiro` source, place | 右頁、二段目、右から五列目「かさねすへひろ」 | right page, second row, fifth column from the right: かさねすへひろ |
| `jigami-ni-kikyo` name | 地紙に桔梗 (じがみにききょう) | Bellflower on fan paper |
| `jigami-ni-kikyo` construction | 扇の地紙を一枚置き、その上に桔梗の花を白い線で描きます。花は、円のまわりに先のとがった花びらが五枚で、円からどの花びらへも短い線を一本入れます。 | The paper of one folding fan with a bellflower on it in white line. The flower has five pointed petals round a circle, and a short line runs from the circle into each petal. |
| `jigami-ni-kikyo` source, place | 左頁、一段目、右から五列目「地紙ニききやう」 | left page, first row, fifth column from the right: 地紙ニききやう |
| `itsutsu-koma` name | 五つ駒 (いつつごま) | Five shogi pieces |
| `itsutsu-koma` construction | 字のない将棋の駒を五枚、先を中心に向け、底を外に向けて、円周を五等分した位置に並べます。線はすべて定規で引きます。となりの駒とは肩を寄せ、間に白い線を一本入れます。駒の先に囲まれた真ん中は、白い星の形に空きます。 | Five blank shogi pieces stand in a ring at equal fifths, their points to the middle and their feet outwards. Every line is ruled. Neighbours stand shoulder to shoulder with a white line between them, and their points leave a white star in the middle. |
| `itsutsu-koma` source, place | 右頁、二段目、右から二列目「五ツこま」 | right page, second row, second column from the right: 五ツこま |
| `mitsu-tachi-koma` name | 三つ立ち駒 (みつたちごま) | Three standing shogi pieces |
| `mitsu-tachi-koma` construction | 字のない将棋の駒を三枚、先を上に向けて、同じ線の上に横に並べて立てます。三枚は同じ形で、線はすべて定規で引きます。底の角と角の間は、細く白く空けます。 | Three blank shogi pieces of one shape stand side by side on one line, their points up. Every line is ruled, and a narrow white gap parts them at the foot. |
| `mitsu-tachi-koma` source, place | 右頁、二段目、右から三列目「三ツ立こま」 | right page, second row, third column from the right: 三ツ立こま |
| `suhama` construction | 砂州（さす）のように、上に丸いふくらみを一つ、その下に丸いふくらみを二つ並べます。円は三つ。中心から26.3上の点を中心にした半径69.7の円と、中心から左右に46.7、下に23.1の二点を中心にした半径43.9の円です。上のふくらみの頂と、下のふくらみの外側は外円の上に置きます。輪郭は、上のふくらみを回り、下の二つの円と交わる点から、それぞれの下のふくらみの外側を回って、二本の直線で内側へ入り、二つの間のせまいすき間の上で小さな屋根の形になります。 | A round lobe above two round lobes side by side, as a sandbar is drawn. Three circles are struck: 69.7 about a point 26.3 above the centre, and 43.9 about the two points 46.7 either side of the centre and 23.1 below it; the top of the big lobe and the outsides of the lower lobes stand on the outer circle. The outline runs over the big lobe to where the lower circles cross it, round the outside of each lower lobe, and in along two ruled lines to a little roof over the narrow slit between them. |
| `suhama` source, place | 右頁、二段目、右から一列目「須濱」 | right page, second row, first column from the right: 須濱 |
| `kokumochi-suhama` name | 石持ち州浜 (こくもちすはま) | Sandbar tray on a black disc |
| `kokumochi-suhama` construction | 黒い円の中に州浜を白く抜きます。大きな丸いふくらみを上に一つ、小さなものを下に二つ置きます。下の二つの間には細いすき間が上へ伸び、先が小さくとがります。下のふくらみは円の縁に接します。 | A white sandbar tray fills a black disc. One large round lobe sits above two smaller ones. A narrow gap rises between the lower lobes to a little pointed roof. The lower lobes touch the edge of the disc. |
| `kokumochi-suhama` source, place | 右頁、二段目、右から二列目「石持すはま」 | right page, second row, second column from the right: 石持すはま |
| `omote-ichi-mon-sen` name | 表一文銭 (おもていちもんせん) | Face of a one-mon coin |
| `omote-ichi-mon-sen` construction | 丸い銭の表に四角い穴があり、そのまわりに細い四角の枠を二重に置きます。筆で書いた「寛永通寶」の四文字を、上に寛、下に永、右に通、左に寶と並べます。 | The face of a round coin has a square hole surrounded by two fine square outlines. Four brush characters read 寛永通寶, with 寛 at the top, 永 below, 通 on the right and 寶 on the left. |
| `omote-ichi-mon-sen` source, place | 左頁、一段目、右から一列目「おもて一文銭」 | left page, first row, first column from the right: おもて一文銭 |
| `ura-ichi-mon-sen` name | 裏一文銭 (うらいちもんせん) | Back of a one-mon coin |
| `ura-ichi-mon-sen` construction | 丸い銭を一枚描きます。縁は太く、中央の穴には細い四角の枠を二重に置きます。銭の裏には、四角い枠と縁の間に文字がありません。 | One round coin with a broad rim and two fine square outlines round its central hole. The back of the coin is blank between the squares and the rim. |
| `ura-ichi-mon-sen` source, place | 左頁、二段目、右から一列目「うら一文銭」 | left page, second row, first column from the right: うら一文銭 |
| `kakugiri-chigiri` construction | 角を切った輪を三つ、一つを上に二つを下に置きます。どれも角を切った二つの四角の間の帯です。下の輪はそれぞれ、向かい合う角で上の輪と短い棒でつなぎ、棒の両脇に切り込みを残します。 | Three rings with their corners cut off stand one above two, each the band between two corner-cut squares. A short bar joins each lower ring to the upper one at their facing corners, with a notch on either side of it. |
| `dansen-choban-sukashi` name | 団扇打板の透かし (だんせんちょうばんのすかし) | Fan-shaped gong plate with a single opening |
| `dansen-choban-sukashi` construction | 丸い打板の頭に三つの山を作り、ハート形の穴を一つ空けます。二つの渦から細い白い線を伸ばし、丸い下の縁でつなぎます。 | A round temple gong plate has a three-lobed head and a single heart-shaped opening. A fine white line runs from the two curls across the rounded foot. |
| `dansen-choban-sukashi` source, place | 左頁、一段目、右から四列目「だんせんちやうはん」 | left page, first row, fourth column from the right: だんせんちやうはん |
| `fusen-choban` name | 浮線打板 (ふせんちょうばん) | Open-pattern temple gong plate |
| `fusen-choban` construction | 打板のふちに丸い山が八つあります。上の大きな丸い穴の下から、とがった山が一つ突き出ています。その下で白い線が二本、内側へ巻き、下の縁の手前で止まります。 | Eight rounded lobes run around the edge of the temple gong plate. A point rises into the large round opening at the top. Below it, two white lines curl inwards and end above the bottom edge. |
| `fusen-choban` source, place | 左頁、一段目、右から五列目「ふせんちやうはん」 | left page, first row, fifth column from the right: ふせんちやうはん |
| `hitotsu-tsuchi` name | 一つ槌 (ひとつつち) | One mallet |
| `hitotsu-tsuchi` construction | 槌の頭を一つ、横から見た形です。左の木口を弧で分け、その上に年輪を三つ重ねます。頭の上下に短く平たい部分が一つずつ突き出ます。 | A single mallet head is seen from the side. Its left end is marked off by a curved line, with three rings of wood nested at the top. A short, flat piece projects above the head and another below it. |
| `hitotsu-tsuchi` source, place | 左頁、二段目、右から四列目「一ツつち」 | left page, second row, fourth column from the right: 一ツつち |
| `mitsu-narabi-kodo` name | 三つ並び鼓胴 (みつならびつづみどう) | Three drum bodies side by side |
| `mitsu-narabi-kodo` construction | 鼓の胴を三つ、横に並べて立てます。どの胴も上下に杯の形を付け、真ん中をふくらませます。平らな端の角を合わせ、胴の間に細長いすき間を二つ残します。 | Three drum bodies stand upright side by side. Each has a cup at either end and a barrel that swells in the middle. Their flat ends meet at the corners, leaving two long spaces between the bodies. |
| `mitsu-narabi-kodo` source, place | 左頁、二段目、右から五列目「三ツならびつゞみどう」 | left page, second row, fifth column from the right: 三ツならびつゞみどう |
| `chigai-noshi` name | 違い熨斗 (ちがいのし) | Crossed noshi |
| `chigai-noshi` construction | 熨斗を二つ、下のほうで交差させます。それぞれに立ち上がる帯、上で折り返した端、横に伸びる帯があります。左からの熨斗を手前に重ねます。交差するところで三本の帯を横切る折り目を入れ、その下で帯を広げます。 | Two bundles of noshi cross near the foot. Each has an upright strip, a folded end at the top and a strip that reaches out to the side. The left bundle lies in front. A fold runs across the three strips at the crossing, and the strips fan out below it. |
| `chigai-noshi` source, place | 右頁、一段目、右から二列目「違ひのし」 | right page, first row, second column from the right: 違ひのし |
| `futatsu-mukai-noshi` name | 二つ向かい熨斗 (ふたつむかいのし) | Two facing noshi |
| `futatsu-mukai-noshi` construction | 熨斗を二つ向かい合わせ、中央に梨の形のすき間を残して円を作ります。三重の帯は上でとがります。左右に二本ずつ紐を渡し、下では短い縦の紐で帯をまとめます。 | Two facing bundles of noshi make a circle around a pear-shaped opening. Three nested bands rise to points at the top. A double tie crosses the bands on each side, and a short upright tie joins them at the foot. |
| `futatsu-mukai-noshi` source, place | 右頁、二段目、右から二列目「二ツむかいのし」 | right page, second row, second column from the right: 二ツむかいのし |
| `noshi-bishi` name | 熨斗菱 (のしびし) | Noshi lozenge |
| `noshi-bishi` construction | 折り返した熨斗を二つ合わせ、中央を空けた菱形にします。左右の曲がった帯は、二つの端を内側へ折り返します。短い折り返しは中央の線に向かって伸ばします。横のとがった部分を白い線で二つに分け、上と下をそれぞれ三本の短い帯で結びます。 | Two folded noshi make a lozenge with an open middle. Each curved strip has two ends folded inwards. The shorter folds reach towards the centre line. A white line divides each pointed side panel in two. Three short bands tie the strips at the top and three more at the bottom. |
| `noshi-bishi` source, place | 右頁、二段目、右から四列目「のしびし」 | right page, second row, fourth column from the right: のしびし |
| `hitotsu-hane` construction | 横から見た羽根です。柄の上から四枚の曲がった羽が出て、二枚は左右に弓なりに張り出し、二枚は垂れ下がります。どの羽にも羽軸を白く残し、柄の下には丸い玉がつきます。 | A shuttlecock seen from the side: four curved vanes spring from the top of its stem, two arching over to the sides and two drooping, each with its quill left white, and a round bead weights its foot. |
| `tsukigata-fundo` name | 月形分銅 (つきがたふんどう) | Crescent scale weight |
| `tsukigata-fundo` construction | 丸い分銅の左右に、三日月形の白い抜きを一つずつ入れます。二つの三日月は中心のほうへふくらみ、左右の縁には丸い黒い部分が残ります。 | A round scale weight with a white crescent cut into each side. The two crescents curve towards the middle, leaving a round lobe of ink at each edge. |
| `tsukigata-fundo` source, place | 左頁、一段目、右から三列目「月がたぶん銅」 | left page, first row, third column from the right: 月がたぶん銅 |
| `kokumochi-mitsu-fundo-ryokake` name | 石持ち三つ分銅（両欠け） (こくもちみつふんどうりょうかけ) | Three notched scale weights on a black disc |
| `kokumochi-mitsu-fundo-ryokake` construction | 黒い円の中に白い分銅を上に一つ、下に二つ置きます。どの分銅も左右を丸く欠き取ります。下の二つは、片方の欠けが互いに向き合うように回します。 | Three white scale weights on a black disc, one above two. Each has a round notch on each side. The lower two turn so that a notch of each faces the other. |
| `kokumochi-mitsu-fundo-ryokake` source, place | 左頁、一段目、右から四列目「石持三ツふん銅」 | left page, first row, fourth column from the right: 石持三ツふん銅 |
| `futowa-ni-heishi` name | 太輪に瓶子 (ふとわにへいし) | Sake flask in a thick ring |
| `futowa-ni-heishi` construction | とても太い輪の中に、くびれのある小さな瓶子を立てます。口には折った紙をかぶせます。上は丸く、左右に一枚ずつ広がり、真ん中には白い点のある舌の形が垂れます。紙は帯で結び、左右に紐の輪を一つずつ作って、短い端を太い輪のほうへ伸ばします。 | A very broad ring with a small gourd-shaped sake bottle inside. Folded paper covers the mouth of the bottle: a round top above, a flap spread to each side and a tongue with a white dot hanging in the middle. A band ties the paper, and its cord makes a loop on each side with a short end that runs out to the ring. |
| `futowa-ni-heishi` source, place | 左頁、一段目、右から三列目「大わニへいし」 | left page, first row, third column from the right: 大わニへいし |
| `hitotsu-heishi` name | 一つ瓶子 (ひとつへいし) | One sake flask |
| `hitotsu-heishi` construction | 肩が丸く、足もとの細い瓶子を一つ立てます。胴には白い筋を三本入れます。口には布をかぶせ、上と左右の三つに広げて、それぞれに白い筋を入れます。布は二重の帯で結び、左右の紐は布の後ろで輪になって、その先に房を下げます。 | One tall sake bottle with a round shoulder and a narrower foot, three white lines down its side. A cap of folded cloth spreads over the mouth in three lobes, each with a white line. A double band ties it, and on each side the cord loops up behind the cap and hangs down to a tassel. |
| `hitotsu-heishi` source, place | 左頁、二段目、右から二列目「一ツへいし」 | left page, second row, second column from the right: 一ツへいし |
| `fusen-ho` name | 浮線帆 (ふせんほ) | Floating-line sail |
| `fusen-ho` construction | 円の下半分に帆桁を横に渡して帆を下げます。縫い目を二本、帆の下端まで通します。短い柱と二本の綱で帆桁の上の横木を支えます。先のとがった弧の下に縦の棒を二本置きます。左右に曲がった帯を一本ずつ垂らします。 | A sail hangs from a yard across the lower half of a circle. Two seams run down to the foot of the sail. A short post and two stays support the crossbar above the yard. Two upright bars stand under a pointed arch. One curved band sweeps down on each side. |
| `fusen-ho` source, place | 右頁、二段目、右から三列目「ふせん帆」 | right page, second row, third column from the right: ふせん帆 |
| `hitotsu-ho-no-maru` name | 一つ帆の丸 (ひとつほのまる) | Single sail circle |
| `hitotsu-ho-no-maru` construction | 一枚の帆を巻いて円にします。長い帆桁は左の縁から右の巻き目まで伸びます。上の短い横木を柱と斜めの綱二本で支えます。帆には縫い目を二本通し、巻いた先に短い斜めの筋を入れます。 | One sail curls round to make a circle. A long yard stretches from the left edge to the curl on the right. A short bar above it rests on a post with two sloping stays. Two seams sweep round the sail, and short diagonal lines mark the curled tip. |
| `hitotsu-ho-no-maru` source, place | 右頁、一段目、右から三列目「一ツ帆丸」 | right page, first row, third column from the right: 一ツ帆丸 |
| `mitsu-ho-no-maru` name | 三つ帆の丸 (みつほのまる) | Three-sail circle |
| `mitsu-ho-no-maru` construction | 三枚の帆を円の中心のまわりに並べます。三本の帆桁は中心で合わさり、縁まで伸びます。どの帆桁にも片側に短い横木と柱、二本の綱がつきます。帆には弧を描く縫い目を二本ずつ入れ、次の帆桁まで伸ばします。 | Three sails turn round the centre of a circle. Their yards meet at the centre and run out to the rim. Each yard has a short crossbar, a post and two stays on one side. Two curved seams on each sail sweep towards the next yard. |
| `mitsu-ho-no-maru` source, place | 右頁、一段目、右から五列目「三ツ帆丸」 | right page, first row, fifth column from the right: 三ツ帆丸 |
| `kasumi-ni-ho` name | 霞に帆 (かすみにほ) | Sail above mist |
| `kasumi-ni-ho` construction | 白い丸のある帆を、十三本の霞の筋の上に立てます。丸の左右に弧を描く縫い目を二本ずつ通します。帆桁は帆の両側に突き出ます。短い柱で上の横木を支えます。 | A sail with a round white mark rises above thirteen lines of mist. Two curved seams run down each side of the mark. The yard extends past the sail at both ends. A short post carries a second bar above it. |
| `kasumi-ni-ho` source, place | 右頁、二段目、右から二列目「かすみに帆」 | right page, second row, second column from the right: かすみに帆 |
| `mitsuwari-tama` name | 三つ割り玉 (みつわりたま) | Three-part sacred jewel |
| `mitsuwari-tama` construction | 丸い形を三つの玉で分け、三分の一回転ずつ回して並べます。外側の辺は円に沿います。細いほうの端は、となりの玉の丸い端に沿って伸び、円の縁で角になります。どの玉にも、弓形の白い線を三本、丸い端へ向かって間を広げながら入れます。真ん中には、辺の曲がった三角のすき間を空けておきます。 | Three jewels share a disc, a third of a turn apart. The outer edge of each lies on the disc. Its tail runs along the round end of the next jewel to a corner at the rim, and three curved white lines cross it, wider apart towards its own round end. A three-sided space with curved edges stays open in the middle. |
| `mitsuwari-tama` source, place | 右頁、一段目、右から三列目「三ツわり玉」 | right page, first row, third column from the right: 三ツわり玉 |
| `maru-ni-masu` name | 丸に枡 (まるにます) | Measuring box in a circle |
| `maru-ni-masu` construction | 輪の中に枡をまっすぐ置きます。太い四角の縁で、正方形の穴を一つ囲みます。 | A measuring box stands upright inside a circle. A broad square rim surrounds a single square opening. |
| `maru-ni-masu` source, place | 左頁、二段目、右から四列目「丸ニます」 | left page, second row, fourth column from the right: 丸ニます |
| `futowa-ni-kage-yahazu` name | 太輪に陰矢筈 (ふとわにかげやはず) | Outlined arrow nock in a thick ring |
| `futowa-ni-kage-yahazu` construction | 太い輪の中に矢筈を一つ立てます。上の切れ込みと下のとがった先に沿って、内側を一回り小さく白く抜きます。 | One upright arrow nock in a thick ring. A smaller opening follows the notch at the top and the point at the foot. |
| `futowa-ni-kage-yahazu` source, place | 左頁、一段目、右から四列目「太わかけ矢はづ」 | left page, first row, fourth column from the right: 太わかけ矢はづ |
| `yahazu` source, place | 左頁、二段目、右から四列目「矢はつ」 | left page, second row, fourth column from the right: 矢はつ |
| `futatsu-yahazu` name | 二つ矢筈 (ふたつやはず) | Two arrow nocks |
| `futatsu-yahazu` construction | 矢筈を二つ立てて横に並べます。内側の二つの先が上でほとんど合わさります。どちらも下のとがった先に向けて幅が狭くなります。 | Two upright arrow nocks stand side by side. Their inner prongs almost meet at the top. The sides draw closer together above the point of each nock. |
| `futatsu-yahazu` source, place | 左頁、一段目、右から五列目「二ツ矢はづ」 | left page, first row, fifth column from the right: 二ツ矢はづ |
| `yaguruma` name | 矢車 (やぐるま) | Arrow wheel |
| `yaguruma` construction | 小さな丸い中心から矢を七本、車輪のように広げます。軸の左右に羽根を一枚ずつ置き、それぞれに白い筋を三本ずつ二か所に入れます。中心の近くでは、時計回りに見て、どの矢も左の羽根が一つ前の矢の右の羽根に重なります。 | Seven arrows turn around a small round hub. Each shaft has a feather on each side, crossed by two sets of three white lines. Near the hub, the left feather of each arrow overlaps the right feather of the preceding arrow clockwise. |
| `yaguruma` source, place | 左頁、二段目、右から二列目「矢くるま」 | left page, second row, second column from the right: 矢くるま |
| `maru-ni-mitsu-ryugo` name | 丸に三つ輪鼓 (まるにみつりゅうご) | Three string-spun spools in a circle |
| `maru-ni-mitsu-ryugo` construction | 輪の中で三つの輪鼓を交差させます。六つの端が星の先になり、左右に一つずつ、上下に二つずつ出ます。輪鼓が交わる中央の六角形を、六本の白い線で囲みます。 | Three spools cross inside a ring. Their six ends form the points of a star, with a point on either side and two above and below. Six white lines outline the hexagon where the spools cross. |
| `maru-ni-mitsu-ryugo` source, place | 左頁、二段目、右から五列目「丸に三ツりうご」 | left page, second row, fifth column from the right: 丸に三ツりうご |
| `kasane-izutsu` name | 重ね井筒 (かさねいづつ) | Overlapping well curb |
| `kasane-izutsu` construction | 菱形の穴を囲んで、太い板を四枚、順に重ねます。板は一端だけが見え、外側に細く短い帯が一本ずつ添います。 | Four broad planks overlap in turn around a diamond-shaped opening. Each plank shows one end and a short narrow strip along its outer edge. |
| `kasane-izutsu` source, place | 左頁、一段目、右から二列目「かさねいづつ」 | left page, first row, second column from the right: かさねいづつ |
| `hanagata-izutsu` construction | 二つの井筒を同じ中心で、45度ずらして重ねます。それぞれの井筒の角はつながったままにし、もう一つの井筒の材と交わる八か所は、上と下が交互になるように組みます。下になる材は、上の材の両わきの同じ幅の白い線で分けます。 | Two well curbs share one centre, one turned half a right angle from the other. Each keeps its own corners solid; where a rail of one crosses a rail of the other they pass over and under in turn, eight crossings in all, the rail beneath parted by an even white line on each side of the rail above. |
| `itowa-ni-mutsu-tsumi-ishi` name | 糸輪に六つ積み石 (いとわにむつつみいし) | Six stacked stones in a thread ring |
| `itowa-ni-mutsu-tsumi-ishi` construction | 糸輪の中に長方形の石六つを三段に積みます。下に三つ並べ、その継ぎ目の上に二つ置き、いちばん上に一つ置きます。 | Six rectangular stones stand in three courses inside a thread ring. Three lie along the bottom, two cover the joints below and one sits on top. |
| `itowa-ni-mutsu-tsumi-ishi` source, place | 右頁、一段目、右から四列目「糸わに六ツつミ石」 | right page, first row, fourth column from the right: 糸わに六ツつミ石 |
| `jusan-ishi` name | 十三石 (じゅうさんいし) | Thirteen stones |
| `jusan-ishi` construction | 正方形の石十三個を階段状の十字に並べます。上から一個、三個、五個、三個、一個の五段です。となり合う石の間に細い白い目地を残します。 | Thirteen square stones form a stepped cross. The five rows contain one, three, five, three and one stone. Fine white seams separate neighbouring squares. |
| `jusan-ishi` source, place | 右頁、二段目、右から二列目「九ツ石」 | right page, second row, second column from the right: 九ツ石 |
| `kokumochi-uroko` name | 石持ち鱗 (こくもちうろこ) | Scales on a black disc |
| `kokumochi-uroko` construction | 黒い円の中に白い三角形の鱗を上に一つ、下に二つ置きます。三つの鱗の間に、逆さの黒い三角形が残ります。鱗の角と角の間には細い黒いすき間を残します。 | Three white triangular scales on a black disc, one above two. Their sides leave an upside-down black triangle in the middle. A narrow black gap separates the scales at their corners. |
| `kokumochi-uroko` source, place | 右頁、二段目、右から五列目「石持うろこ」 | right page, second row, fifth column from the right: 石持うろこ |
| `hira-kaku` construction | 辺を縦横にそろえた正方形の枠です。外側の角は外円の上、内側の角は半径が外円の0.62倍の円の上に置き、その間を黒くします。中心を通る斜め45度の二本の直線が二つの円と交わる八つの点が角で、八つの辺は端から端まで引きます。 | A square frame with its sides level and upright: the outer corners on the outer circle, the inner corners on a circle 0.62 of its radius, the black between them. The two lines through the centre at 45 degrees meet the two circles in the eight corners, and the eight sides are ruled full length. |
| `hira-kaku` source, place | 左頁、一段目、右から五列目「平角」 | left page, first row, fifth column from the right: 平角 |
| `kakudate-kaku` name | 角立て角 (かくだてかく) | Solid square on its corner |
| `kakudate-kaku` construction | 正方形を一つ、角が上になるように置き、中を黒く塗ります。中心を通る縦横の線が外円と交わる四つの点を角にします。 | A single solid square stands on one corner. The four points lie on the outer circle where the upright and level lines through the middle meet it. |
| `kakudate-kaku` source, place | 左頁、二段目、右から二列目「角立角」 | left page, second row, second column from the right: 角立角 |
| `kore-kaku` name | これ角 (これかく) | Oblong frame |
| `kore-kaku` construction | 長い辺が水平になるように四角い枠を置きます。横の長さは縦の一倍半です。中に四角い穴を空け、四辺の幅をそろえます。 | A rectangular frame lies with its long sides level. The width is one and a half times the height. A rectangular opening leaves a band of the same width on all four sides. |
| `kore-kaku` source, place | 左頁、二段目、右から三列目「これ角」 | left page, second row, third column from the right: これ角 |
| `sumitate-nade-kaku` name | 隅立て撫で角 (すみたてなでかく) | Rounded square on its corner |
| `sumitate-nade-kaku` construction | 正方形の枠を角が上になるように置きます。四つの角を丸くし、内側の角にはそれぞれ小さな弧を使います。四本の直線で弧をつなぎます。 | A square frame stands on one corner. All four corners are rounded, with a smaller curve at each corner of the opening. Four straight sides join the curves. |
| `sumitate-nade-kaku` source, place | 左頁、一段目、右から一列目「すミ立なで角」 | left page, first row, first column from the right: すミ立なで角 |
| `tayu-kaku` name | 太夫角 (たゆうかく) | Tayū frame |
| `tayu-kaku` construction | 横長の太い四角い枠の中に、横長の白い穴を空けます。穴の四隅では短い弧を二本ずつ合わせて丸い段を作ります。外側の四隅は直角です。 | A broad rectangular frame surrounds a low opening. Two short curves meet at each corner of the opening, making a rounded step. The four outside corners are square. |
| `tayu-kaku` source, place | 左頁、一段目、右から四列目「太夫角」 | left page, first row, fourth column from the right: 太夫角 |
| `futatsu-kaku-chigai` name | 二つ角違い (ふたつかくちがい) | Two crossed frames |
| `futatsu-kaku-chigai` construction | 横長の四角い枠と菱形の枠を四か所で交差させます。左上と右下では菱形が上を通ります。菱形の左右の先は、横長の枠の縦の辺のすぐ内側で止まります。 | A low rectangular frame crosses a lozenge at four places. The lozenge passes over the rectangle at the upper left and lower right. Its side points stop just inside the upright ends of the rectangle. |
| `futatsu-kaku-chigai` source, place | 右頁、一段目、右から三列目「二ツ角ちがひ」 | right page, first row, third column from the right: 二ツ角ちがひ |
| `komochi-sumikiri-kaku` name | 子持ち隅切り角 (こもちすみきりかく) | Doubled cut-corner square |
| `komochi-sumikiri-kaku` construction | 太い四角い枠の四隅を切り落とします。その内側に、白い筋を一本はさんで細い枠を重ねます。どちらの枠も辺は八つです。 | A broad square frame has all four corners cut away. A second, narrower frame follows its inner edge, with one white line between them. Each frame has eight sides. |
| `komochi-sumikiri-kaku` source, place | 右頁、一段目、右から五列目「子持角切」 | right page, first row, fifth column from the right: 子持角切 |
| `mitsu-kan` construction | コンパスで描いた開いた帯を、3分の1回転ずつ回して三つ置きます。三つは小さなすき間を囲むように寄せ、帯どうしの間は紋帳の線一本の幅だけあけます。どの帯も開いた方を外へ向け、両端を帯の幅の丸い巻きにして、下側をもう一つの弧で切ります。 | Three open compass bands stand one third of a turn apart and meet round a small space, only a printed line apart. The opening in each band turns outwards from the middle of the crest. Each end is a round curl as wide as the band, cut underneath by one more arc. |
| `ken-janome-ken-sagari` name | 剣蛇の目（剣下がり） (けんじゃのめけんさがり) | Snake's eyes with a sword pointing down |
| `ken-janome-ken-sagari` construction | 小さな黒い丸を囲んで、太い輪を上に一つ、下に二つ置きます。輪と輪の間には剣を三本置きます。剣の軸は丸のそばで細く、外へ向かって先が広がります。下の剣はまっすぐ下を向きます。 | One thick ring above two more surrounds a small black disc. Three swords fill the spaces between the rings. Each has a narrow shaft beside the disc and a broad point facing out. The bottom sword points straight down. |
| `ken-janome-ken-sagari` source, place | 左頁、二段目、右から二列目「けんじやの目」 | left page, second row, second column from the right: けんじやの目 |
| `migi-hitotsu-tomoe` construction | 巴一つで外円をいっぱいに使います。丸い頭は真ん中より下にあり、尾は頭の下を回って左下で細くなり、外円の上で尖ります。白い部分は角の形が一本だけです。外側の縁は、一つの円と、そこから尾へ下るゆるい弧でできています。内側の縁は、左の先から頭の円に接する直線を引き、次に頭の円と、それより大きい円に沿い、最後は二つの弧で白い部分を先まで細くします。この大きい円は、尾の先で外円に接します。 | One comma fills the outer circle: its round head lies below the middle and its tail runs under it to the lower left, thinning to a point on the outer circle. The white is one horn. Its outer edge is a circle and then a flatter arc down the tail. Its inner edge is a ruled line from the left point touching the head's circle, then the head, then the wider back, and two last arcs that narrow the white to the tip, where the back touches the outer circle. |
| `migi-hitotsu-tomoe` source, place | 左頁、一段目、右から四列目「右一ッどもへ」 | left page, first row, fourth column from the right: 右一ッどもへ |
| `kasane-mitsu-domoe` name | 重ね三つ巴 (かさねみつどもえ) | Three overlapping tomoe |
| `kasane-mitsu-domoe` construction | 円の中を三つの太い巴で埋め、それぞれを隣の巴に重ねます。三本の白線は中心で合わさり、巴の頭で向きを変えて円の縁まで伸びます。 | Three broad tomoe share a disc. Each curls around the next one. Three white lines meet at the centre, turn sharply at the head of each comma and run out to the rim. |
| `kasane-mitsu-domoe` source, place | 右頁、二段目、右から二列目「かさね三ツ巴」 | right page, second row, second column from the right: かさね三ツ巴 |
| `tsuru-tomoe` name | 弦巴 (つるともえ) | Three tomoe in a split ring |
| `tsuru-tomoe` construction | 太い輪の中で三つの巴が左に回ります。上下の短いつなぎで輪の内側の白い部分を左右二つの弧の形に分けます。巴とつなぎの間には細い白線を残します。 | Three commas turn to the left inside a broad ring. Two short links at the top and bottom divide the white space into two curved openings. A fine white line separates the commas from the links. |
| `tsuru-tomoe` source, place | 右頁、一段目、右から五列目「つるともへ」 | right page, first row, fifth column from the right: つるともへ |
| `oni-hanabishi` name | 鬼花菱 (おにはなびし) | Demon flower lozenge |
| `itowa-ni-mitsu-wari-hanabishi` name | 糸輪に三つ割り花菱 (いとわにみつわりはなびし) | Three-part flower lozenge in a thread ring |
| `itowa-ni-mitsu-wari-hanabishi` construction | 糸輪の中に半分の花菱を三つ、内向きに置きます。それぞれに丸い花心、長い仕切り二本、短い白い筋三本があります。波打つ花びらの間に三方に広がる空きが残ります。 | A thread ring surrounds three inward-facing flower halves. Each has a round heart, two long divisions and three short white veins. The scalloped petals leave a three-way opening. |
| `itowa-ni-mitsu-wari-hanabishi` source, place | 左頁、二段目、右から四列目「糸わに三ッわり花ひし」 | left page, second row, fourth column from the right: 糸わに三ッわり花ひし |
| `hanabishi-tomoe` name | 花菱巴 (はなびしともえ) | Swirling flower lozenges |
| `hanabishi-tomoe` construction | 半分の花菱を三つ、中央の空きを囲んで渦を巻くように並べます。それぞれ縁に丸い花心を置き、白い曲線を一本入れ、内側に丸い山を三つ作ります。 | Three flower halves curl around an open centre. Each has a round heart on the rim, a curved white mark and three rounded lobes. |
| `hanabishi-tomoe` source, place | 左頁、一段目、右から二列目「花菱ともへ」 | left page, first row, second column from the right: 花菱ともへ |
| `rokkaku-mitsu-wari-hanabishi` name | 六角三つ割り花菱 (ろっかくみつわりはなびし) | Hexagonal three-part flower lozenge |
| `rokkaku-mitsu-wari-hanabishi` construction | 六角形の角に一つおきに半分の花菱を三つ置きます。それぞれに丸い花心、短い白い筋三本、長い仕切り二本があります。波打つ縁が三方に広がる空きを囲みます。 | Three flower halves fill alternate corners of a hexagon, each with a round heart, three short white veins and two long divisions. Their scalloped edges surround a three-way opening. |
| `rokkaku-mitsu-wari-hanabishi` source, place | 左頁、一段目、右から五列目「六角三ッ割花菱」 | left page, first row, fifth column from the right: 六角三ッ割花菱 |
| `maru-ni-hanabishi` variant source | 1892年の紋帳に、この紋そのものの図はありません。紋帳の花菱が並ぶ8コマには、糸輪に入った花菱（「糸に花びし」、左頁、二段目、右から一列目）と、輪に入った剣花菱と鬼花菱（「丸にけん花びし」「丸に鬼花びし」）はありますが、中輪に入ったふつうの花菱はありません。図柄は、紋帳の8コマ、左頁、一段目、右から一列目の「花びし」から測った、このパッケージの「花菱」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。 | No cell of its own in the 1892 crest book: frame 8, where the book prints its flower lozenges, has it in a thread ring (糸に花びし, left page, second row, first column) and the sword and demon ones in a ring (丸にけん花びし, 丸に鬼花びし), but not the plain flower lozenge in a medium ring. The motif is the package's 花菱 hanabishi, measured from its cell, frame 8, left page, first row, first column from the right (花びし), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6). |
| `maru-ni-oni-hanabishi` name | 丸に鬼花菱 (まるにおにはなびし) | Demon flower lozenge in a circle |
| `karahana-bishi-mukai-bana` name | 唐花菱（向かい花） (からはなびしむかいばな) | Chinese flower lozenge (facing flowers) |
| `karahana-bishi-mukai-bana` construction | 横に広い菱の中に、半分の花を上下に一つずつ、向かい合わせに置きます。それぞれ角に花心を置き、短い白い筋を三本入れます。二つの花の間には、両側が波打つ細いすき間が左右の角まで続きます。 | Two half flowers face each other in a wide lozenge. Each has a heart at the corner and three short white veins. A narrow opening with scalloped sides runs from the left tip to the right tip. |
| `karahana-bishi-mukai-bana` source, place | 右頁、一段目、右から二列目「唐花ひし」 | right page, first row, second column from the right: 唐花ひし |
| `mitsu-ken-hanabishi-kuzushi` name | 三つ剣花菱崩し (みつけんはなびしくずし) | Freely drawn flower lozenges with three swords |
| `mitsu-ken-hanabishi-kuzushi` construction | 丸い縁に半分の花菱を三つ、内向きに並べます。それぞれに丸い花心と短い白線一本、丸い山三つがあります。花の間から剣の先が三つ、縁まで伸びます。 | Three flower halves face inwards from a round rim. Each has a round heart, a short white line and three lobes. Three sword points reach out to the rim between the flowers. |
| `mitsu-ken-hanabishi-kuzushi` source, place | 左頁、一段目、右から三列目「三ッけん花菱くづし」 | left page, first row, third column from the right: 三ッけん花菱くづし |
| `maru-ni-de-futatsu-hiki` name | 丸に出二つ引 (まるにでふたつひき) | Two bars projecting through a ring |
| `maru-ni-de-futatsu-hiki` construction | 同じ幅の横棒を二本、輪を通して渡します。四つの端は角を立てて輪の左右に突き出し、棒の間に白い帯を残します。 | Two equal bars run through a ring. Their four square ends project beyond the curved sides, with a white band between the bars. |
| `maru-ni-de-futatsu-hiki` source, place | 右頁、二段目、右から三列目「丸ニ出二ツ引」 | right page, second row, third column from the right: 丸ニ出二ツ引 |
| `hosowa-ni-mitsu-hiki` name | 細輪に三つ引 (ほそわにみつひき) | Three bars in a thin ring |
| `hosowa-ni-mitsu-hiki` construction | 細い輪に太い横棒を三本渡し、両端を輪につなげます。棒の間には細い白い帯を二本残します。 | Three broad horizontal bars meet a thin ring at both ends. Two narrow white bands separate the bars. |
| `hosowa-ni-mitsu-hiki` source, place | 右頁、一段目、右から四列目「細わ三ツ引」 | right page, first row, fourth column from the right: 細わ三ツ引 |
| `maru-ni-mitsu-hikiryo` construction | 直径の約10分の1の太さの輪の中に、太い横棒を三本入れ、細い白で分けます。棒の両端は輪の内側よりひと回り小さい円で切り、輪との間に細い白を残します。上の棒の上側と下の棒の下側は平らに切ります。 | Three broad level bars fill the inside of a ring about a tenth of the diameter thick, parted by two narrow whites. The bars end on a smaller circle, with a narrow white between them and the ring, and the outer two are cut flat at the top and the bottom. |
| `maru-ni-mitsu-hikiryo` source, place | 左頁、一段目、右から五列目「丸ニ三ッ引」 | left page, first row, fifth column from the right: 丸ニ三ッ引 |
| `nitta-nakaguro` name | 新田中黒 (にったなかぐろ) | Nitta middle black bar |
| `nitta-nakaguro` construction | 細い輪の中央に太い黒の横棒を一本置きます。棒の両端は弧を描き、輪の手前で止まります。 | One broad black bar crosses the middle of a thin ring. Its curved ends stop just short of the ring. |
| `nitta-nakaguro` source, place | 右頁、一段目、右から三列目「新田中黒」 | right page, first row, third column from the right: 新田中黒 |
| `maru-ni-tate-futatsu-hikiryo` construction | 直径の約10分の1の太さの輪の内側に、縦棒を二本入れます。棒の幅は二本の間の白と同じです。棒は輪の内側よりひと回り小さい円で切り、輪との間に細い白を残します。 | Two upright bars inside a ring about a tenth of the diameter thick, each bar as wide as the white between them. The bars end on a smaller circle, with a narrow white between them and the ring. |
| `maru-ni-tate-futatsu-hikiryo` source, place | 右頁、二段目、右から二列目「丸ニ立二ッ引」 | right page, second row, second column from the right: 丸ニ立二ッ引 |
| `sumikiri-kaku-ni-futatsu-hiki` name | 隅切り角に二つ引 (すみきりかくにふたつひき) | Two level bars in a cut-corner square |
| `sumikiri-kaku-ni-futatsu-hiki` construction | 四隅を切った太い四角の枠に、横棒を二本渡して両端を枠につなげます。中央の白いすき間は棒の幅より広くなっています。 | Two level bars meet the inner edges of a broad square frame with its four corners cut away. The middle gap is wider than either bar. |
| `sumikiri-kaku-ni-futatsu-hiki` source, place | 右頁、二段目、右から四列目「角切二ツ引」 | right page, second row, fourth column from the right: 角切二ツ引 |
| `chukage-bishi` name | 中陰菱 (ちゅうかげびし) | Outlined lozenge |
| `chukage-bishi` construction | 幅の広い帯で菱を一つ作り、内側を菱形に白く抜きます。二つの菱の中心をそろえ、どちらも上下の角より左右の角を遠くに置きます。 | One broad band forms a lozenge around a white lozenge. The two share a centre, with their side corners farther out than their top and bottom corners. |
| `chukage-bishi` source, place | 左頁、二段目、右から四列目「中蔭ひし」 | left page, second row, fourth column from the right: 中蔭ひし |
| `itowa-ni-sangai-bishi` name | 糸輪に三階菱 (いとわにさんがいびし) | Three-tier lozenge in a thread ring |
| `itowa-ni-sangai-bishi` construction | 糸輪の中で菱を三つ重ねます。いちばん小さい菱を上に、いちばん幅の広い菱を下に置きます。三つを一つに塗り、左右に二つずつ切れ込みを残します。 | Three lozenges overlap inside a thread ring. The smallest is at the top and the widest at the bottom. Together they make one solid shape with two notches on each side. |
| `itowa-ni-sangai-bishi` source, place | 左頁、二段目、右から一列目「糸わ三かいひし」 | left page, second row, first column from the right: 糸わ三かいひし |
| `maru-ni-hitotsu-bishi` source, place | 左頁、二段目、右から二列目「丸ニひし」 | left page, second row, second column from the right: 丸ニひし |
| `futatsu-kasane-bishi` name | 二つ重ね菱 (ふたつかさねびし) | Two overlapping lozenges |
| `futatsu-kasane-bishi` construction | 同じ大きさの菱を二つ重ね、上の菱を手前に置きます。上の菱の下側の二辺が後ろの菱に重なるところに、細い白線を残します。 | Two equal lozenges overlap, the upper one in front. A narrow white line follows its two lower edges where they cross the lozenge behind it. |
| `futatsu-kasane-bishi` source, place | 左頁、二段目、右から三列目「二ツ重ねひし」 | left page, second row, third column from the right: 二ツ重ねひし |
| `yotsu-ishi` name | 四つ石 (よついし) | Four stones |
| `yotsu-ishi` construction | 同じ大きさの正方形を四つ、中央に同じ大きさの白い正方形を残して十字に並べます。上下の石は、中央の空きの四隅で左右の石と接します。 | Four upright squares form a cross around an empty square of the same size. The top and bottom stones meet the left and right stones at the four corners of the opening. |
| `yotsu-ishi` source, place | 右頁、二段目、右から一列目「四ツ石」 | right page, second row, first column from the right: 四ツ石 |
| `maru-ni-itsutsu-ishi` name | 丸に五つ石 (まるにいつついし) | Five stones in a circle |
| `maru-ni-itsutsu-ishi` construction | 輪の中に、辺を縦横に向けた正方形を五つ置きます。外側の四つはそれぞれ中央の正方形の角に一つずつ接し、外側の角と輪との間には白いすき間を残します。 | Five squares sit inside a circle, their sides upright and level. The four outer squares each touch one corner of the middle square. A white gap runs between the outer corners and the ring. |
| `maru-ni-itsutsu-ishi` source, place | 右頁、一段目、右から一列目「丸ニ五ツ石」 | right page, first row, first column from the right: 丸ニ五ツ石 |
| `maru-ni-itsutsu-kaku-ishi` name | 丸に五つ角石 (まるにいつつかくいし) | Five corner stones in a circle |
| `maru-ni-itsutsu-kaku-ishi` construction | 輪の中に菱形の石を五つ、円に沿って並べます。それぞれの石は左右の角で隣の石と接し、五つの石の間に五つの先を持つ白い星ができます。 | Five lozenges form a circle inside a ring. Each touches its two neighbours at the side corners. The space between the five stones makes a white star with five points. |
| `maru-ni-itsutsu-kaku-ishi` source, place | 右頁、二段目、右から四列目「丸く五ツ角石」 | right page, second row, fourth column from the right: 丸く五ツ角石 |
| `chuwa-ni-yase-manji` name | 中輪に痩せ万字 (ちゅうわにやせまんじ) | Slender manji in a medium ring |
| `chuwa-ni-yase-manji` construction | 細い腕が四本、中央から伸びて左に曲がります。中輪の中で隅を立て、左右の先を上下の先より外まで伸ばします。 | Four slender arms bend to the left around a small centre. The figure stands on a corner in a medium ring, with its left and right tips farther out than the other two. |
| `chuwa-ni-yase-manji` note | 卍（まんじ）は仏教のしるしで、古くから日本の家紋に使われてきました。ナチスのハーケンクロイツとは関係がありません。 | The manji (卍) is a Buddhist sign used as a Japanese family crest for centuries; it is unrelated to the Nazi swastika. |
| `chuwa-ni-yase-manji` source, place | 右頁、二段目、右から三列目「中わやせまんじ」 | right page, second row, third column from the right: 中わやせまんじ |
| `mitsumori-mitsume` name | 三つ盛り三つ目 (みつもりみつめ) | Three eyes heaped |
| `mitsumori-mitsume` construction | 辺を縦横に向けた正方形を上に一つ、下に二つ並べます。それぞれの中央に小さな正方形の目を白く抜きます。上の正方形は下の二つの間の真上に置き、三つの正方形の間に細い白いすき間を残します。 | Three upright squares stand one above two. Each has a small square opening in its centre. The upper square stands over the gap between the lower two, with a narrow white space on all three sides of the gap. |
| `mitsumori-mitsume` source, place | 右頁、二段目、右から四列目「三ツもり三ツ目」 | right page, second row, fourth column from the right: 三ツもり三ツ目 |
| `kuruma-yotsume-kuzushi` name | 車四つ目崩し (くるまよつめくずし) | Wheel of broken four eyes |
| `kuruma-yotsume-kuzushi` construction | 辺を縦横に向けた正方形四つと、角を上下左右に向けた正方形四つを交互に並べます。上では斜めの正方形が右の正方形の上を、左の正方形の下を通ります。重なりの間から、四分の一ごとに白い切り込みが二つ見えます。 | Four upright squares and four squares on their corners alternate around the centre. Each slanting square lies over an upright one on the right and under the one on the left, as seen at the top. The overlaps leave two small white notches in each quarter. |
| `kuruma-yotsume-kuzushi` source, place | 右頁、二段目、右から一列目「くるま四ツ目くづし」 | right page, second row, first column from the right: くるま四ツ目くづし |
| `tsunagi-jusanme` name | 繋ぎ十三目 (つなぎじゅうさんめ) | Linked thirteen eyes |
| `tsunagi-jusanme` construction | 角を上下左右に向けた正方形を十三、上から三つ、二つ、三つ、二つ、三つと並べます。隣り合う正方形は辺を共にし、その境を細い白い線で分けます。いちばん外側の八つの角は外円の上に置きます。どの正方形にも、小さな四角い目を一つずつ白く抜きます。 | Thirteen squares stood on their corners, in rows of three, two, three, two and three. Neighbours share their sides, parted by one narrow white line. The eight furthest tips lie on the layout circle, and every square has a small square opening. |
| `tsunagi-jusanme` source, place | 右頁、二段目、右から三列目「つなき九ッ目」 | right page, second row, third column from the right: つなき九ッ目 |
| `hosowa-ni-hishi-yotsume` name | 細輪に菱四つ目 (ほそわにひしよつめ) | Lozenge four eyes in a thin ring |
| `hosowa-ni-hishi-yotsume` construction | 細輪の中に横長の菱を四つ、上下左右に一つずつ置きます。それぞれの中央に小さな菱形の目を白く抜き、四つの菱の間に細い白いすき間を残します。 | Four wide lozenges sit inside a thin ring, one above, one below and one on each side. Each has a small white lozenge in the middle. A narrow white gap separates the four shapes. |
| `hosowa-ni-hishi-yotsume` source, place | 左頁、二段目、右から五列目「細わひし四ツ目」 | left page, second row, fifth column from the right: 細わひし四ツ目 |
| `chuwa` source, place | 右頁、二段目、右から三列目「丸わ」 | right page, second row, third column from the right: 丸わ |
| `wachigai-kuzushi` name | 輪違い崩し (わちがいくずし) | Stylized linked rings |
| `wachigai-kuzushi` construction | 四つのレンズ形で、先が四つある白い星を囲みます。それぞれの外側から小さな弧の形を二つずつ、合わせて八つ、円の縁まで広げます。 | Four curved lenses surround a white four-pointed star. Eight smaller curved panels spread out to the edge of the circle, two beside each lens. |
| `wachigai-kuzushi` source, place | 右頁、二段目、右から四列目「わちがひくづし」 | right page, second row, fourth column from the right: わちがひくづし |
| `itowachigai-kanawa` name | 糸輪違い金輪 (いとわちがいかなわ) | Three linked thin rings |
| `itowachigai-kanawa` construction | 細い輪を三つ、三角形に組みます。上の輪は、左の輪の外側の交わりで上を、中央寄りで下を通ります。右の輪とは逆に交わります。下の二つの輪が重なる所では、左の輪が上にあります。 | Three thin rings form a triangle. The upper ring passes over the left ring at the outer crossing and under it near the middle. On the right it passes under and then over. The left ring covers the right where the two lower rings meet. |
| `itowachigai-kanawa` source, place | 左頁、一段目、右から二列目「糸わ違金ハ」 | left page, first row, second column from the right: 糸わ違金ハ |
| `itsutsu-wachigai` name | 五つ輪違い (いつつわちがい) | Five interlocking arcs |
| `itsutsu-wachigai` construction | 同じ幅の弧を五本、五角形の空きを囲むように組みます。各弧は一方の隣の弧の上を通り、もう一方の下を通ります。両端は円の縁につながります。 | Five equal curved bands cross in turn around a pentagonal opening. Each runs over one neighbour and under the next. Their ends meet a circular rim. |
| `itsutsu-wachigai` source, place | 左頁、二段目、右から一列目「五ツ輪ちがひ」 | left page, second row, first column from the right: 五ツ輪ちがひ |
| `mitsu-hana-wachigai` construction | 円を上に一つ、下に二つ置きます。それぞれ花のまわりを弧で囲んだ四つの形に分けます。円が重なるところは二つの円で一つの黒い形を分け合い、三つの花はいずれも上に向けます。 | Three circles stand one above two. Four curved panels surround the flower in each circle. Where two circles overlap they share one black panel, and all three flowers stand upright. |
| `mitsuwari-yama-no-ji` name | 三つ割り山の字 (みつわりやまのじ) | Three-part mountain character |
| `mitsuwari-yama-no-ji` construction | 丸い形を三本の白い線で分け、「山」の字を三つ並べます。どの字も、足もとを円の縁に沿わせ、足もとに白い穴を一つ空けます。先の広がった真ん中の画は、三つとも中心で合わさります。真ん中の画と左右の画の間は白く空き、となりの字の同じすき間とつながります。 | A disc is parted by three white lines into three characters for mountain. Each character stands with its foot along the rim and a white opening in the foot, and the flared tops of the three middle strokes meet in the middle. The space between a middle stroke and a side stroke is white and joins the same space of the next character. |
| `mitsuwari-yama-no-ji` source, place | 右頁、二段目、右から二列目「三ツわり山の字」 | right page, second row, second column from the right: 三ツわり山の字 |
