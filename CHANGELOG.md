# Changelog

All notable changes to this project are written here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.40.0] - 2026-12-31

### Changed

- **Clearer English** in the README, the guides, the demo and the editor comments. README、ガイド、デモ、エディターに出る説明の英語を読みやすくしました。
- **The family's shared filter panel** on Browse, Samurai, Latest and Complexity. Each chosen filter is named on its chip, such as "Frame: Ring", and Clear all shows only when a filter is on. A range of counts is now written `count=2-4` in the address, where it was `count=2..4`. 「一覧」「武将」「最新」「複雑さ」の絞り込みを、ファミリーのほかのサイトと共通のパネルにしました。選んだ条件は「枠: 輪」のように項目名付きで表示され、「すべて解除」は条件があるときだけ出ます。数の範囲は、アドレスでは `count=2..4` ではなく `count=2-4` と書くようになりました。
- **The paulownia is drawn from its own cell in the 1891 crest book.** 五三桐 (`gosan-no-kiri`) was the ringed crest's paulownia without the ring. Its flower spikes are now full and scalloped, and its side leaves rounder. It is no longer a variant, and this is its second revision. 五三桐を、1891年の紋帳にあるこの紋の図から描き直しました。これまでは、「丸に五三桐」から輪を除いた図でした。花穂は縁が波形のふっくらした形になり、左右の葉は丸みが増しました。紋帳にない紋の印を外しました。この紋の図は、改訂2です。

### Fixed

- **The player's Pause button works at the first press in Safari.** While a crest was being drawn, a press could be lost. Safari で、紋を描いている途中に一時停止ボタンを押しても、反応しないことがある不具合を直しました。

## [1.39.0] - 2026-12-31

### Added

- **三つ割り陰合わせ丁子 (`mitsuwari-kage-awase-choji`)**, three split cloves joined in outline, from frame 12 of the 1892 crest book. Every cell of that book now has a crest. 1892年の紋帳の12コマから、三つ割り陰合わせ丁子を加えました。これで、この紋帳に載っている家紋がすべてそろいました。

### Changed

- **The plover is drawn from the 1892 crest book.** 千鳥 (`chidori`) followed a modern manual before. It is now one of the three birds in 浪に千鳥 (plovers in waves), drawn without the waves, and it is the crest's second revision. 千鳥を、1892年の紋帳から描き直しました。これまでは、現代の家紋の作図の本に沿った図でした。新しい図は、「浪に千鳥」の三羽のうちの一羽を、波を除いて描いたものです。この紋の図は、改訂2になります。

## [1.38.0] - 2026-12-30

### Changed

- **Easier worksheets.** Centre numbers no longer overlap, and crowded parts are shown enlarged. Widths and steps are set in tables, so the longest PDF goes from 109 pages to 21. 描き方のPDFを読みやすくしました。中心の番号が重ならないようにし、込み合う所は拡大図で見られるようにしました。コンパスの幅と手順を表にまとめ、一番長いPDFは109ページから21ページになりました。

### Fixed

- **鬼 is one word in each language.** The 13 crests with 鬼 (oni) in their names now say demon in German, French, Spanish, Korean and Chinese too, as in English. Before, some names said serrated or rough instead. 名前に「鬼」が付く13の家紋で、ドイツ語・フランス語・スペイン語・韓国語・中国語の訳も、英語と同じく「鬼」を意味する言葉にそろえました。これまでは、「ぎざぎざ」や「荒い」という意味の訳になっている名前もありました。

## [1.37.0] - 2026-12-30

### Added

- **The types and families on the site's Browse page draw themselves too.** Point at a type and its crests are drawn together, in about four seconds. Point at a family and its crest is drawn, as a crest's own card already does. The keyboard does the same, and nothing moves for a reader who asks for less motion. サイトの「一覧」で、分類と系統のカードでも、紋が描かれていく様子を見られるようになりました。分類のカードにポインターを重ねると、並んだ紋が約4秒でいっせいに描かれます。系統のカードに重ねると、家紋のカードと同じように、その系統の紋が描かれます。キーボードでカードを選んだときも同じです。動きを減らす設定にしている場合は、動きません。

### Changed

- **Search and filters are one bar on the catalogue.** The search box, Filters, how many crests match and Clear are on one line, and each chosen filter is a small button with an x under it. Every choice shows how many crests it would leave, the first letter of a name is a row of kana buttons, and how many of a motif a crest has can be given as a range. 家紋一覧の検索と絞り込みを、一つにまとめました。検索欄、「絞り込み」、一致する家紋の数、「クリア」が一行に並び、選んだ条件はその下に小さなボタンで出ます。×を押すと、その条件だけを外せます。どの選択肢にも、それを選ぶと何件残るかが表示されます。読みの最初の仮名は、並んだ仮名のボタンから選べます。図柄の数は、「いくつからいくつまで」という範囲でも指定できます。

## [1.36.0] - 2026-12-29

### Changed

- **Every place on the site has a page and an address of its own.** A type of crest is at `plants/`, a family at `plants/fuji/`, a crest at `crest/sagari-fuji/` and a page of the 1892 book at `book/39-r/`; the views, the releases, the groups of parts and the tabs have theirs too, and Search is at `search/`. Each page has its own title, and the pages of a type, a family and a crest have their own description, so a shared link or a search result says which crest it is. The cards and crests are links, which also open in a new tab. What you search for, filter and sort by stays after the `?`. Links of the earlier form (`?open=`, `?tab=`) no longer open their crest or tab. サイトのどの場所にも、それぞれのページとアドレスができました。たとえば、家紋の分類は `plants/`、系統は `plants/fuji/`、家紋は `crest/sagari-fuji/`、1892年の紋帳のページは `book/39-r/` です。各表示、リリース、部品の種類、タブにもそれぞれのアドレスがあり、検索は `search/` に移りました。ページごとにタイトルがあり、分類・系統・家紋のページには説明もあるので、共有したリンクや検索結果から、どの家紋のページかが分かります。カードと家紋はリンクになり、新しいタブでも開けます。検索の言葉、絞り込み、並べ替えは、これまでどおり `?` の後に付きます。以前の形式のリンク（`?open=`、`?tab=`）では、指定した家紋やタブが開かなくなりました。

## [1.35.0] - 2026-12-29

### Changed

- **The site's Browse page is no longer one long page.** It opens on the seven types of crest (plants, animals, nature and sky, objects, buildings, patterns, characters). A type opens its families, and a family opens its crests, with the families beside it one press away. Every place has its own address, and Back returns to it. A search or a filter still lists every crest that matches, 120 at a time, with how many are in each type. サイトの「一覧」は、すべての家紋を一度に並べるのをやめました。最初に七つの分類（植物・動物・自然と天文・器物・建造物・文様・文字）が並び、分類を選ぶとその系統が、系統を選ぶとその家紋が出ます。検索や絞り込みの結果は、120件ずつ表示します。

## [1.34.0] - 2026-12-29

### Added

- **尻合わせ三つ葉葵 (`shiri-awase-mitsuba-aoi`).** Three hollyhock leaves with their stems together and their tips outward, measured from frame 37 of the 1892 crest book. The familiar 三つ葉葵, with its tips at the centre, stays as it is. 葉の付け根を中心に集め、葉先を外に向けた三枚の葵の葉です。1892年の紋帳の37コマの図から寸法を取りました。葉先を中心に集めた、よく知られた「三つ葉葵」はそのままです。
- **八重捻じ牡丹 (`yae-neji-botan`).** Five turning petals with a second layer behind them, from frame 10 of the 1891 crest book. 五枚の花びらが同じ向きに回り、後ろにもう一重ある牡丹です。1891年の紋帳の10コマの図から描きました。
- **丸に八つ割り茗荷 (`maru-ni-yatsu-wari-myoga`).** Two myoga shoots with three tiers of scales fill a ring, from frame 41 of the 1891 crest book. 皮が三段に重なる二つの茗荷を、輪の中いっぱいに収めた紋です。1891年の紋帳の41コマの図から描きました。

### Changed

- **三つ葉葵 (`mitsuba-aoi`)** is now marked as a variant: its drawing is unchanged, but the book's cell shows the leaves with their tips outward and belongs to `shiri-awase-mitsuba-aoi`. 「紋帳にない紋」の印を付けました。絵は変わっていません。紋帳の図は葉先が外を向いた形なので、「尻合わせ三つ葉葵」の図としました。

### Fixed

- **輪違い (`wachigai`) and 丸に輪違い (`maru-ni-wachigai`).** The right ring now passes over at the upper crossing and under at the lower one, as frame 15 of the 1892 crest book draws it; it was the other way round. 1892年の紋帳の15コマの図のとおり、右の輪が、上の交点では手前を、下の交点では奥を通るように直しました。これまでは逆でした。
- **三つ葉柏 (`mitsuba-gashiwa`).** Redrawn from its cell, frame 16 of the 1892 crest book: three separate leaves with wavy edges on a stalk with three arms. 1892年の紋帳の16コマの図から描き直し、縁が波打つ三枚の葉を離して、三つに分かれた茎の上に置きました。
- **一つ折れ芭蕉の丸 (`hitotsu-ore-basho-no-maru`).** The foot now follows the round edge instead of a flat cut, the stalk narrows to its end, and loose chips between the ribs are gone. 下の端を平らに切らず、丸い輪郭にそわせました。葉柄は先へ行くほど細くし、葉脈のあいだに残っていた小さなかけらをなくしました。

## [1.33.0] - 2026-12-29

### Added

- **Drawing worksheets.** Download a PDF from any crest card or make a booklet with `crestBooklet`. Choose English or Japanese and A4 or US Letter. Print at 100% to set your compass from the marks. 各家紋のカードから描き方のPDFを保存できます。`crestBooklet` で冊子にもできます。英語と日本語、A4とUSレターから選べます。100%で印刷し、目盛りにコンパスを合わせてください。
- **Build your own crest.** Choose more frames and arrangements, turn the motif, or draw it in outline or peeping out. Use a matching catalogue drawing, save the SVG or embed the builder on your page. 家紋づくりで選べる枠や並べ方が増えました。図柄を回したり、陰や中陰、覗きにしたりできます。家紋一覧の図を使って描くことも、SVGで保存することも、自分のページに家紋づくりを埋め込むこともできます。
- The [parts inventory](./docs/parts-inventory.md) names 208 basic parts across 726 crests in English and Japanese. The [contact sheet](./docs/parts-inventory.png) shows an example of each part. [部品一覧](./docs/parts-inventory.md)に家紋726点の基本部品208種類の名前を英語と日本語で載せました。[見本一覧](./docs/parts-inventory.png)で各部品の形を見られます。

## [1.32.0] - 2026-12-28

### Added

- **繋ぎ十三目 (`tsunagi-jusanme`).** Thirteen eyed squares in five rows share their sides. The book labels the cell つなき九ッ目 (linked nine eyes) but draws thirteen. Measured from frame 24 of the 1891 crest book. 目のある正方形十三個を五段に並べ、辺どうしをつないだ紋です。紋帳の図の名は「つなき九ッ目」ですが、描かれているのは十三個です。1891年の紋帳の24コマの図から寸法を取りました。

- **三つ竜胆茶の実 (`mitsu-rindo-cha-no-mi`).** Three tea fruits set like gentian, with one broad leaf between each pair, from frame 14 of the 1891 crest book. 茶の実三つの間に大きめの葉を一枚ずつ添えた紋です。1891年の紋帳の14コマの図から描きました。

- **変わり八重桜 (`kawari-yae-sakura`).** A double cherry blossom with sharply cleft front petals and rear petals cut in points, from frame 38 of the 1891 crest book. 手前の花びらを鋭く割り、奥の花びらをぎざぎざにした八重桜です。1891年の紋帳の38コマの図から描きました。

- **八重花鉄線 (`hana-yae-tessen`).** A double clematis with a crown of stamens and a forked vein on each petal, from frame 36 of the 1891 crest book. 雄しべを冠のように描き、花びら一枚ずつに二股の筋を入れた八重の鉄線です。1891年の紋帳の36コマの図から描きました。

- **変わり蔓柏 (`kawari-tsuru-gashiwa`).** Three oak leaves with a coiled tendril between each pair, from frame 19 of the 1891 crest book. 柏の葉三枚の間から、巻いた蔓を一本ずつ伸ばした紋です。1891年の紋帳の19コマの図から描きました。

- **変わり花梶 (`kawari-hana-kaji`).** A variant paper-mulberry flower with a stalk between the two front petals, from frame 20 of the 1891 crest book. 手前の二枚の花びらの間から軸が出た梶の花です。1891年の紋帳の20コマの図から描きました。

- **変わり橘 (`kawari-tachibana`).** A variant tachibana orange with three long arches in the fruit and narrower leaves, from frame 24 of the 1891 crest book. 実の中に長い弓形の房を三つ描き、葉を細くした橘です。1891年の紋帳の24コマの図から描きました。

### Changed

- **丸に三つ引両 (`maru-ni-mitsu-hikiryo`).** Redrawn from its own cell, frame 42 of the 1891 crest book, as three broad bars, parted from each other and from the ring by narrow whites; it is no longer marked a variant. 1891年の紋帳の42コマにある図から描き直し、太い三本の棒の間と、棒と輪の間に、細い白を入れました。「紋帳にない紋」の印は外しました。

- **丸に竪二つ引両 (`maru-ni-tate-futatsu-hikiryo`).** Redrawn from its own cell, frame 43 of the 1891 crest book, with broader bars that stop just short of the ring; it is no longer marked a variant. 1891年の紋帳の43コマにある図から描き直し、棒を太くして、輪との間に細い白を残しました。「紋帳にない紋」の印は外しました。

- **丸に一つ菱 (`maru-ni-hitotsu-bishi`).** Now drawn from its own cell, frame 42 of the 1891 crest book, with a lozenge a hair taller; it is no longer marked a variant. 1891年の紋帳の42コマにある図から描くようにしました。菱がわずかに高くなりました。「紋帳にない紋」の印は外しました。

- **角九曜 (`kaku-kuyo`).** Redrawn from its own cell, frame 10 of the 1891 crest book, with smaller discs and more white between them; it is no longer marked a variant. 1891年の紋帳の10コマにある図から描き直し、丸を小さくして間の白を広げました。「紋帳にない紋」の印は外しました。

- **七曜 (`shichiyo`).** Redrawn from its own cell, frame 10 of the 1891 crest book, with smaller discs; it is no longer marked a variant. 1891年の紋帳の10コマにある図から描き直し、丸を小さくしました。「紋帳にない紋」の印は外しました。

- **平角 (`hira-kaku`).** Redrawn from its own cell, frame 22 of the 1891 crest book, with a much broader band; it is no longer marked a variant. 1891年の紋帳の22コマにある図から描き直し、枠をずっと太くしました。「紋帳にない紋」の印は外しました。

- **矢筈 (`yahazu`).** Redrawn from its own cell, frame 33 of the 1891 crest book, as a wider nock; it is no longer marked a variant. 1891年の紋帳の33コマにある図から描き直し、矢筈の幅を広くしました。「紋帳にない紋」の印は外しました。

- **州浜 (`suhama`).** Now drawn from its own cell, frame 45 of the 1891 crest book, with smaller lower lobes and a wider roof over the slit; it is no longer marked a variant. 1891年の紋帳の45コマにある図から描くようにしました。下の二つの丸が少し小さくなり、すき間の屋根が広くなりました。「紋帳にない紋」の印は外しました。

- **中輪 (`chuwa`).** Its source is now its own cell, frame 17 of the 1891 crest book, and it is no longer marked a variant; the drawing is unchanged. 出典を1891年の紋帳の17コマにある図にし、「紋帳にない紋」の印を外しました。形は変わりません。

- **右一つ巴 (`migi-hitotsu-tomoe`).** Redrawn from its own cell, frame 11 of the 1891 crest book. Its comma stands turned, with the tail running under the head, so it is no longer the left one mirrored and no longer a variant. 1891年の紋帳の11コマの図から描き直しました。紋帳の巴は向きが違い、尾が頭の下を回ります。左一つ巴を裏返した形ではなくなったので、「紋帳にない紋」の印も外しました。

- **桔梗 and 丸に桔梗 (`kikyo`, `maru-ni-kikyo`).** Redrawn from their own cells, frame 40 of the 1891 crest book: each petal now runs out to a drawn-out tip and the stamens are longer. They are no longer variants. 1891年の紋帳の40コマの図から描き直し、花びらの先を細くとがらせ、しべを長くしました。「紋帳にない紋」の印も外しました。

- **丸に違い扇 and 丸に五本骨扇 (`maru-ni-chigai-ogi`, `maru-ni-gohonbone-ogi`).** Both have a cell of their own, frame 37 of the 1891 crest book, so they are no longer variants. The drawings are unchanged. どちらも1891年の紋帳の37コマに図があるので、「紋帳にない紋」の印を外しました。絵は変わりません。

### Fixed

- **角切り千切 (`kakugiri-chigiri`).** A short bar now joins each lower ring to the upper one, as both books draw it. 下の輪を、二冊の紋帳のとおり短い棒で上の輪につなぎました。

- **三つ環 (`mitsu-kan`).** The three bands now meet round the middle as the book draws them, and their ends curl the same way. 三つの帯が紋帳のとおり中央で寄り合うようにし、両端の巻きも紋帳の形にしました。

- **三つ割り梔子 (`mitsuwari-kuchinashi`).** The three diamonds now run out to the rim, as both books draw them, and the rim cuts take the book's size. 三つの菱を二冊の紋帳のとおり縁まで届かせ、縁の抜きも紋帳の大きさにしました。

- **丸に中陰桐 (`maru-ni-chukage-kiri`).** Each of the three leaf openings now has its centre vein, as both books draw it, and the flower spikes stand taller. 三枚の葉の抜きに、二冊の紋帳のとおり葉脈を一本ずつ入れ、花穂を高くしました。

- **雪持ち根笹 (`yukimochi-ne-zasa`) and 丸に雪持ち根笹 (`maru-ni-yukimochi-ne-zasa`).** Three stalks, as both books draw it, not five. The leaves now spring from under the front one, the snow comes down to them, and even white lines part them. 茎を五本から、二冊の紋帳のとおり三本にしました。葉は手前の一枚の下から出て、雪は葉のところまで下り、同じ幅の白い線で分かれます。

- **三つ柏瓢箪 (`mitsu-gashiwa-hyotan`).** Redrawn: the necks curve smoothly into three straight stems of one width, which meet in a clean Y. 首をなめらかに曲げ、同じ太さのまっすぐな三本の茎が中心できれいに合わさる形に描き直しました。

- **三つ花輪違い (`mitsu-hana-wachigai`).** The lenses the circles share are now solid like the others, with no white slivers. 円が重なる部分もほかと同じように黒くし、細い白が残らないようにしました。

- **糸輪に三つ割り井桁 (`itowa-ni-mitsuwari-igeta`).** The three seams are alike and even on both sides, as the 1892 and 1891 books print them; one had bent to one side. 三本の合わせ目を、1892年と1891年の紋帳のとおり左右そろえました。一本が片側に曲がっていました。

- **丸に一つ杏葉 (`maru-ni-hitotsu-gyoyo`).** Redrawn from its cell, frame 41 of the 1892 crest book: the curl now stands on its stalk, and even white lines part the leaf as the book draws it. 1892年の紋帳の41コマの図から描き直しました。巻きを茎につなぎ、部分と部分の間を同じ幅の白い線で分けました。

- **光琳桐 (`korin-kiri`).** The three veins the book draws from the joint are added, and the white slits inside the top buds are gone. 紋帳にある節から伸びる三本の葉脈を入れ、いちばん上のつぼみの中にあった白い筋をなくしました。

- **花形井筒 (`hanagata-izutsu`).** The two well curbs now weave over and under each other as the 1892 cell prints them, and the rail ends are shorter. 紋帳の図のとおり、二つの井筒が上下交互に組み合わさる形にし、外に出る材の端を短くしました。

- **中陰桐 and 丸に中陰桐 (`chukage-kiri`, `maru-ni-chukage-kiri`).** The openings in the leaves are scalloped, as their cells draw them. 紋帳の図のとおり、葉の抜いたところの縁も丸く刻みました。

- **抱き沢瀉 and 丸に抱き沢瀉 (`daki-omodaka`, `maru-ni-daki-omodaka`).** The two large blossoms are now the one broad flower both books print across the stem. The ringed form has its own cell, frame 15 of the 1891 crest book, and is no longer marked a variant. 紋帳の図のとおり、茎の下のほうの二つの花を、茎にかぶさる横長の花一つに描き直しました。丸に抱き沢瀉は、1891年の紋帳の15コマに図があるため、「紋帳にない紋」の印を外しました。

- **龍の爪 (`ryu-no-tsume`).** The three claws curl the one way, as both books draw them. 紋帳の図のとおり、三つの爪を同じ向きに曲げました。

- **六つ瓢箪 (`mutsu-hyotan`).** Each gourd now has the pinched neck the books draw, with S lines between the gourds. 紋帳の図のとおり、瓢箪の首にくびれを入れ、となり合う瓢箪の間をS字の線にしました。

- **光琳蔦 (`korin-tsuta`).** The five lobes are open, as both books draw them, where ours were solid. 紋帳の図のとおり、五つの葉先の中を白く抜きました。

- **六つ割り源氏車 (`mutsu-wari-genji-guruma`).** The joint between the tyre and the felloes is stepped, as both books draw it. 紋帳の図のとおり、外輪と輪木の継ぎ目を段にしました。

- **一つ羽根 (`hitotsu-hane`).** Four vanes, two over and two hanging, as both books draw it, not three, and each has its quill left white. 二冊の紋帳のとおり羽を三枚から四枚にし、どの羽にも羽軸を白く残しました。

## [1.31.1] - 2026-12-28

- The demo and the docs site have the family's new header, tabs, buttons and footer, from Kazoku UI 2.1. / デモとドキュメントサイトのヘッダー、タブ、ボタン、フッターを、Kazoku UI 2.1 の新しいものにしました。

## [1.31.0] - 2026-12-28

### Added

- **丸に五つ角石 (`maru-ni-itsutsu-kaku-ishi`).** Five lozenge-shaped stones meet at their corners inside a ring. They leave one white five-pointed star in the centre. Measured from frame 8 of the 1891 crest book. 輪の中に菱形の石を五つ並べ、隣り合う石の角を合わせます。中央に五つの先を持つ白い星が一つ残ります。1891年の紋帳の8コマの図から寸法を取りました。

- **四つ石 (`yotsu-ishi`).** Four squares meet at the corners of an open square to form a cross. Measured from frame 8 of the 1891 crest book. 中央に四角い空きを残し、その四隅で接する正方形を四つ十字に並べた紋です。1891年の紋帳の8コマの図から寸法を取りました。

- **丸に五つ石 (`maru-ni-itsutsu-ishi`).** Five upright squares meet at the corners of the middle square inside a circle. Measured from frame 8 of the 1891 crest book. 輪の中に正方形を五つ置き、中央の正方形の四隅に一つずつ接した紋です。1891年の紋帳の8コマの図から寸法を取りました。

- **三つ盛り三つ目 (`mitsumori-mitsume`).** Three upright squares with small square eyes stand one above two. Measured from frame 24 of the 1891 crest book. 小さな四角い目のある正方形を上に一つ、下に二つ並べた紋です。1891年の紋帳の24コマの図から寸法を取りました。

- **車四つ目崩し (`kuruma-yotsume-kuzushi`).** Four upright squares alternate with four tilted squares, each showing part of a white eye. Measured from frame 24 of the 1891 crest book. 縦横の正方形と斜めの正方形を四つずつ交互に重ね、白い目の一部を見せた紋です。1891年の紋帳の24コマの図から寸法を取りました。

- **細輪に菱四つ目 (`hosowa-ni-hishi-yotsume`).** Four wide lozenges with small white eyes sit inside a thin ring. Measured from frame 23 of the 1891 crest book. 細輪の中に小さな白い目を持つ横長の菱を四つ置いた紋です。1891年の紋帳の23コマの図から寸法を取りました。

- **丸に四つ星 (`maru-ni-yotsu-boshi`).** Four round stars stand around an open middle in a circle. Measured from frame 10 of the 1891 crest book. 輪の中に丸い星を四つ、中央を空けて上下左右に並べた紋です。1891年の紋帳の10コマの図から寸法を取りました。

- **石持ち三つ星 (`kokumochi-mitsu-boshi`).** Three white stars stand apart on a black disc. Measured from frame 10 of the 1891 crest book. 黒い円の中に白い星を三つ、互いに離して置いた紋です。1891年の紋帳の10コマの図から寸法を取りました。

- **丸に重ね二つ星 (`maru-ni-kasane-futatsu-boshi`).** Two round stars overlap in a circle, the right one in front. Measured from frame 10 of the 1891 crest book. 輪の中で丸い星を二つ重ね、右の星を手前に置いた紋です。1891年の紋帳の10コマの図から寸法を取りました。

- **八重唐花 (`yae-karahana`).** Five broad petals surround a disc, with five more petals behind them. Measured from frame 22 of the 1891 crest book. 丸い中心のまわりに幅の広い花びらを五枚並べ、その後ろにもう五枚を重ねた紋です。1891年の紋帳の22コマの図から寸法を取りました。

- **剣四つ唐花 (`ken-yotsu-karahana`).** Four petals alternate with four sword points around one disc. Measured from frame 21 of the 1891 crest book. 丸い中心のまわりに花びらと剣先を四つずつ交互に並べた紋です。1891年の紋帳の21コマの図から寸法を取りました。

- **糸輪に剣三つ唐花 (`itowa-ni-ken-mitsu-karahana`).** Three petals alternate with three swords in a thread ring. Measured from frame 21 of the 1891 crest book. 糸輪の中に花びらと剣を三つずつ交互に並べた紋です。1891年の紋帳の21コマの図から寸法を取りました。

- **中輪に作り鶴 (`chuwa-ni-tsukuri-zuru`).** A crane faces left inside a rounded arch in a medium ring. Measured from frame 26 of the 1891 crest book. 中輪の中で、上の丸い枠の中に左向きの鶴を描いた紋です。1891年の紋帳の26コマの図から寸法を取りました。

- **重ね銀杏 (`kasane-icho`).** Three overlapping ginkgo leaves form a circle. Measured from frame 6 of the 1891 crest book. 三枚の銀杏の葉を重ねて円を作る紋です。1891年の紋帳の6コマの図から寸法を取りました。

- **剣銀杏 (`ken-icho`).** Three ginkgo leaves alternate with three swords around a round disc. Measured from frame 6 of the 1891 crest book. 中央の丸のまわりに銀杏の葉と剣を三つずつ交互に並べた紋です。1891年の紋帳の6コマの図から寸法を取りました。

- **蛇の目銀杏 (`janome-icho`).** Three ginkgo leaves turn around a central disc, with a curved gap between each pair. Measured from frame 6 of the 1891 crest book. 中央の丸のまわりに銀杏の葉を三枚巡らせ、葉の間に弧のすき間を残した紋です。1891年の紋帳の6コマの図から寸法を取りました。

- **亀甲三つ銀杏 (`kikko-mitsu-icho`).** Three ginkgo leaves form a hexagon with hollow sides and a collar at every other corner. Measured from frame 6 of the 1891 crest book. 三枚の銀杏の葉で辺のくぼんだ六角形を作り、一つおきの角に短い節を付けた紋です。1891年の紋帳の6コマの図から寸法を取りました。

- **三つ割り銀杏 (`mitsuwari-icho`).** Three ginkgo leaves circle an open middle, their stalks following the rim. Measured from frame 6 of the 1891 crest book. 三枚の銀杏の葉が中央を空けて巡り、柄が円の縁に沿う紋です。1891年の紋帳の6コマの図から寸法を取りました。

- **匂い梅 (`nioi-ume`).** A plum blossom seen from the side has three rounded lobes above and two below. Fourteen white stamens with round tips fan out from where the lower pair meet. Measured from frame 30 of the 1891 crest book. 横から見た梅の花には、上に丸いふくらみが三つ、下に二つあります。下の二つが合うところから、先の丸い白いしべが十四本、扇形に広がります。1891年の紋帳の30コマの図から寸法を取りました。
- **釜敷梅 (`kamashiki-ume`).** Five rings turn around an open centre. Each ring passes over the one before it and disappears behind the next. Measured from frame 30 of the 1891 crest book. 五つの輪を中央を空けて回しながら並べます。どの輪も一つ前の輪の上を通り、次の輪の後ろに隠れます。1891年の紋帳の30コマの図から寸法を取りました。
- **光琳裏梅 (`korin-ura-ume`).** One outline forms five soft lobes on a broad plum blossom. A single five-pointed calyx sits in the middle. It has two curved white lines and a short stalk that ends to the right. Measured from frame 30 of the 1891 crest book. 横に広い梅の花の輪郭に、丸いふくらみが五つあります。中央に先が五つに分かれたがくが一つあります。がくには白い曲線が二本あり、短い柄の先は右を向いています。1891年の紋帳の30コマの図から寸法を取りました。
- **重ね梅 (`kasane-ume`).** Five round petals turn around a single point. Each overlaps the one before it, leaving a curved white line from the middle to the edge. Measured from frame 30 of the 1891 crest book. 丸い花びら五枚を一点のまわりに回して並べます。それぞれ一つ前の花びらに重なり、中央から縁まで白い曲線が一本ずつ通ります。1891年の紋帳の30コマの図から寸法を取りました。
- **陰陽裏梅 (`inyo-ura-ume`).** Five rounded petals join in front, with five more peeking out behind them. A single five-pointed calyx lies over the middle. It has two curved white lines and a short stalk that bends to the right. Measured from frame 30 of the 1891 crest book. 手前の丸い花びら五枚が一つにつながり、奥からさらに五枚の花びらがのぞきます。中央に先が五つに分かれたがくを一つ重ねます。がくには白い曲線が二本あり、短い柄が右に曲がります。1891年の紋帳の30コマの図から寸法を取りました。
- **中陰星梅鉢 (`chu-kage-hoshi-umebachi`).** Five equal rings surround a smaller ring. The middle of each ring is open, and a narrow white gap separates each from its neighbours. Measured from frame 29 of the 1891 crest book. 同じ大きさの輪五つで、小さな輪を一つ囲みます。どの輪も中を白く抜き、隣り合う輪の間に細い白いすき間を残します。1891年の紋帳の29コマの図から寸法を取りました。
- **梅の花 (`ume-no-hana`).** Five rounded petals meet around a small round centre. Each has one short white stamen with a rounded end. Five fine white lines divide the petals. Measured from frame 29 of the 1891 crest book. 小さな丸い中心のまわりに丸い花びらを五枚並べます。それぞれに先の丸い短い白いしべを一本入れ、花びらを細い白線五本で分けます。1891年の紋帳の29コマの図から寸法を取りました。
- **釜敷梅鉢 (`kamashiki-umebachi`).** Five rings surround a sixth ring in the middle. Each outer ring passes over each neighbour once and under it once. The middle ring also passes over and under each of the five. Measured from frame 29 of the 1891 crest book. 五つの輪を円形に並べ、中央にもう一つの輪を通します。外側の輪は左右の隣の輪と二か所ずつ交わり、一度は上を、一度は下を通ります。中央の輪も外側の五つの輪のそれぞれの上と下を一度ずつ通ります。1891年の紋帳の29コマの図から寸法を取りました。
- **裏梅鉢 (`ura-umebachi`).** Five round petals stand in a circle around an open centre. A narrow gap separates each petal from the next. Measured from frame 29 of the 1891 crest book. 丸い花びら五枚を、中央を空けて円形に並べます。隣り合う花びらの間に細いすき間を残します。1891年の紋帳の29コマの図から寸法を取りました。
- **石持ち梅鉢 (`kokumochi-umebachi`).** A white plum bowl is cut out of a black disc. Five round petals join a small round centre by five narrow spokes. Five short points stand between the spokes, and a black dot marks the centre. Measured from frame 29 of the 1891 crest book. 黒い円から梅鉢を白く抜きます。丸い花びら五枚を細い筋五本で小さな丸い中心につなぎます。筋の間に短いとがった形を五つ置き、中央に黒い点を一つ入れます。1891年の紋帳の29コマの図から寸法を取りました。
- **唐花菱（向かい花） (`karahana-bishi-mukai-bana`).** Two half flowers face each other in a wide lozenge. Each has a heart at the corner and three short white veins. A narrow opening with scalloped sides runs from the left tip to the right tip. Measured from frame 22 of the 1891 crest book. 横に広い菱の中に、半分の花を上下に一つずつ、向かい合わせに置きます。それぞれ角に花心を置き、短い白い筋を三本入れます。二つの花の間には、両側が波打つ細いすき間が左右の角まで続きます。1891年の紋帳の22コマの図から寸法を取りました。
- **糸輪に三つ割り花菱 (`itowa-ni-mitsu-wari-hanabishi`).** A thread ring surrounds three inward-facing flower halves. Each has a round heart, two long divisions and three short white veins. The scalloped petals leave a three-way opening. Measured from frame 9 of the 1891 crest book. 糸輪の中に半分の花菱を三つ、内向きに置きます。それぞれに丸い花心、長い仕切り二本、短い白い筋三本があります。波打つ花びらの間に三方に広がる空きが残ります。1891年の紋帳の9コマの図から寸法を取りました。
- **六角三つ割り花菱 (`rokkaku-mitsu-wari-hanabishi`).** Three flower halves fill alternate corners of a hexagon, each with a round heart, three short white veins and two long divisions. Their scalloped edges surround a three-way opening. Measured from frame 9 of the 1891 crest book. 六角形の角に一つおきに半分の花菱を三つ置きます。それぞれに丸い花心、短い白い筋三本、長い仕切り二本があります。波打つ縁が三方に広がる空きを囲みます。1891年の紋帳の9コマの図から寸法を取りました。
- **三つ剣花菱崩し (`mitsu-ken-hanabishi-kuzushi`).** Three flower halves face inwards from a round rim. Each has a round heart, a short white line and three lobes. Three sword points reach out to the rim between the flowers. Measured from frame 9 of the 1891 crest book. 丸い縁に半分の花菱を三つ、内向きに並べます。それぞれに丸い花心と短い白線一本、丸い山三つがあります。花の間から剣の先が三つ、縁まで伸びます。1891年の紋帳の9コマの図から寸法を取りました。
- **花菱巴 (`hanabishi-tomoe`).** Three flower halves curl around an open centre. Each has a round heart on the rim, a curved white mark and three rounded lobes. Measured from frame 9 of the 1891 crest book. 半分の花菱を三つ、中央の空きを囲んで渦を巻くように並べます。それぞれ縁に丸い花心を置き、白い曲線を一本入れ、内側に丸い山を三つ作ります。1891年の紋帳の9コマの図から寸法を取りました。
- **菫 (`sumire`).** One violet of five round petals, with a small toothed leaf on each side, a tall leaf under it and two broad leaves. Measured from frame 44 of the 1891 crest book. 五つの丸い花びらの菫を一輪描き、両脇に先の分かれた小さな葉、下にまっすぐな葉と幅の広い二枚の葉を添えた紋です。1891年の紋帳の44コマの図から寸法を取りました。
- **三本傘 (`sanbon-gasa`).** One open umbrella stands over two closed ones, whose sticks cross behind its handle. Measured from frame 18 of the 1891 crest book. 開いた傘を一本立て、その下に閉じた傘を二本、柄を交差させて置いた紋です。1891年の紋帳の18コマの図から寸法を取りました。
- **南天菱（離れ房） (`nanten-bishi-hanare-fusa`).** Four leaves form a lozenge around two separate bunches of seven berries. Measured from frame 28 of the 1891 crest book. 葉を四枚並べた菱形の中に、実を七つずつ付けた房を二つ離して置く紋です。1891年の紋帳の28コマの図から寸法を取りました。
- **熨斗菱 (`noshi-bishi`).** Two folded noshi tied at the top and bottom form a lozenge. Measured from frame 31 of the 1891 crest book. 折り返した熨斗を二つ、上下で結んで菱形にした紋です。1891年の紋帳の31コマの図から寸法を取りました。
- **二つ向かい熨斗 (`futatsu-mukai-noshi`).** Two facing noshi with three nested bands and a tie on each side. Measured from frame 31 of the 1891 crest book. 熨斗を二つ向かい合わせ、三重の帯を左右で結んだ紋です。1891年の紋帳の31コマの図から寸法を取りました。
- **違い熨斗 (`chigai-noshi`).** Two folded noshi cross near the foot. Measured from frame 31 of the 1891 crest book. 折り返した熨斗を二つ、下のほうで交差させた紋です。1891年の紋帳の31コマの図から寸法を取りました。
- **二枚梶の葉 (`nimai-kaji-no-ha`).** Two paper-mulberry leaves point in opposite directions. Measured from frame 20 of the 1891 crest book. 梶の葉を二枚、互いに反対の向きに並べた紋です。1891年の紋帳の20コマの図から寸法を取りました。
- **太陰梶の葉 (`futokage-kaji-no-ha`).** Five lobes of a paper-mulberry leaf with a broad outline and black veins. Measured from frame 20 of the 1891 crest book. 五つの裂片を持つ梶の葉に太い輪郭と黒い葉脈を入れた紋です。1891年の紋帳の20コマの図から寸法を取りました。
- **三つ追い梶の葉 (`mitsu-oi-kaji-no-ha`).** Three paper-mulberry leaves chase one another in a circle. Measured from frame 20 of the 1891 crest book. 梶の葉を三枚、円に沿って追いかけるように並べた紋です。1891年の紋帳の20コマの図から寸法を取りました。
- **割り梶の葉 (`wari-kaji-no-ha`).** Two halves of a paper-mulberry leaf fill a circle. Measured from frame 20 of the 1891 crest book. 梶の葉を二つに分け、円の中に向かい合わせた紋です。1891年の紋帳の20コマの図から寸法を取りました。
- **一つ蛤 (`hitotsu-hamaguri`).** One clam with five rows of white dashes. Measured from frame 8 of the 1891 crest book. 白い短い筋を五列に並べた蛤一つの紋です。1891年の紋帳の8コマの図から寸法を取りました。
- **離れ三つ板屋貝 (`hanare-mitsu-itayagai`).** Three separate scallops open out from a small disc. Measured from frame 7 of the 1891 crest book. 小さな円のまわりに板屋貝を三つ離して並べた紋です。1891年の紋帳の7コマの図から寸法を取りました。
- **三つ板屋貝 (`mitsu-itayagai`).** Three scallops with curved bands on their ribs form a roundel. Measured from frame 7 of the 1891 crest book. 筋に弧の帯を入れた板屋貝を三つ、丸く並べた紋です。1891年の紋帳の7コマの図から寸法を取りました。
- **浮線南天 (`fusen-nanten`).** Two arching leaves frame six nandina berries and three pointed leaves. Measured from frame 28 of the 1891 crest book. 弓なりの葉二枚の中に南天の実六つと先のとがった葉三枚を置いた紋です。1891年の紋帳の28コマの図から寸法を取りました。
- **六角轡 (`rokkaku-kutsuwa`).** A horse bit with eight sides and four triangular openings. Measured from frame 31 of the 1891 crest book. 八つの辺を持つ轡に三角の穴を四つ開けた紋です。1891年の紋帳の31コマの図から寸法を取りました。
- **万字轡 (`manji-kutsuwa`).** Four cuts in a round horse bit leave a manji. Measured from frame 31 of the 1891 crest book. 丸い轡に四つの切れ込みを入れ、万字の形を残した紋です。1891年の紋帳の31コマの図から寸法を取りました。
- **三つ菱轡 (`mitsu-bishi-kutsuwa`).** Three lozenge horse bits form the faces of a cube. Measured from frame 31 of the 1891 crest book. 菱形の轡を三つ、立方体の面のように並べた紋です。1891年の紋帳の31コマの図から寸法を取りました。
- **糸輪違い金輪 (`itowachigai-kanawa`).** Three thin rings form a triangle. The upper ring passes over the left ring at the outer crossing and under it near the middle. On the right it passes under and then over. The left ring covers the right where the two lower rings meet. Measured from frame 18 of the 1891 crest book. 細い輪を三つ、三角形に組みます。上の輪は、左の輪の外側の交わりで上を、中央寄りで下を通ります。右の輪とは逆に交わります。下の二つの輪が重なる所では、左の輪が上にあります。1891年の紋帳の18コマの図から寸法を取りました。
- **五つ輪違い (`itsutsu-wachigai`).** Five equal curved bands cross in turn around a pentagonal opening. Each runs over one neighbour and under the next. Their ends meet a circular rim. Measured from frame 16 of the 1891 crest book. 同じ幅の弧を五本、五角形の空きを囲むように組みます。各弧は一方の隣の弧の上を通り、もう一方の下を通ります。両端は円の縁につながります。1891年の紋帳の16コマの図から寸法を取りました。
- **輪違い崩し (`wachigai-kuzushi`).** Four curved lenses surround a white four-pointed star. Eight smaller curved panels spread out to the edge of the circle, two beside each lens. Measured from frame 16 of the 1891 crest book. 四つのレンズ形で、先が四つある白い星を囲みます。それぞれの外側から小さな弧の形を二つずつ、合わせて八つ、円の縁まで広げます。1891年の紋帳の16コマの図から寸法を取りました。
- **光琳抱き茗荷 (`korin-daki-myoga`).** Two myoga buds meet at the foot. Each has a small lobed tip, overlapping scales with broad openings and a long outer scale that curls inward at the bottom. Measured from frame 41 of the 1891 crest book. 茗荷のつぼみを二つ、根元で寄せます。それぞれの先には小さな丸い山があり、幅広く白く抜いた葉が重なります。外側の長い葉は下で内側へ巻きます。1891年の紋帳の41コマの図から寸法を取りました。
- **抱き茗荷崩し (`daki-myoga-kuzushi`).** Two myoga buds face each other. Each has a scalloped arch with a curled tip above two overlapping scales. The outer scales curl inward at the base. Measured from frame 41 of the 1891 crest book. 茗荷のつぼみを二つ向かい合わせにします。それぞれ二枚の葉を重ね、その上に波形の弧を伸ばして先を巻きます。外側の葉は根元で内側に巻きます。1891年の紋帳の41コマの図から寸法を取りました。
- **中輪に痩せ万字 (`chuwa-ni-yase-manji`).** Four slender arms bend to the left around a small centre. The figure stands on a corner in a medium ring, with its left and right tips farther out than the other two. Measured from frame 34 of the 1891 crest book. 細い腕が四本、中央から伸びて左に曲がります。中輪の中で隅を立て、左右の先を上下の先より外まで伸ばします。1891年の紋帳の34コマの図から寸法を取りました。
- **重ね井筒 (`kasane-izutsu`).** Four broad planks overlap in turn around a diamond-shaped opening. Each plank shows one end and a short narrow strip along its outer edge. Measured from frame 6 of the 1891 crest book. 菱形の穴を囲んで、太い板を四枚、順に重ねます。板は一端だけが見え、外側に細く短い帯が一本ずつ添います。1891年の紋帳の6コマの図から寸法を取りました。
- **隅切り角に二つ引 (`sumikiri-kaku-ni-futatsu-hiki`).** Two level bars meet the inner edges of a broad square frame with its four corners cut away. The middle gap is wider than either bar. Measured from frame 43 of the 1891 crest book. 四隅を切った太い四角の枠に、横棒を二本渡して両端を枠につなげます。中央の白いすき間は棒の幅より広くなっています。1891年の紋帳の43コマの図から寸法を取りました。
- **丸に出二つ引 (`maru-ni-de-futatsu-hiki`).** Two equal bars run through a ring. Their four square ends project beyond the curved sides, with a white band between the bars. Measured from frame 43 of the 1891 crest book. 同じ幅の横棒を二本、輪を通して渡します。四つの端は角を立てて輪の左右に突き出し、棒の間に白い帯を残します。1891年の紋帳の43コマの図から寸法を取りました。
- **細輪に三つ引 (`hosowa-ni-mitsu-hiki`).** Three broad horizontal bars meet a thin ring at both ends. Two narrow white bands separate the bars. Measured from frame 43 of the 1891 crest book. 細い輪に太い横棒を三本渡し、両端を輪につなげます。棒の間には細い白い帯を二本残します。1891年の紋帳の43コマの図から寸法を取りました。
- **新田中黒 (`nitta-nakaguro`).** One broad black bar crosses the middle of a thin ring. Its curved ends stop just short of the ring. Measured from frame 43 of the 1891 crest book. 細い輪の中央に太い黒の横棒を一本置きます。棒の両端は弧を描き、輪の手前で止まります。1891年の紋帳の43コマの図から寸法を取りました。
- **糸輪に向こう梔子 (`itowa-ni-muko-kuchinashi`).** One gardenia of six pointed petals, seen from the front, in a thread ring. Measured from frame 32 of the 1891 crest book. 先のとがった六枚の花びらの梔子を正面から描き、糸輪に入れた紋です。1891年の紋帳の32コマの図から寸法を取りました。
- **八つ星 (`yatsu-boshi`).** Seven equal discs round a larger one. Measured from frame 10 of the 1891 crest book. 大きめの円のまわりに、同じ大きさの円を七つ置いた紋です。1891年の紋帳の10コマの図から寸法を取りました。
- **重ね末広 (`kasane-suehiro`).** Five open fans turning about the middle, each laid over the one before it. Measured from frame 37 of the 1891 crest book. 開いた扇を五枚、中心のまわりに回して、順に重ねた紋です。1891年の紋帳の37コマの図から寸法を取りました。
- **地紙 (`jigami`).** The paper of one folding fan, alone. Measured from frame 37 of the 1891 crest book. 扇の地紙を一枚だけ置いた紋です。1891年の紋帳の37コマの図から寸法を取りました。
- **地紙に桔梗 (`jigami-ni-kikyo`).** A bellflower in white line on the paper of a folding fan. Measured from frame 37 of the 1891 crest book. 扇の地紙の上に、桔梗の花を白い線で描いた紋です。1891年の紋帳の37コマの図から寸法を取りました。
- **重ね地紙 (`kasane-jigami`).** Two fan papers of one shape, one above the other. Measured from frame 37 of the 1891 crest book. 同じ形の地紙を二枚、上下にずらして重ねた紋です。1891年の紋帳の37コマの図から寸法を取りました。
- **六つ釜敷 (`mutsu-kamashiki`).** Six rings, each crossing its neighbours, woven with a seventh round the middle. Measured from frame 22 of the 1891 crest book. となりと交わる六つの輪に、真ん中の輪を通して組んだ紋です。1891年の紋帳の22コマの図から寸法を取りました。
- **丸に割り金輪 (`maru-ni-wari-kanawa`).** Two half rings crossing back to back inside a ring. Measured from frame 18 of the 1891 crest book. 輪の中で、半分の輪を二つ、背中合わせに交わらせた紋です。1891年の紋帳の18コマの図から寸法を取りました。
- **三つ追いかけ茄子 (`mitsu-oikake-nasu`).** Three plump eggplants chasing each other round a disc. Measured from frame 29 of the 1891 crest book. 太った茄子が三つ、丸い形の中で追いかけ合う紋です。1891年の紋帳の29コマの図から寸法を取りました。
- **茄子唐桐 (`nasu-to-giri`).** Three veined leaves under a stem with a flower, two buds and tendrils. Measured from frame 29 of the 1891 crest book. 三枚の葉の上に、花とつぼみとつるのある茎を立てた紋です。1891年の紋帳の29コマの図から寸法を取りました。
- **五つ駒 (`itsutsu-koma`).** Five blank shogi pieces in a ring, their points to the middle. Measured from frame 36 of the 1891 crest book. 字のない将棋の駒を五枚、先を中心に向けて並べた紋です。1891年の紋帳の36コマの図から寸法を取りました。
- **三つ立ち駒 (`mitsu-tachi-koma`).** Three blank shogi pieces standing side by side. Measured from frame 36 of the 1891 crest book. 字のない将棋の駒を三枚、横に並べて立てた紋です。1891年の紋帳の36コマの図から寸法を取りました。
- **三つ割り山の字 (`mitsuwari-yama-no-ji`).** Three characters for mountain sharing a disc, their middle strokes meeting in the middle. Measured from frame 33 of the 1891 crest book. 丸い形の中に「山」の字を三つ入れ、真ん中の画を中心で合わせた紋です。1891年の紋帳の33コマの図から寸法を取りました。
- **太輪に瓶子 (`futowa-ni-heishi`).** A small gourd-shaped sake bottle with a paper cap, in a very broad ring. Measured from frame 11 of the 1891 crest book. とても太い輪の中に、紙をかぶせたくびれのある瓶子を置いた紋です。1891年の紋帳の11コマの図から寸法を取りました。
- **一つ瓶子 (`hitotsu-heishi`).** One sake bottle under a cap of folded cloth, a tassel hanging on each side. Measured from frame 11 of the 1891 crest book. 布をかぶせて紐で結んだ瓶子を一つ立て、左右に房を下げた紋です。1891年の紋帳の11コマの図から寸法を取りました。
- **三つ割り玉 (`mitsuwari-tama`).** Three jewels with curved white lines sharing a disc, a three-sided space in the middle. Measured from frame 26 of the 1891 crest book. 弓形の白い線を入れた玉を三つ、丸い形の中に回して並べた紋です。1891年の紋帳の26コマの図から寸法を取りました。
- **真向き杜若 (`mamuki-kakitsubata`).** Three broad petals with branching veins surround a triangular opening with a dot in the middle. A pointed petal shows between each pair. A thin ring surrounds the flower. Measured from frame 20 of the 1891 crest book. 三枚の広い花びらに枝分かれした筋を入れ、中央の点を囲む三角形のすき間を残します。広い花びらの間から、とがった花びらが一枚ずつのぞきます。花を細輪で囲みます。1891年の紋帳の20コマの図から寸法を取りました。
- **三つ杜若 (`mitsu-kakitsubata`).** Three irises point outwards around an open centre. Each has a heart-shaped petal between two broad side petals, a small leaf on the heart's upper-left shoulder and one at each side tip and a row of seven narrow petals towards the middle. A white fold marks each of the three broad petals. Measured from frame 20 of the 1891 crest book. 三輪の杜若が、中央を空けて外向きに並びます。どの花もハート形の花びらの左右に広い花びらを一枚ずつ置き、ハート形の花びらの左上と左右の花びらの先に小さな葉を一枚ずつ付けます。中央側には細い花びらを七枚並べ、広い花びらには白い折れ目を一本ずつ入れます。1891年の紋帳の20コマの図から寸法を取りました。
- **向かい杜若 (`mukai-kakitsubata`).** Two irises face each other, with a small leaf at each heart-shaped point. Each flower has two wide side petals and seven narrow petals fanning out behind them. A short leaf extends from each side petal. Three white folds mark each flower. Measured from frame 20 of the 1891 crest book. 二輪の杜若が向かい合い、ハート形の花びらの先に小さな葉が一枚ずつ付きます。どの花も左右に広い花びらを一枚ずつ置き、後ろに細い花びらを七枚、扇のように広げます。左右の花びらの先から短い葉が伸び、花には白い折れ目が三本あります。1891年の紋帳の20コマの図から寸法を取りました。
- **根引き杜若（扇なし） (`nebiki-nirin-kakitsubata`).** A broad root curves down to the right. Two stalks rise from it. The flower on the left has a heart-shaped petal between two round petals. The flower on the right is half closed. Two blades sweep left, one rises diagonally behind the open flower, one stands between the stalks and two spread to the right. Measured from frame 20 of the 1891 crest book. 太い根が右下へ曲がり、そこから二本の茎が立ちます。左の花は丸い花びら二枚の間にハート形の花びらを置き、右の花は半開きです。葉は二枚が左へ流れ、一枚が開いた花の後ろを斜めに上がり、一枚が茎の間に立ち、二枚が右へ広がります。1891年の紋帳の20コマの図から寸法を取りました。
- **亀甲茶の実 (`kikko-cha-no-mi`).** Three tea fruits point towards the centre. Each has a small round cap, a short stalk and two leaves with a white vein apiece. The six leaves and the ends of the stalks form a hexagon. Measured from frame 14 of the 1891 crest book. 三つの茶の実を中央へ向けます。どの実にも丸い小さな先と短い茎があり、葉を二枚付けて白い葉脈を一本ずつ入れます。六枚の葉と茎の端で六角形を作ります。1891年の紋帳の14コマの図から寸法を取りました。
- **丸に三つ茶の実 (`maru-ni-mitsu-cha-no-mi`).** Three tea fruits point inwards inside a ring. Each has a short stalk facing the ring, a rounded cap towards the centre and a pair of white hooks on either side of a pointed fold. Measured from frame 14 of the 1891 crest book. 輪の中に三つの茶の実を中央へ向けて並べます。どの実も輪のほうに短い茎を、中央のほうに丸い先を付け、とがった折れ目の左右に白い鉤形を一つずつ入れます。1891年の紋帳の14コマの図から寸法を取りました。
- **茶の実菱 (`cha-no-mi-bishi`).** Two tea fruits face each other across the middle of a lozenge. Each has a rounded cap between the fruits, two white hooks and a short stalk. Four veined leaves spread from the two stalks to the side corners. Measured from frame 14 of the 1891 crest book. 菱の中央で二つの茶の実が向かい合います。どの実も内側に丸い先を置き、白い鉤形を二つ入れ、外側に短い茎を付けます。二本の茎から葉脈のある葉が四枚、左右の角へ伸びます。1891年の紋帳の14コマの図から寸法を取りました。
- **団扇打板の透かし (`dansen-choban-sukashi`).** A round temple gong plate has a three-lobed head and a single heart-shaped opening. A fine white line runs from the two curls across the rounded foot. Measured from frame 12 of the 1891 crest book. 丸い打板の頭に三つの山を作り、ハート形の穴を一つ空けます。二つの渦から細い白い線を伸ばし、丸い下の縁でつなぎます。1891年の紋帳の12コマの図から寸法を取りました。
- **浮線打板 (`fusen-choban`).** Eight rounded lobes run around the edge of the temple gong plate. A point rises into the large round opening at the top. Below it, two white lines curl inwards and end above the bottom edge. Measured from frame 12 of the 1891 crest book. 打板のふちに丸い山が八つあります。上の大きな丸い穴の下から、とがった山が一つ突き出ています。その下で白い線が二本、内側へ巻き、下の縁の手前で止まります。1891年の紋帳の12コマの図から寸法を取りました。
- **筒守（二筋） (`futasuji-tsutsu-mamori`).** Two scrolls cross on two rings with two level cords behind them. The scroll rising to the right lies on top, tied with two bands. A short pin projects from each end. Four beads sit at the top of the outer ring and four at the foot. Measured from frame 35 of the 1891 crest book. 二つの輪の上で巻物二本を交差させ、後ろに横のひもを二本通します。右上がりの巻物が上に重なり、二本の帯で結びます。巻物の両端から短い軸が出ます。外の輪の上と下に玉を四つずつ置きます。1891年の紋帳の35コマの図から寸法を取りました。
- **銀杏崩し祇園守（四筋） (`yosuji-icho-kuzushi-gion-mamori`).** Two strips cross over a ring, the one rising to the right on top. Each has a rounded upper end. Four ginkgo leaves surround them. Four white curves run across the top leaf. The second from the top curls at the left end. The side leaves have curled edges and the lower one has a long narrow middle. Measured from frame 35 of the 1891 crest book. 輪の上で二本の帯が交差し、右上がりの帯が上に重なります。帯の上の端は丸く、まわりに銀杏の葉が四枚あります。上の葉には白い弧が四本走り、上から二本目は左端で巻きます。左右の葉の縁は巻き、下の葉の中央は細長く伸びます。1891年の紋帳の35コマの図から寸法を取りました。
- **糸輪に六つ積み石 (`itowa-ni-mutsu-tsumi-ishi`).** Six rectangular stones stand in three courses inside a thread ring. Three lie along the bottom, two cover the joints below and one sits on top. Measured from frame 8 of the 1891 crest book. 糸輪の中に長方形の石六つを三段に積みます。下に三つ並べ、その継ぎ目の上に二つ置き、いちばん上に一つ置きます。1891年の紋帳の8コマの図から寸法を取りました。
- **十三石 (`jusan-ishi`).** Thirteen square stones form a stepped cross. The five rows contain one, three, five, three and one stone. Fine white seams separate neighbouring squares. Measured from frame 8 of the 1891 crest book. 正方形の石十三個を階段状の十字に並べます。上から一個、三個、五個、三個、一個の五段です。となり合う石の間に細い白い目地を残します。1891年の紋帳の8コマの図から寸法を取りました。
- **丸に枡 (`maru-ni-masu`).** A measuring box stands upright inside a circle. A broad square rim surrounds a single square opening. Measured from frame 34 of the 1891 crest book. 輪の中に枡をまっすぐ置きます。太い四角の縁で、正方形の穴を一つ囲みます。1891年の紋帳の34コマの図から寸法を取りました。
- **月形分銅 (`tsukigata-fundo`).** A round scale weight with a white crescent on either side. Measured from frame 35 of the 1891 crest book. 丸い分銅の左右を三日月形に白く抜いた紋です。1891年の紋帳の35コマの図から寸法を取りました。
- **石持ち三つ分銅（両欠け） (`kokumochi-mitsu-fundo-ryokake`).** Three white scale weights, each with two round notches, on a black disc. Measured from frame 35 of the 1891 crest book. 黒い円に、左右を丸く欠き取った白い分銅を三つ置いた紋です。1891年の紋帳の35コマの図から寸法を取りました。
- **剣蛇の目（剣下がり） (`ken-janome-ken-sagari`).** Three rings and three swords around a disc, with a sword pointing straight down. Measured from frame 41 of the 1891 crest book. 小さな丸のまわりに輪と剣を三つずつ並べ、一本の剣をまっすぐ下に向けた紋です。1891年の紋帳の41コマの図から寸法を取りました。
- **十文字鎌 (`jumonjigama`).** Four sickles form a disc with a straight cross and four triangular openings. Measured from frame 22 of the 1891 crest book. 四本の鎌を円くつなぎ、まっすぐな十字の間を四か所、三角形に白く抜いた紋です。1891年の紋帳の22コマの図から寸法を取りました。
- **二つ追い掛け雲 (`futatsu-oikake-gumo`).** Two clouds of unequal size curl around an open middle. Measured from frame 32 of the 1891 crest book. 大きさの違う二つの雲が、中央の空きのまわりを巻く紋です。1891年の紋帳の32コマの図から寸法を取りました。
- **七つ割り源氏車 (`nanatsu-wari-genji-guruma`).** Seven widening spokes and seven curved blocks inside a rim divided into seven parts. Measured from frame 32 of the 1891 crest book. 七本の広がる輻と七つの輪木を、七つに分かれた外輪で囲んだ紋です。1891年の紋帳の32コマの図から寸法を取りました。
- **松田波 (`matsuda-nami`).** Three leftward curling waves above three level bands of water in a medium ring. Measured from frame 28 of the 1891 crest book. 中輪の中に左へ巻く波を三つ立て、その下に水の帯を水平に三本並べた紋です。1891年の紋帳の28コマの図から寸法を取りました。
- **角雨竜 (`kaku-amaryo`).** A rain dragon coiled into a rounded square with a striped mane in the upper left corner. Measured from frame 15 of the 1891 crest book. 雨竜が角の丸い四角形に巻き、左上の角に筋のあるたてがみを広げた紋です。1891年の紋帳の15コマの図から寸法を取りました。
- **丸に三つ輪鼓 (`maru-ni-mitsu-ryugo`).** Three crossed spools form a six-pointed star in a ring. Measured from frame 14 of the 1891 crest book. 輪の中で輪鼓を三つ交差させ、六つの先のある星形にした紋です。1891年の紋帳の14コマの図から寸法を取りました。
- **石持ち鱗 (`kokumochi-uroko`).** Three white triangular scales on a black disc, one above two. Measured from frame 30 of the 1891 crest book. 黒い円の中に白い三角形の鱗を上に一つ、下に二つ置いた紋です。1891年の紋帳の30コマの図から寸法を取りました。
- **表一文銭 (`omote-ichi-mon-sen`).** A round coin with a double square frame and the four characters 寛永通寶. Measured from frame 44 of the 1891 crest book. 四角い穴を二重の枠で囲み、「寛永通寶」の四文字を入れた銭の表を描いた紋です。1891年の紋帳の44コマの図から寸法を取りました。
- **裏一文銭 (`ura-ichi-mon-sen`).** One coin with a broad rim and two square outlines round the hole. Measured from frame 44 of the 1891 crest book. 太い縁のある銭を一枚描き、穴のまわりに四角い枠を二重に置いた紋です。1891年の紋帳の44コマの図から寸法を取りました。
- **いあわ (`ine-ho`).** Three ears of grain on a bent stalk with six long leaves. Measured from frame 5 of the 1891 crest book. 曲がった茎に穂が三本つき、細長い葉が六枚広がる紋です。1891年の紋帳の5コマの図から寸法を取りました。
- **三蓋笠 (`sangai-gasa`).** Three hats stacked one above another, with crossed cords below. Measured from frame 18 of the 1891 crest book. 笠を三つ重ね、下で紐を交差させた紋です。1891年の紋帳の18コマの図から寸法を取りました。
- **蘭菱 (`ran-bishi`).** Two sprays of orchid leaves facing each other in a lozenge. Measured from frame 29 of the 1891 crest book. 菱の中で蘭の葉の房を二つ向かい合わせた紋です。1891年の紋帳の29コマの図から寸法を取りました。
- **杉の丸 (`sugi-no-maru`).** A cedar with seven pointed tiers and a flaring trunk fills a circle. Measured from frame 44 of the 1891 crest book. 先のとがった七段の枝と広がる幹のある杉を円いっぱいに描いた紋です。1891年の紋帳の44コマの図から寸法を取りました。
- **三つ並び鼓胴 (`mitsu-narabi-kodo`).** Three drum bodies with flared ends standing side by side. Measured from frame 26 of the 1891 crest book. 両端の広がった鼓の胴を三つ並べて立てた紋です。1891年の紋帳の26コマの図から寸法を取りました。
- **一つ帆の丸 (`hitotsu-ho-no-maru`).** One sail curled round a long horizontal yard. Measured from frame 11 of the 1891 crest book. 横に長い帆桁のまわりに一枚の帆を巻いた紋です。1891年の紋帳の11コマの図から寸法を取りました。
- **三つ帆の丸 (`mitsu-ho-no-maru`).** Three sails with their yards meeting at the centre. Measured from frame 11 of the 1891 crest book. 三枚の帆の帆桁を中心で合わせた紋です。1891年の紋帳の11コマの図から寸法を取りました。
- **霞に帆 (`kasumi-ni-ho`).** A sail with a round mark above thirteen lines of mist. Measured from frame 11 of the 1891 crest book. 丸い印のある帆を十三本の霞の筋の上に立てた紋です。1891年の紋帳の11コマの図から寸法を取りました。
- **浮線帆 (`fusen-ho`).** A sail with a pointed arch above it and curved bands to either side. Measured from frame 11 of the 1891 crest book. 帆の上に先のとがった弧を置き、左右に曲がった帯を添えた紋です。1891年の紋帳の11コマの図から寸法を取りました。
- **二つ入れ違い亀 (`futatsu-irechigai-game`).** Two long-tailed turtles passing each other in a circle. Measured from frame 23 of the 1891 crest book. 蓑毛の長い亀が二匹、円の中ですれ違う紋です。1891年の紋帳の23コマの図から寸法を取りました。
- **登り亀の丸（中央の甲板五枚） (`nobori-kame-no-maru-nihon-zuno`).** A climbing turtle with two horns, open jaws and five plates down the middle of its shell. Measured from frame 23 of the 1891 crest book. 角を二本持ち、口を開けた亀が登る紋です。甲の中央に甲板が五枚並びます。1891年の紋帳の23コマの図から寸法を取りました。
- **据え琴柱 (`sue-kotoji`).** A broad koto bridge with three curved tips and two openings. Measured from frame 36 of the 1891 crest book. 曲がった先を三つ持ち、二つのすき間がある幅広い琴柱の紋です。1891年の紋帳の36コマの図から寸法を取りました。
- **石持ち州浜 (`kokumochi-suhama`).** A white sandbar tray of three round lobes on a black disc. Measured from frame 45 of the 1891 crest book. 黒い円の中に三つの丸いふくらみのある州浜を白く抜いた紋です。1891年の紋帳の45コマの図から寸法を取りました。
- **三つ割り鉄線 (`mitsuwari-tessen`).** Three pointed petals and nine curls in a disc. Measured from frame 36 of the 1891 crest book. 丸い形に先のとがった花びら三枚と九つの巻き目を入れた紋です。1891年の紋帳の36コマの図から寸法を取りました。
- **五葉鉄線（中花） (`goyo-tessen-nakabana`).** Five pointed petals surround a smaller flower with six points. Measured from frame 36 of the 1891 crest book. 先のとがった五枚の花びらで、六つの先を持つ小さな花を囲んだ紋です。1891年の紋帳の36コマの図から寸法を取りました。
- **一つ槌 (`hitotsu-tsuchi`).** One mallet head with three rings on its left end. Measured from frame 27 of the 1891 crest book. 左の木口に年輪を三つ入れた槌の頭を一つ描いた紋です。1891年の紋帳の27コマの図から寸法を取りました。
- **蕨木瓜 (`warabi-mokko`).** Four pairs of bracken curls form a quince flower. Measured from frame 16 of the 1891 crest book. 巻いた蕨の先を二つずつ四組にして木瓜の花を作った紋です。1891年の紋帳の16コマの図から寸法を取りました。
- **鷹の羽団扇（三筋） (`takanoha-uchiwa-misuji`).** A hawk-feather fan with groups of three sloping bars. Measured from frame 30 of the 1891 crest book. 斜めの筋を三本ずつ並べた鷹の羽の団扇です。1891年の紋帳の30コマの図から寸法を取りました。
- **菊団扇 (`kiku-uchiwa`).** Eleven rounded chrysanthemum petals on a short handle. Measured from frame 30 of the 1891 crest book. 短い柄に丸い菊の花びらを十一枚広げた紋です。1891年の紋帳の30コマの図から寸法を取りました。
- **束ね竜胆 (`tabane-rindo`).** Three gentians above a bundle of stalks with a flat bottom. Measured from frame 14 of the 1891 crest book. 下端をそろえて束ねた茎の上に竜胆の花を三輪置いた紋です。1891年の紋帳の14コマの図から寸法を取りました。
- **竜胆車 (`rindo-guruma`).** Five gentian flowers and five pointed leaves around a disc. Measured from frame 14 of the 1891 crest book. 丸い芯を囲んで竜胆の花と葉を五つずつ並べた紋です。1891年の紋帳の14コマの図から寸法を取りました。
- **稲妻 (`hira-inazuma`).** A square spiral resting on its side. Measured from frame 7 of the 1891 crest book. 一辺を下にして角ばった渦を描いた紋です。1891年の紋帳の7コマの図から寸法を取りました。
- **剣変り片喰 (`ken-kawari-katabami`).** Three fan-shaped blades alternating with three leaves inside a fine circle. Measured from frame 18 of the 1891 crest book. 細い円の中に扇形の剣と葉を三つずつ交互に並べた紋です。1891年の紋帳の18コマの図から寸法を取りました。
- **六角組み違い片喰 (`rokkaku-kumichigai-katabami`).** Three interlocking leaves in a hexagon. Measured from frame 18 of the 1891 crest book. 三枚の葉を組み違いに六角形に収めた紋です。1891年の紋帳の18コマの図から寸法を取りました。
- **太陰片喰 (`futokage-katabami`).** A small white sorrel inside a broad six-lobed outline. Measured from frame 17 of the 1891 crest book. 六つの丸いふくらみを持つ太い縁の中に小さな片喰を置いた紋です。1891年の紋帳の17コマの図から寸法を取りました。
- **重ね剣片喰 (`kasane-ken-katabami`).** A broad outline around three leaves and three swords. Measured from frame 17 of the 1891 crest book. 三枚の葉と三本の剣を太い縁で囲んだ紋です。1891年の紋帳の17コマの図から寸法を取りました。
- **剣蔓片喰 (`ken-tsuru-katabami`).** Three curled leaves alternating with broad swords. Measured from frame 17 of the 1891 crest book. 巻いた葉と幅広い剣を三つずつ交互に置いた紋です。1891年の紋帳の17コマの図から寸法を取りました。
- **三つ剣片喰 (`mitsu-ken-katabami`).** Three inward-facing leaves alternating with three swords. Measured from frame 17 of the 1891 crest book. 内向きの葉と剣を三つずつ交互に置いた紋です。1891年の紋帳の17コマの図から寸法を取りました。
- **四つ片喰 (`yotsu-katabami`).** Four heart-shaped leaves with narrow openings between them. Measured from frame 17 of the 1891 crest book. 四枚のハート形の葉の間を細く抜いた紋です。1891年の紋帳の17コマの図から寸法を取りました。
- **中陰片喰 (`chukage-katabami`).** Three white leaves within a broad scalloped border. Measured from frame 17 of the 1891 crest book. 太い波形の縁の中に白い葉を三枚置いた紋です。1891年の紋帳の17コマの図から寸法を取りました。
- **猪の目片喰 (`inome-katabami`).** Three leaves in a ring, each with a rounded white drop. Measured from frame 17 of the 1891 crest book. 輪の中に三枚の葉を並べ、各葉に先の丸い白いしずくを入れた紋。1891年の紋帳の17コマの図から寸法を取りました。
- **六つ鷹の羽 (`mutsu-takanoha`).** Six rounded hawk feathers spread out from a dotted centre. Measured from frame 25 of the 1891 crest book. 白い点のある丸い中心から、先の丸い鷹の羽を六枚広げた紋です。1891年の紋帳の25コマの図から寸法を取りました。
- **丸に五つ鷹の羽 (`maru-ni-itsutsu-takanoha`).** Five short hawk feathers fan out from a dotted centre inside a ring. Measured from frame 25 of the 1891 crest book. 白い点のある丸い中心から鷹の羽を五枚広げ、輪で囲んだ紋です。1891年の紋帳の25コマの図から寸法を取りました。
- **雁金菱 (`karigane-bishi`).** Two wild geese look in opposite directions, their wings forming a lozenge. Measured from frame 21 of the 1891 crest book. 反対を向いた二羽の雁金の翼で菱形を作る紋です。1891年の紋帳の21コマの図から寸法を取りました。
- **剣尻雁金 (`kenjiri-karigane`).** A wild goose spreads its wings over a short tail shaped like a sword tip. Measured from frame 21 of the 1891 crest book. 翼を広げた雁金の尾を剣先の形にした紋です。1891年の紋帳の21コマの図から寸法を取りました。
- **三つ雁金 (`mitsu-karigane`).** Three wild geese form a rounded triangle with their heads outside and their wings overlapping in the middle. Measured from frame 21 of the 1891 crest book. 三羽の雁金が頭を外側に出し、中央で翼を重ねて丸みのある三角形を作る紋です。1891年の紋帳の21コマの図から寸法を取りました。
- **中陰鬼蔦 (`chukage-oni-tsuta`).** Five toothed openings surround the round joint of a jagged ivy leaf. Measured from frame 27 of the 1891 crest book. ぎざぎざのある蔦の葉に、丸い節を囲む五つの白抜きを入れた紋です。1891年の紋帳の27コマの図から寸法を取りました。
- **錫杖蔦 (`shakujo-tsuta`).** A scalloped ivy leaf has a long central opening flanked by two curved slots. Measured from frame 27 of the 1891 crest book. 丸い刻みのある蔦の葉に、長い中央の白抜きと左右の曲がった白抜きを入れた紋です。1891年の紋帳の27コマの図から寸法を取りました。
- **入り違い割り蔦 (`irichigai-wari-tsuta`).** Two split ivy leaves meet inside a circle, their joints cut off at opposite edges. Measured from frame 27 of the 1891 crest book. 割り蔦を二枚、丸い形に収め、左右の節を外周で切った紋です。1891年の紋帳の27コマの図から寸法を取りました。
- **二つ組み合わせ蔦 (`futatsu-kumiawase-tsuta`).** Two ivy leaves face each other across a scalloped upright strip. Measured from frame 27 of the 1891 crest book. 丸い刻みのある縦の帯を挟んで、二枚の蔦の葉を向かい合わせた紋です。1891年の紋帳の27コマの図から寸法を取りました。
- **雪輪蔦 (`yukiwa-tsuta`).** Five white drops meet the notches in a scalloped ivy leaf. Measured from frame 27 of the 1891 crest book. 蔦の葉の丸い刻みに白いしずくを五つ添えた紋です。1891年の紋帳の27コマの図から寸法を取りました。
- **三つ割り蔦 (`mitsuwari-tsuta`).** Three veined ivy leaves fill a circle around a three-armed white opening. Measured from frame 27 of the 1891 crest book. 葉脈のある蔦を三枚、丸い形に収め、中心に三方へ伸びる白いすき間を残した紋です。1891年の紋帳の27コマの図から寸法を取りました。
- **二つ藤崩し (`futatsu-fuji-kuzushi`).** Three wisteria flowers point inwards. Each has a round cap on the rim, two leaves along the edge and a short white slit down the middle. Measured from frame 35 of the 1891 crest book. 藤の花を三つ、中心に向けて並べます。それぞれの丸い付け根を円の縁に置き、左右に葉を一枚ずつ添え、花の中央に短い白い筋を入れます。1891年の紋帳の35コマの図から寸法を取りました。
- **葉付き三つ藤 (`hatsuki-mitsu-fuji`).** Three broad wisteria flowers alternate with three leaves around a small disc. Each flower has three rounded lobes and a short white slit. A white dot marks the centre. Measured from frame 35 of the 1891 crest book. 小さな丸を囲んで、幅広い藤の花と葉を三つずつ交互に並べます。花の先は丸い山が三つあり、根元に短い白い筋を入れます。中心には白い点を一つ置きます。1891年の紋帳の35コマの図から寸法を取りました。
- **大関沢瀉 (`ozeki-omodaka`).** A standing arrowhead with a spray of five flowers on each side and three stems below. A band of sixteen sharp peaks surrounds it. Measured from frame 15 of the 1891 crest book. 沢瀉を一株立て、左右に花を五つずつ、下に茎を三本置きます。とがった山が十六ある帯で囲みます。1891年の紋帳の15コマの図から寸法を取りました。
- **丸に向かい沢瀉 (`maru-ni-mukai-omodaka`).** Two arrowhead leaves face each other in a circle. Each has a white round joint, a vein running from top to bottom, a second vein pointing inwards and a short curved stalk. Measured from frame 15 of the 1891 crest book. 輪の中で沢瀉の葉を二枚向かい合わせます。それぞれに白い丸を置き、上下に通る葉脈と内側へ伸びる葉脈を一本ずつ入れ、下に短い曲がった茎を添えます。1891年の紋帳の15コマの図から寸法を取りました。
- **三つ立ち沢瀉（三枚葉） (`mitsu-tachi-omodaka-sanmai`).** One arrowhead leaf stands in front of two lower ones. Each has three points and three white veins meeting at a round joint. A straight stem runs down the middle and a short curved stalk hangs from each side leaf. Measured from frame 15 of the 1891 crest book. 沢瀉の葉を一枚立て、その後ろに二枚の葉を低く置きます。どの葉も先が三つに分かれ、三本の白い葉脈が丸い中心で合わさります。真ん中にまっすぐな茎を通し、左右の葉に短い曲がった茎を添えます。1891年の紋帳の15コマの図から寸法を取りました。
- **三つ寄せ沢瀉 (`mitsu-yose-omodaka`).** Three broad arrowhead leaves come together at the centre. Each has three white veins and a round joint. Two curved stalks show behind each leaf. A small flower with a bent stalk sits between each pair of leaves. Measured from frame 15 of the 1891 crest book. 幅広い沢瀉の葉を三枚、中心に寄せます。葉には白い葉脈を三本と丸い節を一つずつ入れます。葉の後ろに曲がった茎が二本ずつのぞきます。葉と葉の間に、茎の先が曲がった小さな花を一つずつ置きます。1891年の紋帳の15コマの図から寸法を取りました。
- **裏桜 (`ura-zakura`).** A cherry blossom seen from behind. Five petals with notched tips surround a five-pointed calyx. A short stalk bends down to the right. Measured from frame 38 of the 1891 crest book. 桜の花を裏から見た形です。先に切れ込みのある花びら五枚が、五つの先を持つがくを囲みます。短い茎が右下へ曲がります。1891年の紋帳の38コマの図から寸法を取りました。
- **亀井笹（竹の幹） (`kamei-zasa-take`).** Two sparrows face each other on short branches of a thick bamboo cane. A white line runs along each branch. Each sparrow has a folded wing and a striped tail. A white shoot with five pairs of leaves runs down the front of the cane. Five leaves hang above it. Five spread from each side of the ring, with the lowest partly hidden behind the bird’s head and shoulder. Measured from frame 39 of the 1891 crest book. 太い竹の幹から出た短い枝に雀が一羽ずつ止まり、向かい合います。枝にはそれぞれ白い筋が一本通っています。どちらの雀も翼をたたみ、尾に筋があります。幹の正面に五対の葉を持つ白い小枝を入れます。上から葉を五枚垂らし、輪の左右から五枚ずつ広げます。いちばん下の葉は雀の頭と肩の後ろに一部隠れます。1891年の紋帳の39コマの図から寸法を取りました。
- **五つ橘 (`itsutsu-tachibana`).** Five tachibana fruits stand on short stems around a round centre. Three pointed leaves show behind each fruit and one long leaf fills each space between fruits. Measured from frame 24 of the 1891 crest book. 丸い中心から短い茎を五本伸ばし、橘の実を一つずつ置きます。実の後ろから先のとがった葉が三枚ずつのぞき、実と実の間に長い葉を一枚ずつ入れます。1891年の紋帳の24コマの図から寸法を取りました。
- **三つ葉橘 (`mitsuba-tachibana`).** A tall pointed leaf stands between two round lobes, each with a curved white line. Two more leaves spread out from a short stem below. Measured from frame 25 of the 1891 crest book. 先のとがった長い葉を丸い二つのふくらみの間に立て、それぞれのふくらみに白い弧を一本入れます。下の短い茎から葉を二枚広げます。1891年の紋帳の25コマの図から寸法を取りました。
- **太輪に陰矢筈 (`futowa-ni-kage-yahazu`).** One upright arrow nock in a thick ring. A smaller opening follows the notch at the top and the point at the foot. Measured from frame 33 of the 1891 crest book. 太い輪の中に矢筈を一つ立てます。上の切れ込みと下のとがった先に沿って、内側を一回り小さく白く抜きます。1891年の紋帳の33コマの図から寸法を取りました。
- **二つ矢筈 (`futatsu-yahazu`).** Two upright arrow nocks stand side by side. Their inner prongs almost meet at the top. The sides draw closer together above the point of each nock. Measured from frame 33 of the 1891 crest book. 矢筈を二つ立てて横に並べます。内側の二つの先が上でほとんど合わさります。どちらも下のとがった先に向けて幅が狭くなります。1891年の紋帳の33コマの図から寸法を取りました。
- **矢車 (`yaguruma`).** Seven arrows turn around a small round hub. Each shaft has a feather on each side, crossed by two sets of three white lines. Near the hub, the left feather of each arrow overlaps the right feather of the preceding arrow clockwise. Measured from frame 33 of the 1891 crest book. 小さな丸い中心から矢を七本、車輪のように広げます。軸の左右に羽根を一枚ずつ置き、それぞれに白い筋を三本ずつ二か所に入れます。中心の近くでは、時計回りに見て、どの矢も左の羽根が一つ前の矢の右の羽根に重なります。1891年の紋帳の33コマの図から寸法を取りました。
- **二つ角違い (`futatsu-kaku-chigai`).** A low rectangle and a lozenge interlace at four crossings. Measured from frame 18 of the 1891 crest book. 横長の四角い枠と菱形の枠を四か所で組み合わせた紋です。1891年の紋帳の18コマの図から寸法を取りました。
- **隅立て撫で角 (`sumitate-nade-kaku`).** A square frame on its corner with four rounded corners. Measured from frame 22 of the 1891 crest book. 角を上に向けた正方形の枠の四隅を丸くした紋です。1891年の紋帳の22コマの図から寸法を取りました。
- **太夫角 (`tayu-kaku`).** An oblong frame with two short curves at each corner of its opening. Measured from frame 22 of the 1891 crest book. 横長の枠の内側の四隅を二本ずつの短い弧で作った紋です。1891年の紋帳の22コマの図から寸法を取りました。
- **角立て角 (`kakudate-kaku`).** One solid square standing on a corner. Measured from frame 22 of the 1891 crest book. 角を上に向けた正方形を一つ黒く塗った紋です。1891年の紋帳の22コマの図から寸法を取りました。
- **これ角 (`kore-kaku`).** A rectangular frame three parts wide and two high. Measured from frame 22 of the 1891 crest book. 横と縦の長さが三対二の四角い枠の紋です。1891年の紋帳の22コマの図から寸法を取りました。
- **子持ち隅切り角 (`komochi-sumikiri-kaku`).** Two eight-sided frames, the inner one much narrower than the outer one. Measured from frame 45 of the 1891 crest book. 八角形の枠を二重にし、内側の枠を細くした紋です。1891年の紋帳の45コマの図から寸法を取りました。
- **弦巴 (`tsuru-tomoe`).** Three tomoe inside a ring with two curved openings divided at top and bottom. Measured from frame 12 of the 1891 crest book. 上下のつなぎで左右に二つの弧の形の穴を空けた輪に、巴を三つ入れた紋です。1891年の紋帳の12コマの図から寸法を取りました。
- **重ね三つ巴 (`kasane-mitsu-domoe`).** Three broad tomoe fill a disc, with three bent lines meeting in the middle. Measured from frame 12 of the 1891 crest book. 三つの太い巴で円を埋め、折れ曲がった白線三本を中心で合わせた紋です。1891年の紋帳の12コマの図から寸法を取りました。
- **太田桔梗 (`ota-kikyo`).** Five separate pointed petals with short white stamens inside a ring. Measured from frame 40 of the 1891 crest book. 輪の中に先のとがった花びらを五枚離して置き、それぞれに短い白いしべを入れた紋です。1891年の紋帳の40コマの図から寸法を取りました。
- **割り立ち葵 (`wari-tachi-aoi`).** Two halves of a standing hollyhock leaf flank a long bud. The rolled ends meet the stalk above a four-petalled flower with a round opening. Two curls rise below it. Measured from frame 38 of the 1891 crest book. 立てた葵の葉を左右に分け、間に細長いつぼみを置きます。葉の巻いた端は、中心に丸い穴のある四弁の花の上で茎につながります。花の下から巻きひげを二本伸ばします。1891年の紋帳の38コマの図から寸法を取りました。
- **剣瓜（外枠なし） (`ken-uri-nuki`).** Five swords with curved sides divide five petals and five curled bands. Measured from frame 32 of the 1891 crest book. 曲線で描いた剣五本の間に、花びらと両端の巻いた帯を五つずつ置いた紋です。1891年の紋帳の32コマの図から寸法を取りました。
- **窠菱 (`ka-bishi`).** Two facing halves of a melon-frame flower fill a lozenge. On each side the white opening narrows to a line at the point. Measured from frame 32 of the 1891 crest book. 窠の半分を二つ向かい合わせ、菱形に収めた紋です。左右の白いすき間は細い線になり、菱形の先まで伸びます。1891年の紋帳の32コマの図から寸法を取りました。
- **柏菱 (`kashiwa-bishi`).** Two folded oak leaves form a lozenge with an open middle. Each leaf points towards the other leaf’s short stalk. The turned edge crosses the veins on the back of the leaf. Measured from frame 18 of the 1891 crest book. 柏の葉を二枚折り返し、中央の空いた菱形に並べます。葉先はそれぞれ相手の短い柄に向きます。折り返した縁が葉の裏の葉脈を横切ります。1891年の紋帳の18コマの図から寸法を取りました。
- **五徳柏 (`gotoku-gashiwa`).** Three broad oak leaves meet at a round centre. A band curves behind the leaves. Between each pair it carries one thick curl, making three feet like those of a trivet. Measured from frame 19 of the 1891 crest book. 幅広い柏の葉を三枚、中央の丸い形に寄せます。葉の後ろに弧を描く帯を通し、葉と葉の間に太い巻きを一つずつ出して、五徳のような三本の足を作ります。1891年の紋帳の19コマの図から寸法を取りました。
- **丸に剣三つ柏 (`maru-ni-ken-mitsu-gashiwa`).** Three oak leaves meet at a small disc inside a medium ring. A sword between each pair opens out to two shoulders and a point at the rim. Measured from frame 19 of the 1891 crest book. 中輪の中で、三枚の柏の葉を小さな円に寄せます。葉と葉の間に剣を一本ずつ置き、両肩を広げて先を輪のほうへ向けます。1891年の紋帳の19コマの図から寸法を取りました。
- **三つ割り蔓柏 (`mitsuwari-tsuru-gashiwa`).** Three round bases on the rim carry an oak leaf on either side and a vine reaching inward. Each vine forks into two curls. The six leaves follow the circle, with four curved white veins apiece. Measured from frame 19 of the 1891 crest book. 円の縁に丸い根元を三つ置き、それぞれの左右に柏の葉を一枚ずつ、内側に蔓を一本伸ばします。蔓の先は二つに分かれて巻きます。六枚の葉は円に沿い、それぞれに弧を描く白い葉脈が四本あります。1891年の紋帳の19コマの図から寸法を取りました。
- **一つ蔓柏 (`hitotsu-tsuru-gashiwa`).** A single folded oak leaf hangs inside its own vine. The vine runs round the leaf from the foot and ends in two rounded curls at the top. The point of the leaf turns down to the left across the veined back. Measured from frame 19 of the 1891 crest book. 折り返した柏の葉を一枚、自分の蔓の中に下げます。蔓は根元から葉のまわりをめぐり、上で二つの丸い巻きになります。葉先は葉脈のある裏に重なって左下に向きます。1891年の紋帳の19コマの図から寸法を取りました。
- **折れ柏 (`ore-gashiwa`).** One oak leaf folds across itself. The pointed half lies in front at the left, and the back narrows to a short slanting stalk at the lower right. Measured from frame 19 of the 1891 crest book. 一枚の柏の葉を折り返します。先のとがった半分が左の手前に重なり、裏の部分は右下で細くなって、斜めに出た短い柄につながります。1891年の紋帳の19コマの図から寸法を取りました。
- **三枚柏（並び） (`sanmai-gashiwa-narabi`).** Three upright oak leaves stand in a row. Each has a short square-cut stalk and four pairs of white veins curving up from a straight midrib. Measured from frame 20 of the 1891 crest book. 柏の葉を三枚、横一列に立てます。どの葉にも短く四角い柄があり、まっすぐな主脈から白い葉脈が左右四組、上へ曲がって伸びます。1891年の紋帳の20コマの図から寸法を取りました。
- **右二つ丁子巴 (`migi-futatsu-choji-tomoe`).** Two right-turning commas fill the circle. Three rounded clove petals open from each head into the white channel between them. Each petal has a short white cut. Measured from frame 13 of the 1891 crest book. 右へ回る二つの巴で円を埋めます。巴の間の白いすき間に、それぞれの頭から丸い丁子の花びらを三枚開きます。花びらには短い白い筋が一本ずつあります。1891年の紋帳の13コマの図から寸法を取りました。
- **右一つ丁子巴 (`migi-hitotsu-choji-tomoe`).** One right-turning comma wraps around three rounded clove petals. Each petal has a short white cut. A white channel narrows to a point below them. Measured from frame 13 of the 1891 crest book. 右へ回る一つの巴が、丸い丁子の花びら三枚を巻きます。花びらには短い白い筋が一本ずつあり、白いすき間はその下で細くなって一点に集まります。1891年の紋帳の13コマの図から寸法を取りました。
- **三つ花形丁子 (`mitsu-hanagata-choji`).** Three broad, rounded cloves surround a small disc. Three scalloped petals open from each bud, each petal bearing a short white line. Measured from frame 13 of the 1891 crest book. 丸みのある幅広い丁子を三つ、小さな円のまわりに並べます。それぞれのつぼみから波形の縁の花びらを三枚開き、一枚ずつ短い白い筋を入れます。1891年の紋帳の13コマの図から寸法を取りました。
- **三つ割り丁子 (`mitsuwari-choji`).** Three cloves fill a circle. Each has a rounded bud pointing inward, a broad cap along the rim and two side petals with a short white line apiece. A small opening separates the buds. Measured from frame 13 of the 1891 crest book. 円の中に丁子を三つ並べます。丸いつぼみを内側に向け、円の縁に幅広い花びらを一枚、左右に短い白い筋のある花びらを一枚ずつ置きます。つぼみの間に小さな空きを残します。1891年の紋帳の13コマの図から寸法を取りました。
- **丸に折れ丁子 (`maru-ni-ore-choji`).** One clove lies across a medium ring. Three petals open to the left and below the bud. The stalk bends down on the right and narrows to a point. Measured from frame 13 of the 1891 crest book. 中輪の中に丁子を一つ横に置きます。つぼみの左と下に花びらを三枚開きます。柄は右で下に折れ、先に向かって細くとがります。1891年の紋帳の13コマの図から寸法を取りました。
- **糸輪に三階菱 (`itowa-ni-sangai-bishi`).** Three overlapping lozenges make one stepped shape inside a thread ring. Measured from frame 42 of the 1891 crest book. 糸輪の中で菱を三つ重ね、段のある一つの形にした紋です。1891年の紋帳の42コマの図から寸法を取りました。
- **二つ重ね菱 (`futatsu-kasane-bishi`).** Two equal lozenges overlap, the upper one in front. Measured from frame 42 of the 1891 crest book. 同じ大きさの菱を二つ重ね、上の菱を手前に置いた紋です。1891年の紋帳の42コマの図から寸法を取りました。
- **中陰菱 (`chukage-bishi`).** A broad lozenge surrounds a single white opening of the same shape. Measured from frame 42 of the 1891 crest book. 幅の広い菱の内側を同じ形に白く抜いた紋です。1891年の紋帳の42コマの図から寸法を取りました。
- **竹輪に二蓋松 (`takewa-ni-nikai-matsu`).** A pine with two crowns stands inside a ring of six bamboo lengths with curved joints. Measured from frame 34 of the 1891 crest book. 弧を描く六つの節で竹をつなぎ、輪の中に二段の松を立てた紋です。1891年の紋帳の34コマの図から寸法を取りました。
- **糸輪に松菱 (`itowa-ni-matsu-bishi`).** Two pines meet at their feet inside a thread ring, with two round holes along the seam. Measured from frame 34 of the 1891 crest book. 糸輪の中で松を二つ、根もとを合わせて置き、合わせ目に丸い穴を二つ空けた紋です。1891年の紋帳の34コマの図から寸法を取りました。
- **違い扇菱 (`chigai-ogi-bishi`).** Two open fans with straight paper edges face opposite ways to make a lozenge. Measured from frame 37 of the 1891 crest book. 紙の縁がまっすぐな扇を二本、逆向きに置いて菱形にした紋です。1891年の紋帳の37コマの図から寸法を取りました。
- **二本扇 (`nihon-ogi`).** Two closed fans stand side by side, each with a round hole near the end of its handle. Measured from frame 37 of the 1891 crest book. 畳んだ扇を二本並べ、柄の先の近くに丸い穴を一つずつ空けた紋です。1891年の紋帳の37コマの図から寸法を取りました。
- **打板桐 (`choban-giri`).** A pointed crown with three openings stands above two inward curls and a scalloped foot. Measured from frame 12 of the 1891 crest book. 穴を三つ空けた頂の下に内へ巻く形を二つ置き、下の縁に丸い段をつけた紋です。1891年の紋帳の12コマの図から寸法を取りました。

### Changed

- **鬼 (oni) is "demon" in every English name.** Eight crests change their English name only: demon ivy (`oni-tsuta`), the demon flower lozenges (`oni-hanabishi`, `maru-ni-oni-hanabishi`) and the demon paulownias (`goshichi-oni-kiri`, `gosan-oni-kiri`, `maru-ni-gosan-oni-kiri`, `chukage-oni-kiri`, `mitsu-oni-kiri`). The old words, ogre, rough and serrated, still find them. No id and no drawing changes. 英語名の「鬼」を、すべて「demon」にそろえました。変わるのは八つの紋の英語名だけです。前の英語でも検索できます。idと紋の形は変わりません。
- **Two parts of a crest can share one guide line.** A guide may name a second motif in `sharedWith`. That motif keeps the line when it is shown alone. The melon-frame flower lozenge (`ka-bishi`) is the first to use it. 補助線に `sharedWith` でもう一つの部品を書けます。その部品だけを見せるときも、共有する線が残ります。最初に使ったのは窠菱（`ka-bishi`）です。
- **The Build page names the plain crest first.** Among crests with the same parts, a plain one or its form in a ring comes before the others. 「組み立てる」のページは、同じ部品の紋のうち、基本の紋やそれを輪に入れた紋を先に出します。

## [1.30.0] - 2026-12-24

### Added

- **四つ違い石 (`yotsu-chigai-ishi`).** Four squares on their corners, each lying over the next like a pinwheel. Measured from frame 8 of the 1891 crest book. 角を上下左右に向けた正方形を四つ、風車のように順に重ねた紋です。1891年の紋帳の8コマの図から寸法を取りました。
- **子持ち菱 (`komochi-bishi`).** A broad lozenge band, the parent, surrounds a thin lozenge line, its child. Measured from frame 42 of the 1891 crest book. 太い菱形の枠を親、その内側の細い菱形の線を子に見立てた紋です。1891年の紋帳の42コマの図から寸法を取りました。
- **寄せ角 (`yose-kaku`).** Two equal rectangles cross on the slant, every edge shown by a white line. Measured from frame 23 of the 1891 crest book. 同じ大きさの長方形を二つ斜めに交差させ、重なる辺もすべて白い線で見せた紋です。1891年の紋帳の23コマの図から寸法を取りました。
- **石持ち井 (`kokumochi-i`).** A black disc with eight round bites in its rim, which leave the eight ends of the character 井. Measured from frame 7 of the 1891 crest book. 黒い円の縁を八か所丸く切り取り、「井」の字の八つの端を残した紋です。1891年の紋帳の7コマの図から寸法を取りました。
- **糸輪に割り四つ目 (`itowa-ni-wari-yotsume`).** A white X cuts a disc into four quarters in a thread ring, each with half a square eye at the rim. Measured from frame 24 of the 1891 crest book. 糸輪の中の円を白いXの形の線で四つに割り、それぞれの縁に四角い目を半分入れた紋です。1891年の紋帳の24コマの図から寸法を取りました。
- **中津木瓜 (`nakatsu-mokko`).** The quince blossom with straight-edged lobes set in a wide cross. Measured from frame 44 of the 1891 crest book. 木瓜の四つの裂片を直線の四角にして、横長の十字に置いた紋です。1891年の紋帳の44コマの図から寸法を取りました。
- **三つ文銭 (`mitsu-bunsen`).** Three coins, one above two, each with a square hole and the brush character 文 above it. Measured from frame 44 of the 1891 crest book. 四角い穴の上に筆で書いた「文」の字を入れた銭を、上に一枚、下に二枚並べた紋です。1891年の紋帳の44コマの図から寸法を取りました。
- **三つ巴字 (`mitsu-tomoe-ji`).** The character 巴 in square strokes on each of the three faces of a cube. Measured from frame 12 of the 1891 crest book. 立方体の三つの面に、角ばった「巴」の字を一つずつ入れた紋です。1891年の紋帳の12コマの図から寸法を取りました。
- **丸に井の字 (`maru-ni-i-no-kanji`).** The brush character 井, a well, in a medium ring. Measured from frame 7 of the 1891 crest book. 中輪の中に、筆で書いた「井」の字を入れた紋です。1891年の紋帳の7コマの図から寸法を取りました。
- **中輪に二つ鈴 (`chuwa-ni-futatsu-suzu`).** Two round bells in a medium ring, the right one lying over the left. Measured from frame 45 of the 1891 crest book. 中輪の中に丸い鈴を二つ、右の鈴を手前に重ねた紋です。1891年の紋帳の45コマの図から寸法を取りました。
- **割り角 (`wari-tsuno`).** Two antlers face each other on a split round knob and make one circle. Measured from frame 28 of the 1891 crest book. 割れた丸いこぶの上で二本の角を向かい合わせ、一つの円にした紋です。1891年の紋帳の28コマの図から寸法を取りました。
- **三つ盛り角 (`mitsumori-tsuno`).** Three antlers bent into loops stand round a black disc, with nine short lines fanned across each bend. Measured from frame 28 of the 1891 crest book. 輪のように曲げた角を三本、黒い円のまわりに置き、曲がったところに短い線を九本ずつ入れた紋です。1891年の紋帳の28コマの図から寸法を取りました。
- **麻の花 (`asa-no-hana`).** Six broad petals of three round lobes spread round a small disc. Measured from frame 37 of the 1891 crest book. 先が三つの丸い山になった幅の広い花びらを、小さな丸のまわりに六枚並べた紋です。1891年の紋帳の37コマの図から寸法を取りました。
- **蔦花 (`tsuta-bana`).** Five flowers of three round lobes stand round a disc, a round stamen in each. Measured from frame 27 of the 1891 crest book. 三つの丸い山を持つ花を丸のまわりに五つ並べ、それぞれに丸いしべを一つ入れた紋です。1891年の紋帳の27コマの図から寸法を取りました。
- **細輪に蓮華葉 (`hosowa-ni-renge-ha`).** One lotus leaf, folded across the middle, in a thin ring. Measured from frame 26 of the 1891 crest book. 真ん中で折れた蓮の葉を一枚、細い輪の中に入れた紋です。1891年の紋帳の26コマの図から寸法を取りました。
- **蛇の目鷹の羽 (`janome-takanoha`).** Three hawk feathers bend round to make one thick ring with a round hole. Measured from frame 25 of the 1891 crest book. 三枚の鷹の羽を曲げてつなぎ、丸い穴のあいた太い輪にした紋です。1891年の紋帳の25コマの図から寸法を取りました。
- **折れ鷹の羽 (`ore-takanoha`).** One hawk feather folded over near its middle, its tip half in front. Measured from frame 25 of the 1891 crest book. 一枚の鷹の羽を真ん中あたりで二つに折り、先の半分を手前に出した紋です。1891年の紋帳の25コマの図から寸法を取りました。
- **折れ葉柊 (`oreba-hiiragi`).** One holly leaf folded over near its middle, its spiny tip half in front. Measured from frame 43 of the 1891 crest book. 一枚の柊の葉を真ん中あたりで折り、とげのある先の半分を手前に出した紋です。1891年の紋帳の43コマの図から寸法を取りました。
- **変わり橘菱 (`kawari-tachibana-bishi`).** One tachibana fruit stands upright in a diamond made of its own leaves. Measured from frame 24 of the 1891 crest book. 葉で形づくった菱形の中に、橘の実を一つまっすぐ立てた紋です。1891年の紋帳の24コマの図から寸法を取りました。
- **向かい橘菱 (`mukai-tachibana-bishi`).** Two tachibana fruits meet tip to tip in a diamond made of their long leaves. Measured from frame 24 of the 1891 crest book. 長い葉で形づくった菱形の中で、二つの橘の実が先を向かい合わせた紋です。1891年の紋帳の24コマの図から寸法を取りました。
- **浮線橘 (`fusen-tachibana`).** One tachibana fruit with curling tendrils and long leaves that rise round it in a circle. Measured from frame 24 of the 1891 crest book. 橘の実一つのまわりに、巻いたつると長い葉を円く立ち上げた紋です。1891年の紋帳の24コマの図から寸法を取りました。
- **杏葉橘 (`gyoyo-tachibana`).** One tachibana fruit at the foot of a circle of large pointed leaves, with two small buds at the top. Measured from frame 25 of the 1891 crest book. 先のとがった大きな葉を重ねて円をつくり、下に橘の実を一つ、上に小さなつぼみを二つ置いた紋です。1891年の紋帳の25コマの図から寸法を取りました。
- **立ち橘 (`tachi-tachibana`).** A tachibana tree with a spreading foot, one fruit on top and one on each side. Measured from frame 25 of the 1891 crest book. 根もとの広がった橘の木に、上に一つ、左右に一つずつ実をつけた紋です。1891年の紋帳の25コマの図から寸法を取りました。
- **乱れ牡丹 (`midare-botan`).** A peony with uneven, frilled petals round one heart-shaped petal. Measured from frame 10 of the 1891 crest book. ハート形の花びら一枚のまわりに、大きさのそろわない波打つ花びらが開いた牡丹の紋です。1891年の紋帳の10コマの図から寸法を取りました。
- **二股大根 (`futamata-daikon`).** One radish whose root splits into two legs, its leaves curling round to close the circle. Measured from frame 25 of the 1891 crest book. 根が二股に分かれた大根を一本描き、葉を丸く回して円の形にした紋です。1891年の紋帳の25コマの図から寸法を取りました。
- **鍵桐 (`kagi-giri`).** Three keys stand side by side, their round bows linked in place of the paulownia's leaves. Measured from frame 20 of the 1891 crest book. 三本の鍵を立てて並べ、桐の葉の代わりに丸い持ち手をつないだ紋です。1891年の紋帳の20コマの図から寸法を取りました。
- **団扇桐 (`uchiwa-giri`).** Three round fans stand in place of the paulownia's leaves, and their handles end in flowers. Measured from frame 31 of the 1891 crest book. 桐の葉の代わりに団扇を三つ置き、柄の先を花にした紋です。1891年の紋帳の31コマの図から寸法を取りました。
- **鐶桐 (`kan-giri`).** Three curled drawer handles stand in place of the paulownia's leaves, with three stalks of pointed flowers above. Measured from frame 32 of the 1891 crest book. 桐の葉の代わりに、端が内に巻いた引き手の鐶を三つ置き、その上に花の茎を三本立てた紋です。1891年の紋帳の32コマの図から寸法を取りました。
- **桔梗桐 (`kikyo-giri`).** Three bellflower petals, each with a smaller petal inside it, stand in place of the paulownia's leaves, with round buds on three stalks above. Measured from frame 40 of the 1891 crest book. 桐の葉の代わりに、内側に小さな花びらを描いた桔梗の花びらを三枚置き、その上の三本の茎に丸いつぼみを付けた紋です。1891年の紋帳の40コマの図から寸法を取りました。
- **利休桐 (`rikyu-giri`).** Three leaves joined in one plain outline, with three small drops inside and three pointed buds above. Measured from frame 39 of the 1891 crest book. 三枚の葉をひとつの輪郭にまとめ、中に小さなしずくの形を三つ、上に先のとがったつぼみを三つ置いた紋です。1891年の紋帳の39コマの図から寸法を取りました。
- **熨斗桐 (`noshi-giri`).** A tied bundle of noshi strips fans out in place of the paulownia's leaves, with round buds on three stalks above. Measured from frame 31 of the 1891 crest book. 桐の葉の代わりに束ね熨斗を広げ、その上の三本の茎に丸いつぼみを付けた紋です。1891年の紋帳の31コマの図から寸法を取りました。
- **鷺桐 (`sagi-giri`).** Three herons take the place of the paulownia's leaves and flowers, with a new motif, the heron. Measured from frame 39 of the 1891 crest book. 三羽の鷺で桐の葉と花の形をつくった紋です。新しいモチーフ「鷺」も加えました。1891年の紋帳の39コマの図から寸法を取りました。
- **庵笹にふくら雀 (`iori-zasa-fukura-suzume`).** A puffed sparrow sits under a small hut with a roof of five bamboo leaves and two jointed bamboo posts. Measured from frame 38 of the 1891 crest book. 五枚の笹の葉を屋根に、節のある竹を二本の柱にした庵の下に、ふくら雀を置いた紋です。1891年の紋帳の38コマの図から寸法を取りました。
- **唐桃兜 (`karamomo-kabuto`).** A plain helmet whose tall bowl folds over at the top, with a scalloped brow plate, two turned-back flaps and a laced neck guard. Measured from frame 23 of the 1891 crest book. 鉢の先が前へ折れた無地の兜に、ふちが波形の額の板、左右の吹き返し、糸でおどしたしころを付けた紋です。1891年の紋帳の23コマの図から寸法を取りました。
- **かし立兜 (`kashidate-kabuto`).** A helmet seen from the front with a ribbed bowl, an oak leaf standing out on each side, and a laced neck guard with solid feet. Measured from frame 23 of the 1891 crest book. 正面を向いた兜の紋です。筋の入った鉢の左右に柏の葉を一枚ずつ立て、糸でおどしたしころを左右に下げます。1891年の紋帳の23コマの図から寸法を取りました。
- **御幣立兜 (`goheidate-kabuto`).** A helmet turned a little to one side, with a studded, ribbed bowl, a gohei paper standing on a rod over its brow, and a laced neck guard. Measured from frame 23 of the 1891 crest book. 少し横を向いた兜の紋です。筋と鋲のある鉢の前に、棒に付けた御幣を立て、糸でおどしたしころを左右に下げます。1891年の紋帳の23コマの図から寸法を取りました。
- **飛龍立兜 (`hiryudate-kabuto`).** A helmet with a horned dragon's face on the front of its bowl, a feathered wing spread to the right, a row of studs below, and a laced neck guard. Measured from frame 23 of the 1891 crest book. 鉢の前に二本の角のある龍の顔を置き、右へ翼を広げた兜の紋です。龍の下には鋲を並べ、糸でおどしたしころを左右に下げます。1891年の紋帳の23コマの図から寸法を取りました。

### Changed

- **Crests can now come from a second public-domain crest book,** 明治新撰伊呂波分紋帳大全 of 1891 ([NDL 780551](https://dl.ndl.go.jp/pid/780551)), when the 1892 book has no cell for them. Each crest's provenance names its book. `origin: "book"` now means drawn from the crest's own cell in either book. 1892年の紋帳に図がない紋は、著作権の切れたもう一冊の紋帳『明治新撰伊呂波分紋帳大全』（1891年）からも描けるようになりました。どちらの紋帳から描いたかは、紋ごとの出典に書いています。`origin: "book"` は、どちらかの紋帳にある、その紋そのものの図から描いた紋という意味になりました。

### Fixed

- **Ten cells of the 1892 crest book are listed under the right family,** so the Book page's family filter and the search find them. Nine had no family, and 抱き羽箒 (`daki-haboki`, embracing feather brushes) was listed under shells. 1892年の紋帳の10こまを正しい種類に入れました。紋帳のページの絞り込みと検索で見つかるようになりました。このうち9こまは種類がなく、残りの抱き羽箒は「貝」に入っていました。

## [1.29.0] - 2026-12-24

### Changed

- **110 crest names were misread from the 1892 crest book and are corrected,** with their readings, English names, notes, families and translations. Every old id keeps working. No drawing changes. 1892年の紋帳の名前を読み違えていた紋110個の名前を直しました。読み、英語名、説明、紋の分類、翻訳も合わせて直しています。古いidはそのまま使えます。紋の形は変わりません。

  | Old id | New id | New name |
  | --- | --- | --- |
  | `fusen-izutsu` | `fusen-icho` | 浮線銀杏 (Floating-line ginkgo) |
  | `ori-igeta` | `futo-igeta` | 太井桁 (Thick well frame) |
  | `mitsu-kumiawase-itayagai` | `mitsu-kashira-awase-itayagai` | 三つ頭合わせ板屋貝 (Three scallop shells, heads together) |
  | `maru-ni-mitsu-yose-ito` | `maru-ni-mitsu-hagoita` | 丸に三つ羽子板 (Three battledores in a circle) |
  | `mitsu-ireko-itomaki` | `mitsu-kasane-itomaki` | 三つ重ね糸巻 (Three nested thread spools) |
  | `mitsu-wari-musubi-hanabishi` | `mitsu-wari-warabi-hanabishi` | 三つ割り蕨花菱 (Three-part bracken flower lozenge) |
  | `musubi-hanabishi` | `warabi-hanabishi` | 蕨花菱 (Bracken flower lozenge) |
  | `ura-kara-botan-bishi` | `karakusa-botan-bishi` | 唐草牡丹菱 (Arabesque peony lozenge) |
  | `itowa-ni-hoso-mitsu-boshi` | `itowa-ni-ken-mitsu-boshi` | 糸輪に剣三つ星 (Three stars with swords in a thread ring) |
  | `mitsuyori-hitotsu-tomoe` | `mitsumori-hitotsu-tomoe` | 三つ盛り一つ巴 (Three clustered single-comma tomoe) |
  | `chochin` | `choban` | 打板 (Temple gong plate) |
  | `maru-ni-chochin` | `maru-ni-choban` | 丸に打板 (Temple gong plate in a circle) |
  | `mitsu-chochin` | `mitsu-choban` | 三つ打板 (Three temple gong plates) |
  | `chuwa-ni-chochin-giri` | `chuwa-ni-choban-giri` | 中輪に打板桐 (Gong-plate paulownia in a medium ring) |
  | `itowa-ni-choji-guruma` | `itowa-ni-choji-giri` | 糸輪に丁子桐 (Clove paulownia in a thread ring) |
  | `rindo` | `rinpo` | 輪宝 (Dharma wheel) |
  | `asagao-rindo` | `asagata-rinpo` | 麻形輪宝 (Hemp-leaf Dharma wheel) |
  | `ken-rinpo` | `kage-rinpo` | 陰輪宝 (Outlined Dharma wheel) |
  | `ryo-no-mokko` | `ryu-no-tsume` | 龍の爪 (Dragon's claws) |
  | `maru-ni-hanare-ken-katabami` | `maru-ni-jakushu-katabami` | 丸に若州片喰 (Wakasa wood sorrel in a circle) |
  | `neji-wa` | `fuji-wa` | 藤輪 (Wisteria ring) |
  | `itowa-ni-musubi-gashiwa` | `itokage-musubi-gashiwa` | 糸陰結び柏 (Knotted oak leaves in thin outline) |
  | `kabu-gashiwa` | `oni-gashiwa` | 鬼柏 (Demon oak leaves) |
  | `ori-kakitsubata` | `nebiki-kakitsubata` | 根引き杜若 (Uprooted iris) |
  | `chu-mitsu-karigane` | `chuwa-ni-mitsu-karigane` | 中輪に三つ雁金 (Three wild geese in a medium ring) |
  | `chu-kage-kara-zakura` | `chu-kage-karahana` | 中陰唐花 (Arabesque flower in medium outline) |
  | `kawari-kame-no-maru` | `nobori-kame-no-maru` | 登り亀の丸 (Climbing turtle circle) |
  | `musubi-tachibana` | `mukai-tachibana` | 向かい橘 (Facing mandarin oranges) |
  | `daki-iri-takanoha` | `fuiri-takanoha` | 斑入り鷹の羽 (Speckled hawk feathers) |
  | `mitsu-jin-zukin` | `mitsu-zukin` | 三つ頭巾 (Three hoods) |
  | `musubi-nanten` | `muko-nanten` | 向こう南天 (Nandina seen from the front) |
  | `kaoi-muko-ume` | `nioi-muko-ume` | 匂い向こう梅 (Fragrant plum seen from the front) |
  | `mitsu-yose-ura-ume` | `mitsu-yose-kage-ume` | 三つ寄せ陰梅 (Three gathered outlined plums) |
  | `shuro-uchiwa` | `takanoha-uchiwa` | 鷹の羽団扇 (Hawk-feather fan) |
  | `musubi-noshi` | `mukai-noshi` | 向かい熨斗 (Facing noshi) |
  | `kasane-noshi` | `katabami-noshi` | 片喰熨斗 (Noshi wood sorrel) |
  | `kan-wa-tsunagi` | `hananashi-kan-mokko` | 花なし鐶木瓜 (Quince of drawer handles, no flower) |
  | `kuchinashi-bishi` | `kuwagata-bishi` | 鍬形菱 (Helmet-horn lozenge) |
  | `uri` | `ka` | 窠 (Melon-frame flower) |
  | `mitsu-kumiawase-yamagata` | `mitsu-kashira-awase-yamagata` | 三つ頭合わせ山形 (Three mountain forms, heads together) |
  | `rokkaku-cha-no-mi` | `rokkaku-hane` | 六角羽根 (Hexagon of shuttlecocks) |
  | `suji-iri-mitsu-domoe` | `mitsu-domoe-basho` | 三つ巴芭蕉 (Three swirling plantain leaves) |
  | `tsuki-ni-nanatsu-boshi` | `tsuki-ni-hagunsei` | 月に破軍星 (Crescent moon and the Big Dipper) |
  | `tsutsumi-ume` | `kozutsumi-ume` | 香包み梅 (Incense-wrapper plum) |
  | `hana-yamabuki` | `daki-yamabuki` | 抱き山吹 (Embracing kerria) |
  | `kuro-matsu` | `kushi-matsu` | 櫛松 (Comb pine) |
  | `mitsu-kuromatsu` | `mitsu-karamatsu` | 三つ唐松 (Three larches) |
  | `mitsu-wari-kuro-matsu` | `mitsu-wari-karamatsu` | 三つ割り唐松 (Three-part larch) |
  | `chuwa-ni-hitotsu-kasane-masu` | `chuwa-ni-futatsu-kasane-masu` | 中輪に二つ重ね枡 (Two nested measuring boxes in a medium ring) |
  | `mitsu-hana-mamori` | `tachibana-mamori` | 立花守 (Tachibana amulet) |
  | `musubi-fuji` | `mukai-fuji` | 向かい藤 (Facing wisteria) |
  | `kasane-mitsu-fundo` | `kanawa-fundo` | 金輪分銅 (Metal-ring scale weights) |
  | `oshi-kotoji` | `kotoji` | 琴柱 (Koto bridge) |
  | `mitsu-hana-cho` | `mitsu-tobi-cho` | 三つ飛び蝶 (Three flying butterflies) |
  | `joge-no-musubicho` | `joge-no-mukai-cho` | 上下の向かい蝶 (Butterflies facing up and down) |
  | `nama-no-asa-no-ha-kuzushi` | `shin-no-asa-no-ha-kuzushi` | 真の麻の葉崩し (Stylized true hemp leaf) |
  | `tachi-ine-awa` | `tabane-awa` | 束ね粟 (Bundled millet) |
  | `mitsu-kumi-awa` | `mitsu-kanaami` | 三つ金網 (Three wire-net meshes) |
  | `kawari-yotsu-awa` | `yotsu-ami` | 四つ網 (Four net meshes) |
  | `mitsu-awa` | `mitsu-ami` | 三つ網 (Three net meshes) |
  | `mitsu-kumiawase-ogi` | `mitsu-shiri-awase-ogi` | 三つ尻合わせ扇 (Three fans, handles together) |
  | `genji-hi-ogi` | `gangi-hi-ogi` | 雁木檜扇 (Stepped cypress fan) |
  | `nusa-ogi` | `fusa-ogi` | 房扇 (Tasselled fan) |
  | `futaba-furiwake-aoi` | `futaba-oikake-aoi` | 二葉追い掛け葵 (Two chasing hollyhock leaves) |
  | `oribe-kiri` | `taishu-giri` | 対州桐 (Tsushima paulownia) |
  | `kiku-no-eda` | `kiku-no-orieda` | 菊の折り枝 (Chrysanthemum on a broken-off branch) |
  | `mutsu-musubi-kikyo` | `mutsu-musubi-kikko` | 六つ結び亀甲 (Six knotted tortoise shells) |
  | `mitsu-yose-kikyo-profile` | `mitsu-yose-yokomi-kikyo` | 三つ寄せ横見桔梗 (Three gathered balloon flowers from the side) |
  | `kasane-tachi-kikyo` | `nabeshima-gyoyo` | 鍋島杏葉 (Nabeshima harness leaf) |
  | `tachi-hana-kikyo` | `hana-gyoyo` | 花杏葉 (Flowering harness leaf) |
  | `chigai-kikyo` | `chigai-gyoyo` | 違い杏葉 (Crossed harness leaves) |
  | `maru-ni-hitotsu-kikyo` | `maru-ni-hitotsu-gyoyo` | 丸に一つ杏葉 (One harness leaf in a circle) |
  | `uneri-kikko` | `kanawa-kikko` | 金輪亀甲 (Metal-ring tortoise shell) |
  | `ore-no-mitsu-kumi-kikko` | `oboro-mitsu-gumi-kikko` | 朧三つ組み亀甲 (Hazy three interlaced tortoise shells) |
  | `hanaguruma-yukiwa` | `hanagata-yukiwa` | 花形雪輪 (Flower-shaped snow ring) |
  | `kori-no-yukiwa` | `mizu-no-yukiwa` | 水の雪輪 (Water snow ring) |
  | `fuki-no-yukiwa` | `fubuki-no-yukiwa` | 吹雪の雪輪 (Blizzard snow ring) |
  | `kori-yukiwa` | `komori-yukiwa` | 籠もり雪輪 (Enclosed snow ring) |
  | `musubi-mitsu-myoga` | `muko-mitsu-myoga` | 向こう三つ茗荷 (Three facing ginger buds) |
  | `saizuchi-bishi` | `saiwai-bishi` | 幸菱 (Good-fortune lozenge) |
  | `sandan-matsukawa-bishi` | `mizoguchi-bishi` | 溝口菱 (Mizoguchi lozenge) |
  | `sumikiri-kaku-ni-mitsu-hikiryo` | `sumikiri-kaku-ni-futatsu-hikiryo` | 隅切り角に二つ引両 (Two bars in a cut-corner square) |
  | `musubi-hyotan` | `mukai-hyotan` | 向かい瓢箪 (Facing gourds) |
  | `niwa-hiyodori` | `nihiki-hiyoko` | 二匹ひよこ (Two chicks) |
  | `maru-ni-mitsu-momiji` | `maru-ni-tachi-momiji` | 丸に立ち紅葉 (Standing maple in a circle) |
  | `suhama-kirikuchi` | `sumi-no-kirikuchi` | 炭の切り口 (Cut end of charcoal) |
  | `tsuru-suzume` | `tsuru-suhama` | 蔓州浜 (Vine sandbar) |
  | `futowa-ni-chochin` | `futowa-ni-choban` | 太輪に打板 (Temple gong plate in a thick ring) |
  | `suo-cho` | `inshu-cho` | 因州蝶 (Inshū butterfly) |
  | `mitsu-hane` | `hitotsu-hane` | 一つ羽根 (One shuttlecock) |
  | `komochi-sanwa-bato` | `kobato-sanba-bato` | 子鳩三羽鳩 (Three young doves) |
  | `warikake-ippon-hei` | `kawari-ippon-hei` | 変わり一本幣 (Variant single gohei wand) |
  | `itowa-ni-yotsu-kaku-chigai` | `itowa-ni-itsutsu-kaku-chigai` | 糸輪に五つ角違い (Five interlaced squares in a thread ring) |
  | `hanagasa-yonezawa` | `hanagasa` | 花傘 (Flower umbrella) |
  | `geishu-takanoha` | `abe-takanoha` | 阿部鷹の羽 (Abe hawk feathers) |
  | `odori-nami` | `okuri-nami` | 送り波 (Following waves) |
  | `uchishime-kannuki` | `kuginuki-ni-kannuki` | 釘抜に閂 (Nail puller with a door bar) |
  | `yari-chigai-uchishime` | `yari-chigai-kuginuki` | 遣り違い釘抜 (Crossed nail-puller tongs) |
  | `mitsu-yose-cho` | `mitsu-hase-cho` | 三つはせ蝶 (Three racing butterflies) |
  | `mitsu-kurui-cho` | `mitsu-karaha-cho` | 三つから羽蝶 (Three butterflies with pointed wings) |
  | `akita-hana-ogi` | `akita-hi-ogi` | 秋田檜扇 (Akita cypress fan) |
  | `yonezu-zasa` | `yonezawa-zasa` | 米沢笹 (Yonezawa bamboo grass) |
  | `kiri-no-hana-guruma` | `kiri-no-to-guruma` | 桐のとう車 (Wheel of paulownia flower stalks) |
  | `hirakisaki-kikyo` | `hinata-ura-kikyo` | 日向裏桔梗 (Balloon flower from behind, solid form) |
  | `kikyo-no-chiru-eda` | `kikyo-no-hana-zuru` | 桔梗の花鶴 (Balloon-flower blossom crane) |
  | `kaku-kobana-kikyo` | `konabe-gyoyo` | 小鍋杏葉 (Konabe harness leaf) |
  | `kumo-no-yukiwa` | `kumazasa-no-yukiwa` | 熊笹の雪輪 (Bear bamboo-grass snow ring) |
  | `mitsu-chigai-hyotan` | `mitsu-gashiwa-hyotan` | 三つ柏瓢箪 (Three gourds set like oak leaves) |
  | `maru-ni-tachi-mokko` | `maru-ni-tama-mokko` | 丸に玉木瓜 (Jewel quince blossom in a circle) |
  | `futatsu-kugishime-kannuki` | `futatsu-kuginuki-ni-kannuki` | 二つ釘抜に閂 (Two nail pullers with a door bar) |

  The families 提灯, 鵯 and 槍 are gone, as no crest is left in them; 打板, 羽子板, 網, 杏葉, 炭 and ひよこ are new. The four gong plates of 1.28.0 move from 鐘 to 打板. 提灯・鵯・槍の分類は紋がなくなったのでなくし、打板・羽子板・網・杏葉・炭・ひよこの分類を加えました。1.28.0の打板四つは、鐘から打板の分類へ移しました。阿部鷹の羽 (`abe-takanoha`) is no longer recorded as a crest of the Asano house. 阿部鷹の羽を浅野家の紋とする記録は外しました。

## [1.28.0] - 2026-12-24

### Added

- **68 new crests from the 1892 crest book,** listed below. 1892年の紋帳から描いた新しい紋68個を、下に並べました。
- **Every cell of the 1892 book but one is now drawn:** 1,295 of 1,296. 1892年の紋帳の1,296こまのうち、1,295こまの紋を描きました。まだ描いていないのは1こまだけです。
- **Eight crests can be found by another of their names:** 竹に雀 for 仙台笹 (`sendai-zasa`), 五本骨扇に月丸 and 佐竹扇 for 日の丸扇 (`hinomaru-ogi`), 折敷に三文字 for 隅切り角に三の字 (`sumikiri-kaku-ni-san-no-ji`), 隅立て四つ目 for 四つ目結 (`yotsume-yui`), 丸に一文字 for 丸に一の字 (`maru-ni-ichi-no-ji`), 唐花菱 for 花菱 (`hanabishi`), 対い鶴 for 向かい鶴 (`mukai-zuru`) and 筋違 and 直違 for 丹羽違い棒 (`niwa-chigai-bo`). 八つの家紋を、よく使われる別の名前でも探せるようにしました。
- **Two new motifs and one new family:** the temple gong plate (`gong-plate`), the feather brush (`feather-brush`) and the feather brush family (`haboki`, 羽箒). 図柄の「打板」と「羽箒」、紋の種類の「羽箒」を加えました。
- **違い矢尻 (`chigai-yajiri`).** Three round arrowheads and three forked ones alternate round a small disc. Vectorised from frame 29 of the 1892 crest book. 丸い矢尻三つと二股の矢尻三つを、小さな丸のまわりに交互に並べます。1892年の紋帳の29コマから描き起こしました。
- **折り替え (`orikae`).** Squares nested one inside the other, each turned by an eighth, like a sheet folded in again and again. Measured from frame 14 of the 1892 crest book. 紙の角を何度も内へ折ったように、正方形を八分の一回転ずつ回しながら入れ子にします。1892年の紋帳の14コマの図から寸法を取りました。
- **太史角 (`taishi-kaku`).** A wide solid rectangle with one short white line inside each side. Measured from frame 19 of the 1892 crest book. 横長の黒い四角の、四つの辺の内側に短い白い線を一本ずつ入れます。1892年の紋帳の19コマの図から寸法を取りました。
- **草の藤輪 (`so-no-fuji-wa`).** A round ring whose opening has three round lobes. Measured from frame 15 of the 1892 crest book. 内側を三つの丸い花びら形に抜いた輪です。1892年の紋帳の15コマの図から寸法を取りました。
- **離れ雪輪 (`hanare-yukiwa`).** A broad snow ring of eighteen bumps, with six round drops at its notches and a plain round opening. Measured from frame 15 of the 1892 crest book. 十八の丸い波と六つの小さな抜きがある、幅の広い雪輪です。中央は丸く抜けています。1892年の紋帳の15コマの図から寸法を取りました。
- **糸輪に重ね山道 (`itowa-ni-kasane-yamamichi`).** A broad zigzag path and a narrow one lie one above the other across a thin ring. Measured from frame 29 of the 1892 crest book. 細い輪の中に、太い山道と細い山道を上下に重ねて渡します。1892年の紋帳の29コマの図から寸法を取りました。
- **追いかけ丁子 (`oikake-choji`).** Three bent cloves follow one another in a circle. Vectorised from frame 12 of the 1892 crest book. 曲がった丁子が三つ、追いかけ合うように円く並びます。1892年の紋帳の12コマから描き起こしました。
- **割り矢 (`wari-ya`).** Two half-feathered arrows with bent shafts cross, their feathers barred in three places. Vectorised from frame 29 of the 1892 crest book. 羽根が片側だけの曲がった矢を二本交差させ、羽根の三か所に線を入れます。1892年の紋帳の29コマから描き起こしました。
- **松葉ちちりん (`matsuba-chichirin`).** One large pine cone on a bent branch, with needles spread on both sides behind it. Vectorised from frame 31 of the 1892 crest book. 曲がった枝に大きな松かさが一つ立ち、後ろの左右に松葉が広がります。1892年の紋帳の31コマから描き起こしました。
- **二つ松葉ちちりん (`futatsu-matsuba-chichirin`).** Two bent pairs of pine needles circle and cross over one pine cone. Vectorised from frame 31 of the 1892 crest book. 曲がった松葉二組が輪になり、一つの松かさの上で交わります。1892年の紋帳の31コマから描き起こしました。
- **ちちりん松葉菱 (`chichirin-matsuba-bishi`).** Pine needles spread from the top and the foot and meet as a diamond, with two small pine cones inside. Vectorised from frame 31 of the 1892 crest book. 上下から広がる松葉が左右で出合って菱形になり、中に小さな松かさが二つ向かい合います。1892年の紋帳の31コマから描き起こしました。
- **虫喰い三本矢 (`mushikui-sanbon-ya`).** One upright and two slanting arrows, their feathers pierced with small holes as if worm-eaten. Vectorised from frame 29 of the 1892 crest book. まっすぐな矢一本と斜めの矢二本の羽根に、虫が喰ったような小さな穴を並べます。1892年の紋帳の29コマから描き起こしました。
- **銀杏崩し祇園守 (`icho-kuzushi-gion-mamori`).** Crossed scrolls on a ring, with ginkgo leaves in place of the ribbons. Vectorised from frame 31 of the 1892 crest book. 輪の上で巻物が交わり、まわりの飾りを銀杏の葉に替えた祇園守です。1892年の紋帳の31コマから描き起こしました。
- **神宝笠 (`shinpo-gasa`).** A wide hat with a cloth patterned with vines, loops of cord and two tassels. Vectorised from frame 16 of the 1892 crest book. 蔓模様の布を下げ、紐の輪と二つの房を付けた笠です。1892年の紋帳の16コマから描き起こしました。
- **折り熨斗蝶 (`ori-noshi-cho`).** Three folded paper packets tied with cord in the shape of a butterfly. Vectorised from frame 26 of the 1892 crest book. 折った紙の包み三つを紐で結び、蝶の形にした熨斗です。1892年の紋帳の26コマから描き起こしました。
- **三宅輪宝 (`miyake-rinpo`).** A wheel of eight faceted spokes, with eight round holes in its ring and twenty-four pointed teeth outside. Measured from frame 13 of the 1892 crest book. 白い線で面に分けた八本の輻と、八つの穴がある輪、外側の二十四のとがりを持つ輪宝です。1892年の紋帳の13コマの図から寸法を取りました。
- **角立て兜 (`tsunotate-kabuto`).** A samurai helmet with a pair of deer antlers and a laced neck guard. Vectorised from frame 19 of the 1892 crest book. 鹿の角を二本立て、しころを左右に広げた兜です。1892年の紋帳の19コマから描き起こしました。
- **龍頭兜 (`tatsugashira-kabuto`).** A samurai helmet with a dragon's head between two broad horns. Vectorised from frame 19 of the 1892 crest book. 幅の広い二本の角の間に龍の頭を付けた兜です。1892年の紋帳の19コマから描き起こしました。
- **追い崩し祇園守 (`oikuzushi-gion-mamori`).** Two tied scrolls with ribbons and leaves that chase one another round them. Vectorised from frame 32 of the 1892 crest book. 紐で結んだ二本の巻物のまわりを、帯と葉が追いかけるように回る祇園守です。1892年の紋帳の32コマから描き起こしました。
- **松葉蝶 (`matsuba-cho`).** Pine needles bent into the shape of a butterfly. Vectorised from frame 31 of the 1892 crest book. 松葉を曲げて、蝶の形にした紋です。1892年の紋帳の31コマから描き起こしました。
- **剣蛇の目 (`ken-janome`).** Three thick rings and three broad sword points stand round a small disc. Measured from frame 42 of the 1892 crest book. 小さな丸のまわりに、三つの太い輪と、先の広い三本の剣が並ぶ紋です。1892年の紋帳の42コマから測って描きました。
- **破れ麻の葉 (`yabure-asa-no-ha`).** Two hemp stars stand side by side with some of their leaves torn away. Measured from frame 34 of the 1892 crest book. 葉がところどころ欠けた麻の葉が二つ並ぶ紋です。1892年の紋帳の34コマから測って描きました。
- **崩し亀甲花菱 (`kuzushi-kikko-hanabishi`).** A flower lozenge lies over a tall tortoise shell laid across a wide one. Measured from frame 41 of the 1892 crest book. 縦長と横長の亀甲を重ね、その上に花菱を置いた紋です。1892年の紋帳の41コマから測って描きました。
- **島原扇 (`shimabara-ogi`).** Two open fans lie one above the other. Measured from frame 35 of the 1892 crest book. 開いた扇を上下に二本重ねた紋です。1892年の紋帳の35コマから測って描きました。
- **高崎扇 (`takasaki-ogi`).** Three open fans with jagged edges turn round the middle and make a star of twelve points. Measured from frame 35 of the 1892 crest book. 先がぎざぎざの扇を三本、輪になるように並べた紋です。1892年の紋帳の35コマから測って描きました。
- **棕櫚 (`shuro`).** One open palm leaf with fourteen leaflets stands on a short stalk. Measured from frame 42 of the 1892 crest book. 十四枚に分かれて開いた棕櫚の葉を一枚立てた紋です。1892年の紋帳の42コマから測って描きました。
- **杵屋桜 (`kineya-zakura`).** Seven small cherry blossoms stand on long curved stalks. Measured from frame 37 of the 1892 crest book. 長く曲がった茎の先に、小さな桜の花が七つ咲く紋です。1892年の紋帳の37コマから測って描きました。
- **雪家の雪輪 (`sekka-no-yukiwa`).** Six stems with small paired leaves spread like a snow crystal. Measured from frame 41 of the 1892 crest book. 小さな葉の付いた六本の茎が、雪の結晶のように広がる紋です。1892年の紋帳の41コマから測って描きました。
- **落葉船 (`ochiba-bune`).** A curled fallen leaf makes a boat, and a second leaf stands in it as the sail. Vectorised from frame 32 of the 1892 crest book. 反った落ち葉を船に、もう一枚の葉を帆に見立てた紋です。1892年の紋帳の32コマから描き起こしました。
- **公家烏帽子 (`kuge-eboshi`).** A soft court cap lies folded back over its band, with looped cords and two tassels. Vectorised from frame 42 of the 1892 crest book. やわらかい烏帽子が後ろへ折れ、縁の下に紐の輪と房が下がる紋です。1892年の紋帳の42コマから描き起こしました。
- **神主烏帽子 (`kannushi-eboshi`).** A long, soft priest's cap leans back over its band, with looped cords and two tassels. Vectorised from frame 43 of the 1892 crest book. 長くやわらかい烏帽子が後ろへ寝て、縁の下に紐の輪と房が下がる紋です。1892年の紋帳の43コマから描き起こしました。
- **侍烏帽子 (`samurai-eboshi`).** A three-cornered front plate stands before a fan of upright pleats, with crossing cords and two tassels below. Vectorised from frame 42 of the 1892 crest book. 三角の前板の後ろに縦の折りひだが広がり、下に紐の輪と二つの房が付く紋です。1892年の紋帳の42コマから描き起こしました。
- **蔓鍔に葵 (`tsuru-tsuba-ni-aoi`).** Three curling vines make a sword guard of six lobes, with a hollyhock leaf in each pair of curls. Measured from frame 36 of the 1892 crest book. 三本の蔓が巻いて六つのふくらみの鍔の形になり、中に葵の葉が三枚付く紋です。1892年の紋帳の36コマから測って描きました。
- **水に葉敷き菊 (`mizu-ni-hashiki-giku`).** Half a chrysanthemum with two leaves rises out of a folded stream. Vectorised from frame 39 of the 1892 crest book. 折り返して流れる水から、半分の菊と二枚の葉がのぞく紋です。1892年の紋帳の39コマから描き起こしました。
- **割り抱き葉菊 (`wari-daki-ha-giku`).** Two halves of a leaf cross their stalks and hold a twelve-petalled chrysanthemum between them. Vectorised from frame 39 of the 1892 crest book. 半分ずつに割れた葉が柄を交わらせ、十二枚の花びらの菊を抱く紋です。1892年の紋帳の39コマから描き起こしました。
- **菊折り枝 (`kiku-ori-eda`).** A torn branch carries an open chrysanthemum, a half-open one and its leaves. Vectorised from frame 39 of the 1892 crest book. 折った枝に、開いた菊と半分開いた菊、葉が付く紋です。1892年の紋帳の39コマから描き起こしました。
- **浮線花綾 (`fusen-hana-ryo`).** A flower with curled stamens stands between two winglike groups of petals. Vectorised from frame 32 of the 1892 crest book. 巻いたしべのある花を、羽のような花びらが両わきから囲む紋です。1892年の紋帳の32コマから描き起こしました。
- **向かい備前蝶 (`mukai-bizen-cho`).** Two butterflies stand face to face, their forelegs joined and their feelers curled. Vectorised from frame 33 of the 1892 crest book. 二羽の蝶が前脚をつなぎ、触角を巻いて向かい合う紋です。1892年の紋帳の33コマから描き起こしました。
- **三つ寄せ三つ葉竜胆 (`mitsu-yose-mitsuba-rindo`).** Three gentian sprays, each with three leaves and three flowers, meet at the centre. Vectorised from frame 13 of the 1892 crest book. 葉三枚と花三つの竜胆を、三組寄せ合わせた紋です。1892年の紋帳の13コマから描き起こしました。
- **中輪に抱き沢瀉 (`chuwa-ni-daki-omodaka`).** Two arrowhead leaves embrace a flowering stem inside a medium ring, and their stalks cross behind its foot. Measured from frame 14 of the 1892 crest book. 中輪の中で、二枚の沢瀉の葉が花の茎を抱き、柄が茎の根元の後ろで交差する紋です。1892年の紋帳の14コマから測って描きました。
- **下り亀 (`kudari-kame`).** A turtle hangs head down inside a round mantle of its own long hair. Vectorised from frame 19 of the 1892 crest book. 頭を下にした亀を、丸くまとまった長い蓑毛が包む紋です。1892年の紋帳の19コマから描き起こしました。
- **使い鷹 (`tsukai-taka`).** A hawk used for hawking stands on a T-shaped perch, with a cord that ends in a bell-like ball and a tassel. Vectorised from frame 21 of the 1892 crest book. 鷹狩りに使う鷹が、丁字形の止まり木に立つ紋です。止まり木のひもの端には、鈴のような玉と房が付きます。1892年の紋帳の21コマから描き起こしました。
- **えばら三つ鶴 (`ebara-mitsu-zuru`).** Three cranes, each with a small sprig in its bill, follow each other round a circle. Vectorised from frame 22 of the 1892 crest book. 小さな枝をくわえた三羽の鶴が、円を描いて互いを追う紋です。1892年の紋帳の22コマから描き起こしました。
- **六角竹笹折り鶴 (`rokkaku-take-sasa-ori-zuru`).** A folded crane stands inside a hexagon of six bamboo pieces. Vectorised from frame 37 of the 1892 crest book. 六本の竹で作った六角の中に、折り鶴が立つ紋です。1892年の紋帳の37コマから描き起こしました。
- **房きり扇丸 (`fusa-kiri-ogi-maru`).** An open fan fills the top of a ring, and its two tassels meet below. Vectorised from frame 36 of the 1892 crest book. 開いた扇が輪の上半分を埋め、二つの房が下で向き合う紋です。1892年の紋帳の36コマから描き起こしました。
- **中入り五つ金輪 (`nakairi-itsutsu-kanawa`).** Five equal rings link together, one of them in the middle. Measured from frame 16 of the 1892 crest book. 同じ大きさの金輪を五つ、一つを中央に置いて組んだ紋です。1892年の紋帳の16コマから測って描きました。
- **三つ割り窠 (`mitsuwari-ka`).** One circle cuts three quinces in half, and straight white lines part their lobes. Measured from frame 28 of the 1892 crest book. 一つの円が三つの木瓜を半分に切り、まっすぐな白い線が裂片を分ける紋です。1892年の紋帳の28コマから測って描きました。
- **筒守 (`tsutsu-mamori`).** Two scrolls cross over a thin ring and three level cords, inside a cord that ends in beads. Measured from frame 31 of the 1892 crest book. 二本の巻物が、細い輪と横のひも三本の上で交差する紋です。まわりのひもの端には玉が付きます。1892年の紋帳の31コマから測って描きました。
- **花入り三つ亀甲崩し (`hanairi-mitsu-kikko-kuzushi`).** Three hexagons join in one thick outline round a flower of three petals. Measured from frame 41 of the 1892 crest book. 三つの六角形を一本の太い帯でつなぎ、中央に三枚の花びらの花を置く紋です。1892年の紋帳の41コマから測って描きました。
- **建部蝶 (`takebe-cho`).** Two butterflies head to head, their wings making a diamond and their feelers crossing at both sides. Measured from frame 34 of the 1892 crest book. 二羽の蝶が上下で頭を向かい合わせ、羽で菱の形を作る紋です。触角は左右で交わります。1892年の紋帳の34コマから測って描きました。
- **中輪に土屋石 (`chuwa-ni-tsuchiya-ishi`).** Three square stones, one above two, meet at their corners inside a medium ring. Measured from frame 7 of the 1892 crest book. 中輪の中で、上に一つ、下に二つの四角い石が、角でふれ合う紋です。1892年の紋帳の7コマを測って描きました。
- **変わり花菱崩し (`kawari-hanabishi-kuzushi`).** A flower lozenge with rounded shoulders, parted by four slim pointed openings. Measured from frame 8 of the 1892 crest book. 肩の丸い花菱を、先のとがった細い空き四つで分けた紋です。1892年の紋帳の8コマを測って描きました。
- **鬼花菱 (`oni-hanabishi`).** Four petals with sharp shoulders and pointed tips, set wide apart. Measured from frame 9 of the 1892 crest book. 肩も先もとがった四枚の花びらを、間を空けて並べた紋です。1892年の紋帳の9コマを測って描きました。
- **ようぼたん (`yo-botan`).** Five toothed peony leaves join round a small disc. Measured from frame 9 of the 1892 crest book. ぎざぎざの牡丹の葉五枚が、小さな丸のまわりにつながる紋です。1892年の紋帳の9コマを測って描きました。
- **五つ桜錨 (`itsutsu-sakura-ikari`).** Five anchors stand in a circle, and the white between them makes a cherry blossom. Measured from frame 7 of the 1892 crest book. 錨を五つ丸く並べ、間に残る白が桜の花になる紋です。1892年の紋帳の7コマを測って描きました。
- **片喰三つ錨 (`katabami-mitsu-ikari`).** Three thick anchors stand round a small disc, with a stamen between each pair. Measured from frame 7 of the 1892 crest book. 太い錨を三つ、小さな丸のまわりに並べ、間にしべを一本ずつ置いた紋です。1892年の紋帳の7コマを測って描きました。
- **錨桐 (`ikari-giri`).** An anchor with two pairs of flukes takes the place of the paulownia leaves, with three stalks of small flukes above. Measured from frame 7 of the 1892 crest book. 桐の葉の代わりに爪が二対ある錨を置き、上に小さな爪の茎を三本立てた紋です。1892年の紋帳の7コマを測って描きました。
- **蔓花菱 (`tsuru-hanabishi`).** A round-lobed flower lozenge with a curling vine at the end of each parting line. Measured from frame 8 of the 1892 crest book. 先の丸い花菱で、花びらの分かれ目の先に巻いた蔓が付く紋です。1892年の紋帳の8コマを測って描きました。
- **蔓銀杏菱 (`tsuru-icho-bishi`).** Two ginkgo leaves make a lozenge, with a pair of vines above and below. Measured from frame 5 of the 1892 crest book. 二枚の銀杏の葉で菱を作り、上下に二本ずつの蔓を添えた紋です。1892年の紋帳の5コマを測って描きました。
- **団扇打板 (`dansen-choban`).** A temple gong plate with a pointed head, a curling rim, a heart-shaped opening and a round hole. Measured from frame 11 of the 1892 crest book. 先のとがった頭と巻いた縁を持ち、ハート形の穴と丸い穴をあけた打板の紋です。1892年の紋帳の11コマを測って描きました。
- **三つ割り打板 (`mitsu-wari-choban`).** Three temple gong plates share a disc, parted by three hooked arms. Measured from frame 11 of the 1892 crest book. 三枚の打板を一つの円に合わせ、先の曲がった三本の腕で分けた紋です。1892年の紋帳の11コマを測って描きました。
- **打板菱 (`choban-bishi`).** A lozenge-shaped temple gong plate with curled openings and a flower on vines. Measured from frame 11 of the 1892 crest book. 左右から渦巻き形の切れ込みが入る菱形の打板に、蔓の付いた花を描いた紋です。1892年の紋帳の11コマを測って描きました。
- **糸輪に打板菱 (`itowa-ni-choban-bishi`).** A lozenge-shaped temple gong plate with a flower and curled openings hangs in a thin ring. Measured from frame 11 of the 1892 crest book. 細い輪の中に、花を描き、左右から渦巻き形の切れ込みを入れた菱形の打板を置いた紋です。1892年の紋帳の11コマを測って描きました。
- **雪輪形半鐘 (`yukiwa-gata-hansho`).** A small hanging bell with petals on its shoulders and a wide rim cut like a snow ring. Measured from frame 8 of the 1892 crest book. 肩に花びらをかぶせ、広がった裾の縁を雪輪の形にした半鐘の紋です。1892年の紋帳の8コマを測って描きました。
- **違い羽箒 (`chigai-haboki`).** Two feather brushes with round knobs and looped cords cross like an X. Measured from frame 7 of the 1892 crest book. 丸い玉と紐の付いた羽箒を二本、Xの字に交差させた紋です。1892年の紋帳の7コマを測って描きました。
- **抱き羽箒 (`daki-haboki`).** Two feather brushes curve toward each other and fill a circle. Measured from frame 7 of the 1892 crest book. 二本の羽箒を左右から抱き合わせ、円の形にした紋です。1892年の紋帳の7コマを測って描きました。
- **丸に葉敷き枝牡丹 (`maru-ni-hashiki-eda-botan`).** An open peony stands on a straight stem over two spread leaves inside a ring. Measured from frame 9 of the 1892 crest book. 輪の中に、牡丹の花を一輪立て、その下に葉を二枚敷くように広げた紋です。1892年の紋帳の9コマを測って描きました。
- **盛りの牡丹 (`sakari-no-botan`).** A wide peony lies at the foot with toothed leaves rising round it into a circle. Measured from frame 9 of the 1892 crest book. 大きく開いた牡丹の花から、ぎざぎざの葉が左右に立ち上がって円の形になる紋です。1892年の紋帳の9コマを測って描きました。

### Changed

- **The development tools are up to date:** kazoku-ui 1.13.0 and Vite 8.4.4. What the package installs is not changed by this. 開発に使う kazoku-ui を 1.13.0 に、Vite を 8.4.4 に上げました。パッケージとして入るものは、これによって変わりません。

### Fixed

- **Two labels of the 1892 crest book are read correctly in the coverage list:** 堀田木瓜 (frame 44) and 三つ割り石畳 (frame 7). No crest changes. 収録状況の一覧で、1892年の紋帳の名前を二つ読み違えていたのを直しました（44コマの堀田木瓜、7コマの三つ割り石畳）。紋の形は変わりません。
- **An arc that shrinks to a point no longer makes a guide circle without a centre.** No crest changes. 弧が点まで縮んだときに、中心のない補助線の円ができないようにしました。紋の形は変わりません。
- **The note of 丸に抱き沢瀉 (`maru-ni-daki-omodaka`)** now says that frame 14 prints a ringed pair too, drawn differently. No crest changes. 丸に抱き沢瀉の注記に、14コマにも輪に入った抱き沢瀉の図があること（描き方はちがいます）を加えました。紋の形は変わりません。

## [1.27.0] - 2026-12-23

### Added

- **`withoutGuides`, `sameStep` and `sameSecond` in `/animate`.** `withoutGuides(construction)` gives the steps that are played with the guides off; `sameStep` and `sameSecond` find the step or the second with the same ink on the page when the guides are switched. `/animate` に `withoutGuides`、`sameStep`、`sameSecond` を加えました。`withoutGuides(construction)` は補助線なしで再生する手順を返します。`sameStep` と `sameSecond` は、補助線のオン・オフを切り替えても描いた墨が変わらない手順番号や秒数を返します。
- **25 new crests from the 1892 crest book,** listed below. 1892年の紋帳から描いた新しい紋25個を、下に並べました。
- **中輪に南部鶴 (`chuwa-ni-nanbu-zuru`).** Two cranes stand face to face inside a medium ring. Vectorised from frame 21 of the 1892 crest book. 中輪の中で、二羽の鶴が向かい合う紋です。1892年の紋帳の21コマから描き起こしました。
- **向かい鶴 (`mukai-zuru`).** Two cranes face each other with one sprig between their bills. Vectorised from frame 22 of the 1892 crest book. 二羽の鶴が向かい合い、小さな枝を一本くわえる紋です。1892年の紋帳の22コマから描き起こしました。
- **鶴菱 (`tsuru-bishi`).** Two cranes lie breast to breast and fill a lozenge with their wings. Vectorised from frame 22 of the 1892 crest book. 胸を合わせた二羽の鶴が、翼で菱の形を作る紋です。1892年の紋帳の22コマから描き起こしました。
- **三つ亀の丸 (`mitsu-kame-no-maru`).** Three long-tailed turtles follow each other round a circle. Vectorised from frame 19 of the 1892 crest book. 長い毛の尾を引く三匹の亀が、円を描いて追いかけ合う紋です。1892年の紋帳の19コマから描き起こしました。
- **花兎 (`hana-usagi`).** Two rabbits sit on the water inside an arch of curling waves. Vectorised from frame 25 of the 1892 crest book. 巻いた波のアーチの中で、二羽の兎が水の上にいる紋です。1892年の紋帳の25コマから描き起こしました。
- **花梶 (`hana-kaji`).** A flower of five broad, folded petals with twelve seeds in the middle. Vectorised from frame 17 of the 1892 crest book. ひだのある広い花びら五枚の中央に、種が十二個並ぶ花の紋です。1892年の紋帳の17コマから描き起こしました。
- **鬼梶の葉 (`oni-kaji-no-ha`).** A paper-mulberry leaf with deep lobes and sharp teeth. Vectorised from frame 17 of the 1892 crest book. 切れ込みが深く、ふちがぎざぎざの梶の葉の紋です。1892年の紋帳の17コマから描き起こしました。
- **鬼梶の葉菱 (`oni-kaji-no-ha-bishi`).** A sharp-toothed paper-mulberry leaf spreads into a lozenge. Vectorised from frame 17 of the 1892 crest book. ぎざぎざの鋭い梶の葉が、菱の形に広がる紋です。1892年の紋帳の17コマから描き起こしました。
- **三つ組合せ銀杏 (`mitsu-kumiawase-icho`).** Three ginkgo leaves fill a circle, with their stalks woven in the middle. Measured from frame 5 of the 1892 crest book. 三枚の銀杏の葉が円を埋め、中央で軸を組み合わせる紋です。1892年の紋帳の5コマから測って描きました。
- **三つ寄せ銀杏 (`mitsu-yose-icho`).** Three ginkgo leaves fill a circle, and their stalks bend round the open middle. Measured from frame 5 of the 1892 crest book. 三枚の銀杏の葉が円を埋め、軸があいた中央のまわりで曲がる紋です。1892年の紋帳の5コマから測って描きました。
- **糸輪に三つ銀杏菱 (`itowa-ni-mitsu-icho-bishi`).** Three ginkgo leaves make a lozenge inside a thin ring. Measured from frame 5 of the 1892 crest book. 三枚の銀杏の葉が、糸輪の中で菱の形を作る紋です。1892年の紋帳の5コマから測って描きました。
- **細輪に三つ杜若 (`hosowa-ni-mitsu-kakitsubata`).** Three irises stand round the centre inside a thin ring. Vectorised from frame 17 of the 1892 crest book. 細輪の中に、三輪の杜若が並ぶ紋です。1892年の紋帳の17コマから描き起こしました。
- **利休竜胆 (`rikyu-rindo`).** Three sprays of gentian leaves fill a thin circle, with nine flowers outside it. Measured from frame 13 of the 1892 crest book. 三つの笹竜胆の葉が細い円を埋め、その外に九つの花が並ぶ紋です。1892年の紋帳の13コマから測って描きました。
- **裏花葵 (`ura-hana-aoi`).** A hollyhock flower is seen from behind, with its calyx on top. Vectorised from frame 36 of the 1892 crest book. 葵の花を裏から見た形で、がくが手前に見える紋です。1892年の紋帳の36コマから描き起こしました。
- **菊に水 (`kiku-ni-mizu`).** A chrysanthemum leans over a stream that turns back in round bends. Vectorised from frame 39 of the 1892 crest book. 丸く折り返す流れの上に、菊の花と葉がかかる紋です。1892年の紋帳の39コマから描き起こしました。
- **三つ割り蘭 (`mitsuwari-ran`).** Three sprays of orchid leaves share a circle. Vectorised from frame 24 of the 1892 crest book. 三組の蘭の葉が、一つの円を分け合う紋です。1892年の紋帳の24コマから描き起こしました。
- **楓桐 (`kaede-kiri`).** Four maple leaves are set out in the shape of a paulownia crest. Vectorised from frame 45 of the 1892 crest book. 四枚の楓の葉を、桐紋の形に並べた紋です。1892年の紋帳の45コマから描き起こしました。
- **柊巴 (`hiiragi-tomoe`).** Three holly leaves whirl like a triple tomoe. Vectorised from frame 44 of the 1892 crest book. 三枚の柊の葉が、三つ巴のように回る紋です。1892年の紋帳の44コマから描き起こしました。
- **仙台笹 (`sendai-zasa`).** Two sparrows meet beak to beak inside a ring of two bamboo canes. Vectorised from frame 38 of the 1892 crest book. 二本の竹の輪の中で、二羽の雀がくちばしを合わせる紋です。1892年の紋帳の38コマから描き起こしました。
- **立ち稲粟 (`tachi-ine-awa`).** A tied sheaf bends into a circle with two grainy ears inside. Vectorised from frame 35 of the 1892 crest book. 結んだ束が円を作り、その中に粒の付いた穂が二本下がる紋です。1892年の紋帳の35コマから描き起こしました。
- **八島扇 (`yashima-ogi`).** An open fan floats on a circle of curling waves. Vectorised from frame 36 of the 1892 crest book. 開いた扇が、巻いた波の輪に浮かぶ紋です。1892年の紋帳の36コマから描き起こしました。
- **三つ檜扇 (`mitsu-hi-ogi`).** Three cypress-slat fans turn round one centre and fill a circle. Vectorised from frame 35 of the 1892 crest book. 三本の檜扇が一つの中心を回り、円を埋める紋です。1892年の紋帳の35コマから描き起こしました。
- **入れ子環井筒 (`ireko-kan-izutsu`).** A well curb stands inside a ring of ten curled bands. Vectorised from frame 27 of the 1892 crest book. 先を巻いた十本の帯でできた環の中に、井筒を置いた紋です。1892年の紋帳の27コマから描き起こしました。
- **糸付き糸巻 (`itotsuki-itomaki`).** Four flat hanks of thread cross on a square spool. Measured from frame 7 of the 1892 crest book. 四角い糸巻に、平たい糸の束を四つ組んだ紋です。1892年の紋帳の7コマから測って描きました。
- **四つ羽根 (`yotsu-hane`).** A shuttlecock seen from its bead, with its feathers curved inside a thin circle. Measured from frame 8 of the 1892 crest book. 羽根突きの羽根を玉の側から見て、細い円の中に羽を曲げて収めた紋です。1892年の紋帳の8コマから測って描きました。

### Changed

- **`guides: false` and `guides="off"` now take no time for the guides. This changes behaviour for existing callers.** Durations are shorter. `at`, `step(n)` and the `step` and `steps` values in events count only inking steps, so a saved `step(5)` shows a different picture. `durationOf`, `stepTimes` and `stepAt` on the unfiltered crest no longer match that drawing: use `withoutGuides(c)`. `guides: false` と `guides="off"` では、補助線に時間を使わなくなりました。今のコードの動きも変わります。再生時間は短くなります。`at`、`step(n)`、イベントの `step` と `steps` は、墨を入れる手順だけを数えます。そのため、保存しておいた `step(5)` は、以前と違う絵になります。元の家紋データをそのまま `durationOf`、`stepTimes`、`stepAt` に渡すと、画面の絵と合いません。代わりに `withoutGuides(c)` を渡してください。

### Fixed

- **With the guides off, hidden steps take no time.** The first ink begins at once, and the duration, step numbers, captions and scrubber count only the steps that are shown. Switching the guides keeps the same ink on the page. With the guides on, playback is unchanged. 補助線を消しているときは、見えない手順に時間がかからないようになりました。すぐに墨入れが始まります。再生時間、手順の番号、手順の説明、スライダーは、見える手順だけが対象です。補助線のオン・オフを切り替えても、それまでに描いた墨はそのままです。補助線を出しているときの再生は変わりません。
- **The element’s own controls can no longer be selected as text.** A drag or a long press across the buttons of `<kamon-crest controls>` no longer highlights their words. `<kamon-crest>` 要素の操作ボタンは、文字として選択できなくなりました。`<kamon-crest controls>` のボタンの上でドラッグや長押しをしても、ボタンの文字は選択されません。

## [1.26.0] - 2026-12-23

### Added

- **33 new crests from the 1892 crest book,** listed below. 1892年の紋帳から描いた新しい紋33個を、下に並べました。
- **井筒崩し (`izutsu-kuzushi`).** A broad well curb with two narrow frames woven through it. Measured from frame 6 of the 1892 crest book. 太い井桁に、細長い枠を二つ織り込んだ紋です。1892年の紋帳の6コマから測って描きました。
- **五つ寄せ瓶子 (`itsutsu-yose-heishi`).** Five tied sake flasks stand foot to foot round an open middle. Vectorised from frame 10 of the 1892 crest book. 首に帯を結んだ瓶子が五つ、底を中央へ向けて並ぶ紋です。1892年の紋帳の10コマから描き起こしました。
- **玉 (`tama`).** A large sacred jewel with smaller jewels nested in it and three flames. Vectorised from frame 21 of the 1892 crest book. 大きな宝珠の中に小さな宝珠を重ね、三つの炎を付けた紋です。1892年の紋帳の21コマから描き起こしました。
- **豆蔵菱 (`mamezo-bishi`).** Two balancing dolls stand foot to foot, and their weighted rods close a lozenge. Measured from frame 30 of the 1892 crest book. 二つの豆蔵が足を向け合い、重りの付いた棒で菱の形を作る紋です。1892年の紋帳の30コマから測って描きました。
- **二つ結綿 (`futatsu-yuiwata`).** Two tied bundles of cotton face each other. Vectorised from frame 42 of the 1892 crest book. 二つの結綿が、上と下から向かい合う紋です。1892年の紋帳の42コマから描き起こしました。
- **糸輪に銀杏菱 (`itowa-ni-icho-bishi`).** Two ginkgo leaves make a lozenge inside a thin ring. Vectorised from frame 5 of the 1892 crest book. 二枚の銀杏の葉が、糸輪の中で菱の形を作る紋です。1892年の紋帳の5コマから描き起こしました。
- **雪輪に違い折り熨斗 (`yukiwa-ni-chigai-ori-noshi`).** Two folded noshi cross inside a snow ring. Vectorised from frame 26 of the 1892 crest book. 雪輪の中で、折った二つの熨斗が交わる紋です。1892年の紋帳の26コマから描き起こしました。
- **変わり鳥兜 (`kawari-torikabuto`).** A court dance hat with a bird’s head, a band, tassels and flaps. Vectorised from frame 11 of the 1892 crest book. 鳥の頭の形をした舞楽のかぶり物に、帯と房と垂れが付いた紋です。1892年の紋帳の11コマから描き起こしました。
- **三つ組み鍬形 (`mitsugumi-kuwagata`).** Three pairs of helmet horns interlock like links round an open centre. Vectorised from frame 27 of the 1892 crest book. 三つの鍬形が、中央をあけて輪のように組み合う紋です。1892年の紋帳の27コマから描き起こしました。
- **石竹蝶 (`sekichiku-cho`).** A butterfly made of toothed China pink petals. Vectorised from frame 45 of the 1892 crest book. ぎざぎざの石竹の花びらで蝶を形づくった紋です。1892年の紋帳の45コマから描き起こしました。
- **真の大根 (`shin-no-daikon`).** An upright daikon between broad, veined leaves. Vectorised from frame 20 of the 1892 crest book. 葉脈のある大きな葉を左右に広げた、一本の大根の紋です。1892年の紋帳の20コマから描き起こしました。
- **三つ蓮華 (`mitsu-renge`).** Three lotus pods and three veined leaves fill a circle. Vectorised from frame 21 of the 1892 crest book. 三つの蓮の実と、葉脈のある三枚の葉で円を作る紋です。1892年の紋帳の21コマから描き起こしました。
- **追い掛け杜若 (`oikake-kakitsubata`).** Two irises chase each other inside a circle of their own long leaves. Vectorised from frame 17 of the 1892 crest book. 二輪の杜若が、長い葉でできた円の中で追いかけ合う紋です。1892年の紋帳の17コマから描き起こしました。
- **片手蕨丸 (`katate-warabi-maru`).** A tied bundle of bracken bends round into a circle, with curled fronds along its edge. Vectorised from frame 15 of the 1892 crest book. 結んだ蕨の束が曲がって円になり、ふちに巻いた芽が並ぶ紋です。1892年の紋帳の15コマから描き起こしました。
- **京山吹 (`kyo-yamabuki`).** A many-petalled kerria flower opens below two sprays of toothed leaves. Vectorised from frame 29 of the 1892 crest book. ぎざぎざの葉の枝の下に、花びらの多い山吹が開く紋です。1892年の紋帳の29コマから描き起こしました。
- **宇和島笹 (`uwajima-zasa`).** Two sparrows meet beak to beak inside two bent bamboo canes and two leafy branches. Drawn from frame 38 of the 1892 crest book. くちばしを合わせた二羽の雀を、曲がった二本の竹と、葉の付いた二本の枝が囲む紋です。1892年の紋帳の38コマから描きました。
- **若竹の丸 (`wakatake-no-maru`).** One young bamboo cane is bent into a circle, with leafy and bare twigs growing inward. Drawn from frame 37 of the 1892 crest book. 若い竹一本を曲げて円にし、葉の付いた小枝と葉のない小枝を内側へ伸ばした紋です。1892年の紋帳の37コマから描きました。
- **抱き若松 (`daki-wakamatsu`).** Two young pine boughs cross at the foot and embrace, filling a circle with needles. Drawn from frame 30 of the 1892 crest book. 若松の枝二本が下で交わって抱き合い、松葉で円を満たす紋です。1892年の紋帳の30コマから描きました。
- **三つ割り若松 (`mitsuwari-wakamatsu`).** Three equal young pine boughs follow one another round the rim. Drawn from frame 30 of the 1892 crest book. 同じ形の若松の枝三本が、縁に沿って円を三つに分ける紋です。1892年の紋帳の30コマから描きました。
- **割り若松 (`wari-wakamatsu`).** Two young pine boughs bow round the rim and carry four smaller ones. Drawn from frame 30 of the 1892 crest book. 若い松の太い枝二本が縁に沿って向かい合い、細い枝四本を付けた紋です。1892年の紋帳の30コマから描きました。
- **抱き稲の丸 (`daki-ine-no-maru`).** Two bound rice sheaves curve up from the foot and embrace a round opening. Drawn from frame 5 of the 1892 crest book. 結んだ稲の束二つが下から左右に伸び、中を丸くあけて抱き合う紋です。1892年の紋帳の5コマから描きました。
- **松葉鶴 (`matsuba-zuru`).** Four pairs of pine needles make the shape of a flying crane. Vectorised from frame 31 of the 1892 crest book. 四組の松葉で飛ぶ鶴の形を作った紋です。1892年の紋帳の31コマから描き起こしました。
- **子持ち抱き柊 (`komochi-daki-hiiragi`).** Two holly leaves with crossed stalks hold a smaller holly leaf between them. Vectorised from frame 44 of the 1892 crest book. 軸を交わらせた柊の葉二枚が、小さい柊の葉を抱く紋です。1892年の紋帳の44コマから描き起こしました。
- **稲菱 (`ine-bishi`).** Two small rice sheaves turn inside a lozenge. Drawn from frame 5 of the 1892 crest book. 菱の中に、小さな稲の束二つを互い違いに置いた紋です。1892年の紋帳の5コマから描きました。
- **鳩の丸 (`hato-no-maru`).** A dove spreads its wings into a circle round its head. Vectorised from frame 8 of the 1892 crest book. 鳩が翼を広げ、頭を囲んで円を作る紋です。1892年の紋帳の8コマから描き起こしました。
- **子持ち三羽鳩 (`komochi-sanwa-bato`).** A large dove sits above two smaller doves with raised wings. Vectorised from frame 8 of the 1892 crest book. 大きな鳩の下に、翼を上げた小さな鳩が二羽並ぶ紋です。1892年の紋帳の8コマから描き起こしました。
- **三つふくら雀 (`mitsu-fukura-suzume`).** Three puffed sparrows face outward and fill a circle with their wings. Vectorised from frame 45 of the 1892 crest book. 三羽のふくら雀が外を向き、翼で円を埋める紋です。1892年の紋帳の45コマから描き起こしました。
- **雀菱 (`suzume-bishi`).** A sparrow spreads its wings to fill a lozenge. Vectorised from frame 45 of the 1892 crest book. 雀が翼を広げて菱形を埋める紋です。1892年の紋帳の45コマから描き起こしました。
- **向かい雁金 (`mukai-karigane`).** Two knotted wild geese face each other, one above the other, with their beaks touching. Vectorised from frame 18 of the 1892 crest book. 翼を結んだ二羽の雁が上下に向かい合い、くちばしを合わせる紋です。1892年の紋帳の18コマから描き起こしました。
- **結び三つ雁金 (`musubi-mitsu-karigane`).** Three knotted wild geese turn round one centre with their heads outside. Vectorised from frame 18 of the 1892 crest book. 翼を結んだ三羽の雁が、頭を外側にして丸く並ぶ紋です。1892年の紋帳の18コマから描き起こしました。
- **波に兎 (`nami-ni-usagi`).** A rabbit crouches inside a circle of curling waves. Vectorised from frame 23 of the 1892 crest book. 巻いた波の輪の中に兎がうずくまる紋です。1892年の紋帳の23コマから描き起こしました。
- **海老の丸 (`ebi-no-maru`).** A spiny lobster curls into a circle, closed by its long feeler. Vectorised from frame 43 of the 1892 crest book. 海老が体を曲げ、長いひげで円を閉じる紋です。1892年の紋帳の43コマから描き起こしました。
- **立ち波に兎 (`tachi-nami-ni-usagi`).** A rabbit faces forward inside a circle of tall waves, with its ears spread wide. Vectorised from frame 23 of the 1892 crest book. 高い波の輪の中で、兎が耳を広げて正面を向く紋です。1892年の紋帳の23コマから描き起こしました。

## [1.25.0] - 2026-12-23

### Added

- **7 new crests from the 1892 crest book,** listed below. 1892年の紋帳から描いた新しい紋7個を、下に並べました。
- **光琳鶴 (`korin-zuru`).** A crane drawn as one round shape in the Kōrin manner. Vectorised from frame 22 of the 1892 crest book. 鶴を一つの丸い形にまとめた光琳風の紋です。1892年の紋帳の22コマから描き起こしました。
- **真向き鶴の丸 (`mamuki-tsuru-no-maru`).** A crane seen from the front fills a circle with its two wings. Vectorised from frame 22 of the 1892 crest book. 正面から見た鶴が、二枚の翼で円を作る紋です。1892年の紋帳の22コマから描き起こしました。
- **舞鶴 (`mai-zuru`).** A crane raises both wings in a circle round its turned head. Vectorised from frame 22 of the 1892 crest book. 両方の翼を上げて円を作り、中央で頭を横に向けた鶴の紋です。1892年の紋帳の22コマから描き起こしました。
- **松葉丸に桐鶴 (`matsuba-maru-ni-kiri-zuru`).** A crane made of paulownia leaves and flowers flies inside a ring of two pine needles. Vectorised from frame 39 of the 1892 crest book. 桐の葉と花で作った鶴が、二本の松葉の輪の中を飛ぶ紋です。1892年の紋帳の39コマから描き起こしました。
- **鷹の丸 (`taka-no-maru`).** A hawk curls into a circle inside its own barred feathers. Vectorised from frame 21 of the 1892 crest book. 筋の入った羽に囲まれて、鷹が体を丸めて円になる紋です。1892年の紋帳の21コマから描き起こしました。
- **鳳凰の丸 (`hoo-no-maru`).** A phoenix spreads its wings into a circle round its crested head. Vectorised from frame 10 of the 1892 crest book. 鳳凰が翼を広げ、冠羽のある頭を囲んで円を作る紋です。1892年の紋帳の10コマから描き起こしました。
- **桐に鳳凰 (`kiri-ni-hoo`).** A phoenix with six long plumes comes down over paulownia flowers and leaves. Vectorised from frame 10 of the 1892 crest book. 六枚の長い羽を垂らした鳳凰が、桐の花と葉の上に舞い降りる紋です。1892年の紋帳の10コマから描き起こしました。

## [1.24.0] - 2026-12-23

### Added

- **13 new crests from the 1892 crest book,** listed below. 1892年の紋帳から描いた新しい紋13個を、下に並べました。
- **葉牡丹 (`ha-botan`).** Three cut stems with curling arms and six leaves make a ring round an open middle. Vectorised from frame 9 of the 1892 crest book. 巻いた枝と六枚の葉を持つ三つの茎が、開いた中心を囲む紋です。1892年の紋帳の9コマから描き起こしました。
- **枝牡丹 (`eda-botan`).** A peony in full flower with four leaves and a bud on one branch. Vectorised from frame 9 of the 1892 crest book. 一本の枝に、開いた牡丹の花と四枚の葉とつぼみが付いた紋です。1892年の紋帳の9コマから描き起こしました。
- **牡丹枝丸 (`botan-eda-maru`).** A peony branch bends into its own ring round a flower, its leaves and a bud. Vectorised from frame 9 of the 1892 crest book. 牡丹の枝が輪になり、花と葉とつぼみを囲む紋です。1892年の紋帳の9コマから描き起こしました。
- **仙台牡丹 (`sendai-botan`).** Two lobed leaves rise round a wide flower and meet at two small buds. Vectorised from frame 9 of the 1892 crest book. 切れ込みの深い二枚の葉が広い花を囲み、上で小さなつぼみが向かい合う紋です。1892年の紋帳の9コマから描き起こしました。
- **近衛牡丹 (`konoe-botan`).** A peony on a cut stem between two leafy boughs, each ending in a small flower. Vectorised from frame 9 of the 1892 crest book. 切った茎に立つ牡丹を、葉の茂る二本の枝が囲む紋です。枝の先には小さな花が付きます。1892年の紋帳の9コマから描き起こしました。
- **利休牡丹 (`rikyu-botan`).** A five-petalled peony with six leaves, a bud on a stem and two crossed stalks. Vectorised from frame 9 of the 1892 crest book. 五枚の花びらの牡丹に、六枚の葉と、茎の先のつぼみと、交わる二本の茎を付けた紋です。1892年の紋帳の9コマから描き起こしました。
- **三つ蘭 (`mitsu-ran`).** Three orchid flowers and three long leaves stand round a disc. Vectorised from frame 24 of the 1892 crest book. 三つの蘭の花と三枚の長い葉を、円のまわりに並べた紋です。1892年の紋帳の24コマから描き起こしました。
- **真向き蘭 (`mamuki-ran`).** An orchid seen from the front, with seven petals and three curling tendrils round a round heart. Vectorised from frame 24 of the 1892 crest book. 正面から見た蘭で、丸い花芯のまわりに七枚の花びらと三本の巻いたひげが出る紋です。1892年の紋帳の24コマから描き起こしました。
- **向かい牡丹 (`mukai-botan`).** Two peonies with their leaves face each other inside a thin ring. Vectorised from frame 9 of the 1892 crest book. 細い輪の中で、葉の付いた二つの牡丹が向かい合う紋です。1892年の紋帳の9コマから描き起こしました。
- **抱き菊の葉 (`daki-kiku-no-ha`).** Two lobed chrysanthemum leaves rise from crossed stalks and meet at the top. Vectorised from frame 40 of the 1892 crest book. 切れ込みのある二枚の菊の葉が、交わる茎から立ち上がって上で向かい合う紋です。1892年の紋帳の40コマから描き起こしました。
- **枝一葉牡丹 (`eda-ichiyo-botan`).** A peony on a cut branch, with one open flower and one half-open bud. Vectorised from frame 9 of the 1892 crest book. 切った枝に、開いた牡丹の花と開きかけの花が一つずつ付いた紋です。1892年の紋帳の9コマから描き起こしました。
- **糸輪に絵牡丹 (`itowa-ni-e-botan`).** A peony with two leaves stands on a straight stalk inside a thin ring. Vectorised from frame 9 of the 1892 crest book. 細い輪の中に、二枚の葉を付けた牡丹がまっすぐな茎で立つ紋です。1892年の紋帳の9コマから描き起こしました。
- **葉付き京菊 (`hatsuki-kyo-giku`).** A slanted chrysanthemum of fourteen petals lies before two tall lobed leaves. Vectorised from frame 39 of the 1892 crest book. 切れ込みのある高い二枚の葉の前に、斜めに見た十四枚の花びらの菊を置いた紋です。1892年の紋帳の39コマから描き起こしました。

## [1.23.0] - 2026-12-23

### Added

- **13 new crests from the 1892 crest book,** listed below. 1892年の紋帳から描いた新しい紋13個を、下に並べました。
- **三つ割り沢瀉 (`mitsuwari-omodaka`).** Three split arrowhead leaves turn round a circle, each with a sprig of five flowers. Drawn from frame 14 of the 1892 crest book. 割った沢瀉の葉を三枚、円の中に回して置き、それぞれに花を五つ付けた枝を添えた紋です。1892年の紋帳の14コマから描きました。
- **三つ沢瀉の丸 (`mitsu-omodaka-no-maru`).** Three water plantain leaves meet tip to tip round a disc, with six flowering sprigs closing the round. Drawn from frame 14 of the 1892 crest book. 三枚の沢瀉の葉の先を合わせ、六本の花の枝で丸く囲んだ紋です。1892年の紋帳の14コマから描きました。
- **三つ盛り沢瀉 (`mitsumori-omodaka`).** Three standing water plantains, one above two. Drawn from frame 14 of the 1892 crest book. まっすぐ立つ沢瀉を、上に一つ、下に二つ置いた紋です。1892年の紋帳の14コマから描きました。
- **水沢瀉 (`mizu-omodaka`).** A water plantain stands in a winding stream of three strands. Drawn from frame 14 of the 1892 crest book. 三つの筋に分かれた流れの中に沢瀉が立つ紋です。1892年の紋帳の14コマから描きました。
- **鎧蝶菱 (`yoroi-cho-bishi`).** A butterfly whose spread wings fill a diamond, with four two-lobed bites in each wing's edge. 羽を広げた蝶で菱の形を作り、羽の縁に二つ山の切れ込みを四か所ずつ入れた紋です。
- **池田蝶 (`ikeda-cho`).** Three butterflies round one open circle, heads to the middle. 真ん中を丸く大きく空け、頭を中心へ向けた蝶を三羽並べた紋です。
- **変わり源氏蝶 (`kawari-genji-cho`).** A butterfly from above, with dotted wings, three round-tipped tails on each side and two curling feelers. 上から見た蝶で、羽に点があり、先の丸い尾が左右に三本ずつ、先を巻いた触角が二本あります。
- **対い蝶 (`mukai-cho`).** Two swallowtails standing face to face, each the mirror of the other. 二羽の揚羽蝶が向かい合って立つ、左右対称の紋です。
- **光琳蝶 (`korin-cho`).** A butterfly from the side with its wings raised, in the Kōrin manner. 羽を立てた蝶を横から見た、光琳風の紋です。
- **三つ小蝶 (`mitsu-kocho`).** Three small butterflies in a ring, heads inward, their wing tips close but not touching. 頭を中へ向けた小さな蝶を三羽、輪の形に並べた紋です。となりどうしの羽の先は、ふれそうでふれません。
- **左右の対い蝶 (`sayu-no-mukai-cho`).** Two butterflies from above, facing each other from the left and the right, their wings making a circle. 上から見た二羽の蝶が左右で向かい合い、羽で円を作る紋です。
- **源氏蝶 (`genji-cho`).** A butterfly from above, head down and tail fanned out, with a heart and four spots in each forewing. 頭を下に、尾を上に広げた蝶の紋です。前の羽に、ハートの形が一つと点が四つずつあります。
- **三つ寄せ蝶 (`mitsu-yose-cho`).** Three swallowtails from the side, gathered with their heads at the middle. 横から見た三羽の揚羽蝶が、頭を真ん中に寄せた紋です。

## [1.22.0] - 2026-12-23

### Added

- **Warrior houses.** The manifest exports `WARRIOR_HOUSES`, with short descriptions in English and Japanese and sources for each confirmed crest. 武家の短い紹介を英語と日本語で加え、確認できた家紋ごとに出典を付けました。 Each house has an `id`, a record's family entry carries it as `house` for the confirmed links, and `warriorHouse`, `houseCrests` and `crestHouses` look them up, so match on the id and not on the name. 武家ごとに `id` を付けました。確認できた組み合わせでは、家紋の記録にも同じ `id` が `house` として入ります。名前ではなく `id` で調べてください。
- **38 new crests from the 1892 crest book,** listed below. 1892年の紋帳から描いた新しい紋38個を、下に並べました。
- **抱き河骨 (`daki-kohone`).** Two folded leaves embrace an upright flower inside a thread ring. Drawn from frame 33 of the 1892 crest book. 糸輪の中で、二枚の葉がまっすぐ立つ花を抱く紋です。1892年の紋帳の33コマから描きました。
- **枝河骨 (`eda-kohone`).** A branch with six flowers, two leaves, a bud and a tendril. Drawn from frame 33 of the 1892 crest book. 六つの花と二枚の葉、つぼみと蔓の付いた枝の紋です。1892年の紋帳の33コマから描きました。
- **三つ追い河骨 (`mitsu-oi-kohone`).** Three long leaves on bent stalks chase one another round a disc. Drawn from frame 33 of the 1892 crest book. 曲がった茎の先の三枚の葉が、丸のまわりを追いかける紋です。1892年の紋帳の33コマから描きました。
- **三つ蔓河骨 (`mitsu-tsuru-kohone`).** Three leaves and three curling shoots grow from a ring of vine. Drawn from frame 33 of the 1892 crest book. 蔓の輪から三枚の葉と三本の巻いた蔓が出る紋です。1892年の紋帳の33コマから描きました。
- **捻じ沢瀉 (`neji-omodaka`).** Five curled arrowhead leaves turn round a disc. Drawn from frame 14 of the 1892 crest book. 五枚の沢瀉の葉が、先を丸く曲げて中心のまわりを回る紋です。1892年の紋帳の14コマから描きました。
- **子持ち葉抱き沢瀉 (`komochiba-daki-omodaka`).** Two arrowhead leaves embrace a flowering stem with a young leaf in front. Drawn from frame 14 of the 1892 crest book. 二枚の沢瀉の葉で花の茎を抱き、手前に小さな葉を一枚重ねた紋です。1892年の紋帳の14コマから描きました。
- **割り沢瀉 (`wari-omodaka`).** An arrowhead leaf split in two, with a flowering sprig on each side of the split. Drawn from frame 14 of the 1892 crest book. 一枚の沢瀉の葉を左右に割り、割れ目に花の枝を立てた紋です。1892年の紋帳の14コマから描きました。
- **梅形沢瀉 (`ume-nari-omodaka`).** Five arrowhead leaves close a plum outline, with open kites between them. Drawn from frame 14 of the 1892 crest book. 五枚の沢瀉の葉で梅の形を作り、葉の間を凧形に抜いた紋です。1892年の紋帳の14コマから描きました。
- **御幣雲 (`gohei-gumo`).** A gohei wand with two folded paper streamers leans out of a curl of cloud, inside a round bank of clouds with scrolls and streaks. Drawn from frame 27 of the 1892 crest book. 渦とすじのある雲の輪の中で、二本の紙垂を付けた御幣が、巻いた雲から斜めに立ち上がります。 1892年の紋帳の27コマから描きました。
- **八重雲 (`yae-gumo`).** Five scalloped cloud banks lap one over the next round the circle, with a scrolling rosette of smaller cloud on top of them in the middle. Drawn from frame 27 of the 1892 crest book. 波打つ縁の雲五つが、順にとなりへ重なりながら円く並びます。その真ん中の上に、渦を巻く小さな雲を重ねます。 1892年の紋帳の27コマから描きました。
- **巴雲 (`tomoe-gumo`).** One broad cloud with a scalloped edge winds inward to a single curl, and narrow streaks follow the turn. Drawn from frame 27 of the 1892 crest book. 縁が波打つ大きな雲が、内側へ巻き込んで一つの渦になります。その巻きに沿って細いすじが流れます。 1892年の紋帳の27コマから描きました。
- **三つ重ね掛け雲 (`mitsu-kasane-kake-gumo`).** Three cloud banks overlap around a small open centre. Each has one curled end and two following streaks. Drawn from frame 27 of the 1892 crest book. 雲三つを、小さな白い中心のまわりに重ねます。それぞれに巻き一つと、それに沿うすじ二本を入れます。 1892年の紋帳の27コマから描きました。
- **中輪に立ち波 (`chuwa-ni-tachi-nami`).** Inside the medium ring, four tiers of waves rise with their curled tips opening outward. The largest pair stands at the foot. Drawn from frame 23 of the 1892 crest book. 中輪の中に、外向きに巻く波を四段立てます。いちばん大きな左右の波を足元に置きます。 1892年の紋帳の23コマから描きました。
- **踊り波 (`odori-nami`).** A group of slender curling waves rises above five running banks of water in a thin ring. Drawn from frame 23 of the 1892 crest book. 細い輪の中で、五段の波筋の上に巻き上がる細い波を並べます。 1892年の紋帳の23コマから描きました。
- **三つ割り波 (`mitsuwari-nami`).** Three equal groups of waves divide the circle, five waves to a group. A long bank curls in at the middle, a second large curl follows it, and three smaller waves close the group. Drawn from frame 23 of the 1892 crest book. 同じ形の波の組三つで円を三つに割ります。一組は五つの波です。長い波が中心で巻き、大きな波頭がもう一つ続き、小さな波三つがその後ろに並びます。 1892年の紋帳の23コマから描きました。
- **追い掛け波 (`oikake-nami`).** Nine waves chase each other round an open centre. Each ends in a large round curl, lies over the wave behind it, and carries a scalloped band of foam on its inner side. Drawn from frame 23 of the 1892 crest book. 九つの波が、白く開いた中心のまわりを追い掛け合います。どの波も先が大きく丸く巻き、後ろの波の上に重なります。内側には波形の泡の帯が付きます。 1892年の紋帳の23コマから描きました。
- **向かい波 (`mukai-nami`).** Pairs of inward-curling waves face each other in four tiers. The lowest pair joins in a broad swell with white waterlines inside it. Drawn from frame 23 of the 1892 crest book. 内向きに巻く波を左右から向かい合わせ、四段に重ねます。いちばん下の二つは広いうねりでつながり、その中に白い波の線を引きます。 1892年の紋帳の23コマから描きました。
- **抱き粟 (`daki-awa`).** Two millet plants with four ears and long blades embrace in a circle. Vectorised from frame 35 of the 1892 crest book. 穂が四本ある二本の粟が、長い葉と一緒に抱き合って円を作る紋です。1892年の紋帳の35コマから描き起こしました。
- **二つ稲 (`futatsu-ine`).** Two bound rice sheaves bow round an open centre. Drawn from frame 5 of the 1892 crest book. 結んだ稲の束二つが円を作る紋です。1892年の紋帳の5コマから描きました。
- **二葉葵 (`futaba-aoi`).** Two hollyhock leaves hang from arching stalks on one twig. Vectorised from frame 36 of the 1892 crest book. 一本の小枝から弓なりに伸びた茎に、葵の葉が二枚下がる紋です。1892年の紋帳の36コマから描き起こしました。
- **丸に左離れ葵 (`maru-ni-hidari-hanare-aoi`).** Three hollyhock leaves on a split foot stand inside a ring. Drawn from frame 36 of the 1892 crest book. 輪の中で、白い線で分けた根もとから葵の葉が三枚立つ紋です。1892年の紋帳の36コマから描きました。
- **一つ蔓葵 (`hitotsu-tsuru-aoi`).** Two vines curl into a circle round one upright hollyhock leaf. Vectorised from frame 36 of the 1892 crest book. 二本の蔓が輪になり、中に葵の葉が一枚立つ紋です。1892年の紋帳の36コマから描き起こしました。
- **変わり四つ粟 (`kawari-yotsu-awa`).** Four hollow millet heads stand round an open cross. Vectorised from frame 35 of the 1892 crest book. 中を抜いた粟の穂四つが十字形のすき間を囲む紋です。1892年の紋帳の35コマから描き起こしました。
- **花付き二葉葵 (`hanatsuki-futaba-aoi`).** A two-leaved hollyhock with a flower, a small leaf and a spray of buds. Vectorised from frame 36 of the 1892 crest book. 葉が二枚の葵に、花と小さな葉とつぼみの房が付いた紋です。1892年の紋帳の36コマから描き起こしました。
- **竹輪に三階松 (`takewa-ni-sangai-matsu`).** A pine with two crowns stands inside a ring of six bamboo lengths. Drawn from frame 31 of the 1892 crest book. 六本の竹をつないだ輪の中に、二段の松が立つ紋です。1892年の紋帳の31コマから描きました。
- **切竹笹 (`kiri-take-zasa`).** A cut bamboo cane with two joints carries two sprays of five leaves and small bare twigs. Vectorised from frame 37 of the 1892 crest book. 節の二つある切り竹に、五枚葉の笹が二か所と、葉のない小枝が付いた紋です。1892年の紋帳の37コマから描き起こしました。
- **丸に割り柊 (`maru-ni-wari-hiiragi`).** Two holly leaves with crossed stalks face each other round a pointed opening, inside a ring. Vectorised from frame 44 of the 1892 crest book. 輪の中で、軸を交わらせた柊の葉二枚が向かい合う紋です。1892年の紋帳の44コマから描き起こしました。
- **親子鳩 (`oyako-bato`).** Facing doves beneath a chrysanthemum, from frame 8 of the 1892 crest book. 1892年の紋帳の8コマから、菊の下で向かい合う二羽の鳩を描きました。
- **稲荷鳩 (`inari-bato`).** A standing dove in profile, from frame 8 of the 1892 crest book. 1892年の紋帳の8コマから、立った鳩の横姿を描きました。
- **向かい海老 (`mukai-ebi`).** Two lobsters facing each other, turned half a circle apart with their feelers curved through the centre, from frame 43 of the 1892 crest book. 1892年の紋帳43コマから、半回転して向かい合い、中央へ触角を曲げる二尾の海老を描きました。
- **蓬莱亀 (`horai-kame`).** A diagonal turtle with staggered shell plates and a swept, pointed mantle, from frame 19 of the 1892 crest book. 1892年の紋帳19コマから、模様が段違いに並ぶ甲羅と、先のとがった蓑毛を持つ斜め向きの亀を描きました。
- **三つ割り撫子 (`mitsuwari-nadeshiko`).** Three pinks meet along stepped, toothed seams. Their half-round hearts face out, and narrow veins fan inward from each heart. From frame 24 of the 1892 crest book. 1892年の紋帳の24コマから描きました。撫子三輪を段のあるぎざぎざの境で合わせます。半円形の花芯を外に向け、細い筋を花芯から内側へ広げます。
- **追い掛け菱杜若 (`oikake-bishi-kakitsubata`).** Two irises sit across a rounded lozenge. Leaf blades turn sharply down from the top corner and up from the bottom corner. The petals have pale teardrop marks. From frame 17 of the 1892 crest book. 1892年の紋帳の17コマから描きました。丸みのある菱に杜若を二輪置きます。葉は菱の上下の角から折り返し、花びらに白いしずく形を残します。
- **折り杜若 (`ori-kakitsubata`).** A bent spray of iris with one open flower and one partly closed flower, from frame 17 of the 1892 crest book. 1892年の紋帳の17コマから、開いた花と半開きの花が付く折り杜若を描きました。
- **枝丸の瓢 (`eda-maru-no-hisago`).** A gourd vine that curls into a circle, from frame 44 of the 1892 crest book. 1892年の紋帳の44コマから、枝が円をなす瓢の紋を描きました。
- **三つ寄せ梨の花 (`mitsu-yose-nashi-no-hana`).** Three pear blossoms, each with two long and two short petals over four rounded lobes, from frame 24. 紋帳の24コマから、長短二枚ずつの花びらを丸い裂片四枚に重ねた梨の花を三つ描きました。
- **鳥兜 (`torikabuto`).** The bird helmet of court dance, from frame 10 of the 1892 crest book. 1892年の紋帳の10コマから、舞楽でかぶる鳥兜を描きました。
- **銀杏菱 (`icho-bishi`).** Ginkgo lozenge from frame 5 of the 1892 crest book. 1892年の紋帳の5コマから銀杏菱を描きました。

### Changed

- **Family links.** Restored Asano's ringed crossed feathers, named Asano on the Geishu form, cited the plain crossed feathers, removed Fukushima from three scales, moved Hojo scales to the Odawara Hojo, and added Hatakeyama to two bars and Tsutsui to the plum bowl. 浅野・福島・北条・畠山・筒井と家紋の結びつきを見直しました。
- **A README in English and Japanese.** The tables of entry points and calls, the longer examples, the catalogue notes and the development commands moved to `docs/guides/reference/`. README を英語と日本語で書きました。エントリーと関数の表、長い使用例、家紋一覧の説明、開発用のコマンドは `docs/guides/reference/` に移しました。
- **The demo is written in TypeScript** and checked against the package's types. デモをTypeScriptで書き、パッケージの型に合っているか確認するようにしました。

## [1.21.0] - 2026-12-22

### Added

- **Catalogue translations in six languages.** Import `/i18n/fr`, `/i18n/de`, `/i18n/es`, `/i18n/ko`, `/i18n/zh-Hans` or `/i18n/zh-Hant` for `CREST_NAMES`, `MOTIF_FAMILY_NAMES`, `MOTIF_FAMILY_DESCRIPTIONS`, `CHAPTER_NAMES`, `TAG_NAMES` and `CREST_DESCRIPTIONS` (short visual descriptions of some crests). Each language has its own entry. Their types, `LocaleLanguage` and `LOCALE_LANGUAGES` come from `/manifest`. 紋の説明名、系統名とその説明、章名、タグ名、一部の紋の短い説明を六つの言語で読めます。言語ごとに読み込めます。型と言語の一覧は `/manifest` から読み込めます。
- **Which crest each book name matched.** The generated `docs/coverage/matches.json` gives, for each matched name in the 1892 crest book, the catalogue crest and how it matched (name, alias or reading). 紋帳の名前に対応する家紋と照合の種類を確認できる、自動生成の `docs/coverage/matches.json` を追加しました。

### Changed

- **Review sheets by language and family.** Each language has an index and a `CHANGED.md` with new or revised strings since the last release. Captions, controls and part names are beside the catalogue sheets. 翻訳の確認表を言語と系統ごとに分けました。各言語の目次から、前のリリース以降に加わった文や変わった文を確認できます。手順の文、操作ボタンの名前、部品名も同じ場所にあります。

### Fixed

- **A white line is ruled before the parts it crosses are filled.** The player now waits to fill a part until both edges of every white line that crosses it are on the page. This changes the steps of 63 crests: their order and their indices in `steps`, and in 45 of them the length of the animation, by up to a second and a half. Four of the 63 also have more steps than before. No finished drawing changes. `stepsOf()` no longer gives the steps of these 63 crests, so read them from `crestSteps()` or `/steps/<id>`. Their steps are written out in 62 of the `/steps` modules, which grow by 1.2 KB on average and 7.5 KB at most (compressed, they are no bigger on average); the 18 `/steps` modules that work their steps out as they load grow by about 6 KB each (2 KB compressed). 白い線の両側の縁を引いてから、その線が横切る部分を塗るようにしました。63の紋で、`steps` の中の順番と番号が変わります。そのうち45の紋では、アニメーションの長さも最大で約1.5秒変わります。4つの紋では手順の数が増えます。完成した紋は変わりません。この63の紋の手順は `stepsOf()` では作れなくなったので、`crestSteps()` か `/steps/<id>` から読んでください。このうち62の紋は `/steps` のファイルに手順をそのまま書くため、ファイルが平均で1.2 KB、最大で7.5 KB大きくなります（圧縮すると、平均では大きくなりません）。読み込むときに手順を計算する18の `/steps` のファイルは、それぞれ約6 KB大きくなります（圧縮すると約2 KB）。
- **The flower counts in six English paulownia names.** `gosan-no-kiri`, `gosan-oni-kiri`, `maru-ni-gosan-oni-kiri`, `kage-gosan-no-kiri` and `kokumochi-gosan-no-kiri` now say three-five-three, and `goshichi-no-kiri` says five-seven-five. 桐の紋六つの英語名で、花の数を直しました。五三桐の五つは「3・5・3」、五七桐は「5・7・5」です。
- **22 part names in six languages.** They were missing in Simplified and Traditional Chinese, German, French, Spanish and Korean, and are now there. 六つの言語で抜けていた部品名22件を加えました。
- **`termName("book")` and `termName("variant")`** return the name of the origin instead of the id. `termName("book")` と `termName("variant")` は、id ではなく出どころの名前を返すようになりました。

## [1.20.0] - 2026-12-22

### Added

- **Bilingual tags for every crest.** Search for kinds of motifs such as birds or flowers, filter with `findCrests({ tag })`, and get labels from `TAGS` and counts from `facets().tags`. すべての家紋に日英のタグを追加しました。「鳥」や「花」など、紋の題材の種類で検索したり、タグで絞り込んだりできます。タグの名前は `TAGS`、家紋の数は `facets().tags` で取得できます。

### Changed

- **Guide lines are thinner and lighter.** The underdrawing is ruled at 0.4 instead of 0.8 and shown fainter, so the inked outline stands clear of it in a busy crest. 下書きの線を細く（0.8から0.4へ）、薄くしました。線の多い紋でも、墨の輪郭がはっきり見えます。
- **The step note for a white line** now reads "Rule the two edges of the white line" (白い線の両側を引く).
- **The catalogue has an Origin column.** `docs/catalogue.md` says `book` for a crest with a cell of its own in the 1892 crest book and `variant` for one with none, in a column of its own instead of a mark beside the id. 一覧（`docs/catalogue.md`）に出どころの列を加えました。紋帳に図のある紋は `book`、ない紋は `variant` です。

### Fixed

- **A white line is never inked.** The player used to draw each white line as a black bar as wide as the line and take it away at the fill. It now rules the line's two edges, thin, and the strip between them stays paper from the first stroke to the finished crest. This shows in the 590 crests that have white lines; no finished drawing changes. これまでは白い線を、その幅の黒い線で引いてから、塗るときに消していました。今は線の両側だけを細く引き、その間は最初から最後まで紙の白のままです。白い線のある590の紋で変わります。完成した紋は変わりません。
- **A guide line is struck once.** Where a part is turned to another place, a guide that lands on one already there is not struck again, so lines through the centre no longer build up darker and thicker than the rest. 回した先で、すでにある線と同じ場所に重なる下書きの線は、もう一度引きません。中心を通る線だけが濃く太くなることがなくなりました。
- **覗き梅鉢 (`nozoki-umebachi`) is redrawn from its cell.** The bottom of the crest had been misread: it showed thin loose rays where frame 24 of the 1892 crest book has a round heart on the ring and a fan of five broad cells parted by four white lines. The heart and the five cells are now drawn as the cell has them. 輪の下の部分を読みちがえていました。細いしべではなく、1892年の紋帳の24コマの図のとおり、輪の上の丸い芯と、四本の白い線で分けた五つの広い区画の扇を描き直しました。
- **才槌菱 (`saizuchi-bishi`) counts 52 guide lines, not 51.** Two lines exactly a twentieth apart were counted as one. ちょうど二十分の一だけ離れた二本の線を一本と数えていました。

## [1.19.0] - 2026-12-22

### Added

- **二葉振り分け葵 (`futaba-furiwake-aoi`).** Two hollyhock leaves side by side in a ring, one tip up and one tip down, each on a stalk that sweeps round into the ring, from frame 36 of the 1892 crest book. 1892年の紋帳の36コマから、輪の中に葵の葉を二枚、上向きと下向きに並べ、それぞれの茎が弧を描いて輪につながる紋を描きました。
- **花付き五つ葵 (`hanatsuki-itsutsu-aoi`).** Five hollyhock leaves around a round centre with a flower between each pair, from frame 37 of the 1892 crest book. 1892年の紋帳の37コマから、丸い中心のまわりに葵の葉を五枚置き、葉の間に花を一つずつ置いた紋を描きました。
- **細輪に花立ち葵 (`hosowa-ni-hana-tachi-aoi`).** A standing hollyhock in flower inside a ring: a star flower on an upright stem, a bud above it and a leaf on a curved branch each side, from frame 36 of the 1892 crest book. 1892年の紋帳の36コマから、輪の中に、まっすぐな茎の先に星形の花とつぼみをつけ、左右の曲がった枝に葉を一枚ずつつけた立ち葵を描きました。
- **立ち葵菱 (`tachi-aoi-bishi`).** A standing hollyhock drawn to fill a lozenge: three leaves, and a foot that comes to a point at the bottom, from frame 36 of the 1892 crest book. 1892年の紋帳の36コマから、三枚の葉と、下で一点にとがる根元で菱形におさめた立ち葵を描きました。
- **五つ剣葵 (`itsutsu-ken-aoi`).** Five hollyhock leaves around a round centre with a sword between each pair, from frame 36 of the 1892 crest book. 1892年の紋帳の36コマから、丸い中心のまわりに葵の葉を五枚置き、葉の間に剣を一本ずつ伸ばした紋を描きました。
- **糸輪に三つ紅葉 (`itowa-ni-mitsu-momiji`).** Three maple leaves with their tips to the centre and their cut stalks to a narrow ring, from frame 44 of the 1892 crest book. 1892年の紋帳の44コマから、細い輪の中で紅葉三枚の葉先を中心へ向け、短い茎を輪へ向けた紋を描きました。
- **葉付き菊菱 (`hatsuki-kiku-bishi`).** Half a chrysanthemum fanned from the lower corner of a lozenge, under three veined leaves, from the 菊びし cell (frame 40) of the 1892 crest book. 1892年の紋帳の40コマの「菊びし」から、菱の下の角から開く半分の菊と、その上の三枚の葉を描きました。
- **蘭菊 (`ran-giku`).** A chrysanthemum of long petals that twist and curl round an oval heart, vectorised from the らんきく cell (frame 39) of the 1892 crest book. 1892年の紋帳の39コマの「らんきく」から、細長い花びらがねじれて広がる菊を写し取りました。
- **浮線綾菊 (`fusen-ryo-giku`).** A twelve-petal chrysanthemum in a thin circle with four leaves, and four fans of chrysanthemum on the circle, of seven petals at the top and bottom and six at the sides, from frame 39 of the 1892 crest book. 1892年の紋帳の39コマから、細い輪の中に十二枚の花びらの菊と四枚の葉を置き、輪の上に扇の形の菊を四つ（上下は花びら七枚、左右は六枚）並べた紋を描きました。
- **浮線桜 (`fusen-zakura`).** A cherry blossom in a circle with four more blossoms looking in from the circle and a small bud between each pair, from frame 37 of the 1892 crest book. 1892年の紋帳の37コマから、円の真ん中に桜を置き、円の上下左右からも桜がのぞき、その間に小さなつぼみを置いた紋を描きました。
- **蕨桜 (`warabi-zakura`).** A cherry blossom whose five petals are bands that curl in at the tips like young bracken, from frame 15 of the 1892 crest book. 1892年の紋帳の15コマから、五枚の花びらを帯で描き、その先を蕨のように内へ巻いた桜の紋を描きました。
- **丸に三つ笹 (`maru-ni-mitsu-sasa`).** Three sprays of five bamboo-grass leaves in a ring, hanging from roots near the ring and meeting at the centre, each root with a forked twig, from frame 37 of the 1892 crest book. 1892年の紋帳の37コマから、輪の中に五枚葉の笹を三つ、根もとを外にして中心で合わせ、根もとに小枝を立てた紋を描きました。
- **丸に切竹笹 (`maru-ni-kiri-take-zasa`).** A cut bamboo cane in a thin ring, with five long leaves falling from its upper joint over a curved lower joint and a widening foot, from frame 37 of the 1892 crest book. 1892年の紋帳の37コマから、細い輪の中に切った竹を立て、上の節から五枚の長い葉を垂らし、下に曲がった節と広がった根もとを置いた紋を描きました。
- **吉田笹 (`yoshida-zasa`).** Six lengths of bamboo cane set end to end in a ring, with three fans of bamboo-grass leaves inside it and two sparrows flying with their beaks joined, from frame 38 of the 1892 crest book. 1892年の紋帳の38コマから、六本の竹を並べた輪の中に、三枚葉の笹を三つと、くちばしの先をつなげて飛ぶ二羽の雀を置いた紋を描きました。
- **違い大根 (`chigai-daikon`).** Two daikon with soft, wavy leaves, their roots crossed at the foot, from the ちがひ大根 cell (frame 20) of the 1892 crest book. 1892年の紋帳の20コマの「ちがひ大根」から、やわらかく波うつ葉の大根二本を、根を下で交差させて描きました。
- **抱き竹の丸 (`daki-take-no-maru`).** Two bamboo canes bent into one ring, their notched tips meeting at the top and their feet spliced below, each with three fans of leaves, from frame 37 of the 1892 crest book. 1892年の紋帳の37コマから、二本の竹を曲げて輪にし、上で先を合わせ、下でつなぎ、それぞれに葉の房を三つつけた紋を描きました。
- **三つ茶の実 (`mitsu-cha-no-mi`).** Three tea fruits turned towards the centre, their leaves and stalks following one circle, from the 三ッ茶のみ cell (frame 12) of the 1892 crest book. 1892年の紋帳の12コマの「三ッ茶のみ」から、実を中心へ向け、葉と茎の外側が一つの円になる三つ茶の実を描きました。
- **丸に葉付き茄子 (`maru-ni-ha-tsuki-nasu`).** An upright eggplant with a broad toothed leaf to each side, in a ring, measured from the 1892 book’s 丸ニ葉つきなすび cell (frame 24). 1892年の紋帳の24コマ「丸ニ葉つきなすび」から、輪の中に茄子を立て、左右に広い葉を付けた紋を測って描きました。
- **三つ寄せ蔓茄子 (`mitsu-yose-tsuru-nasu`).** Three round eggplants drawn together at the centre, their vines making the circle and ending in curled tendrils, measured from the 1892 book’s 三ッよせつるなすび cell (frame 24). 1892年の紋帳の24コマ「三ッよせつるなすび」から、丸い茄子を三つ中心に寄せ、蔓で円を作って先を巻いた紋を測って描きました。
- **三つ追い南天 (`mitsu-oi-nanten`).** Three nodes on a circle, each with two leaves along the rim, one long leaf pointing at the next node and a stem of seven berries, from frame 23 of the 1892 crest book. 1892年の紋帳の23コマから、円の上の三つの節それぞれに、円に沿う葉二枚、次の節へ向かう長い葉一枚、七つの実の枝一本を付けた紋を描きました。
- **三つ割り南天 (`mitsuwari-nanten`).** Three nodes on a circle, each with two leaves along the rim and one leaf to the centre, parting the circle in three, with a stem of seven berries in each part, from frame 23 of the 1892 crest book. 1892年の紋帳の23コマから、円の上の三つの節それぞれに、円に沿う葉二枚と中心へ向かう葉一枚を付けて円を三つに割り、それぞれの中に七つの実の枝を一本入れた紋を描きました。
- **亀甲南天 (`kikko-nanten`).** Six nandina leaves along the sides of a hexagon, tied by three clasps, round a rosette of four leaves and seventeen berries, from frame 23 of the 1892 crest book. 1892年の紋帳の23コマから、三つの留めで結んだ南天の葉六枚で亀甲を作り、中に葉四枚と十七の実を重ねた紋を描きました。
- **結び南天 (`musubi-nanten`).** Four leaves along a circle, tied at the top and the bottom, with a stem of seven berries hanging from the top node and one upright leaf between two stems of seven berries rising from the bottom node, from frame 23 of the 1892 crest book. 1892年の紋帳の23コマから、円に沿う葉四枚を上下の節で結び、上の節から七つの実の枝を一本下げ、下の節からまっすぐな葉一枚と七つの実の枝二本を立てた紋を描きました。
- **南天菱 (`nanten-bishi`).** Four leaves along the sides of a lozenge, tied at the top and the bottom corner, with two bunches of seven berries facing each other on flared stalks, from frame 23 of the 1892 crest book. 1892年の紋帳の23コマから、菱形の辺に沿う葉四枚を上下の角の節で結び、先の広がった軸に付けた七つの実の房二つを向かい合わせた紋を描きました。
- **一つ折れ芭蕉の丸 (`hitotsu-ore-basho-no-maru`).** One banana leaf coiled into a roundel, its stalk out at the lower right, measured from the 1892 book’s 一ッばせを丸 cell (frame 8). 1892年の紋帳の8コマ「一ッばせを丸」から、芭蕉の葉一枚を丸く巻き、葉柄を右下へ出した紋を測って描きました。
- **丸に違い柊 (`maru-ni-chigai-hiiragi`).** Two holly leaves crossed in a ring, the front leaf parted from the back one by a white line, from frame 44 of the 1892 crest book. 1892年の紋帳の44コマから、輪の中で柊の葉二枚を交差させた紋を描きました。前の葉と後ろの葉の間に白い線を入れます。
- **裏唐牡丹菱 (`ura-kara-botan-bishi`).** A peony seen from behind inside scrolling tendrils set as a lozenge, vectorised from the うら唐牡丹びし cell (frame 9) of the 1892 crest book, the right half mirrored from the left. 1892年の紋帳の9コマの「うら唐牡丹びし」から、裏から見た牡丹を菱の形の唐草で囲んだ紋を写し取りました。右半分は左半分を写した形です。
- **松竹梅竜胆 (`shochikubai-rindo`).** The leaf fan of 笹竜胆 with a plum blossom in place of its middle flower and a pine in place of each side flower, from frame 13 of the 1892 crest book. 1892年の紋帳の13コマから、笹竜胆の葉の上に、まん中の花の代わりに梅の花を、両側の花の代わりに松を置いた紋を描きました。
- **竜胆 (`rindo`).** The gentian wheel of frame 13 of the 1892 crest book: eight narrow leaves from a round hub to a ring, eight petals inside the ring, and large and small pointed flowers around it. 1892年の紋帳の13コマから、丸い中心から輪へ細い葉を八枚伸ばし、輪の内側に花びらを八枚、輪の外に大小の花を並べた竜胆を描きました。
- **三つ竜胆 (`mitsu-rindo`).** Three sprays of bamboo grass and gentian set with their flowers outward and their leaves meeting at the centre, from frame 13 of the 1892 crest book. 1892年の紋帳の13コマから、笹竜胆を三つ、花を外に、葉を中心に向けて置いた紋を描きました。
- **三つ笹竜胆 (`mitsu-sasa-rindo`).** Three sprays of bamboo grass and gentian inside a fine ring, with nine veined flowers standing outside it, from frame 13 of the 1892 crest book. 1892年の紋帳の13コマから、細い輪の中に笹竜胆の葉を三組置き、輪の外に筋のある花を九つ並べた紋を描きました。
- **細輪に花蕨 (`hosowa-ni-hana-warabi`).** Two upright fern loops round a heart with four pointed bars, in a thin ring, measured from the 1892 book’s 細ワ花ワらび cell (frame 15). 1892年の紋帳の15コマ「細ワ花ワらび」から、細い輪の中に蕨の輪を上下に立て、芯から先のとがった棒を四本出した紋を測って描きました。
- **追い掛け二つ亀 (`oikake-futatsu-kame`).** A large and a small turtle chasing each other inside a mantle of hair, from the 1892 book’s おひかけ二ッかめ cell (frame 19). 1892年の紋帳の19コマの「おひかけ二ッかめ」から、蓑毛の輪の中で大小二匹の亀が追い掛け合う追い掛け二つ亀を加えました。
- **三つ狂い蝶 (`mitsu-kurui-cho`).** Three butterflies with their heads together at the centre, from the 1892 book’s 三ッくるひてふ cell (frame 34). 1892年の紋帳の34コマの「三ッくるひてふ」から、三羽の蝶が頭を寄せ合う三つ狂い蝶を加えました。
- **蝶車 (`cho-guruma`).** Six butterfly wings turning as a wheel about a round hub, each with a curled feeler, from the 1892 book’s てふぐるま cell (frame 34). 1892年の紋帳の34コマの「てふぐるま」から、六枚の蝶の羽が車のように回る蝶車を加えました。
- **吉田蝶 (`yoshida-cho`).** Three fan-shaped butterflies round a wheel, from the 1892 book’s よし田てふ cell (frame 34). 1892年の紋帳の34コマの「よし田てふ」から、扇の形の蝶三羽が車を囲む吉田蝶を加えました。
- **中陰鶴の丸 (`chukage-tsuru-no-maru`).** One crane curled into a circle with its wings raised, drawn in bands between an outline and a shadow crest, from frame 21 of the 1892 crest book. 1892年の紋帳の21コマから、羽を上げて丸くなった一羽の鶴を、中くらいの太さの線で描きました。
- **織り四つ山形 (`yotsu-yamagata-ori`).** Four chevron bands woven in two pairs, two closing a lozenge and two with their points at the centre, from the second cell labelled 四ッ山がた in frame 28 of the 1892 crest book. 1892年の紋帳の28コマ「四ッ山がた」から、菱形を作る二つの山形と、先を中心で合わせた二つの山形を、上下に組んで描きました。
- **氷雪輪 (`kori-yukiwa`).** Two tiers of six pointed petals round a six-pointed star, in a toothed outline, from frame 41 of the 1892 crest book. 1892年の紋帳の41コマから、とがった花びらを六枚ずつ二重に重ね、まん中に六つの先を持つ星を置き、外の輪郭に歯を立てた紋を描きました。
- **丸雪輪 (`maru-yukiwa`).** A whole disc with twelve round bumps on its edge and a small white round under the crown of each wide bump, from the cell labelled ゆきワ in frame 41 of the 1892 crest book. 1892年の紋帳の41コマ「ゆきワ」から、縁に大小十二の丸い山が並び、大きい山ごとに小さな白い丸を抜いた、中まで塗った雪輪を描きました。
- **山谷の雪輪 (`yamatani-no-yukiwa`).** A star of six lozenges with a jagged leaf of ruled lines standing in each of its notches, from frame 41 of the 1892 crest book. 1892年の紋帳の41コマから、六つの菱の星のくぼみごとに、定規の線で作るぎざぎざの葉を立てた山谷の雪輪を描きました。
- **一つ綱錨 (`hitotsu-tsuna-ikari`).** One anchor inside a twisted rope ring whose ends cross at the foot and tie a bow at the anchor’s eye. Measured from frame 7 of the 1892 crest book. 1892年の紋帳7コマの「一ッつないかり」を測って描きました。撚り綱の輪の中に錨を一つ置き、綱の両端を下で交差させ、錨の環のところで蝶結びにします。
- **三つ割り錨 (`mitsu-wari-ikari`).** Three anchors split down the shank turn round a ring made of their shanks, each with a half-round eye on the ring. Measured from frame 7 of the 1892 crest book. 1892年の紋帳7コマの「三ッワリいかり」を測って描きました。柄で割った錨を三つ、柄を輪にして回し、それぞれ輪の上に半円の環を置きます。
- **四つ錨 (`yotsu-ikari`).** Two large anchors above and below and two small ones at the sides, their shanks meeting at a square block. Measured from frame 7 of the 1892 crest book. 1892年の紋帳7コマの「四ッいかり」を測って描きました。大きい錨を上下に、小さい錨を左右に置き、柄を真ん中の四角でつなぎます。
- **立烏帽子 (`tate-eboshi`).** The standing court cap with a cord and a loop on each side, from the 立ゑぼし cell (frame 42) of the 1892 crest book. 1892年の紋帳の42コマの「立ゑぼし」から、左右に紐と輪のある立烏帽子を描きました。
- **三つ末広 (`mitsu-suehiro`).** Three open fans turned about the centre in a fine ring, each with a broad straight stick, a fine bowed one and five stick ends behind its pivot, from the 1892 book’s 三ッ末ひろ cell (frame 35). 1892年の紋帳の35コマの「三ッ末ひろ」から、細い輪の中に開いた扇を三つ並べた三つ末広を加えました。扇にはそれぞれ、太くまっすぐな親骨と、細く少しふくらんだ親骨があり、要の後ろに五本の骨尻が開きます。
- **丸に違い鍵 (`maru-ni-chigai-kagi`).** Two crossed keys with square spiral heads in a ring, a cord with loops and knots joining their grips. Measured from frame 17 of the 1892 crest book. 1892年の紋帳17コマの「丸に違ひ鍵」を測って描きました。輪の中で鍵を二本交差させ、輪とひょうたん形の結びを付けた紐で持ち手をつなぎます。
- **三つ花守り (`mitsu-hana-mamori`).** An amulet of two crossed scrolls on a ring with a hooked band above, a ribbon on the right, a round-headed band on the left and a leaf below, from frame 31 of the 1892 crest book. 1892年の紋帳の31コマ「三ッ花まもり」から、輪の上で交差する二本の巻物に、上のかぎ形の帯、右のリボン、左の丸い頭の帯、下の葉をそえた守りを描きました。
- **たてまもり (`tate-mamori`).** An amulet of two upright scrolls held by a band with four-eyed lozenges, on a thin ring, with a hooked band above, a curled band on the left, a scalloped leaf on the right and two pointed lobes below, from frame 32 of the 1892 crest book. 1892年の紋帳の32コマ「たてまもり」から、四つ目の菱のある帯でとめた縦の巻物二本を細い輪に重ね、上のかぎ形の帯、左の巻いた帯、右の葉、下の二枚の葉をそえた守りを描きました。
- **重ね熨斗 (`kasane-noshi`).** Three noshi bundles laid over one another about a round knot, each a tied bundle of strips with a pointed panel at its head and a looped end hanging opposite it, from the 1892 book’s かさねのし cell (frame 26). 1892年の紋帳の26コマの「かさねのし」から、丸い結び目のまわりに三つの熨斗を重ねた重ね熨斗を加えました。熨斗はそれぞれ、帯で束ねた細い筋と先のとがった頭を持ち、その向かい側に輪になった端が下がります。
- **糸輪に丸袋 (`itowa-ni-maru-fukuro`).** A round drawstring bag with its cord tied in a bow, in a thread ring, from frame 32 of the 1892 crest book. 1892年の紋帳の32コマ「糸ワニ丸ふくろ」から、ひもをちょう結びにした丸い袋を糸輪の中に描きました。
- **三つ袋 (`mitsu-fukuro`).** Three drawstring bags, pouches to the middle and open mouths round the outside, from frame 32 of the 1892 crest book. 1892年の紋帳の32コマ「三ッふくろ」から、胴を中心に向け、口を外に開いた袋を三つ描きました。
- **割り掛け一本幣 (`warikake-ippon-hei`).** A single gohei wand whose paper steps outward in three blocks a side and hangs split into two strips under the first, from frame 10 of the 1892 crest book. 1892年の紋帳の10コマ「わりかけ一本へい」から、紙が左右に三段になり、一枚目の下で二本に分かれて下がる一本幣を描きました。
- **石持ち宝珠 (`kokumochi-hoju`).** A sacred jewel with its band of flames, white on a black disc, from the 石持ニほたま cell (frame 21) of the 1892 crest book. 1892年の紋帳の21コマの「石持ニほたま」から、黒い円に白く抜いた宝珠と炎を描きました。
- **丸に一つ鱗 (`maru-ni-hitotsu-uroko`).** One flat triangle in a ring, from frame 25 of the 1892 crest book. 1892年の紋帳の25コマから、輪の中に平たい三角形を一つ置いた紋を描きました。

### Changed

- **亀甲に花菱 (`kikko-ni-hanabishi`) and 三つ盛り亀甲に花菱 (`mitsumori-kikko-ni-hanabishi`) are redrawn from their cells in frame 41** of the 1892 crest book: the thick band is wider and the opening smaller, as the cells print them, and the flower is the cells' round flower of four equal petals with bold white stamens, where it had been a wide lozenge flower. The three shells stand exactly a third of a turn apart, with a white line of one width between each two. No number in them comes from a present-day picture now. 亀甲に花菱と三つ盛り亀甲に花菱を、1892年の紋帳の41コマの図から描き直しました。図のとおり、太い帯は広く、中の白いところは小さくなりました。花は、横に長い花菱から、図にある丸い花に変わりました。同じ大きさの花びら四枚に、太い白いしべのある花です。三つの亀甲は、ちょうど3分の1回転ずつ離して置き、あいだの白線はどれも同じ幅です。今の絵から取った数字は、もうありません。
- **丸に亀甲に花菱 (`maru-ni-kikko-ni-hanabishi`) takes the redrawn shell and flower of 亀甲に花菱**, measured from frame 41 of the 1892 crest book and made smaller to stand in the package's ring. 丸に亀甲に花菱の亀甲と花を、1892年の紋帳の41コマの図から描き直した「亀甲に花菱」のものに替え、このパッケージの輪に入るように小さくしました。
- **三つ盛り亀甲 (`mitsumori-kikko`) takes the redrawn bands of 三つ盛り亀甲に花菱**, measured from frame 41 of the 1892 crest book: a wider thick band and a smaller opening. 三つ盛り亀甲の帯を、1892年の紋帳の41コマの図から描き直した「三つ盛り亀甲に花菱」の帯に替えました。太い帯は広く、中の白いところは小さくなりました。
- **糸輪に三つ盛り亀甲に花菱 (`itowa-ni-mitsumori-kikko-ni-hanabishi`) takes the redrawn shells and flowers of 三つ盛り亀甲に花菱**, measured from frame 41 of the 1892 crest book and made smaller to stand in its thin ring, its three outer corners the same white from the ring. 糸輪に三つ盛り亀甲に花菱の亀甲と花を、1892年の紋帳の41コマの図から描き直した「三つ盛り亀甲に花菱」のものに替え、細い輪に入るように小さくしました。外側の三つの角は、どれも輪から同じ白だけ離れています。
- **亀甲に三つ柏 (`kikko-ni-mitsu-gashiwa`) takes the redrawn shell of 亀甲に花菱**, measured from frame 41 of the 1892 crest book; its three oak leaves are a little smaller, their tips 41 from the centre where they were 44, and their white veins keep their width, 0.73. 亀甲に三つ柏の亀甲を、1892年の紋帳の41コマの図から描き直した「亀甲に花菱」の亀甲に替えました。三枚の柏の葉は少し小さくなりました（葉の先は、中心から44だったものが41になりました）。白い葉脈の幅は、0.73のまま変えていません。
- **丸に蔦 (`maru-ni-tsuta`): the leaf is sized by the package's ring rule** (construction rule 6), its farthest point at the ring's white, so it is about 6% larger. The notes of 丸に蔦 and 丸に九枚笹 (`maru-ni-kumai-zasa`) now say that the ring and the size in it are the package's, and how each cell differs; no number in them comes from a present-day picture. The drawing of 丸に九枚笹 is unchanged. 丸に蔦の葉を、このパッケージの輪の決まり（ルール6）の大きさにしました。葉のいちばん外の点が、輪の内側の白にとどきます（約6％大きくなります）。丸に蔦と丸に九枚笹の注記に、輪と大きさはこのパッケージの決まりであることと、紋帳の図とのちがいを書きました。今の絵から取った数字はありません。丸に九枚笹の絵は変わっていません。
- **`NOTICE.md` states what the drawings are now.** The two tortoise-shell crests redrawn from frame 41 and the two ringed plants no longer name present-day pictures; a paragraph that stood twice stands once; the tomoe and the hawk feathers are named as redrawn from the book; the opening no longer says that no share-alike source is used without naming the kept crests; the entry of 千鳥 (`chidori`) says that its construction follows a modern drawing manual; 丸に三つ盛り亀甲に花菱 (`maru-ni-mitsumori-kikko-ni-hanabishi`) is stated plainly as still using its old picture-derived bands; and 丸に抱き茗荷 (`maru-ni-daki-myoga`) leaves the list of crests measured from present-day pictures, because its ring and its size in the ring are the package's standard ones.
- **織田木瓜 (`oda-mokko`): the file header and the note agree on its source.** The drawing is measured from the two five-lobed cells in frame 28 of the 1892 crest book, with a present-day picture read for comparison only. The note counts the cells' columns from the right, as the source does, gives the book's readings of the centre ring and the stamens, and says, with a note in both languages, that the white ring round the centre disc is a width set here and still to be settled against the cells. No shape changed.
- **The book index names frame 42, left page, row 2, column 4 as 立烏帽子**, the standing court cap its label 立ゑぼし and its picture show, not a palm (立ち棕櫚). The name list (`docs/coverage/kamon.json`) loses the palm entry and cites the cell under 立て烏帽子. 紋帳の索引で、42コマ左頁の二段目・四列目を立烏帽子に直しました。札は「立ゑぼし」で、絵も烏帽子です。

## [1.18.0] - 2026-12-21

### Added

- **瓢箪 (`hyotan`).** The single gourd with no ring, a variant: the gourd of the 1892 book’s 丸にひようたん cell (frame 44), measured again from the cell. 1892年の紋帳に図のない「瓢箪」を、44コマの「丸にひようたん」の瓢箪を輪なしで描いた「紋帳にない紋」として加えました。
- **平角 (`hira-kaku`).** The flat square frame, a variant: the 1892 book’s すみたち角 frame (frame 19) set with its sides level and upright. 1892年の紋帳に図のない「平角」を、19コマの「すみたち角」の枠を平らに置いた「紋帳にない紋」として加えました。
- **笠 (`kasa`).** The woven hat and ties of the 1892 book’s 丸にかさ cell (frame 16) drawn without the ring: a variant, since the book has no cell for the hat alone. 1892年の紋帳の16コマ「丸にかさ」の笠と紐を、輪なしで描きました。紋帳にこの紋そのものの図はないので、「紋帳にない紋」です。
- **糸巻 (`itomaki`).** One thread spool, the outermost of the 1892 book’s nested 三ッ入子いとまき (frame 7): a variant, since the book has no cell for a single spool. 1892年の紋帳の7コマ「三ッ入子いとまき」のいちばん外の糸巻を、一つだけ描きました。紋帳にこの紋そのものの図はないので、「紋帳にない紋」です。
- **鍵 (`kagi`).** The key and cords of the 1892 book’s 丸ニ一ッかぎ cell (frame 17) drawn without the ring: a variant, since the book has no cell for the key alone. 1892年の紋帳の17コマ「丸ニ一ッかぎ」の鍵と紐を、輪なしで描きました。紋帳にこの紋そのものの図はないので、「紋帳にない紋」です。
- **額 (`gaku`).** The wavy-edged plaque of the 1892 book’s そのべがく cell (frame 19) drawn without the ring: a variant, since the book has no cell for a plain plaque alone. 1892年の紋帳の19コマ「そのべがく」の額を、輪なしで描きました。紋帳にこの紋そのものの図はないので、「紋帳にない紋」です。
- **うねり亀甲 (`uneri-kikko`).** Three open tortoise-shell bands woven in a thin ring, each over one neighbour and under the other, from frame 41 of the 1892 crest book. 1892年の紋帳の41コマから、細輪の中で三つの開いた亀甲が組み合う紋を描きました。どの亀甲も、となりの一つの上を通り、もう一つの下をくぐります。
- **打ち締め環抜き (`uchishime-kannuki`).** A square nail puller with a level bar driven through its hole, from frame 27 of the 1892 crest book. 1892年の紋帳の27コマから、角で立てた釘抜の穴に横向きの棒を通した紋を描きました。
- **鉞 (`masakari`).** One battle axe, one of the two of the 1892 book’s 細二本まさかり cell (frame 30), without the ring: a variant, since the book has no cell for an axe alone. 1892年の紋帳の30コマ「細二本まさかり」の鉞一本を、輪なしで描きました。紋帳にこの紋そのものの図はないので、「紋帳にない紋」です。
- **鍬形 (`kuwagata`).** One helmet horn with its circle, the horn of the 1892 book’s 三ッ違ひくはがた cell (frame 28), alone and upright: a variant, since the book has no cell for a single horn. 1892年の紋帳の28コマ「三ッ違ひくはがた」の鍬形一つを、まっすぐ立てて描きました。紋帳にこの紋そのものの図はないので、「紋帳にない紋」です。
- **二つ釘締め環抜き (`futatsu-kugishime-kannuki`).** Two linked square nail pullers with a level bar driven through both holes, from frame 27 of the 1892 crest book. 1892年の紋帳の27コマから、鎖の輪のように組んだ二つの釘抜の穴に横向きの棒を通した紋を描きました。
- **板屋貝 (`itayagai`).** The single scallop with no ring, a variant: the 1892 crest book prints it only in a ring (frame 7), and this is that scallop without the ring. 1892年の紋帳に図のない「板屋貝」を、7コマの「中ワニ一ッいたや貝」の板屋貝を輪なしで描いた「紋帳にない紋」として加えました。
- **一つ河骨 (`hitotsu-kohone`), a variant.** The leaf and stalk of 丸に一つ河骨 (frame 33, 丸ニ一ッこうほね) without the ring, enlarged and centred; the book has no cell for it. 1892年の紋帳に図のない変わり形です。33コマの「丸ニ一ッこうほね」から描いた「丸に一つ河骨」の葉と茎を、輪なしで大きくしてまん中に置きました。
- **氷の雪輪 (`kori-no-yukiwa`).** Six points on a circle joined by six hollow arcs of the same radius, from the 氷のゆきワ cell (frame 41) of the 1892 crest book. 1892年の紋帳の41コマの「氷のゆきワ」から、円の上の六つの点を、同じ半径の内へへこむ弧六本でつないだ紋を描きました。
- **中輪切り込み (`chuwa-kirikomi`).** A medium ring round a hexagonal band and six shell panels parted by white lines, from the 中ワ切込 cell (frame 41) of the 1892 crest book. 1892年の紋帳の41コマの「中ワ切込」から、中輪の中に、六角形の帯と、白い線で分けた六つの亀甲形の面を描きました。
- **丸字の十文字 (`maruji-no-jumonji`).** A cross and the broad ring round it as one piece, with four quarter-round openings, from the 丸字の十文字 cell (frame 42) of the 1892 crest book. 1892年の紋帳の42コマの「丸字の十文字」から、十文字とまわりの太い輪が一つになり、四つの白いところが残る紋を描きました。
- **三本杉 (`sanbon-sugi`), a variant.** The three cedars of 丸に三本杉 (frame 45, 丸に三本杉) without the ring, 1.14 times as large; the book has no cell for it. 1892年の紋帳に図のない変わり形です。45コマの「丸に三本杉」の三本の杉を、輪なしで1.14倍にしました。
- **山文字 (`yama-moji`), a variant.** The character of 細輪に山の字 (frame 29, 細ワニ山の字) without the ring, 1.14 times as large; the book has no cell for it. 1892年の紋帳に図のない変わり形です。29コマの「細ワニ山の字」の字を、輪なしで1.14倍にしました。
- **一つ柊 (`hitotsu-hiiragi`), a variant.** One leaf of 丸に並び柊 (frame 44, 丸にならび柊) alone on the centre line with its whole stalk, without the ring; the book has no cell for it. 1892年の紋帳に図のない変わり形です。44コマの「丸にならび柊」の葉一枚を、輪なしで中心線の上に立てました。
- **筋入り三つ巴 (`suji-iri-mitsu-domoe`).** A three-tomoe round with splayed ribs and a round hub, from frame 8 of the 1892 crest book. 1892年の紋帳の8コマから、扇状の筋と丸い中心を持つ三つ巴を描きました。
- **中輪に提灯桐 (`chuwa-ni-chochin-giri`).** Lantern-shaped paulownia with four openings and a scalloped band from frame 11 of the 1892 crest book. 1892年の紋帳の11コマから、四つの穴と波形の帯を持つ提灯桐を描きました。
- **包み梅 (`tsutsumi-ume`).** Six plum blossoms and two buds over folded wrapping from frame 25 of the 1892 crest book. 1892年の紋帳の25コマから、包みに梅の花六つと蕾二つを添えた紋を描きました。
- **月に七つ星 (`tsuki-ni-nanatsu-boshi`).** Crescent with seven linked discs and a small pendant from frame 23 of the 1892 crest book. 1892年の紋帳の23コマから、七つの星を結ぶ線と小さな飾りを添えた三日月を描きました。
- **立ち花桔梗 (`tachi-hana-kikyo`).** Standing balloon flowers from frame 41 of the 1892 crest book. 1892年の紋帳の41コマから、立ち花桔梗を描きました。
- **重ね立ち桔梗 (`kasane-tachi-kikyo`).** Layered standing balloon flowers from frame 41 of the 1892 crest book. 1892年の紋帳の41コマから、重ね立ち桔梗を描きました。
- **角枠に小花桔梗 (`kaku-kobana-kikyo`).** Small balloon flowers in a stepped frame from frame 41 of the 1892 crest book. 1892年の紋帳の41コマから、角枠に小花桔梗を描きました。
- **横見花桔梗 (`yokomi-hana-kikyo`).** Balloon flower seen from the side from frame 40 of the 1892 crest book, with a motif of its own, 横見桔梗 (`bellflower-side`). 1892年の紋帳の40コマから、横見花桔梗を描きました。図柄は新しい「横見桔梗」です。
- **開き咲き桔梗 (`hirakisaki-kikyo`).** Open balloon flower from frame 40 of the 1892 crest book. 1892年の紋帳の40コマから、開き咲き桔梗を描きました。
- **三つ寄せ元見桔梗 (`mitsu-yose-kikyo-profile`).** Three gathered balloon flower backs from frame 40 of the 1892 crest book. 1892年の紋帳の40コマから、三つ寄せ元見桔梗を描きました。
- **違い桔梗 (`chigai-kikyo`).** Crossed balloon flowers from frame 41 of the 1892 crest book. 1892年の紋帳の41コマから、違い桔梗を描きました。
- **桔梗枝丸 (`kikyo-eda-maru`).** Balloon flower branch round from frame 40 of the 1892 crest book. 1892年の紋帳の40コマから、桔梗枝丸を描きました。
- **離れ三つ巴 (`hanare-mitsu-domoe`).** Three separated round tomoe from its own frame 11 cell in the 1892 crest book. 1892年の紋帳の11コマの図から、離れ三つ巴を描きました。
- **組み巴 (`kumi-tomoe`).** Interlaced tomoe from its own frame 11 cell in the 1892 crest book. 1892年の紋帳の11コマの図から、組み巴を描きました。
- **子持ち三つ巴 (`komochi-mitsu-domoe`).** Three tomoe with children from its own frame 11 cell in the 1892 crest book. 1892年の紋帳の11コマの図から、子持ち三つ巴を描きました。
- **細三つ巴 (`hoso-mitsu-domoe`).** Three slender tomoe from its own frame 11 cell in the 1892 crest book. 1892年の紋帳の11コマの図から、細三つ巴を描きました。
- **三つ寄せ茗荷 (`mitsu-yose-myoga`).** Three gathered myoga from its own cell in frame 42 of the 1892 crest book. 1892年の紋帳の42コマから、三つ寄せ茗荷を描きました。
- **茗荷菱 (`myoga-bishi`).** Myoga lozenge from its own cell in frame 42 of the 1892 crest book. 1892年の紋帳の42コマから、茗荷菱を描きました。
- **三つ茗荷崩し (`mitsu-myoga-kuzushi`).** Three stylized myoga from its own cell in frame 42 of the 1892 crest book. 1892年の紋帳の42コマから、三つ茗荷崩しを描きました。
- **一つ茗荷巴 (`hitotsu-myoga-tomoe`).** Single myoga whirl from its own cell in frame 42 of the 1892 crest book, with a motif of its own, 茗荷巴 (`ginger-whirl`). 1892年の紋帳の42コマから、一つ茗荷巴を描きました。図柄は新しい「茗荷巴」です。
- **三つ追い茗荷 (`mitsu-oi-myoga`).** Three chasing myoga from its own cell in frame 42 of the 1892 crest book. 1892年の紋帳の42コマから、三つ追い茗荷を描きました。
- **結び三つ茗荷 (`musubi-mitsu-myoga`).** Knotted three myoga from its own cell in frame 42 of the 1892 crest book. 1892年の紋帳の42コマから、結び三つ茗荷を描きました。
- **茗荷巴 (`myoga-tomoe`).** Myoga whirl from its own cell in frame 42 of the 1892 crest book. 1892年の紋帳の42コマから、茗荷巴を描きました。
- **違い茗荷 (`chigai-myoga`).** Crossed myoga from its own cell in frame 42 of the 1892 crest book. 1892年の紋帳の42コマから、違い茗荷を描きました。
- **稲垣茗荷 (`inagaki-myoga`).** Facing sprays and forked flower stalks from frame 42 of the 1892 crest book. 1892年の紋帳の42コマから、左右の茗荷と枝分かれする花茎を描きました。
- **三段松皮菱 (`sandan-matsukawa-bishi`).** A stepped lozenge from the distinct frame 43 cell in the 1892 crest book. 1892年の紋帳の43コマから、角が三段の菱を描きました。
- **三つ松皮菱（立体） (`mitsu-matsukawa-bishi-solid`).** Three stepped lozenges folded round a cube, from frame 43 of the 1892 crest book. 1892年の紋帳の43コマから、立方体に見える三つ松皮菱を描きました。
- **抱き橘 (`daki-tachibana`).** Two fruits between embracing leaves from frame 20 of the 1892 crest book. 1892年の紋帳の20コマから、抱き合う葉の間に実が二つ付く橘を描きました。
- **裏橘 (`ura-tachibana`).** Five pointed leaves around the plain reverse of the fruit, from frame 20 of the 1892 crest book. 1892年の紋帳の20コマから、実の裏を五枚の葉で囲む橘を描きました。
- **六角橘 (`rokkaku-tachibana`).** Three fruits in alternating corners of a hexagon, from frame 20 of the 1892 crest book. 1892年の紋帳の20コマから、六角の角一つおきに実を置く橘を描きました。
- **枝橘 (`eda-tachibana`).** A single fruit on a forked branch from frame 20 of the 1892 crest book. 1892年の紋帳の20コマから、枝分かれする橘の実を描きました。
- **光琳橘（左頁） (`korin-tachibana-left`).** The pointed crown and crossed branches of the left-page design, from frame 20 of the 1892 crest book. 1892年の紋帳の20コマ左頁から、とがった頂と交差する枝の橘を描きました。
- **結び橘 (`musubi-tachibana`).** Two facing fruits joined by an angular knot, from frame 20 of the 1892 crest book. 1892年の紋帳の20コマから、角張った結び目でつながる二つの橘を描きました。
- **三つ橘崩し (`mitsu-tachibana-kuzushi`).** Three inward-facing fruits round a small disc, from frame 20 of the 1892 crest book. 1892年の紋帳の20コマから、小さな丸を囲む橘の実三つを描きました。
- **花橘 (`hana-tachibana`).** Budding sprays over a tachibana fruit from frame 20 of the 1892 crest book. 1892年の紋帳の20コマから、橘の実とつぼみの枝を描きました。
- **折れの三つ組亀甲 (`ore-no-mitsu-kumi-kikko`).** Three point-up hexagonal bands, one above and two below, each linked through the other two, from the おれの三ッ組きつかう cell (frame 41) of the 1892 crest book. 1892年の紋帳の41コマの「おれの三ッ組きつかう」から、上に一つ、下に二つ置いた亀甲の帯三つが、たがいにつながる紋を描きました。
- **丸に一の字 (`maru-ni-ichi-no-ji`), a variant.** The brushed 一 of 長門三つ星一の字 (frame 9, 長門三ッ星一の字) alone in the package's medium ring; the book has no cell for it. 1892年の紋帳に図のない変わり形です。9コマの「長門三ッ星一の字」の一の字だけを、標準の中輪に入れました。
- **細麻の葉 (`hoso-asa-no-ha`).** The hemp leaf with slender points, its notches two fifths of the way out, from the 細あさの葉 cell (frame 35) of the 1892 crest book. 1892年の紋帳の35コマの「細あさの葉」から、切れ込みの深い、先の細い麻の葉を描きました。
- **丸に文 (`maru-ni-fumi`).** A folded letter in a ring, from frame 32 of the 1892 crest book. 1892年の紋帳の32コマから、折りたたんだ文を輪に入れた紋を描きました。
- **四つ粟 (`yotsu-awa`).** An upright body with a point above and below and a long round head set into it on each side, every curve a circle that touches the next, from the 四ッあわ cell (frame 35, first row) of the 1892 crest book. 1892年の紋帳の35コマ一段目の「四ッあわ」から、上下のとがった胴に、左右から長い丸い頭が入りこむ紋を描きました。
- **三つ鉄線 (`mitsu-tessen`).** A clematis of three whirling petals, from frame 34 of the 1892 crest book. 1892年の紋帳の34コマから、三枚の花びらが風車のように並ぶ鉄線を描きました。
- **三階松 (`sangai-matsu`).** Three pine crowns stacked on one trunk, without a ring, from the 1892 book’s 三がいまつ cell (frame 30). The book index read this cell as 二がいまつ (二階松); it is corrected to 三がいまつ (三階松). 1892年の紋帳の30コマの「三がいまつ」から、輪のない三階松を加えました。紋帳の索引ではこの図を「二がいまつ」（二階松）と読んでいましたが、「三がいまつ」（三階松）に直しました。
- **三つ星一つ引き (`mitsu-boshi-hitotsu-hiki`).** One level bar over three stars, from the 1892 book’s 三ッほし一ッ引 cell in frame 9. 1892年の紋帳の9コマの「三ッほし一ッ引」から、三つ星の上に棒が一本ある三つ星一つ引きを加えました。
- **山雪雪輪 (`yamayuki-yukiwa`).** A hexagonal band about a disc, with a bud, four leaves and six bristles on each corner, from the 山雪ゆきワ cell (frame 41) of the 1892 crest book. 1892年の紋帳の41コマの「山雪ゆきワ」から、丸を囲む六角形の帯の角ごとに、つぼみと四枚の葉と六本の細い線をつけた紋を描きました。
- **三つ組み粟 (`mitsu-kumi-awa`).** Three six-sided cells joined like a net in a ring, their upright sides twisted chains of four loops, from the 三ッ組あわ cell (frame 35) of the 1892 crest book. 1892年の紋帳の35コマの「三ッ組あわ」から、輪の中に六角形の目を三つ網のように合わせ、たての辺を四つの輪のくさりにした紋を描きました。
- **生の麻の葉崩し (`nama-no-asa-no-ha-kuzushi`).** Six saw-toothed hemp leaves round a small disc, each with a white vein, from the 生のあさの葉くづし cell (frame 35) of the 1892 crest book. 1892年の紋帳の35コマの「生のあさの葉くづし」から、小さな丸のまわりに、のこぎりの歯のような縁の麻の葉を六枚置いた紋を描きました。
- **五葉鉄線 (`goyo-tessen`).** A clematis of five overlapping petals, from frame 34 of the 1892 crest book. 1892年の紋帳の34コマから、五枚の花びらが重なって並ぶ鉄線を描きました。
- **細輪に二羽雁金 (`hosowa-ni-niwa-karigane`).** Two wild geese, one over the other, in a thin ring, from the 1892 book’s 細ワニ二羽かりがね cell (frame 18). 1892年の紋帳の18コマの「細ワニ二羽かりがね」から、細輪の中に雁を上下に二羽並べた細輪に二羽雁金を加えました。
- **重ね三つ分銅 (`kasane-mitsu-fundo`).** Three overlapping scale weights from their own frame 32 cell in the 1892 crest book. 1892年の紋帳の32コマの図から、三つの分銅を重ねた紋を加えました。
- **棕櫚菱 (`shuro-bishi`).** A lozenge of two palm leaves, each spread from a cap at its corner into seven ribbed blades, from the しゆろびし cell (frame 42) of the 1892 crest book. 1892年の紋帳の42コマの「しゆろびし」から、上下の角から七枚に分かれた棕櫚の葉を広げて菱形にした紋を描きました。
- **三羽雁 (`sanba-gan`).** Three flying geese, one below the other, from the 1892 book’s 三羽雁 cell (frame 18). 1892年の紋帳の18コマの「三羽雁」から、左上へ飛ぶ雁を三羽並べた三羽雁を加えました。
- **流れ雪輪 (`nagare-yukiwa`).** Six thin spokes, each ending in a small star of beads, with a long and a short curved blade sweeping from every spoke, from the ながれゆきワ cell (frame 41) of the 1892 crest book. 1892年の紋帳の41コマの「ながれゆきワ」から、六本の細い軸の先に丸のついた小さな星を置き、軸ごとに長い葉と短い葉を流した紋を描きました。
- **蔓河骨 (`tsuru-kohone`).** Three spatterdock leaves with forked, curling vines from their own frame 33 cell in the 1892 crest book. 1892年の紋帳の33コマの図から、三枚の葉に巻いた蔓のついた蔓河骨を加えました。
- **五つ扇 (`itsutsu-ogi`).** Five open folding fans turned round the centre like a pinwheel, each lying over the next, from the 五ッあふぎ cell (frame 35) of the 1892 crest book. 1892年の紋帳の35コマの「五ッあふぎ」から、開いた扇を五つ、風車のように重ねて並べた紋を描きました。
- **飾り熨斗 (`kazari-noshi`), a decorative noshi,** drawn from its own cell in frame 26 of the 1892 crest book (right page, third row, fourth column from the right, かざりのし): a noshi folded round an egg-shaped opening and bound by a tie of three cords, with a ribbon running out to a folded end on each side and two cut tails below. 1892年の紋帳26コマ（右頁、三段目、右から四列目「かざりのし」）の図から描いた飾り熨斗です。卵の形の空きを包むように折った熨斗を三本の紐で結び、左右に先を折った帯が伸び、下に先を切った二本の帯が広がります。
- **光琳三階松 (`korin-sangai-matsu`).** Three soft pine crowns stacked a little out of line over a broad trunk, vectorised from frame 31 of the 1892 crest book. 1892年の紋帳の31コマから、やわらかな葉の段を三つ少しずつずらして重ねた松を描きました。
- **丸に杖鳩 (`maru-ni-tsue-bato`).** A dove on a staff in a ring, from the 1892 book’s 丸ニつえ鳩 cell (frame 8). 1892年の紋帳の8コマの「丸ニつえ鳩」から、丸輪の中の杖に鳩がとまる丸に杖鳩を加えました。
- **向かい鳩 (`mukai-bato`).** Two doves standing beak to beak, from the 1892 book’s 向ひ鳩 cell (frame 8). 1892年の紋帳の8コマの「向ひ鳩」から、二羽の鳩が向かい合う向かい鳩を加えました。
- **蔓団扇 (`tsuru-uchiwa`).** A round fan with a two-leaf vine from the 1892 book’s うちは cell (frame 26). 1892年の紋帳の26コマの「うちは」から、二枚の葉のついた蔓を描いた団扇を加えました。
- **上杉笹 (`uesugi-zasa`).** Two sparrows meet beak to beak over nine bamboo-grass leaves inside a ring and a fine inner ring, from the 1892 book’s 上杉ささ cell (frame 38). 1892年の紋帳の38コマの「上杉ささ」から、輪と細い内側の輪の中で九枚の笹の葉の上に二羽の雀が向かい合う上杉笹を加えました。
- **稲の丸 (`ine-no-maru`).** Four rice ears on a tied bundle curled into a circle, from frame 5 of the 1892 crest book. 1892年の紋帳の5コマから、四本の穂をつけた稲の束を輪に曲げた紋を加えました。
- **一つ雲 (`hitotsu-kumo`).** A single scalloped cloud with two inward curls and a peaked plume from frame 27 of the 1892 crest book. 1892年の紋帳の27コマから、二つの渦と山形のふくらみをもつ一つ雲を加えました。

### Changed

- **富士の山 (`fuji-no-yama`) is redrawn from its cell in frame 29** of the 1892 crest book, as the line drawing the book prints: a round middle peak between two shoulders, three wisps of mist with rolled hooks, and the open two-lobed curl at the foot. It was a solid silhouette.
- **伊勢海老 (`ise-ebi`) is redrawn from its cell** in frame 43 of the 1892 crest book as the print has it: a white body in a heavy contour, where it had been a solid black shape. 1892年の紋帳の43コマに合わせて、黒く塗っていた伊勢海老を、白い体を線で囲む形に描き直しました。
- **抱き芭蕉 (`daki-basho`) is redrawn from its cell in frame 8** of the 1892 crest book: each midrib is one smooth line of arcs that opens into a ribbon, and every block of blade has the outline and the number of rib lines counted in the cell. The midribs were lumpy and the blocks did not follow the cell.
- **茄子切り (`nasu-kiri`) has its upper sprig redrawn from its cell in frame 24** of the 1892 crest book: the side buds are closed round buds parted from their base by a white zigzag, and every tendril is a thread-weight spiral, with each side fruit's stalk forking into two spirals under one arch. The buds were small commas and the tendrils sat off the cell's.
- **浪に燕 (`nami-ni-tsubame`) is redrawn from its cell** in frame 23 of the 1892 crest book as the print has it: swallows and waves in line, where they had been solid black shapes. 1892年の紋帳の23コマに合わせて、黒く塗っていた浪に燕を、線で描く形に描き直しました。
- **槍違い打ち締め (`yari-chigai-uchishime`) is redrawn from its cell** in frame 27 of the 1892 crest book: the curls, legs and openings are now the print's sizes, measured to the middle of its outline, where the legs had been about half as wide and shorter. 1892年の紋帳の27コマを測り直して、槍違い打ち締めを描き直しました。細すぎて短かった脚と、巻きや穴の大きさを紋帳に合わせました。
- **軍配団扇 (`gunbai-uchiwa`) is redrawn in line from frame 26** of the 1892 crest book. Every line of the cell is drawn down its middle, so the two curling bands, the cord loops, the end tabs and the tassels are open outlines as the book prints them, where they were filled before, and the seven eyelets are equal rings. 1892年の紋帳の26コマから、線で描き直しました。紋帳の線を一本ずつ線のまん中でなぞり、これまで塗っていた二本の帯、紐の輪、両端の飾り、房を、紋帳と同じように線だけの形にしました。七つの穴は同じ大きさの輪です。
- **浮線綾 (`fusen-ryo`) has its scrolls and half flowers redrawn from its cell in frame 32** of the 1892 crest book: each of the four figures is a fat scroll of four round lobes with two hooked bays, and each half flower is a solid base on the rim under a fan of broad pointed petals parted by white lines. The figures were thin-armed and read as manji, and the petals were thin.
- **りょうの木瓜 (`ryo-no-mokko`) is redrawn from frame 14** of the 1892 crest book. Each cap is now three round lobes with the middle one farthest out, each tongue a round-ended leaf with straight sides to the centre, and the heart is three round lobes, one between each pair of tongues. 1892年の紋帳の14コマから描き直しました。ふくらみは丸を三つ合わせた形にし、舌形は先を丸く、両わきをまっすぐにして、中心は、舌形の間に一つずつ丸を置いた三つ丸の形にしました。
- **雨雲 (`ama-gumo`) redrawn with full clouds.** Everything inside the outline of the 1892 book’s 雨くも cell (frame 27) is now ink, with the book’s lines as the white lines in it, and the empty middle is gone. The book draws no line between the two clouds in the middle, so there they are one mass. 1892年の紋帳の27コマの「雨くも」から、雨雲を描き直しました。外側の線の中をすべて墨にして、まん中の空きをなくしました。本はまん中に雲を分ける線を描いていないので、そこでは二つの雲がつながっています。
- **中輪に一つ板屋貝 (`chuwa-ni-hitotsu-itayagai`) and 板屋貝 (`itayagai`): the scallop redrawn from the cell.** The ribs are one fan under a wavy edge, parted by single white lines, where each rib used to be a separate round-ended finger. The ears are frilled, and the hinge is a round cup. 1892年の紋帳の7コマを測り直して、板屋貝を描き直しました。すじは一本ずつ離さず、波打つふちの下で白い線で分けました。耳のふちを波打たせ、ちょうつがいを丸いおわんにしました。
- **割り大根 (`wari-daikon`) is redrawn from frame 20** of the 1892 crest book. Every line the cell draws in the leaves is now a white line, where about half were missing and the crown read as a dark mass; the lower-right leaf is whole, the top blade is open at its foot, and the two roots are exact mirror images drawn from the mean of the printed pair. 1892年の紋帳の20コマから描き直しました。これまで半分ほどしかなかった葉の線を、紋帳にある線すべて白い線にしました。右下の葉は全体を描き、上の葉は下を開け、二つの根は図の二つを平均して、左右ぴったり対称にしました。
- **丸に一つ河骨 (`maru-ni-hitotsu-kohone`) and its ring-less variant 一つ河骨 (`hitotsu-kohone`) have the cell's own leaf.** Both drew the package's shared spatterdock leaf, measured from 三ッこうほね. The leaf is now vectorised from 丸ニ一ッこうほね itself (frame 33): narrower for its height, with a white midrib, five pointed veins on each side, two spiral curls and a wedge of a stalk. 「丸に一つ河骨」と、輪のない「一つ河骨」の葉を、33コマの「丸ニ一ッこうほね」の図から写した葉に替えました。まん中の白い筋の左右に先のとがった筋が五つずつあり、付け根にうず巻きが二つあります。

## [1.17.0] - 2026-12-09

### Added

- **木村花梅 (`kimura-hana-ume`).** Overlapping plum blossoms on a bowed branch, drawn from frame 25 of the 1892 crest book. 1892年の紋帳の25コマから、反った枝に重なる梅の花を描きました。

- **梅上げ葉蝶 (`ume-ageha-cho`).** Three hollow wings, a bud and a flowering sprig from frame 25 of the 1892 crest book. 1892年の紋帳の25コマから、白抜きの羽三枚と、つぼみと花の小枝を持つ紋を描きました。

- **中陰裏梅蝶 (`chu-kage-ura-ume-cho`).** Two pairs of hollow wings open around a plum calyx in frame 25 of the 1892 crest book. 1892年の紋帳の25コマから、梅のがくを囲む二対の白抜きの羽を描きました。

- **雁金梅 (`karigane-ume`).** Five wild geese peer between the plum petals in frame 25 of the 1892 crest book. 1892年の紋帳の25コマから、梅の花びらの間に雁五羽がのぞく紋を描きました。

- **梅枝丸 (`ume-eda-maru`).** Three plum blossoms and buds on a curved trunk from frame 25 of the 1892 crest book. 1892年の紋帳の25コマから、曲がった幹に梅の花三輪とつぼみを添えた紋を描きました。

- **梅鶴 (`ume-zuru`).** A plum blossom forms the body of a flying crane from frame 24 of the 1892 crest book. 1892年の紋帳の24コマから、梅の花を胴にした飛ぶ鶴を描きました。

- **香い向こう梅 (`kaoi-muko-ume`).** Thirty stamens fill the centre of five rounded petals from frame 24 of the 1892 crest book. 1892年の紋帳の24コマから、五枚の花びらと三十本のしべを持つ梅を描きました。

- **幼剣梅鉢 (`youken-umebachi`).** Five small swords sit between the petal stalks in frame 24 of the 1892 crest book. 1892年の紋帳の24コマから、花びらの柄の間に短い剣五つを添えた梅鉢を描きました。

- **葉付き三つ梅 (`ha-tsuki-mitsu-ume`).** Three plum blossoms with serrated leaves from frame 25 of the 1892 crest book. 1892年の紋帳の25コマから、ぎざぎざの葉を添えた梅の花三つを描きました。

- **裏捻じ梅 (`ura-neji-ume`).** Five loop petals spiral around a hooked calyx from frame 25 of the 1892 crest book. 1892年の紋帳の25コマから、曲がったがくを輪の花びら五枚で囲む紋を描きました。

- **三つ割り梅 (`mitsu-wari-ume`).** Three cut blossoms around an open centre from frame 25 of the 1892 crest book. 1892年の紋帳の25コマから、三つの梅を円の縁に置き、中央を空けた紋を描きました。

- **五用梅 (`goyo-ume`).** Five petal caps surround a field of stamens and dots in frame 25 of the 1892 crest book. 1892年の紋帳の25コマから、しべと点を散らした中央を花びら五枚で囲む紋を描きました。

- **覗き向こう梅 (`nozoki-muko-ume`).** The blossom and its fan of stamens peek over the lower rim in frame 25 of the 1892 crest book. 1892年の紋帳の25コマから、輪の下から花びらと扇形のしべがのぞく紋を描きました。

- **中三つ蔓蔦 (`chu-mitsu-tsuru-tsuta`).** Three outward ivy leaves and six inward curls in the thin ring on frame 22 of the 1892 crest book. 1892年の紋帳の22コマから、外向きの葉三枚と内向きの巻き六つを細い輪に収めた紋を描きました。

- **三つ蔓蔦 (`mitsu-tsuru-tsuta`).** Three ivy leaves inside forked, curling vines from frame 22 of the 1892 crest book. 1892年の紋帳の22コマから、二股に分かれて先が巻く蔓と、三枚の蔦の葉を描きました。

- **蔦菱 (`tsuta-bishi`).** A toothed ivy leaf with the wide corners of a lozenge, from frame 22 of the 1892 crest book. 1892年の紋帳の22コマから、とがった蔦の葉を広い菱形に収めた蔦菱を描きました。

- **三つ蔦 (`mitsu-tsuta`).** Three ivy leaves turn towards the centre in frame 22 of the 1892 crest book. 1892年の紋帳の22コマから、三枚の葉が中心を向く三つ蔦を描きました。

- **三つ盛り蔦 (`mitsumori-tsuta`).** Three upright ivy leaves from frame 22 of the 1892 crest book. 1892年の紋帳の22コマから、上に一枚、下に二枚の蔦を置いた三つ盛り蔦を描きました。

- **中陰蔦 (`chukage-tsuta`).** Five open ivy panels in a scalloped border from frame 22 of the 1892 crest book. 1892年の紋帳の22コマから、丸く刻んだ縁に白抜きの裂片が五つある中陰蔦を描きました。

- **鬼蔦 (`oni-tsuta`).** Five toothed ivy lobes without a ring, drawn from frame 22 of the 1892 crest book. 1892年の紋帳の22コマから、とがった裂片が五つある輪なしの鬼蔦を描きました。

- **乱れ桐 (`midare-kiri`).** Three veined leaves and the long flower spikes from frame 38 of the 1892 crest book. 1892年の紋帳の38コマから、葉脈のある三枚の葉と長い花穂を描きました。

- **光琳唐桐 (`korin-kara-kiri`).** Three unequal budded stems and three open leaves from frame 38 of the 1892 crest book. 1892年の紋帳の38コマから、高さの異なる三本の枝と白抜きの葉三枚を描きました。

- **桐の花車 (`kiri-no-hana-guruma`).** Six broad leaves and six inward flower spikes from frame 38 of the 1892 crest book. 1892年の紋帳の38コマから、広い葉六枚と内向きの花穂六本の桐の花車を描きました。

- **片手藤 (`katate-fuji`).** A single curled wisteria spray encircles three leaves in frame 32 of the 1892 crest book. 1892年の紋帳の32コマから、三枚の葉を囲む一房の藤を描きました。

- **下がり散藤 (`sagari-bara-fuji`).** Scattered florets hang from paired stems in frame 32 of the 1892 crest book. 1892年の紋帳の32コマから、左右の茎に間をあけて垂れる藤の小花を描きました。

- **二つ藤巴 (`futatsu-fuji-domoe`).** Two wisteria sprays curl around the round hub in frame 32 of the 1892 crest book. 1892年の紋帳の32コマから、丸い中心のまわりに巻く二つの藤の花房を描きました。

- **藤花菱 (`fuji-hanabishi`).** Two inward-facing wisteria flowers in a lozenge from frame 32 of the 1892 crest book. 1892年の紋帳の32コマから、菱形の中で向かい合う二つの藤の花を描きました。

- **安藤藤 (`ando-fuji`).** Rising wisteria and three leaves in the thin ring printed in frame 32 of the 1892 crest book. 1892年の紋帳の32コマから、細い輪の中に立ち上がる藤と三枚の葉を描きました。

- **蔓藤 (`tsuru-fuji`).** Veined leaves, hanging wisteria and braided tendrils from frame 32 of the 1892 crest book. 1892年の紋帳の32コマから、葉脈のある葉、垂れた花房、編み合うつるを描きました。

- **Surname crest coverage for 216 common spellings.** The catalogue links documented house use to existing drawings. The [coverage notes](docs/coverage/surnames.md) list sourced forms awaiting drawings and gaps in the evidence. 日本で多い216の名字表記を対象に、資料で確認できる家紋を収録済みの図に結びつけ、作図待ちの紋と出典未確認の名字を記録しました。

- **りょうの木瓜 (`ryo-no-mokko`).** Three caps on a circular band and three inward-pointing tongues, drawn from frame 14. 14コマから、輪に重なる三つのふくらみと、内を向く三つの舌形を描きました。

- **四つ蔓柏 (`yotsu-tsuru-gashiwa`).** Four veined oak leaves and eight curled stems from frame 16. 16コマから、葉脈のある四枚の柏と巻いた八本の蔓を描きました。

- **柏巴 (`kashiwa-tomoe`).** Three turning oak leaves with curved veins from frame 16. 16コマから、曲がった葉脈のある三枚の柏がめぐる紋を描きました。

- **中抱き柏 (`chudaki-gashiwa`).** Two inward-curving oak leaves with crossed stalks from frame 16. 16コマから、内側に曲がる二枚の柏と交差する柄を描きました。

- **通用糸輪土佐柏 (`tsuyo-itowa-tosa-gashiwa`).** Three pointed Tosa oak leaves in the thread ring measured from frame 17. 17コマから、とがった三枚の土佐柏を糸輪で囲んだ紋を描きました。

- **丸に出三つ柏 (`maru-ni-demitsu-kashiwa`).** Three oak leaves reaching across the ring's inner edge in frame 17. 17コマから、三枚の柏の葉先が輪の内側の縁に重なる紋を描きました。

- **糸輪に結び柏 (`itowa-ni-musubi-gashiwa`).** Three smooth oak-leaf bands knotted in frame 17. 17コマから、なめらかな柏の葉の形を三つ組んだ糸輪に結び柏を描きました。

- **結び柏 (`musubi-gashiwa`).** A knot of three scalloped oak-leaf bands from frame 17. 17コマから、柏の葉の形をした波形の帯を三つ組んだ結び柏を描きました。

- **抱き入り鷹の羽 (`daki-iri-takanoha`).** Two crossed spotted feathers with folded ends from frame 21. 21コマから、折り返しと丸い斑のある二枚の羽を描きました。

- **芸州鷹の羽 (`geishu-takanoha`).** Crossed feathers with curled markings in a circle from frame 21. 21コマから、輪の中で交差する羽と、その渦の模様を描きました。

- **糸輪に覗き木瓜 (`itowa-ni-nozoki-mokko`).** A quince blossom peeping in from the lower rim of the thread ring in frame 44. 44コマから、糸輪の下からのぞく木瓜を描きました。

- **丸に捻じ木瓜 (`maru-ni-neji-mokko`).** Five curled lobes in a thin ring from a separate cell in frame 28. 28コマの別の図から、細い輪に囲まれた五つの巻きを描きました。

- **捻じ木瓜 (`neji-mokko`).** Five turning lobes, curled bands and slit petals from frame 28. 28コマから、五つのふくらみと巻いた帯、切れ込みのある花びらを描きました。

- **太輪に蔓片喰 (`futowa-ni-tsuru-katabami`).** Six separate curls inside the heavy ring measured from frame 15. 15コマの図から、太い輪に囲まれた六つの巻きを描きました。

- **蔓片喰 (`tsuru-katabami`).** Three paired curls with open bays, measured from frame 16. 16コマから、巻きの間をあけた三組の葉を描きました。

- **丸に離れ剣片喰 (`maru-ni-hanare-ken-katabami`).** Three broad blades and three heart-shaped leaves in the ring measured from frame 15. 15コマで測った輪の中に、幅広い剣とハート形の葉を三つずつ描きました。

- **浪に燕 (`nami-ni-tsubame`)**, the first swallow crest, drawn from frame 23 of the 1892 crest book. 1892年の紋帳の23コマから、燕の系統で最初の紋を描きました。

- **伊勢海老 (`ise-ebi`)**, the first lobster crest, drawn from frame 43 of the 1892 crest book. 1892年の紋帳の43コマから、海老の系統で最初の紋を描きました。

- **浮線綾 (`fusen-ryo`)**, the patterned field of flowers and curls from frame 32 of the 1892 crest book. 1892年の紋帳の32コマから、花と巻きのある浮線綾を描きました。

- **茄子切り (`nasu-kiri`)**, the first eggplant crest, with three fruit and curled shoots from frame 24 of the 1892 book. 1892年の紋帳の24コマから、三つの実と巻いた枝のある茄子切りを描きました。

- **割り大根 (`wari-daikon`)**, the first daikon crest, drawn from frame 20 of the 1892 crest book, with paired roots below a crown of leaves. 1892年の紋帳の20コマから、葉の下で二つの根が向かい合う割り大根を描きました。

- **抱き芭蕉 (`daki-basho`)**, the first banana-leaf crest, drawn from frame 8 of the 1892 crest book. 1892年の紋帳の8コマから、芭蕉の系統で最初の紋を描きました。
- **花州浜 (`hana-suhama`)**, the five-lobed sandbar tray in a ring, from frame 45 of the 1892 crest book. 1892年の紋帳の45コマから、五枚の花びらを輪に収めた花州浜を加えました。

- **舟 (`fune`)**, the boat with a high-ended hull and a single mast, from frame 32 of the 1892 crest book. 1892年の紋帳の32コマから、両端が上がった船体と一本の帆柱の舟を加えました。

- **浪に千鳥 (`nami-ni-chidori`)**, three plovers among rolling waves, from frame 23 of the 1892 crest book. 1892年の紋帳の23コマから、巻き上がる波の間に千鳥を三羽描いた紋を加えました。

- **富士の山 (`fuji-no-yama`)**, Mount Fuji above curling mist, from frame 29 of the 1892 crest book. 1892年の紋帳の29コマから、巻いた霞の上に立つ富士の山を加えました。

- **槍違い打ち締め (`yari-chigai-uchishime`)**, the crossed spears with curled heads, from frame 27 of the 1892 crest book. 1892年の紋帳の27コマから、先が巻いた二本の槍を交差させた紋を加えました。

- **軍配団扇 (`gunbai-uchiwa`)**, the war fan with laced blades and tassels, from frame 26 of the 1892 crest book. 1892年の紋帳の26コマから、紐を通した二枚の刃と房のある軍配団扇を加えました。

- **八幡鳩 (`hachiman-bato`).** A torii and two facing doves from frame 8 of the 1892 crest book. 1892年の紋帳の8コマから、鳥居と向かい合う鳩二羽を描きました。

- **二本竹 (`nihon-take`).** Two unequal stalks and their leaves from frame 37 of the 1892 crest book. 1892年の紋帳の37コマから、太さの異なる竹二本と葉を描きました。

- **太田木瓜 (`ota-mokko`).** Five lobes, curled bands and three-pointed petals from frame 28 of the 1892 crest book. 1892年の紋帳の28コマから、五つのふくらみと巻いた帯、三つに分かれた花びらを描きました。

- **結び熨斗 (`musubi-noshi`).** Folded strips and crossing wraps from frame 26 of the 1892 crest book. 1892年の紋帳の26コマから、折り返した熨斗と下で交差する帯を描きました。

- **丸にいの字 (`maru-ni-i-no-ji`).** Two curling brushstrokes inside a ring, measured from frame 6 of the 1892 crest book. 1892年の紋帳の6コマから、輪の中で曲がる二画を描きました。

- **抱き瓢箪 (`daki-hyotan`)** comes from frame 44. Two gourds flank a leaf and cross their stalks below it. 44コマの図から、葉を挟んで向かい合い、下で茎が交差する二つの瓢箪を描きました。
- **違い銀杏 (`chigai-icho`)** comes from frame 5. Two scalloped fans and their curved stalks repeat at a half-turn. 5コマの図から、波形の葉と曲がった柄を一組作り、半回転させて並べました。
- **丸に三階松 (`maru-ni-sangai-matsu`)** comes from frame 30. Three separately measured crowns and their common trunk sit in a medium ring. 30コマの図から三段の葉を別々に測り、一本の幹とともに中輪に収めました。
- **三枚柏 (`sanmai-gashiwa`)** comes from frame 16. Two broad oak leaves curve around a separately drawn upright leaf. 16コマの図から、中央に立つ柏の葉と、それを包む幅の広い二枚の葉を描きました。
- **平戸梶 (`hirado-kaji`)** comes from its own cell in frame 17, with toothed lobes and hooked cuts around a long, tapering stalk. 17コマの図から、長い先細りの柄、歯のある裂片、鉤形の切れ込みを描きました。

- **竜三つ剣に一の字 (`ryo-mitsu-ken-ni-ichi-no-ji`)** を紋帳14コマから追加。 / Three dragon swords and a bar from frame 14 of the 1892 book.

- **入れ違い雨竜 (`irechigai-amaryo`)** を紋帳14コマから追加。 / Interlocked rain dragons from frame 14 of the 1892 book.

- **竜の丸（正面） (`ryu-no-maru-frame-13`)** を紋帳13コマから追加。 / Front-facing dragon from frame 13 of the 1892 book.

- **竜の丸 (`ryu-no-maru`)** を紋帳14コマの横顔の図から追加。 / Profile dragon from frame 14 of the 1892 book.

- **雨竜の丸 (`amaryo-no-maru`)** を紋帳14コマから追加。丸く巻いた胴とたてがみを写し、「りゅう」「りょう」の読みでも探せます。 / Rain dragon in a circle, from frame 14 of the 1892 book. Dragon readings also find it.

- **止まり鷹 (`tomari-taka`)**, the first whole-hawk crest, drawn from frame 21 of the 1892 crest book. 1892年の紋帳の21コマから、鷹の姿を表す最初の紋を描きました。

- **二羽鵯 (`niwa-hiyodori`)**, the first bulbul crest, drawn from frame 44 of the 1892 crest book. 1892年の紋帳の44コマから、鵯の系統で最初の紋を描きました。

- **抱き棕櫚 (`daki-shuro`)**, the first palm crest, drawn from frame 42 of the 1892 crest book. 1892年の紋帳の42コマから、棕櫚の系統で最初の紋を描きました。

- **星兜 (`hoshi-kabuto`)**, the first helmet crest, with rivets and three protective rows from frame 19 of the 1892 crest book. 1892年の紋帳の19コマから、鋲と三段の札のある星兜を描きました。

- **大将烏帽子 (`taisho-eboshi`)**, the first eboshi crest, drawn from frame 43 of the 1892 crest book. 1892年の紋帳の43コマから、烏帽子の系統で最初の紋を描きました。

- **鳳凰 (`hoo`)**, the first phoenix crest, drawn from frame 10 of the 1892 crest book. 1892年の紋帳の10コマから、鳳凰の系統で最初の紋を描きました。

- Search the catalogue and Hall of Samurai by common Japanese surnames in kanji, kana or romaji. Crest provenance links to the records for individual houses. 一覧と武将のページで、よくある名字を漢字・かな・ローマ字で検索できます。家紋の出典の説明から、各家の記録を見られます。

- **丸に八重梅 (`maru-ni-yae-ume`), a variant.** 八重梅 (frame 24, 八重むめ) in the package's medium ring. In the scaled motif, the crowns of the five front petals are the farthest point, 75.7 from the centre and 3.5 units inside the ring's inner edge.

- **丸に雪持ち根笹 (`maru-ni-yukimochi-ne-zasa`), a variant.** 雪持ち根笹 (frame 38, ゆきもち根さゝ) in the package's medium ring. In the scaled motif, the two outer lobes of the snow cap are the farthest point, 75.7 from the centre and 3.5 units inside the ring's inner edge.

- **丸に重ね三階菱 (`maru-ni-kasane-sangai-bishi`), a variant.** 重ね三階菱 (frame 43, 重ね三がいひし) in the package's medium ring. In the scaled motif, the side corners of the lowest lozenge are the farthest point, 75.7 from the centre and 3.5 units inside the ring's inner edge.

- **丸に菊一 (`maru-ni-kiku-ichi`), a variant.** 菊一 (frame 39, きく一) in the package's medium ring. In the scaled motif, the two lower outside corners of the bar are the farthest point, 75.7 from the centre and 3.5 units inside the ring's inner edge.

- **丸に剣桔梗 (`maru-ni-ken-kikyo`), a variant.** 剣桔梗 (frame 40, 釼ききやう) in the package's medium ring. In the scaled motif, the tips of the five petals are the farthest point, 75.7 from the centre and 3.5 units inside the ring's inner edge.

- **丸に違い扇 (`maru-ni-chigai-ogi`), a variant.** 違い扇 (frame 36, ちがひあふぎ) in the package's medium ring. In the scaled motif, the rounded ends of the two handles are the farthest point, 75.7 from the centre and 3.5 units inside the ring's inner edge.

- **丸に隅立て井筒 (`maru-ni-sumitate-izutsu`), a variant.** 隅立て井筒 (frame 6, 角立いづつ) in the package's medium ring. In the scaled motif, the eight outside corners of the four rail ends are the farthest point, 75.7 from the centre and 3.5 units inside the ring's inner edge.

- **丸に抱き梶の葉 (`maru-ni-daki-kaji-no-ha`), a variant.** 抱き梶の葉 (frame 17, 抱きかぢのは) in the package's medium ring. In the scaled motif, the lower outside curves of the two leaves are the farthest point, 75.7 from the centre and 3.5 units inside the ring's inner edge.

- **丸に三つ輪宝 (`maru-ni-mitsu-rinpo`), a variant.** 三つ輪宝 (frame 13, 三ッりんぼう) in the package's medium ring. In the scaled motif, the tips of the six knobs on the wheel are the farthest point, 75.7 from the centre and 3.5 units inside the ring's inner edge.

- **丸に将棋駒 (`maru-ni-shogi-koma`), a variant.** 将棋駒 (frame 33, 将棋こま) in the package's medium ring. In the scaled motif, the lower outside corner of the visible right side of the piece is the farthest point, 75.7 from the centre and 3.5 units inside the ring's inner edge.

- **丸に三つ河骨 (`maru-ni-mitsu-kohone`), a variant.** 三つ河骨 (frame 33, 三ッこうほね) in the package's medium ring. In the scaled motif, the tips of the three leaves are the farthest point, 75.7 from the centre and 3.5 units inside the ring's inner edge.

- **丸に稲妻菱 (`maru-ni-inazumabishi`), a variant.** 稲妻菱 (frame 6, 稲妻菱) in the package's medium ring. In the scaled motif, the left and right tips of the lozenge are the farthest point, 75.7 from the centre and 3.5 units inside the ring's inner edge.

- **丸に隅立て稲妻 (`maru-ni-sumitate-inazuma`), a variant.** 隅立て稲妻 (frame 6, 角立いなづま) in the package's medium ring. In the scaled motif, the four corners of the corner-up square are the farthest point, 75.7 from the centre and 3.5 units inside the ring's inner edge.

- **一つ熨斗 (`hitotsu-noshi`), a single bundle of noshi,** drawn from its own cell in frame 26 of the 1892 crest book (left page, second row, first column from the right, 一ッのし): strips of noshi paper bound by a tie of three cords, three spreading upward and four downward, with folded flaps, black with a white line between each strip; its three cords are made equal. 1892年の紋帳26コマ（左頁、二段目、右から一列目「一ッのし」）にあるこの紋そのものの図から描いた一つ熨斗です。三本の紐で結んだ熨斗の束で、上へ三本、下へ四本の帯が広がり、折り返しがあります。帯も折り返しも紐も黒で、間を白い線で分け、三本の紐は同じ太さにそろえています。

- **梨の花 (`nashi-no-hana`), the pear blossom,** drawn from its own cell in frame 24 of the 1892 crest book (right page, fourth row, first column from the right, 梨の花): six petals of three round lobes each, parted by deep inlets with round ends. 1892年の紋帳24コマ（右頁、四段目、右から一列目「梨の花」）にあるこの紋そのものの図から描いた梨の花です。花びらは六枚で、それぞれ三つの丸いふくらみがあり、奥が丸い深い切れ込みで分かれています。

- **丸に三つ紅葉 (`maru-ni-mitsu-momiji`), three maple leaves on a trunk in a circle,** drawn from its own cell in frame 44 of the 1892 crest book (left page, fourth row, third column from the right, 丸に三ッ紅葉): three seven-lobed leaves on one trunk, the upright leaf broader and the side pair exact mirrors, the right branch parted from the stem by a white line, in the package's medium ring. 1892年の紋帳44コマ（左頁、四段目、右から三列目「丸に三ッ紅葉」）にあるこの紋そのものの図から描いた、一本の幹に三枚の紅葉をつけた紋です。上の葉は幅の広い別の葉で、左右の葉はぴったり左右対称です。どの葉も七つの裂片があり、右の枝と茎の間に白い線を残し、このパッケージの中輪に入れています。

- **彦根橘 (`hikone-tachibana`), the Ii house's tachibana,** drawn from its own cell in frame 20 of the 1892 crest book (left page, first row, fourth column from the right, 彦根橘): a round fruit with white marks under a three-lobed calyx, a top leaf and two side leaves behind it, and two lower leaves on stalks either side of an upright stem, in the package's medium ring. 1892年の紋帳20コマ（左頁、一段目、右から四列目「彦根橘」）にあるこの紋そのものの図から描いた、井伊家の橘です。白い印のある丸い実の下に三つのふくらみがあるへたがあり、その後ろに上の葉と左右の葉、茎の両側に柄でつながる下の葉が二枚あります。このパッケージの中輪に入れています。

### Changed

- The step player rules each white line once at its full width and counts it as one stroke. 手順プレーヤーでは白い線をその幅で一度だけ引き、一画と数えます。

- **竜三つ鱗 (`ryo-mitsu-uroko`)** を竜の仲間に移し、図と番号はそのままにしました。 / The three dragon scales now appear in the dragon family under their existing number.

- **井桁 (`igeta`) is redrawn from frame 6** of the 1892 crest book, with broader rails, stepped ends and a smaller diamond opening. 丸に井桁 uses the same drawing at the standard ring clearance.

- **角桛 (`kaku-kase`) is redrawn from frame 16** of the 1892 crest book, with a clearly outlined diamond in front of the central cross and four equal T-shaped ends.

- **花菱崩し (`hanabishi-kuzushi`) is redrawn from frame 8** of the 1892 crest book. Its four pointed eyes now meet the outer curves at the shoulder crossings.

- **割り花菱 (`wari-hanabishi`) is redrawn from frame 9** of the 1892 crest book. The lozenge is levelled, the side petals' inner edges now curve out to the corners in two arcs, and the middle petal is a three-lobed shape.

- **三つ三味駒 (`mitsu-shamigoma`) is redrawn from frame 33** of the 1892 crest book. The lower pair meets at the foot, with a broad pointed opening between the two bridges.

- **紅葉 (`momiji`) and 丸に紅葉 (`maru-ni-momiji`) are redrawn from the maple leaf in frame 44.** The leaf has broader shoulders, a curved basal band, five separately placed veins and a gently flared stalk.

- **袋 (`fukuro`) is redrawn from its cell in frame 32.** The bag has a double-line cord with open loops at both ends, curls along the mouth, and three fuller lobes with separate folds.

- **裏唐花 (`ura-karahana`) is redrawn from its cell in frame 18.** The flower has distinct three-lobed petals, a rounded calyx, and the curved stem that joins it off-centre.

- **開き文 (`hiraki-bumi`) is redrawn from its cell in frame 32.** The open sheet has the print's shallow waves and bowed fold, and the wider roll ends in a flattened spiral.

- **三階菱 (`sangai-bishi`) is redrawn from the book's three-storey lozenges.** The book has no cell for it alone; it is now one of the three of 三ッもり三がいひし (frame 43, left page, fourth row, first column from the right), each number the mean of the three. The lowest storey is only a little wider than the middle one, as the book draws it, and each lozenge's corners are struck with circles on its own level line and the upright line. Before, its storeys were measured from present-day pictures. It stays a variant.

- **三つ割り立ち葵 (`mitsu-wari-tachi-aoi`) is redrawn from its own cell** in frame 36 of the 1892 crest book (三ッワリ立葵, left page, second row, fourth column from the right). The leaves, stalks, branches and clipped half leaves now stand where the cell has them, the three leaf tips meeting at the centre, and the leaf is the hollyhock family's book leaf: round lobes, a bud, a curl each side and pointed blades. Before, the layout was loose and the leaf was the one measured from a present-day picture.

- **祇園守 (`gion-mamori`) is redrawn from its own cell** in frame 31 of the 1892 crest book (ぎおんまもり, left page, third row, third column from the right). The ring, the scrolls with their round faces and knobs, the bands, the leaf and the cloud now take every proportion from the cell, the cloud's scalloped edge stands out a little beyond the crest's circle with two open curls in the recess on its level line, the left band ends in a sharp point and the top band's tail in a sharp notch, as the book draws them. Before, the proportions followed a present-day picture.

- **Two cells of the 1892 book's index are read:** frame 36, right page, fourth row, fourth column from the right, as 丸ニ左りはなれ葵, and frame 45, right page, fourth row, first column from the right, as 楓きり. Both leave the list of names not read, and the Book tab no longer shows them as held.

- **丸に立ち葵 (`maru-ni-tachi-aoi`) is now 立ち葵 from its own cell, in the ring.** The standing hollyhock drawn from frame 36 (立あふひ) is made smaller and set in the package's medium ring, the corners of its foot at the ring's white. It was a separate drawing measured from a present-day picture. It stays a variant: the book's ringed 丸ニ左りはなれ葵 is another crest, its left branch parted from the stem.

## [1.16.0] - 2026-12-08

### Added

- **丸に七宝 (`maru-ni-shippo`), a variant.** The 七宝 motif from frame 14 of the 1892 crest book sits in the standard medium ring, with the four discs reaching the white inside it.

### Changed

- **七宝 (`shippo`) is redrawn from its own cell** in frame 14 of the 1892 crest book. The four discs are larger and sit farther in. The curved lenses leave the print's smaller white star and a fine white gap alongside each disc.

- **木瓜 (`mokko`) is redrawn from its own cell** in frame 44 of the 1892 crest book. The inner band follows the print's flattened oval and ends in four pairs of inward curls. Each side stamen ends in a single rounded tip. 丸に木瓜, 庵木瓜, 蔓木瓜, 剣木瓜, 丸に剣木瓜 and 三つ割り木瓜 pick up the redraw. The motifs in the two medium rings still reach the ring's white.

## [1.15.0] - 2026-12-08

### Added

- **丸に一つ独楽 (`maru-ni-hitotsu-goma`), a variant.** 一つ独楽 (frame 33, 一ッこま) in the package's medium ring, the top at the ring's white. The 1892 crest book rings no spinning top; its one ringed こま, 太ワニ一ッこま, is a shogi piece.

- **丸に蛇の目 (`maru-ni-janome`), a variant.** 蛇の目 (frame 42, じやの目) in the package's medium ring, its disc at the ring's white. The book has no snake's eye in a ring; its 蛇の目輪 (frame 15) is a ring alone.

- **丸に右万字 (`maru-ni-migi-manji`), a variant.** 丸に左万字 (frame 30, 丸にまんじ) mirrored, as 右万字 is 左万字 mirrored, set in the package's medium ring with the ring's white inside it, where the book's ring touches the manji's corners. The book rings only the left manji, upright and on its corner.

## [1.14.0] - 2026-12-08

### Changed

- **唐木瓜 (`kara-mokko`) is redrawn from its own cell** in frame 44 of the 1892 crest book (唐木瓜, left page, second row, second column from the right). The band inside the lobes was a near circle with a white ring round it; it is now the print's oval, wider than it is tall, an arc about the centre above and below and a tighter arc at each side, pinching in to curled ends on the diagonals. The four lobes are parted by white lines, as the print parts them, and the petals are the print's, a little smaller than the plain quince's. The scallops are unchanged.

- **丸に唐木瓜 (`maru-ni-kara-mokko`) follows the redrawn 唐木瓜**: the same oval band, parted lobes and smaller petals in the package's medium ring. Its side scallops still reach the ring's white, so its size and place are unchanged.

## [1.13.0] - 2026-12-08

### Added

- **丸に花蕨 (`maru-ni-hana-warabi`), a variant.** 花蕨 (frame 15, 花ワらび) in the package's medium ring, its cloud at the ring's white. The 1892 crest book rings only a different bracken blossom, upright in a four-lobed border in a thin ring (細ワ花ワらび).

- **丸に唐木瓜 (`maru-ni-kara-mokko`), a variant.** 唐木瓜 (frame 44, 唐木瓜) in the package's medium ring, its side scallops at the ring's white. The 1892 crest book rings the plain quince (丸に木瓜), a jewelled quince (丸ニ玉木瓜) and a quince peeping from a thread ring (糸ワニのぞきもくかう), never the scalloped one.

- **丸に江戸撫子 (`maru-ni-edo-nadeshiko`), a variant.** 江戸撫子 (frame 24, 江戸なでしこ) in the package's medium ring, its petals at the ring's white. Among the pinks of frame 24, the only ringed one is a spray in a thin ring (なでしこ丸); the ringed 丸に石竹 in frame 45 is a China pink, which the book names as another flower.

- **丸に一つ松 (`maru-ni-hitotsu-matsu`), a variant.** 一つ松 (frame 30, 一ツまつ) in the package's medium ring, the corners of its trunk's foot at the ring's white and the ends of its crown just inside. The book rings three pines, a three-tiered pine and a pine needle, never the one pine.

### Changed

- **花蕨 (`hana-warabi`) is redrawn from its own cell** in frame 15 of the 1892 crest book (花ワらび, right page, third row, second column from the right). The cloud is now as tall as the print's, 0.92 of its width instead of 0.84, with the print's broad side lobes, round shoulders and smaller lobes above and below, in place of four round discs. The fern loops are white bands between the print's two lines, 8 wide instead of a single thin line, ending in the print's curled heads; the white bars beside the heart are as broad as the print's, and the stalks above and below it twice as broad and as long.

## [1.12.0] - 2026-12-08

### Added

- **丸に紅葉 (`maru-ni-momiji`), a variant.** 紅葉 (frame 44, 紅葉) in the package's medium ring, its leaf at the ring's white. The 1892 crest book has no cell of its own for it; its nearest cells are 丸に三ッ紅葉 and 糸に三ッもみぢ (three leaves in a ring and in a thread ring) and 楓枝丸 (maple boughs in a ring).

- **丸に撫子 (`maru-ni-nadeshiko`), a variant.** 撫子 (frame 24, なでしこ) in the package's medium ring, its petals at the ring's white. Among the book's pinks (frame 24), the only ringed one is a spray in a thin ring (なでしこ丸, drawn as 撫子の丸); the ringed 丸に石竹 in frame 45 is a China pink, which the book names as another flower.

- **丸に抱き鷹の羽 (`maru-ni-daki-takanoha`), a variant.** 抱き鷹の羽 (frame 21, だき鷹) in the package's medium ring, its feathers at the ring's white. The 1892 crest book rings its hawk feathers crossed and as one, two and three feathers, but not as an embracing pair.

- **丸に土岐桔梗 (`maru-ni-toki-kikyo`), a variant.** 土岐桔梗 (frame 40, 土岐ききやう) in the package's medium ring, its petal tips at the ring's white. The book has no Toki bellflower in a ring.

- A row of the 12 most similar crests sits under the Variants row of the crest card; a choice above it sets what similar means (overall, shape, motif, frame or layout), a tile steps to that crest, and a `?similar=<id>` link opens a crest with that row in view. The `/similar` entry provides ranked neighbours with English and Japanese reasons and scores for any pair. / 家紋カードの「同じ種類の紋」の下に、いちばん似ている12の家紋を並べます。似ている点は総合・形・図柄・枠・配置から選べ、`?similar=<id>` のリンクを開くと、この列が見える位置で家紋が開きます。`/similar` では、順位と日英の理由、任意の二つの家紋の類似度を取得できます。

- **全体検索 / Grouped search.** `searchKamon()` とデモの「全体を検索」で、家紋・図柄の系統・部品・武将と一族・枠と配置・紋帳・紋帳にない紋・ガイドの検索結果を、件数とリンク先の情報とともに返します。 The `searchKamon()` API and the demo's Search all page group matches across crests, motif families, parts, Samurai, frames and arrangements, the book, variants and guides, with counts and link targets. ページ上部の「検索」で、入力するたびに結果を種類ごとのカードと件数で表示し、どの種類もすべての結果を見られます。 The Search page at the top of the demo shows the groups as cards with their counts as you type, and any group in full.

### Changed

- **検索 / Search.** 紋名の完全一致を先に表示し、仮名・ローマ字の表記違い、旧字体、図柄の数や輪の枠を含む検索に対応しました。一覧では読みの最初の仮名で絞り込め、紋帳で見つかった未描画の紋を開けます。 Exact crest names rank first. Search accepts kana, romaji variants, older kanji and descriptions with motif counts and ring frames. The demo adds browsing by first kana and links to matching undrawn cells in the 1892 book.

## [1.11.0] - 2026-12-08

### Added

- **標準細輪 (`hyojun-hosowa`), standard thin ring, a variant.** The ring alone at the package's thin-ring weight, a thirtieth of the diameter, the ring that frames the motif of the 細輪に… crests. The 1892 crest book's own 細輪 is broader, a sixteenth of the diameter, and 細輪 (`hosowa`) is now drawn at that width. The book has no separate name for this width, so the name is a plain description.

- **標準太輪 (`hyojun-futowa`), standard thick ring, a variant.** The ring alone at the package's thick-ring weight, a quarter of the radius, the ring that frames the motif of the 太輪に… crests. The 1892 crest book's own 太輪 is broader, 0.22 of the diameter, and is drawn at that width as 太輪 (`futowa`). The book has no separate name for this width, so the name is a plain description.

### Changed

- **細輪 (`hosowa`) is redrawn from its own cell** in frame 15 of the 1892 crest book (細輪, right page, second row, fourth column from the right): the band is 12 of the 96 radius, a sixteenth of the diameter, as the print's two circles stand, in place of the package's thin-ring weight (a thirtieth), which it had only been compared with. That lighter ring is now the variant 標準細輪 (`hyojun-hosowa`); the 細輪に… crests keep it for their frames.

- **Where nine crests come from.** 武田菱 (`takeda-bishi`), 割菱 (`wari-bishi`), 輪違い (`wachigai`), 十文字 (`jumonji`), 一つ丁子 (`hitotsu-choji`), 五三桐 (`gosan-no-kiri`), 団扇 (`uchiwa`), 州浜 (`suhama`) and 亀甲 (`kikko`) are now marked `origin: "variant"`: the 1892 crest book prints each of them only in a ring or with a flower inside, and each one's variant line names that cell. Their drawings are unchanged.

### Fixed

- **中輪 (`chuwa`) now names the correct column for 中三ッ雁金 (中三つ雁金)**: it is the second column from the right on frame 18's right page, not the third.

## [1.10.0] - 2026-12-08

### Added

- **糸輪に蔦 (`itowa-ni-tsuta`), a variant.** 蔦 (frame 22, つた) in the package's thread ring, its leaf at the ring's white. The 1892 crest book rings the ivy only in a medium ring (丸に蔦).

- **糸輪に六つ唐花 (`itowa-ni-mutsu-karahana`), a variant.** 六つ唐花 (frame 18, 六ッから花) in the package's thread ring. The book rings no six-petalled flower.

- **糸輪に五つ槌 (`itowa-ni-itsutsu-tsuchi`), a variant.** 五つ槌 (frame 23, 五ッつち) in the package's thread ring, the mallets' corners at the ring's white. The book rings one mallet, not five.

- **細輪に四つ稲妻 (`hosowa-ni-yotsu-inazuma`), a variant.** 四つ稲妻 (frame 6, 四ッいなづま) in the package's thin ring, its corners at the ring's white. The book has no four lightning spirals in a ring.

- **中輪に割り亀甲 (`chuwa-ni-wari-kikko`), split tortoise shell in a medium ring.** A tortoise shell cut across its middle stands on the split, a black band, a white line and a thin black line round a window, with half a flower on the split's middle: a hub, a three-lobed top petal and a two-lobed petal either side, parted by white diagonals. Measured from its own cell in frame 40 of the 1892 crest book (中ワニ割きつかう, left page, first row, fourth column from the right).

- **太輪 (`futowa`), thick ring.** The ring alone, a broad band between the layout circle and a circle 0.552 of it, measured from its own cell in frame 15 of the 1892 crest book (太輪, right page, fourth row, fourth column from the right).

- **丸に二つ袋 (`maru-ni-futatsu-fukuro`), a variant.** The bags of 細輪に二つ袋 (frame 32, 細ワニ二ッ袋) in the package's medium ring, the flaps' shoulders at the ring's white. The 1892 crest book has the two bags only in a thin ring.

- **丸に重ね釘抜 (`maru-ni-kasane-kuginuki`), a variant.** The layered nail pullers of 糸輪に重ね釘抜 (frame 26, 糸にかさね釘抜) in the package's medium ring, the upright square's corners at the ring's white. The book has the pair only in a thread ring.

- **丸に松皮菱 (`maru-ni-matsukawa-bishi`), a variant.** 松皮菱 (frame 43, 松川菱) in the package's medium ring, its side corners at the ring's white. The book never rings the pine-bark lozenge.

- **Shortlist and artwork exports / 比較リストと家紋の書き出し.** Compare selected crests in the demo, share links that pin drawing revisions, and export SVG, PNG, or a ZIP of SVGs and their sources. The typed `/export` entry prepares the same artwork for applications. デモで家紋を見比べ、改訂番号を指定したリンクで共有できます。SVG、PNG、またはSVGと出典をまとめたZIPを書き出せます。

### Changed

- **The demo's crest card reads top to bottom with room between its parts.** The names and the family's number sit under the title; the counts are a row of labelled values (Complexity, Circles, Ruled lines and the rest), each whole, three even columns on a phone; the 1892 book's cell is a button of its own; "Variants" is a heading with its count, and the family's crests are one row that scrolls sideways, the current one in view, with arrows to move it and each crest's full name said under the row when it is pointed at or focused, so no tooltip covers the tiles. The player follows. A variant's book button says "Its parts in the 1892 book", since it leads to the cells its parts come from.

### Fixed

- **Off-centre hexagons are stepped round their own circles (rule 14).** The animations of 三つ盛り亀甲 (`mitsumori-kikko`) and 三つ寄り亀甲持ち (`mitsuyori-kikko-mochi`) now strike a circle about each hexagon's own centre and step the compass round it from the top to mark its six corners, as the centred hexagons already did. The finished drawings are unchanged.

- **糸輪に重ね釘抜 (`itowa-ni-kasane-kuginuki`) names its cell rightly.** Its source said the first column from the right of row 4 on the left page of frame 26; its cell, 糸にかさね釘抜, is the leftmost of that row.

## [1.9.0] - 2026-12-07

### Added

- **三つ唐環 (`mitsu-kara-kan`), three Kara bands.** Three equal bands turned by thirds, each a cup whose bowl points to the middle, between two lobes that curl in to a round tip, cut from circles measured from its own cell in frame 27 of the 1892 crest book (三ッ唐くワん, left page, first row, second column from the right).

- **箱亀甲 (`hako-kikko`), box tortoise shell.** A point-up hexagonal band parted by three white edges into the faces of a box, a small loop on each face at the window's corner and a four-petal flower in the window, measured from its own cell in frame 41 of the 1892 crest book (はこきつかう, right page, third row, second column from the right).

- **丸に三つ矢 (`maru-ni-mitsu-ya`), a variant.** The arrows of 糸輪に三つ矢 (frame 29, 糸ニ三ッ矢) in the package's medium ring, their tips at the ring's white. The 1892 crest book rings these arrows only in a thread ring.

- **丸に違い櫂 (`maru-ni-chigai-kai`), a variant.** The paddles of 糸輪に違い櫂 (frame 16, 糸ワニちがひかい) in the package's medium ring, the blade tips at the ring's white. The book has them only in a thread ring.

- **丸に三つ輪違い (`maru-ni-mitsu-wachigai`), a variant.** The three linked rings of 太輪に三つ輪違い (frame 15, 太ワニ三ッワちがひ), enlarged to the package's medium ring's white. The book has them only in a thick ring.

- **陰五七桐 (`kage-goshichi-no-kiri`), a variant.** 五七桐 drawn all in outline, the way 陰五三桐 is: every leaf, bud and the joint a thread-weight line inside its own edge, each bud outlined as one shape, the midribs and veins lines of the same width. The book has no paulownia in outline. Its steps were over the 50 KB limit before the smaller steps modules below.

- **三つクルス (`mitsu-kurusu`), three-armed floral cross in a ring.** クルス's build with three arms, three broad petals with notched, pointed ends and three crowned caps, its ring and petals measured from its own cell in frame 28 of the 1892 crest book (三ッくるす, left page, second row, first column from the right).

### Changed

- **Where four plain crests come from.** 糸輪 (`itowa`), 中輪 (`chuwa`), 石持ち (`kokumochi`) and 桔梗 (`kikyo`) are now marked `origin: "variant"`: the 1892 crest book has no cell for any of them alone, and each one's variant line says which cells are nearest. 細輪 (`hosowa`), 加賀梅鉢 (`kaga-umebachi`) and 梅鉢 (`ume-bachi`) now name their cells in the book. Their drawings are unchanged.

- **Smaller steps modules.** Each crest's `/steps/<id>` module now writes its guides in short form when that is smaller (a circle as its centre, radius, width number, part and unit; a line as its path, part and unit) and leaves its steps to `stepsOf` when they are the ones it lays out. The construction a module exports is the same, record for record: the build opens each module and checks it, and every crest's finished picture and every frame of its steps are unchanged. The steps modules together fell from 11.3 MB to 7.4 MB, and the largest from 49.9 KB to 39.0 KB, under the 50 KB limit with room to spare.

## [1.8.0] - 2026-12-07

### Added

- **クルス (`kurusu`), floral cross in a ring.** Four arms flaring from a round hub between mirrored arcs, four broad petals with stepped, notched ends parted from the arms by white lines of even width, a thin ring and a crowned cap outside it on each arm, measured from its own cell in frame 28 of the 1892 crest book (くるす, left page, third row, first column from the right).

- **丸に五つ丁子 (`maru-ni-itsutsu-choji`), a variant.** 五つ丁子 (frame 12, 五ッちやうじ) in the package's medium ring, its lobes at the ring's white. The 1892 crest book rings one, crossed and three heaped cloves, and six in a medium ring, but not five.

- **丸に三つ独楽 (`maru-ni-mitsu-goma`), a variant.** 三つ独楽 (frame 33, 三ッこま) in the package's medium ring. The 1892 crest book rings none of its spinning tops (its 太ワニ一ッこま is a shogi piece).

- **丸に三つ目 (`maru-ni-mitsume`), a variant.** 三つ目 (frame 20, 三ッ目) in the package's medium ring, the squares' outer corners at the ring's white. The book rings four and six eyes, not three.

- **丸に一つ茶の実 (`maru-ni-hitotsu-cha-no-mi`), a variant.** 一つ茶の実 (frame 12, 一ッ茶のみ) in the package's medium ring. The book rings this fruit only in a thread ring (糸ワニ一ッ茶のみ).

## [1.7.0] - 2026-12-07

### Added

- **三つ鬼桐 (`mitsu-oni-kiri`), three serrated paulownias,** drawn from its own cell in frame 38 of the 1892 crest book (left page, third row, third column from the right, 三ツ鬼桐): three paulownias with toothed leaves turned round the centre, their spikes pointing inward, black leaves and spikes with white veins on the paper.

- **五つ星 (`itsutsu-boshi`), five stars.** Five equal discs round a slightly smaller middle one, each touching it, measured from its own cell in frame 10 of the 1892 crest book (五ッほし, right page, third row, second column from the right).

- **丸に蔓柏 (`maru-ni-tsuru-gashiwa`), a variant.** 蔓柏 (frame 17, 蔓かしは) in the package's medium ring, its curls at the ring's white. The 1892 crest book rings three oak leaves, not the trailing oak.

- **丸に右二つ巴 (`maru-ni-migi-futatsu-tomoe`), a variant.** 丸に左二つ巴 (frame 11, 丸に二ッともゑ) reflected left to right. The book rings only the left-turning pair.

- **丸に四方花菱 (`maru-ni-shiho-hanabishi`), a variant.** 四方花菱 (frame 8, 四方花びし) in the package's medium ring. The book rings the plain flower lozenge only, in a thread ring.

- **丸に平四つ目 (`maru-ni-hira-yotsume`), a variant.** 平四つ目 (frame 19, 平四ッ目) in the package's medium ring, the squares' corners at the ring's white. The book rings the four eyes stood on their corners, not flat.

- **丸に六文銭 (`maru-ni-roku-mon-sen`), a variant.** 六文銭 (frame 45, 六文銭) in the package's medium ring, the corner coins just inside the ring's white. The 1892 crest book rings none of its coins.

- **丸に分銅 (`maru-ni-fundo`), a variant.** 分銅 (frame 32, ふんどう) in the package's medium ring. The book rings only the flowered weight.

- **丸に日の丸扇 (`maru-ni-hinomaru-ogi`), a variant.** 日の丸扇 (frame 35, 五本骨日の丸扇) in the package's medium ring, set as 丸に五本骨扇 sets the plain fan.

- **丸に八重桔梗 (`maru-ni-yae-kikyo`), a variant.** 八重桔梗 (frame 40, 八重ききやう) in the package's medium ring, the front petals' tips at the ring's white. The book rings only one balloon flower seen from the side.

- **陰五三桐 (`kage-gosan-no-kiri`), a variant.** 五三桐 drawn all in outline: every leaf, each bud (outlined as one shape, the discs it is made of joined) and the joint a thread-weight line inside its own edge, the midribs and veins lines of the same width. The book has no paulownia in outline (its nearest is 中かげ桐, frame 38).

### Fixed

- **`<kamon-crest>` reads a switch written "false" as off.** React 18 writes `animate={false}`, `loop={false}` and `controls={false}` as the text "false", and the element used to see only that the attribute was there, so the animation, the loop or the controls came on. Now "false", "0", "off" and "no" are off everywhere in the element, as the `animate`, `loop` and `controls` properties already read them.

- **The demo's filter counts match what a choice finds.** A motif's kind, count and arrangement are asked of the same motif of a crest, but the counts beside them were taken over any motif, so with Sky and Crescent chosen, "3" offered a crest that choosing it then left out. Each choice now counts the crests where one motif fits it and every other choice made.

## [1.6.0] - 2026-12-07

### Added

- **丸に違い柏 (`maru-ni-chigai-gashiwa`), a variant.** 違い柏 (frame 17, ちがひかしは) in the package's medium ring, the front leaf's tip at the ring's white. The 1892 crest book rings three oak leaves, not two crossed.

- **丸に剣木瓜 (`maru-ni-ken-mokko`), a variant.** 剣木瓜 (frame 44, 釼木瓜) in the package's medium ring. The book rings the plain quince only.

- **丸に源氏車 (`maru-ni-genji-guruma`), a variant.** 源氏車 (frame 27, 源氏車) in the package's medium ring, its rim at the ring's white. The book has the wheel whole and split, but never in a ring.

- **丸に八つ矢車 (`maru-ni-yatsu-yaguruma`), a variant.** 八つ矢車 (frame 29, 八ッ矢車) in the package's medium ring, the vanes' outer corners at the ring's white. The book rings crossed arrows, not the arrow wheel.

- **りょう三つ鱗 (`ryo-mitsu-uroko`).** Three equal crown-shaped scales stacked like 三つ鱗, one in front of two, each ruled with a level foot, flaring sides and a top edge that dips and rises to a point, with a white upright triangle and three white ribs a side inside. Measured from its cell in frame 14 of the 1892 crest book (りやう三ッうろこ, right page, fourth row, first column from the right).

### Changed

- **三つ星 (`mitsu-boshi`) is redrawn from its own cell** in frame 9 of the 1892 crest book (三ッほし, left page, second row, fourth column from the right): the three discs now touch one another, as the print's three circles do, where a narrow white lay between them, and their proportions come from the book in place of a present-day picture.

- **一文字に三つ星 (`ichimonji-mitsuboshi`) is redrawn from the book.** The 1892 crest book draws the Mōri crest as 長門三ッ星一の字 (frame 9, left page, fourth row, third column from the right), the cell 長門三つ星一の字 (`nagato-mitsu-boshi-ichi-no-ji`) is drawn from, so this crest now uses that drawing: three equal discs, one above two, under a brushed 一. It replaces proportions measured from present-day pictures.

## [1.5.0] - 2026-12-07

### Added

- **丸に桜 (`maru-ni-sakura`), a variant.** 桜 (frame 37, さくら) in the package's medium ring, its petal tips at the ring's white. The 1892 crest book rings no cherry.

- **丸に笹竜胆 (`maru-ni-sasa-rindo`), a variant.** 笹竜胆 (frame 13, 笹りんだう) in the package's medium ring. The book rings two gentians (丸に二ッりんだう) but not the bamboo-grass gentian.

- **丸に剣梅鉢 (`maru-ni-ken-umebachi`), a variant.** 剣梅鉢 (frame 24, けんむめばち) in the package's medium ring. The book rings only the plain plum bowl.

- **丸に抱き柏 (`maru-ni-daki-gashiwa`), a variant.** 抱き柏 (frame 17, 抱かしは) in the package's medium ring, as 丸に一枚柏 sets its leaf. The book rings one oak leaf and three, not two embracing.

- **丸に花菱 (`maru-ni-hanabishi`), a variant.** 花菱 (frame 8, 花びし) in the package's medium ring. The 1892 crest book rings the plain flower lozenge only in a thread ring.

- **丸に上がり藤 (`maru-ni-agari-fuji`), a variant.** 上がり藤 (frame 32, 上り藤) in the package's medium ring, scaled as 丸に下がり藤 is. The book rings no wisteria.

- **丸に違い鎌 (`maru-ni-chigai-kama`), a variant.** 違い鎌 (frame 18, ちがひ鎌) in the package's medium ring, its blade tips at the ring's white. The book rings one sickle, not two crossed.

- **丸に抱き沢瀉 (`maru-ni-daki-omodaka`), a variant.** 抱き沢瀉 (frame 14, だき沢瀉) in the package's medium ring. The book rings a single arrowhead, not two embracing.

### Fixed

- **笹竜胆 (`sasa-rindo`) quotes its cell as printed.** The label at frame 13 (right page, third row, first column) reads 笹りんだう in the print and the book index; the notes had 笹りんどう.

## [1.4.0] - 2026-12-07

### Added

- **一本幣 (`ippon-hei`).** A single gohei wand: a staff in front of a tall five-sided head, two stepped bands of paper spread from the head on each side, and three paper streamers hanging under them, each folded into four blocks. Measured from frame 10 of the 1892 crest book.

- **五つ中啓扇 (`itsutsu-chukei-ogi`).** Five half-open fans round a round pivot: each a long lens of closed guards over five ribs and a toothed paper edge. Measured from frame 35 of the 1892 crest book.

- **松葉車 (`matsuba-guruma`).** The pine-needle wheel: six pairs of pine needles, one straight and one bent at a knee, round a six-lobed flower. Measured from frame 31 of the 1892 crest book.

- **丸に菊菱 (`maru-ni-kiku-bishi`), a variant.** The chrysanthemum lozenge in the package's medium ring. The 1892 crest book has no cell for it; the lozenge is 菊菱's, measured from frame 39, unchanged but for its size.

- **丸に十六八重表菊 (`maru-ni-juroku-yae-giku`), a variant.** The sixteen-petal double chrysanthemum in the package's medium ring, as 丸に菊 is. The 1892 crest book has no cell for it; the flower is 十六八重表菊's, measured from frame 40, unchanged but for its size.

- **糸輪に菊菱 (`itowa-ni-kiku-bishi`), a variant.** The chrysanthemum lozenge in the package's thread ring. The 1892 crest book has no cell for it; the lozenge is 菊菱's, measured from frame 39, unchanged but for its size.

- **陰菊菱 (`kage-kiku-bishi`), a variant.** The chrysanthemum lozenge in outline (陰): 菊菱's sixteen petals and round centre at the same size, each redrawn as a thread-weight line set in on the same compass centres, the narrow petal feet solid. The 1892 crest book has only the plain 菊ひし (frame 39), which the package draws solid.

- **丸に三つ割り菊 (`maru-ni-mitsu-wari-giku`), a variant.** The three half chrysanthemums of 三つ割り菊 (frame 39) in the package's medium ring, each petal stopped where the book cell's thin ring begins and the halves scaled to stand the package's white inside the ring. The book has them only in their thin ring.

- **陰三つ割り菊 (`kage-mitsu-wari-giku`), a variant.** 三つ割り菊 in its thin ring with every petal and half disc in outline (陰), a thread-weight line set in on the same compass centres. The 1892 crest book has only the plain 三ッわりきく, which the package draws solid.

- **三つ菊菱 (`mitsu-kiku-bishi`) is found as 三つ盛り菊菱 too.** Its book cell (frame 39, 三ッきくびし) is the three lozenges stacked one over two, the crest now often called 三つ盛り菊菱 (mitsumori kiku bishi); the name is an alias, so a search finds it.

- **丸に亀甲に花菱 (`maru-ni-kikko-ni-hanabishi`), a variant.** The tortoise shell with its flower lozenge, 亀甲に花菱's from frame 41, in the package's medium ring. The 1892 crest book has no ringed cell for it.

- **三つ盛り亀甲 (`mitsumori-kikko`), a variant.** The three shells of 三つ盛り亀甲に花菱 (frame 41, 三ッきっこう) at the same size and places, without their flowers. The book prints them only with a flower in each.

- **糸輪に三つ盛り亀甲に花菱 (`itowa-ni-mitsumori-kikko-ni-hanabishi`), a variant.** 三つ盛り亀甲に花菱 scaled into the package's thread ring, every number from its book cell. The book has it only without a ring.

- **亀甲に三つ柏 (`kikko-ni-mitsu-gashiwa`), a variant.** 三つ柏's three oak leaves (frame 17) in 亀甲に花菱's shell (frame 41), the leaves' tips where that crest's flower reaches. The book has no cell for it.
- **丸に五七桐 (`maru-ni-goshichi-no-kiri`), a variant.** 五七桐 (frame 38, 五七きり) in the package's medium ring, as 丸に五三桐 is. The 1892 crest book rings only the five-three.

- **石持ち地抜き五七桐 (`kokumochi-jinuki-goshichi-no-kiri`), a variant.** 五七桐 cut white out of a black disc, as the book's こくもち五三きり (frame 38) cuts the five-three. The book has no five-seven cut so.

- **五三鬼桐 (`gosan-oni-kiri`), a variant.** 五七鬼桐's serrated leaves (frame 38, 五七おに桐) with five florets on the middle spike and three on each side, as the book's 中陰おに桐 (frame 39) has them. The book has the plain serrated paulownia only as the five-seven.

- **丸に五三鬼桐 (`maru-ni-gosan-oni-kiri`), a variant.** 五三鬼桐 in the package's medium ring. The book rings no serrated paulownia.

- **Where a crest comes from: `origin`, "book" or "variant".** Every record now says `origin: "book"` when the crest has its own cell in the 1892 crest book, or `origin: "variant"` when it has none (紋帳にない紋). A variant is still drawn only from the book: from parts already drawn from its cells (a book-drawn motif in the package's standard ring) or from a plain geometric construction, and its provenance says plainly that it has no cell and names the cells its parts come from (construction rule 17). `findCrests({ origin: "book" })` leaves the variants out, `facets().origins` counts them, `ORIGINS` in `/parts` names the two in English and Japanese, the catalogue marks a variant, and the demo has a row of choices (All, From the book, Variants) and a small mark on a variant's tile and card. Thirty-eight published crests are marked as variants: 丸に井桁, 籠目, 亀甲に片喰, 丸に山桜, 丸に三つ銀杏, 扇, 帆掛け船, 三日月, 藤の丸, 蜻蛉, 向かい嘴合い雁金, 丸に桔梗, 丸に一つ菱, 右二つ巴, 九枚笹, 五本骨扇, 丸に五本骨扇, 丸に抱き茗荷, 丸に三つ盛り亀甲に花菱, 鳥居, 丸に三つ葉葵, 丸に立ち葵, 一文字, 矢筈, 丸に矢筈, 七曜, 丸に七曜, 二つ引両, 三つ引両, 丸に三つ引両, 丸に竪二つ引両, 三階菱, 丸に籠目, 丸に井筒, 千鳥, 丸に九曜, 角九曜 and 右一つ巴.

- **`@johnmorrisdotca/kamon-crests/jsx`: types for `<kamon-crest>` in React.** An opt-in, types-only entry (`import "@johnmorrisdotca/kamon-crests/jsx"`) that declares the element and its attributes in React's JSX, `animate`, `loop` and `controls` as booleans, so the README's React example type-checks under strict settings and a misspelt attribute is an error. Nothing is declared unless it is imported. New type `KamonCrestAttributes` in `/element`; `/element/define` also adds `"kamon-crest"` to `HTMLElementTagNameMap`. `pnpm check` now type-checks the README's React snippet.

- **小倉蝶 (`ogura-cho`).** The Ogura butterfly, measured from おぐらてふ in frame 34 of the 1892 crest book (right page, second row, second column from the right). It is the drawing that 1.3.0 published as 揚羽蝶, taken from this cell by mistake, kept as its own crest and unchanged.

- **割り桐 (`wari-giri`), the split paulownia,** drawn from its own cell in frame 38 of the 1892 crest book (left page, first row, third column from the right, わりきり): a paulownia split down its middle, the halves turned to face each other in the round, black leaves and flower spikes with white veins on the paper.

### Changed

- **揚羽蝶 (`agehacho`) is redrawn from its own cell.** The 1.3.0 drawing was measured from the neighbouring cell in frame 34 of the 1892 crest book, おぐらてふ (right page, second row, second column from the right); this one is measured from 上羽てふ, the third column from the right, where each label stands to the right of its cell. The near forewing is longer and plainer, with three equal ringed eyes and a dash under each, a foot of scalloped lines and seven veins; the far forewing has two eyes and a fan of lines; the hindwing has two lobed tails and four ribs; both feelers are tubes of two lines. The repeats are made equal: the three near eyes, the two far eyes and every dash. Some of the print's small marks (the second dash under each eye, a third left leg, a fifth rib) are left out to keep the crest's steps under the 50 KB ceiling. 丸に揚羽蝶 was already read from its own cell and is not changed.

- **Plainer English captions.** `stepCaption` in English now begins an underdrawing step with "Guide lines: " (was "Underdrawing: ") and ends with "Finished: erase the guide lines" (was "Finished: rub out the underdrawing"). The other languages are unchanged.

- **Construction rule 6: the package ring is kept.** Where the book's ringed cell draws a thinner ring with the motif touching it, the crest still takes the package's ring and the white gap inside it, and its note says how the cell differs.

- **三つ柏 (`mitsu-gashiwa`) and 丸に三つ柏 (`maru-ni-mitsu-gashiwa`): five veins a side, and roots that narrow into the hub.** Each leaf now has a fifth, short, low pair of veins, as the 丸に三ッ柏 cell shows on all three leaves and the plain cell on its lower two; and each leaf's root narrows into the hub along ruled lines touching its lowest lobes, where small square corners stood beside the hub before.

- **雁金 (`karigane`) is redrawn from its own cell** in frame 17 of the 1892 crest book (left page, fourth row, fourth column from the right), in place of proportions taken from pictures: the tail runs deeper, the wings meet lower, and the head is larger but sits lower, partly behind the wings, with the wings' edges carried across it as the collar. The two wings, which the print draws unevenly, are drawn exactly alike.

- **日の丸扇 (`hinomaru-ogi`).** Redrawn from its own cell in frame 35 of the 1892 crest book (五本骨日の丸扇, right page, third row, fourth column from the right): the five-bone fan of 五本骨扇 (`gohonbone-ogi`), measured from the same cell, with the sun disc inside the paper, its top just under the paper's outer edge and its foot on the inner edge, in place of an older fan with the disc standing half above the paper.

- **山桜 (`yamazakura`) and 丸に山桜 (`maru-ni-yamazakura`).** Redrawn from the cell of 山桜 in frame 37 of the 1892 crest book (山さくら, right page, third row, third column from the right): five notched petals that meet where their large circles cross, with thirty thin rays ending in dots round a ringed middle, in place of round petals with three dotted stamens each.

- **菊菱 (`kiku-bishi`) is redrawn to its own cell** in frame 39 of the 1892 crest book (菊ひし, left page, first row, fourth column from the right): the upper and lower petals are longer and the diagonal ones are set to the print's, so the lozenge is five fourths as wide as it is high, as the print is, where it was 1.30.

### Fixed

- **README: the accessibility and fold statements.** The accessibility summary now says an element with `controls` is a `group`, not an image, and the demo's controls are no longer described as having no folds: a few small ones (Options, Parts, filters) exist.

- **Search: the long-vowel mark.** `キキョー` and `ききょー` now find 桔梗 (`kikyo`) as `キキョウ`, `kikyou` and `kikyō` do; `ー` is read as the kana vowel it stands for (`キキョー` as `ききょう`), and `おお` as `おう` (`おおぎ` finds 扇, `ogi`).

- **Search: one motif for `motif`, `count`, `arrangement`, `turn` and `motifKind`.** Given together, they must match the same motif of a crest: `findCrests({ motif: "crescent", count: 3 })` no longer finds the crescent with three stars. A query with only one of them finds what it did.

## [1.3.0] - 2026-12-06

### Added

- **槌 (`tsuchi`).** The plain mallet: the head seen from one end, with the rings of the wood on its end face, the grain in chevrons on its side, and a lobed piece above and below. Measured from frame 22 of the 1892 crest book.

- **太閤桐 (`taiko-kiri`).** The Taikō paulownia of the 1892 crest book: three long leaves hanging side by side, each with a panel of veins, and a flower stalk with paired buds on each. Measured from frame 38.

- **抱き沢瀉 (`daki-omodaka`).** Embracing arrowheads: two arrowhead leaves closing a round about an upright flowering stem. Measured from frame 14 of the 1892 crest book.

- **三つ扇 (`mitsu-ogi`).** Three folding fans turned about the centre inside a fine ring, their outer sticks meeting on the ring. Measured from frame 35 of the 1892 crest book.

- **菊鉄線 (`kiku-tessen`).** The chrysanthemum clematis: six round petals, each ending in a small point, round a chrysanthemum of twelve petals. Measured from frame 34 of the 1892 crest book.

### Changed

- **違い鷹の羽 (`chigai-takanoha`) and 丸に違い鷹の羽 (`maru-ni-chigai-takanoha`).** Redrawn from their own cells in frame 21 of the 1892 crest book (right page, fourth row and first row, first column from the right), in place of the proportions of a present-day picture: the feathers are broader, the chevrons of a bar stand closer together, the shaft is two white lines and ends in a short bar past the quill, and the down is two white arcs inside the quill end where it was three fine arcs outside it. In the ring it is the shaft ends, not the tips, that stand a white line from the ring, so the feathers are a little smaller there than before.

- **The other hawk-feather crests: 丸に一つ鷹の羽 (`maru-ni-hitotsu-takanoha`), 丸に並び鷹の羽 (`maru-ni-narabi-takanoha`), 石持ち違い鷹の羽 (`kokumochi-chigai-takanoha`), 三枚違い鷹の羽 (`sanmai-chigai-takanoha`), 八つ鷹の羽 (`yatsu-takanoha`), 丸に三枚鷹の羽 (`maru-ni-sanmai-takanoha`), 三本並び鷹の羽 (`sanbon-narabi-takanoha`) and 瓜に違い鷹の羽 (`uri-ni-chigai-takanoha`).** Each is redrawn from its own cell of the 1892 crest book (frame 21; frame 28 for the melon), in place of a feather whose proportions came from a present-day picture. Each cell's feather has its own width, ends, bars and down: one broad feather with bars of three and four chevrons in the ring; two narrower ones with flat ends; a broad pair that fills the solid disc; three crossed feathers, the two behind 28 degrees from level, the one whose tip is at the upper right now over the other; eight feathers that narrow towards a smaller round middle, four in front and four behind; three short round feathers resting on a small middle in the ring; and a row of three whose down is two white lines inside the quill end. The pair in the melon is the redrawn 違い鷹の羽. In every one the shaft is two hair lines, white in the black feathers and black in the white feathers of the solid disc. Where the book's feathers differ from one another or lean, they are drawn alike and upright, and in the package's ring, heavier than the book's, the ringed feathers are smaller than the book's. The feather measured from a picture is removed from `scripts/crests/drawn/takanoha.ts`.

- **揚羽蝶 (`agehacho`).** Redrawn from its own cell in frame 34 of the 1892 crest book (上羽てふ), in place of a drawing whose proportions were measured from a present-day picture: the near forewing is a band with three ringed eyes over veins ruled from the head, with the narrow far forewing at its left, the hindwing and its two tails behind at the right, a curled feeler, and the head, tongue, legs and blades below. It is drawn the way 丸に揚羽蝶 already is, from marks read on the cell. 木瓜に揚羽蝶 keeps its own butterfly, from frame 28. Whether this replaces the published drawing is the owner's choice.

- **三つ蔓葵 (`mitsu-tsuru-aoi`) and 三つ蔓葵丸 (`mitsu-tsuru-aoi-maru`).** What lies between the leaves is now read from each crest's own cell too. In 三つ蔓葵 the round middle is larger, each stalk widens between two ruled lines up to its leaf, and each tendril bends outward, rolls over into a scroll and turns in to a round knob, on the book's path. In 三つ蔓葵丸 the ring is the book's weight, each stem runs into the ring, and under it a tendril leaves the ring and curls into a hook, a white line between them.

- **六つ葵車 (`mutsu-aoi-guruma`), 剣三つ葵 (`ken-mitsu-aoi`), 三つ蔓葵 (`mitsu-tsuru-aoi`) and 三つ蔓葵丸 (`mitsu-tsuru-aoi-maru`).** The leaves are redrawn from each crest's own cell in frame 36 of the 1892 crest book, in place of a hollyhock leaf whose proportions came from a present-day picture: each is now a heart with a pointed tip, two round lobes, a curl beside the stem, the book's pointed blades fanned from the curl for veins, a white line round each, and a bud on the middle line, with its own cell's size and number of veins. In 三つ蔓葵 and 三つ蔓葵丸 the tendrils and stems are also wider, nearer the book's weight, and the stem of 三つ蔓葵丸 is three arcs that touch. The spokes, stalks, sword blades and ring are as they were, and the tendrils keep their paths, but a blade or tendril now stops a white line short of the leaves, and in 三つ蔓葵丸 the leaves' outer lobes run under the ring as the book's do, ending a white line short of it. One leaf (`scripts/crests/drawn/aoi-book-leaf.ts`) serves these four and the two below.

- **葵車 (`aoi-guruma`).** Redrawn from its own cell in frame 36 of the 1892 crest book: six heart leaves with their tips at the round middle, each with two round lobes, a curl beside the stem, five pointed blades a side for veins, a white line round each, and a bud, and six stems that leave the middle between the leaves, round the outside of their own leaf and join it between its lobes. The earlier design, whose leaf took its proportions from a present-day picture, was kept by a decision of 2026-11-29 (see 1.0.0 below); this redraw reverses that decision, which is the owner's to make, and stands only if he takes it.

- **立ち葵 (`tachi-aoi`).** Redrawn from frame 36 of the 1892 crest book (left page, third row, third column from the right), with its own leaf and every proportion read from that cell in place of a present-day picture and the shared hollyhock leaf: the side leaves tilt upwards, the upright stem is 16 wide and the branches sweep into a broad trunk. Its veins are the book's pointed blades, a white line round each, the same blade as the rest of the hollyhock family, and its leaf is built by the shared book leaf with its own numbers. 丸に立ち葵 (`maru-ni-tachi-aoi`) is not changed.

- **三つ柏 (`mitsu-gashiwa`) and 丸に三つ柏 (`maru-ni-mitsu-gashiwa`).** Redrawn from frame 17 of the 1892 crest book (right page, third row, second column from the right: 三ッかしは), in place of proportions measured from present-day pictures: each leaf now has the book's wavy edge of four lobes a side and four veins a side, and the leaves run down to the hub between white lines that part them. The three leaves are one leaf, read from the upright leaf of the cell and turned exactly a third of a turn each; the book's two lower leaves droop a little, as a hand-cut print does, and that is not copied.

- **丸に梅鉢 (`maru-ni-ume-bachi`) is redrawn from its own cell** in the 1892 crest book (frame 24). It was the plain plum bowl in a ring; the book's ringed cell has a smaller middle disc and a small pentagon, point outwards, between each pair of discs, and the redraw follows it. The picture changes: the ring is the same, the discs are 35 on 65 of the reach (were 34 on 66), the middle disc is 17 of the reach (was 26), and the five pentagons are new. The crest is now a form of 梅鉢, not its twin in a ring.

- **丸に片喰 (`maru-ni-katabami`) now names its own cell** in the 1892 crest book (frame 15, 丸に片ばミ), measured against the drawing: its leaves agree with the plain wood sorrel's cell within the book's own unevenness, and its leaves reach 0.79 of the ring, as the package's ring rule sets them, so the picture does not change. 片喰 (`katabami`) now names its cell too (frame 15, 片ばミ, fourth row, third column from the right).

- **十六八重表菊 (`juroku-yae-giku`) and 丸に菊 (`maru-ni-kiku`).** Measured from frame 40 of the 1892 crest book (right page, second row, second column from the right: 十六八重きく; third row, second column from the right: 丸にきく). In 十六八重表菊 the front petals now reach the outer circle, as far as the petals behind, so the back petals show only as small tips in the notches; before, the front petals stopped at nine tenths and the back tips stood out round the rim. In both, the centre disc is a little larger (0.13 of the reach) and the white lines are the package's hair weight.

- **源氏車 (`genji-guruma`) is redrawn from its own cell** in the 1892 crest book (frame 27, 源氏車): the same rim, felloes and hub circles, now with no gap between the rim and the felloes, a hub of 16, the joins turned to where the book has them, and eight spokes that run as wedges from the hub to the felloes, each a sixteenth of the turn.

## [1.2.0] - 2026-12-06

### Added

- **結び雁金 (`musubi-karigane`).** The Sanada house's knotted wild goose: its right wing runs on over the left, down and round as one band, and tucks back under itself, with a small round eye in the knot. Measured from frame 17 of the 1892 crest book.

- **丸に結び雁金 (`maru-ni-musubi-karigane`).** The knotted wild goose in a ring, from its own cell: its wings lie almost level and run into the ring, and the loop of its knot is an upright oval. Measured from frame 17 of the 1892 crest book.

- **石持ち結び雁金 (`kokumochi-musubi-karigane`).** The knotted wild goose left white on a black disc, from its own cell: a large head, and three white pieces with black ground between them. Measured from frame 18 of the 1892 crest book.

- **鉄線 (`tessen`).** The plain clematis: six pointed petals, each with a drop-shaped stamen and two creases at its tip. Measured from frame 34 of the 1892 crest book.

- **剣梅鉢 (`ken-umebachi`).** The sword plum bowl: five discs round a small middle disc, a stalk to each, and a sword blade between each pair of discs. Measured from frame 24 of the 1892 crest book.

- **割り梅鉢 (`wari-umebachi`).** The split plum bowl: a round parted into five petals, with a stalk to each petal and a short pointed bar toward each parting. Measured from frame 24 of the 1892 crest book.

- **向こう梅崩し (`muko-ume-kuzushi`).** The stylised front-facing plum blossom: five pointed petals drawn as bands round a ring of thirty-two rays. Measured from frame 25 of the 1892 crest book.

- **七つ割り二つ引両 (`nanatsuwari-futatsu-hikiryo`).** Two bars in a ring, divided in seven: a broad ring a seventh of the whole across, with two level bars inside it. Measured from frame 43 of the 1892 crest book.

- **麻の葉車 (`asa-no-ha-guruma`).** The hemp-leaf wheel: three thin lines through the centre, a six-pointed star of thin lines, and a kite on the end of every spoke. Measured from frame 35 of the 1892 crest book.

- **三つ割り梅鉢 (`mitsuwari-umebachi`).** Three split plum bowls: three plum bowls with their middles on the enclosing circle, each cut in half by it. Measured from frame 24 of the 1892 crest book.

- **向こう沢瀉 (`muko-omodaka`).** The front-facing water plantain: a leaf of three pointed lobes with a rib to each tip, and the tip of a leaf behind in each notch. Measured from frame 14 of the 1892 crest book.

- **石持ち片喰 (`kokumochi-katabami`).** The wood sorrel on a black disc: three heart-shaped leaves and three blades left white in a black disc. Measured from frame 16 of the 1892 crest book.

- **糸輪に六つ頭巾 (`itowa-ni-mutsu-zukin`).** Six hoods about a white round in a thin ring: each a five-sided cap with a tab at its neck and a chin band under the tab, with a small eyelet at each end. Measured from frame 23 of the 1892 crest book.

- **三つ枡桜 (`mitsu-masu-zakura`).** A cherry blossom in three nested square bands: five notched petals parted by white lines, with a white rib down each. Measured from frame 31 of the 1892 crest book.

- **重ね枡に梅 (`kasane-masu-ni-ume`).** A plum blossom in two square bands, one upright and one turned, woven over and under; the plum's calyx and stalk are left white. Measured from frame 31 of the 1892 crest book.

- **五つ雪輪 (`itsutsu-yukiwa`).** A snow ring of five: a band about a round of white, its outer edge in five big bumps and five small ones, a small white round in each big bump. Measured from frame 15 of the 1892 crest book.

- **八重向こう橘 (`yae-muko-tachibana`).** A double tachibana seen from the front: six pointed petals round a plain disc, a white rib in each, three short white marks on the disc for the calyx. Measured from frame 20 of the 1892 crest book.

- **三つ粟 (`mitsu-awa`).** Three millet heads: three upright loaves in one band, the middle one tall, the two at the sides lower and wider below, each side one with a sharp spur on its outer edge. Measured from frame 35 of the 1892 crest book.

- **梔子菱 (`kuchinashi-bishi`).** A gardenia lozenge: four pointed lobes, long ones to the sides and shorter arches above and below, a white egg in each arch, a white lens in each side lobe and two small white rings at the middle. Measured from frame 27 of the 1892 crest book.

- **五つ裏河骨 (`itsutsu-ura-kohone`).** Five spatterdock leaves seen from behind: five heart-shaped leaves, points outward, round a small disc, each with a stalk from the disc that widens to a point lying over its leaf. Measured from frame 33 of the 1892 crest book.

### Changed

- **The clematis family's base form is now 鉄線 (`tessen`), the plain six-petal clematis,** in place of 八重鉄線 (`yae-tessen`). The family's crests are listed and described from the plain form; no drawing changes.

- **Construction rule 16: repeats are exact.** `docs/construction-rules.md` now says that a part a crest repeats is drawn exactly the same each time (equal turns, exact mirrors, equal sizes and spacing), that the hand-cut 1892 print's unevenness is not copied, and that the intent is read from the cell and stated in the crest's note; it is checked on the sheet.

- **橘 (`tachibana`).** Redrawn from frame 20 of the 1892 crest book as a compass-and-ruler construction, so it now draws itself step by step: the fruit is a circle with two shoulder circles inside it, and every leaf edge and segment line is an arc. It stands a little larger and exactly symmetric, the fruit is rounder, and the space between the stem, each twig and each lower leaf is now open where it was filled. It is no longer marked `redrawing`.

- **丸に橘 (`maru-ni-tachibana`).** Redrawn from its own cell in frame 20 of the 1892 crest book as a compass-and-ruler construction, so it now draws itself step by step. It was the plain 橘 set in a ring; it is now the drawing the book gives under 丸にたちばな: a fruit with two shoulders and three segments, a calyx between the shoulders, a folded leaf to each side, a stem in the shape of a cross, and a ring 6 wide, as the cell has it, where it was 16.8. It is no longer marked `redrawing`.

- **笹竜胆 (`sasa-rindo`).** Redrawn from frame 13 of the 1892 crest book as a compass-and-ruler construction, so it now draws itself step by step: the leaves' sides are arcs of circles (an outer leaf's under side is ruled), and the flowers' petals are ruled between measured tips and corners. It is exactly symmetric, where the tracing kept one half of the book's free drawing; the leaves are a little fuller and the side flowers sit a little further out. It is no longer marked `redrawing`.

- **違い釘抜 (`chigai-kuginuki`).** Redrawn from frame 26 of the 1892 crest book (left page, third row, fourth column from the right): two square nail pullers stood on their corners and linked like two links of a chain, in place of the two hooked brackets measured from a present-day picture. It leaves the list of crests measured from present-day pictures in `NOTICE.md`.

- **丸に違い釘抜 (`maru-ni-chigai-kuginuki`).** Redrawn from its own cell, frame 27 (right page, third row, first column from the right): the same two linked squares with wider holes, in the cell's ring an eighth of the outer radius wide.

- **五本骨扇 (`gohonbone-ogi`) and 丸に五本骨扇 (`maru-ni-gohonbone-ogi`).** Redrawn from the fan of 五本骨日の丸扇 in frame 35 of the 1892 crest book (right page, third row, fourth column from the right), without its sun disc, in place of the proportions of present-day pictures: the bones stand 28 degrees apart, the guard is broader, the butts are longer with round ends, and there is no rivet hole. The ringed fan is the same fan in the package's ring.

- **左二つ巴 (`hidari-futatsu-tomoe`), 右二つ巴 (`migi-futatsu-tomoe`) and 丸に左二つ巴 (`maru-ni-hidari-futatsu-tomoe`).** Redrawn from 左り二ッともゑ in frame 11 of the 1892 crest book (right page, third row, first column from the right), in place of proportions taken from between two present-day pictures: the two heads touch at the centre, the commas are fuller, the white is two short horns that meet at the centre, and a white hair line runs from each horn's tip to the outer circle, at the upper left and the lower right. The right-turning crest is the same cell reflected.

### Fixed

- **The upright widths ruler stays inside the picture.** For a crest with four or more compass widths wider than the ruler holds to scale, the top of the bar and its highest numbers ran off the top of the picture. The ticks past the break now stand closer together, the last one at 188 or under, so the bar and the widest width's number are always shown. A crest with exactly three such widths was not cut off, and its last two ticks move a little (the last from 190 to 188); a crest with two or fewer is unchanged. No crest's drawing changes.

## [1.1.0] - 2026-12-06

### Added

- **Step captions, part names and the controls in eight languages.** `stepCaption`, the new `termName(id, lang)` and the `<kamon-crest>` player's buttons now speak Chinese (Simplified and Traditional), German, French, Spanish and Korean as well as English and Japanese; `Lang` is the type of the eight codes. The element reads the page's language (`zh-CN` and `zh-SG` are Simplified, `zh-TW`, `zh-HK` and `zh-MO` Traditional). A crest's own name stays English or Japanese. The [caption review sheets](docs/strings/README.md) list the strings beside their English.

## [1.0.0] - 2026-12-03

This is the first stable version. From here the package follows semantic versioning: a patch fixes without changing any drawing, a minor adds crests, redraws crests (always listed here and in `revisions.json`) and adds options, and a major removes an id or an export or breaks the API. A crest id is never removed. To keep a crest looking exactly as it does, pin an exact version: old versions stay on npm and on the CDN.

### Added

- **A revision for each crest.** Every crest's record in `/manifest` now has `revision` (1, 2, 3 and on) and `revisedIn`, the package version where its current drawing first shipped. `pnpm data` counts them from a fingerprint of each crest's finished SVG, kept in `scripts/crests/revisions.json`: a redrawn crest takes the next revision, and nothing else changes one. All crests start at revision 1, and `revisedIn` is the release where today's drawing first shipped, read from the release tags.
- **`revisions.json`.** The package ships `@johnmorrisdotca/kamon-crests/revisions.json`: for every crest its current revision, the version that revision first shipped in, and its history. `CrestRevision` and `RevisionsFile` in `/manifest` type it.
- **Ids that never go.** An id is never removed or renamed so that it stops working. A renamed crest keeps its old id: `crest()`, `crestSteps()`, `manifest()`, `crestName()`, `crestId()`, the element and the files `crests/<old>`, `steps/<old>` and `svg/<old>.svg` all give the new crest, and `RENAMED_IDS` in `/manifest` lists them. No crest is renamed yet, so the list is empty. `pnpm data` stops if a released id is neither a crest nor renamed.
- **`rubOutSeconds` and `rub-out-seconds`.** The seconds the guides take to be rubbed out at the end can be set, from 0 to 10, on a construction, in `animatedSvg`'s options or on `<kamon-crest>`. Left out it is 0.7, as before. `durationOf`, `stepTimes` and `stepAt` count it, so the drawing and the timings agree.

### Changed

- **Versions.** The package now follows semantic versioning as set out above, in the README's *Versions*, in `CONTRIBUTING.md` and in the loading guide (English and Japanese). `crestUrl()` points at `@1` on the CDN by default, as the README's script tag does.

## [0.37.0] - 2026-11-30

### Changed

- **立ち沢瀉 (`omodaka`).** Redrawn from frame 14 of the 1892 crest book, with broad lower lobes, two sprays of five flowers and three level stems.
- **糸輪に沢瀉 (`itowa-ni-omodaka`).** Redrawn from frame 14 of the 1892 crest book, with its 3.2-unit ring and long upright lobe.
- **丸に立ち沢瀉 (`maru-ni-omodaka`).** Redrawn from frame 14 of the 1892 crest book, with the cell's ring and wide-sweeping lower lobes.
- **真向き兎 (`usagi`).** Redrawn from frame 25 of the 1892 crest book, with low ears, open cheek marks and tucked forepaws.
- **宝結び (`takara-musubi`).** Redrawn from frame 21 of the 1892 crest book, with its broad cord, paired turns and slight tilt.
- **葵車 (`aoi-guruma`), 太輪に丁子桐 (`futowa-ni-choji-giri`), 祇園守 (`gion-mamori`) and 立ち葵 (`tachi-aoi`).** These four keep their earlier designs, as in 0.36.0; the redraws are not used.

### Added

- **寄生木 (`hoya`).** A round mistletoe rosette: two rows of eight petals about an open middle, with radial veins left white and a wavy rim. Measured from frame 10 of the 1892 crest book.
- **花山吹 (`hana-yamabuki`).** A kerria flower in full bloom among its leaves: a double flower on five stalks, an upright toothed leaf above it, a long toothed leaf with three white veins round each side, and a small tie at the foot. Measured from frame 29 of the 1892 crest book.
- **山吹の丸 (`yamabuki-no-maru`).** A spray of kerria in a thin ring that is its own branch: a double flower on a stout stalk, three broad toothed leaves with white veins that lie over the narrow leaves along the ring, a toothed leaf along the top and two half-open flowers hanging under it. Measured from frame 29 of the 1892 crest book.
- **三つ山吹 (`mitsu-yamabuki`).** Three kerria flowers seen from the side, their feet at the middle: each a cup with nine round bumps on its rim, a zigzag line across it, a crown of three points and a winged calyx, with a three-armed piece between the cups. Measured from frame 29 of the 1892 crest book.
- **裏山吹 (`ura-yamabuki`).** A kerria flower seen from behind: a toothed rim of twelve petal points, a pointed sepal in each notch, and six creases from a six-pointed calyx. Measured from frame 29 of the 1892 crest book.
- **撫子の丸 (`nadeshiko-no-maru`).** A spray of pinks in a thin ring with the branch as a second line inside its left side: a five-petalled toothed flower on a stalk, a second flower hanging in side view, and long leaves round them. Measured from frame 24 of the 1892 crest book.
- **丸に三本杉 (`maru-ni-sanbon-sugi`).** Three cedars in a ring drawn at the cell's width: a tall one on the centre line and a shorter one on each side, the middle crown lying over the side crowns with a white line round it. Measured from frame 45 of the 1892 crest book.
- **一つ杜若 (`hitotsu-kakitsubata`).** One iris with three round petals, a fan of leaves and two buds, in a ring of two leaves. Measured from frame 17 of the 1892 crest book.
- **杜若花の丸 (`kakitsubata-hana-no-maru`).** An iris bent into a roundel, with leaves along the edge, a flower right of the middle and a hanging bud at the top. Measured from frame 17 of the 1892 crest book.
- **向かい杜若菱 (`mukai-kakitsubata-bishi`).** Two irises face each other inside a lozenge of one thin line, the upper one the lower one turned over: each has a row of seven round-topped fingers, a heart-shaped petal with a small pointed petal in its notch, a pointed side petal each way holding a teardrop, and leaves that curve along the left edge and point straight out on the right. Measured from frame 17 of the 1892 crest book.
- **丸に三つ羽根 (`maru-ni-mitsu-hane`).** A shuttlecock seen from above in a ring: a bead, three spokes and three curved vanes sweeping round towards the middle. Measured from frame 8 of the 1892 crest book.
- **三つ独楽 (`mitsu-goma`).** Three spinning tops seen side on turn a third of a turn apart, their points meeting in the middle. Measured from frame 33 of the 1892 crest book.
- **三つ組合せ卍崩し (`mitsu-kumiawase-manji-kuzushi`).** Three loose-manji squares joined on a slant, as 三ッ組合まんじくづし in frame 30 of the 1892 book Measured from frame 30 of the 1892 crest book.
- **柳生笠 (`yagyu-gasa`).** Two broad Yagyū hats side by side, the back one half hidden, as 柳生笠 in frame 16 of the 1892 book Measured from frame 16 of the 1892 crest book.
- **違い弓 (`chigai-yumi`).** Two strung bows cross as mirror images, the one from the upper left in front. Measured from frame 42 of the 1892 crest book.
- **三つ横槌 (`mitsu-yoko-tsuchi`).** Three rounded mallet heads meet at their feet, one up and two pointing down to either side, each with its face and a stub of its handle. Measured from frame 23 of the 1892 crest book.
- **中輪に玉 (`chuwa-ni-tama`).** One sacred jewel fills a ring, three loops inside it rising to its point. Measured from frame 21 of the 1892 crest book.
- **三つ輪宝 (`mitsu-rinpo`).** A six-spoked wheel in a ring, with a large pointed knob on the rim between each pair of spokes. Measured from frame 13 of the 1892 crest book.
- **霞月 (`kasumi-zuki`).** Three offset rounded bars joined into one haze, with a thin crescent cut out of it. Measured from frame 23 of the 1892 crest book.
- **丸に三つ盛り丁子 (`maru-ni-mitsumori-choji`).** A ring surrounds three cloves: one stands upright, and two bent cloves cross at their feet below it. Measured from frame 12 of the 1892 crest book.
- **米津笹 (`yonezu-zasa`).** Two sparrows meet beak to beak below nine bamboo-grass leaves, with tiered flight feathers inside two rings. Measured from frame 38 of the 1892 crest book.
- **五つ唐辛子 (`itsutsu-togarashi`).** Five stalked chili pods about a round hub, one upright, with a lens leaf between each pair. Measured from frame 21 of the 1892 crest book.
- **三つ唐辛子 (`mitsu-togarashi`).** Three chili pods turn to the left about a small round hub inside a thread ring, each with a pointed inner shape and a middle line left white, and a three-pointed leaf stands between each pair. Measured from frame 21 of the 1892 crest book.
- **丸に向かい茶の実 (`maru-ni-mukai-cha-no-mi`).** Two tea fruits face each other inside a ring, each cup with three narrow white arches and two leaves that curve out to the sides. Measured from frame 12 of the 1892 crest book.
- **飛び鶴 (`tobi-zuru`).** A flying crane: matching wings spread either side of a layered breast, pointed tail feathers fanned above it and two curved legs. Measured from frame 22 of the 1892 crest book.
- **三つ組合せ山形 (`mitsu-kumiawase-yamagata`).** Three bent bands meet at the centre, each beside the next with a narrow white gap. Measured from frame 28 of the 1892 crest book.
- **折り合わせ角 (`oriawase-tsuno`).** Two cut horns cross like an X, the one that points right over the other. Measured from frame 23 of the 1892 crest book. The horn is a new part of the parts library (`horn-cut`).
- **糸輪に細三つ星 (`itowa-ni-hoso-mitsu-boshi`).** Three discs stand round a small hub with a pointed blade in each gap, inside a thread ring. Measured from frame 10 of the 1892 crest book.
- **剣瓜 (`ken-uri`).** Five melon lobes with curled bands stand about a five-petalled flower, with a ruled sword point between each pair. Measured from frame 28 of the 1892 crest book.
- **長門三つ星一の字 (`nagato-mitsu-boshi-ichi-no-ji`).** Three discs on a triangle under a brushed bar with rounded ends. Measured from frame 9 of the 1892 crest book.
- **三つ割り陰蛇の目 (`mitsuwari-kage-janome`).** A thin-lined circle with three rings set on its rim a third of a turn apart, each ring's arcs kept inside. Measured from frame 42 of the 1892 crest book.
- **琴柱桔梗 (`kotoji-kikyo`).** Five blunt-tipped bellflower petals with a round-bottomed slit between each, a white ring at the centre and a long and a short almond drawn in white line on every petal axis. Measured from frame 33 of the 1892 crest book.
- **糸輪に重ね釘抜 (`itowa-ni-kasane-kuginuki`).** A square nail puller on its corner laid over an upright one in a thin ring, each with a small hole. Measured from frame 26 of the 1892 crest book.
- **中三つ枡 (`chuwa-ni-mitsu-masu`).** Three measuring boxes stood on their corners and meeting at the middle, in a thin ring. Measured from frame 31 of the 1892 crest book.
- **イの字菱 (`i-no-ji-bishi`).** A wide lozenge cut by white lines into four folded arms that turn half a turn about its middle. Measured from frame 6 of the 1892 crest book.
- **糸輪に紗綾形稲妻 (`itowa-ni-sayagata-inazuma`).** A sayagata fret in a thread ring: a lozenge parted by white lines into four hooked pieces that turn about the middle. Measured from frame 6 of the 1892 crest book.
- **三つ剣柊 (`mitsu-ken-hiiragi`).** Three holly leaves stand round a disc with a sword pointing out between each two, each leaf with three spines a side, a white midrib and forked white veins, its last spine over the sword beside it. Measured from frame 44 of the 1892 crest book.
- **結び井桁 (`musubi-igeta`).** One cord tied into four equal teardrop loops round a square on its corners, over and under at the corners. Measured from frame 6 of the 1892 crest book.
- **違い紅葉 (`chigai-momiji`).** Two upright maple leaves with curved stems crossing below, measured from frame 45 of the 1892 crest book.
- **細輪に結び四つ目 (`hosowa-ni-musubi-yotsume`).** One broad cord tied into four square loops round a small square hole, the loops' holes the four eyes, in a thin ring. Measured from frame 19 of the 1892 crest book.
- **横見梅 (`yokomi-ume`).** A plum blossom seen from the side, with five petals, a fan of stamens and a curved stalk. Measured from frame 25 of the 1892 crest book.
- **中巴菱 (`chu-tomoe-bishi`).** A thin lozenge in a ring with a left three-comma tomoe inside it. Measured from frame 11 of the 1892 crest book.
- **三つ寄せ松葉 (`mitsuyose-matsuba`).** Three round pine-needle loops meet at their flared feet. Measured from frame 31 of the 1892 crest book.

## [0.36.0] - 2026-11-28

### Added

- **環木瓜 (`kan-mokko`).** A four-petalled flower inside four broad curled bands, long ones above and below and deeper ones at the sides. Measured from frame 44 of the 1892 crest book.
- **三つ割り木瓜 (`mitsuwari-mokko`).** Three quinces with their hearts on one circle, each cut in half by it: half a flower, its curled band, one broad inward lobe and the inner halves of two side lobes. Measured from frame 44 of the 1892 crest book.
- **細川九曜 (`hosokawa-kuyo`).** A large disc with eight smaller ones clear of it on a circle round it. Measured from frame 10 of the 1892 crest book.
- **蛇の目輪 (`janome-wa`).** A wide ring, the black between two circles about one centre, the inner 0.45 of the outer. Measured from frame 15 of the 1892 crest book.
- **剣四つ目 (`ken-yotsume`).** Four diamond eyes stand round a hub and are joined to it by short bars, with a pointed blade in each gap. Measured from frame 20 of the 1892 crest book.
- **山風の雪輪 (`yamakaze-no-yukiwa`).** A round crystal of six broad lobes, each ending in three pointed teeth, with a teardrop left white between each pair. Measured from frame 41 of the 1892 crest book.
- **朧洲浜 (`oboro-suhama`).** A soft three-lobed shape, one lobe up and one at each lower corner, the sides between hollowed in broad smooth curves. Measured from frame 45 of the 1892 crest book.
- **山の字菱 (`yama-no-ji-bishi`).** A lozenge with two bitten round openings and a flat triangular opening that leave the strokes of the character 山. Measured from frame 29 of the 1892 crest book.
- **左二つ丁子巴 (`hidari-futatsu-choji-tomoe`).** Two left-turning commas fill the circle, and three round clove petals open from each head into the white channel between them. Measured from frame 12 of the 1892 crest book.
- **組合せ二つ丁子 (`kumiawase-futatsu-choji`).** Two comma-shaped cloves lock together and fill the circle, and three wavy-edged petals open from each head over the other clove. Measured from frame 12 of the 1892 crest book.
- **六つ糸巻 (`mutsu-itomaki`).** Six spool plates turn like a pinwheel about a flower of six lens petals on a round boss. Measured from frame 7 of the 1892 crest book.
- **小の字菱 (`sho-no-ji-bishi`).** A lozenge cut into three by two bowed white lines, the stem and side strokes of 小. Measured from frame 43 of the 1892 crest book.
- **三つ瓶子 (`mitsu-heishi`).** Three broad sake flasks stand one above two, the upper one in front. Measured from frame 10 of the 1892 crest book.
- **丸に瓶子 (`maru-ni-heishi`).** A broad sake flask with a cap of folded silk and two tasselled cords, in a ring drawn at the cell's width. Measured from frame 10 of the 1892 crest book.
- **三つ羽根 (`mitsu-hane`).** A shuttlecock seen from the side, three curved vanes on its stem and a bead at its foot. Measured from frame 8 of the 1892 crest book.
- **一つ独楽 (`hitotsu-goma`).** A spinning top seen from a little above: a lens-shaped face with lenses inside it, a band and a cone to its spindle. Measured from frame 33 of the 1892 crest book.
- **開き文 (`hiraki-bumi`).** An opened letter, its sheet spread to the left and the rest still rolled up on the right. Measured from frame 32 of the 1892 crest book.
- **三つ笠の丸 (`mitsu-kasa-no-maru`).** Three hats seen from below, their brims meeting tip to tip on one round, as 三ッかさの丸 in frame 16 of the 1892 book Measured from frame 16 of the 1892 crest book.
- **丸に三本傘 (`maru-ni-sanbon-gasa`).** Three closed umbrellas crossed in a ring, as 丸ニ三本傘 in frame 16 of the 1892 book Measured from frame 16 of the 1892 crest book.
- **丸に三つ帆 (`maru-ni-mitsu-ho`).** Three turning sails in a ring, as 丸に三ッ帆 in frame 10 of the 1892 book Measured from frame 10 of the 1892 crest book.
- **糸輪に帆菱 (`itowa-ni-hobishi`).** Two sails filling a round in a thread ring, as 糸ワニ帆ひし in frame 10 of the 1892 book Measured from frame 10 of the 1892 crest book.
- **太輪に蔓丁子 (`futowa-ni-tsuru-choji`).** Three short cloves turn about a round hub inside a broad ring, with three forked vines whose tendrils curl back between them. Measured from frame 12 of the 1892 crest book.
- **太輪に丁子桐 (`futowa-ni-choji-giri`).** Three clove buds stand like a paulownia's leaves inside a broad ring, the pointed middle bud in front, each with a white opening and a five-pointed star flower above it. Measured from frame 12 of the 1892 crest book.
- **丸に三つ寄せ糸 (`maru-ni-mitsu-yose-ito`).** Three straight-sided skeins point in from a ring to a round knot, its three tabs standing between them. Measured from frame 7 of the 1892 crest book.
- **角切り千切 (`kakugiri-chigiri`).** Three corner-cut rings stand one above two, their facing corners nearly meeting. Measured from frame 11 of the 1892 crest book.
- **角桛 (`kaku-kase`).** A cross with crossbars at its four ends, under a square ring set corner-up, the four corners inside the ring open. Measured from frame 16 of the 1892 crest book.
- **三本櫂 (`sanbon-kai`).** Three paddles gather at one point, the upright one in front and the other two crossing behind it. Measured from frame 16 of the 1892 crest book.
- **一つ鎌 (`hitotsu-kama`).** An upright sickle, its blade sweeping out to the left, with a cord looped beside its handle and threaded through its eye. Measured from frame 18 of the 1892 crest book.
- **槌車 (`tsuchi-guruma`).** A spoked wheel with eight mallets round it, each handle running out through its head. Measured from frame 22 of the 1892 crest book.
- **五つ槌 (`itsutsu-tsuchi`).** Five mallets turn a fifth of a turn apart, each head across the radius with its handle showing on either side. Measured from frame 23 of the 1892 crest book.
- **三つ地紙 (`mitsu-jigami`).** Three fan papers a third of a turn apart, their broad edges bowing in towards the middle. Measured from frame 36 of the 1892 crest book.
- **丸に地紙 (`maru-ni-jigami`).** One fan paper, its broad edge up, inside a ring drawn at the cell's width. Measured from frame 36 of the 1892 crest book.
- **六つ瓢箪 (`mutsu-hyotan`).** Six gourds turning like a pinwheel, as 六ッ瓢箪 in frame 44 of the 1892 book Measured from frame 44 of the 1892 crest book.
- **結び瓢箪 (`musubi-hyotan`).** Two gourds back to back, joined at the top, as むすびひようたん in frame 44 of the 1892 book Measured from frame 44 of the 1892 crest book.
- **三つ鞠挟み (`mitsu-maribasami`).** Three six-point ball holders meeting at the middle, as 三ッまりばさみ in frame 30 of the 1892 book Measured from frame 30 of the 1892 crest book.
- **三つ盛り三階菱 (`mitsumori-sangai-bishi`).** Three equal three-tier lozenges stand as a pyramid, one above and two below, the lower pair's tops on the upper one's widest corners, with thin white seams between. Measured from frame 43 of the 1892 crest book.
- **違い菱 (`chigai-bishi`).** Two equal lozenge rings stand side by side and link, the right ring over the left at the upper crossing and under it at the lower, with narrow white gaps. Measured from frame 43 of the 1892 crest book.
- **三つ黒松 (Three black pines).** Three oval sprays turn about the centre. Thirty ruled needles leave each round hub, which has three small paper eyes. Measured from frame 30 of the 1892 crest book.
- **陰松皮菱 (`kage-matsukawa-bishi`).** A pine-bark lozenge drawn as a band: a stepped lozenge with a smaller stepped lozenge inside it. Measured from frame 43 of the 1892 crest book.
- **山形 (`yamagata`).** One level-footed band bends at a peak, its legs running parallel. Measured from frame 28 of the 1892 crest book.
- **うけ菱 (`uke-bishi`).** A lozenge cut into four equal hooks by two narrow white seams that cross at the middle. Measured from frame 25 of the 1892 crest book.
- **違い矢筈 (`chigai-yahazu`).** Two broad arrow nocks cross on diagonals with no ring, the one rising to the right in front with a narrow white line between them. Measured from frame 29 of the 1892 crest book.
- **入り山形 (`iri-yamagata`).** Two equal chevron bands with level feet stand side by side, the right one passing in front of the left with a narrow white gap. Measured from frame 28 of the 1892 crest book.
- **歪み角に三 (`hizumi-kaku-ni-san`).** A warped square frame with four rounded points and concave sides, drawn as a band of equal width, holding three level bars. Measured from frame 19 of the 1892 crest book.
- **三つ割り唐花 (`mitsuwari-karahana`).** Three half arabesque flowers fill one circle from its edge, parted by a paper channel in the shape of a Y. Measured from frame 18 of the 1892 crest book.
- **差し合わせ入り山形 (`sashiawase-iri-yamagata`).** Two equal chevron bands stand side by side, the right one in front of the left, each with one short leg cut level so that the short legs lie one inside the other. Measured from frame 28 of the 1892 crest book.
- **三本並び鷹の羽 (`sanbon-narabi-takanoha`).** Three long hawk feathers stand upright side by side, each with two bars of shallow chevrons and down round its quill. Measured from frame 21 of the 1892 crest book.
- **五つ山形 (`itsutsu-yamagata`).** Five chevron bands stand on the points of a regular pentagon, a narrow white gap cutting each side in the middle. Measured from frame 28 of the 1892 crest book.
- **八角持 (`hakkaku-mochi`).** An octagon with level and upright sides, cut through with a concentric round opening that nearly reaches the middle of each side. Measured from frame 19 of the 1892 crest book.
- **一つ三味駒 (`hitotsu-shamigoma`).** One broad shamisen bridge stands on a level foot, with a round hole and three slots cut from its top. Measured from frame 33 of the 1892 crest book.
- **五つ山形車 (`itsutsu-yamagata-guruma`).** Five bent bands turn about the centre, each a chevron whose two ends lie on one radius, and the five lower legs meet at the centre. Measured from frame 28 of the 1892 crest book.
- **蔓唐花 (`tsuru-karahana`).** The five-petalled arabesque flower with a forked vine along each gap between its petals. Measured from frame 18 of the 1892 crest book. The forked vine is a new part of the parts library (`vine-fork`).
- **丸にうけ (`maru-ni-uke`).** A square cut into four equal hooks by two narrow white seams that cross at the middle, inside a medium ring. Measured from frame 25 of the 1892 crest book.
- **三つ違い山形 (`mitsu-chigai-yamagata`).** Three chevron bands with level feet stand in a row, the taller middle one woven behind the outer two. Measured from frame 28 of the 1892 crest book.
- **卍菱 (`manji-bishi`).** A lozenge cut by four narrow white slits that turn about the middle like a manji. Measured from frame 30 of the 1892 crest book.
- **三つ立て琴柱 (`mitsu-tate-kotoji`).** Three koto bridges with rolled heads stand side by side, the tallest in front and the inner legs of the two behind it showing inside its arch. Measured from frame 33 of the 1892 crest book.
- **三つ組み琴柱 (`mitsu-kumi-kotoji`).** Three koto bridges with rolled heads turn about one centre, their legs crossing over and under along the sides of a triangle and meeting in mitres inside the arches. Measured from frame 33 of the 1892 crest book.
- **違い角 (`chigai-tsuno`).** Two branched antlers cross near their cut ends, the one whose tines open to the right over the other. Measured from frame 23 of the 1892 crest book. The cut end, its grooves and the hatch marks are new in the parts library (`cut-end`).
- **つなぎ三つ引両 (`tsunagi-mitsu-hikiryo`).** Three upright bars side by side, parted by narrow white lines, with a round opening in the middle bar. Measured from frame 43 of the 1892 crest book.
- **剣四つ星 (`ken-yotsu-boshi`).** Four discs stand round a small hub, and a pointed blade fills each corner between them. Measured from frame 10 of the 1892 crest book.
- **糸輪に結び万字 (`itowa-ni-musubi-manji`).** One broad band knotted into four round loops in a thread ring, each loop over the next, with a small eye in each. Measured from frame 30 of the 1892 crest book.
- **割り花菱 (`wari-hanabishi`).** Two half flowers face each other inside one broad lozenge, parted by a paper channel from side corner to side corner. Measured from frame 9 of the 1892 crest book.
- **五つ金輪 (`itsutsu-kanawa`).** Five thin rings round the middle at the corners of a pentagon, each linked with its two neighbours, over at one crossing and under at the other. Measured from frame 16 of the 1892 crest book.
- **琴柱に爪 (`kotoji-ni-tsume`).** A lens-shaped frame rolled into volutes at each end, two bowed bands crossing above and below it, and three plectra turning inside it. Measured from frame 33 of the 1892 crest book.
- **花菱鶴 (`hanabishi-zuru`).** Three pointed flower-lozenge petals make the wings and tail of a flying crane, above its breast, neck and head. Measured from frame 9 of the 1892 crest book.
- **二つ輪鼓 (`futatsu-ryugo`).** Two tall spools stand side by side, the inner corners of their ends meeting. Measured from frame 13 of the 1892 crest book.
- **三つ入れ子輪鼓 (`mitsu-ireko-ryugo`).** One spool stands above two others, its foot in the notch between them, a narrow white from their sides. Measured from frame 13 of the 1892 crest book.
- **三つ並び輪鼓 (`mitsu-narabi-ryugo`).** Three tall spools stand in a row, the corners of neighbouring ends meeting. Measured from frame 13 of the 1892 crest book.
- **六つ環 (`mutsu-kan`).** Six curled bands round a white middle, each crowning towards the middle and ending in two inward hooks. Measured from frame 27 of the 1892 crest book.
- **蕗の雪輪 (`fuki-no-yukiwa`).** Six two-bumped petals meet at a small hub, each cut from the next by a narrow seam, with a round lobe showing behind each seam. Measured from frame 41 of the 1892 crest book.
- **水に葵 (Hollyhock in running water).** Three veined hollyhock leaves stand on the upper bank of a stream. Two ribbons make the same round turns beneath them. Measured from frame 36 of the 1892 crest book.
- **亀井笹 (Kamei bamboo grass).** Two sparrows perch on a forked bamboo trunk. A sprig with five leaf pairs rises between them within two fine rings. Measured from frame 38 of the 1892 crest book.
- **丸に唐花浮線綾 (`maru-ni-karahana-fusen-ryo`).** A small arabesque flower in a ring sends a forked vine from each petal tip, between five half flowers that stand on the inside of the ring. Measured from frame 18 of the 1892 crest book. The forked vine is a new part of the parts library (`vine-fork`).
- **横見唐花 (`yokomi-karahana`).** An arabesque flower seen from the side: three petals open above a pointed sepal and a bent stalk. Measured from frame 18 of the 1892 crest book.
- **中輪に三つ矢筈 (`chuwa-ni-mitsu-yahazu`).** Three slender arrow nocks stand upright side by side in a medium ring, their prongs almost meeting at the top. Measured from frame 29 of the 1892 crest book.
- **六つ重ね輪鼓 (`mutsu-kasane-ryugo`).** Six spools fill a hexagon about a small hexagon in the middle, their waists drawn in towards it. Measured from frame 13 of the 1892 crest book.
- **並び鼓胴 (`narabi-kodo`).** Two drum bodies stand side by side, each a cup at either end and a waisted barrel between. Measured from frame 22 of the 1892 crest book.
- **違い鼓胴 (`chigai-kodo`).** Two drum bodies cross on the diagonals, the one rising to the right in front. Measured from frame 22 of the 1892 crest book.
- **違い鼓 (`chigai-tsuzumi`).** Two hand drums cross, each a pair of rounded bells joined by a barrel, the rims of the upper heads showing. Measured from frame 22 of the 1892 crest book.
- **結び九曜 (`musubi-kuyo`).** Seven equal thin circle outlines, one on the middle and six round it, every circle passing through the middle. Measured from frame 10 of the 1892 crest book.
- **熨斗の丸 (`noshi-no-maru`).** Five strips of noshi paper bent into nested loops, each folded over at the top, gathered at the foot by a tie. Measured from frame 26 of the 1892 crest book.
- **束ね熨斗 (`tabane-noshi`).** Strips of noshi paper gathered at the middle by a striped tie and spread into a round, the outermost curling round open loops. Measured from frame 26 of the 1892 crest book.
- **葉敷き菊 (Chrysanthemum on leaves).** Six narrow leaves rise inside a thin ring. A straight stalk supports twenty-four petals that cover the upper rim. Measured from frame 39 of the 1892 crest book.
- **五つ松皮菱 (`itsutsu-matsukawa-bishi`).** Five stepped lozenges meet at the centre as a star, each side stepping in once, with a white seam and a white arrow cut from the centre to every inner corner. Measured from frame 43 of the 1892 crest book.

## [0.35.0] - 2026-11-28

### Added

- **花車雪輪 (`hanaguruma-yukiwa`).** Six broad snow petals with rounded openings attach to a rim around a small hub. Measured from frame 41 of the 1892 crest book.

- **三つ綱錨 (`mitsu-tsuna-ikari`).** Three equal anchors turn inside a twisted rope with open paper between their flukes. Measured from frame 7 of the 1892 crest book.
- **京菊 (Kyoto chrysanthemum).** Twenty-four petals spread between pairs of leaves. A curved band closes the space between the upper leaves, and the stalk meets a low foot with two small blades. Measured from frame 39 of the 1892 crest book.
- **八重裏桜 (Reverse double cherry blossom).** Two ranks of cherry petals sit behind a five-point calyx and one curved tapering stalk. Measured from frame 37 of the 1892 crest book.
- **結び藤 (Knotted wisteria).** Two opposing wisteria sprays form a round shape. Their paired stalks interlace and end in short curls. Measured from frame 32 of the 1892 crest book.
- **丸に一つ鎌 (`maru-ni-hitotsu-kama`).** A cord loops around the pierced handle of a sickle inside a thin ring. Measured from frame 18 of the 1892 crest book.
- **丸に笠 (`maru-ni-kasa`).** A woven canopy stands above two crossed ties and their curved ends in a thin ring. Measured from frame 16 of the 1892 crest book.
- **丸に宝結び (`maru-ni-takara-musubi`).** Six rounded returns carry narrow paper keylines through nine crosses inside a thin ring. Measured from frame 21 of the 1892 crest book.
- **波巴 (`nami-domoe`).** Three banded waves curl inward in the sweep of a three-comma tomoe. Measured from frame 23 of the 1892 crest book.

- **桑名団扇 (`kuwana-uchiwa`).** Paired fan faces show five needled pines and five sprays of pointed leaves. Measured from frame 25 of the 1892 crest book.
- **中輪に立ち袋 (`chuwa-ni-tachi-fukuro`).** A mirrored drawstring bow gathers a flared bag with repeated scrolls inside a middle-weight ring. Measured from frame 32 of the 1892 crest book.
- **扇蝶 (`ogi-cho`).** Three angular wings and ruled slats meet at one hinge above four curled cords. Measured from frame 35 of the 1892 crest book.
- **筥扇 (`hako-ogi`).** Two looped cords with matching knotted pendants hang beside a folding fan and curled casket. Measured from frame 36 of the 1892 crest book.
- **源氏檜扇 (`genji-hi-ogi`).** Eight cypress slats carry a curved belt and a decorated guard with four knotted pendants below. Measured from frame 36 of the 1892 crest book.
- **秋田花扇 (`akita-hana-ogi`).** Two crossed hawk feathers sit above a pierced guard and four knotted pendants. Measured from frame 35 of the 1892 crest book.
- **抱き南天 (Embracing nandina).** Two tapering nandina branches cross below matching bunches of overlapping solid berries, with one short highlight in each berry. Measured from frame 24 of the 1892 crest book.
- **枝丸南天 (Nandina branch in a ring).** A round frame joins the tapering branches of a nandina spray. Lens leaves and four connected berry bunches share one white-line width. Measured from frame 24 of the 1892 crest book.
- **菊の枝 (Chrysanthemum branch).** Six veined leaves grow on a tapering branch below a flower of rounded petals around an oval seed head. Measured from frame 40 of the 1892 crest book.
- **蘭の丸 (Orchid round).** Five straight or curved orchid leaves and three flowers rise from attached stems within a fine ring. Measured from frame 24 of the 1892 crest book.
- **楓折り枝 (Snapped branch of maple).** A tapering bough carries one maple leaf shown full and another folded. The upright shoot and short thorns grow from the same branch. Measured from frame 45 of the 1892 crest book.
- **菊の丸 (Chrysanthemum round).** A flower of pointed petals and broad veined leaves stands against a fine ring. One curved stalk rises from the ring to the flower. Measured from frame 40 of the 1892 crest book.
- **菊枝丸 (Chrysanthemum branch round).** A tapering chrysanthemum branch stands inside a fine ring. Large lobed leaves surround the fan of pointed petals, with a seamed bud at the top. Measured from frame 39 of the 1892 crest book.
- **三つ葉菊 (Three-leaf chrysanthemum).** Three veined leaves alternate with a fan of pointed petals and a three-point calyx. Each unit is turned exactly a third of a circle. Measured from frame 39 of the 1892 crest book.
- **楓枝丸 (Maple bough in a thin ring).** Four maple leaves grow from bands that join the rim, with smaller twigs meeting the main branches. Measured from frame 45 of the 1892 crest book.
- **菊鶴 (Chrysanthemum crane).** Long chrysanthemum petals rise like spread wings above the low curved neck of a crane. Measured from frame 40 of the 1892 crest book.
- **枝紅葉 (Maple branch).** An open maple leaf spreads across a low fork of the bough, with a smaller folded leaf above it. Measured from frame 44 of the 1892 crest book.
- **細輪に三つ梶 (Three paper-mulberry leaves in a thin ring).** One upright leaf stands above a pair of angled leaves. Two curved arms rise beside a straight support inside a thin ring. Measured from frame 17 of the 1892 crest book.
- **蘭の枝 (Orchid branch).** Nine orchid blades spread from a short diagonal stem. One lens is placed straight or bent around a circular axis, with a centered midrib on every blade. Measured from frame 24 of the 1892 crest book.
- **三つ花蝶 (`mitsu-hana-cho`).** Three pointed-wing butterflies increase in size down a diagonal. Measured from frame 34 of the 1892 crest book.
- **中開き枝桜 (`naka-biraki-eda-zakura`).** Three broad petals sit above a forked twig and a veined leaf. Measured from frame 37 of the 1892 crest book.

- **幣扇 (`nusa-ogi`).** Two knotted tassels trail below a broad fan with looped cords. Measured from frame 36 of the 1892 crest book.
- **銀杏鶴 (Ginkgo crane).** A ginkgo fan forms the spread wings above the long neck of a crane. Measured from frame 5 of the 1892 crest book.
- **丸に一つ鍵 (`maru-ni-hitotsu-kagi`).** A ruled key has two tasseled cords below its squared spiral. Measured from frame 17 of the 1892 crest book.
- **丹羽扇 (`niwa-ogi`).** Short marks line the fan's folds above a pierced guard and knotted cords. Measured from frame 35 of the 1892 crest book.
- **熨斗蝶 (`noshi-cho`).** Curving ribbons spread out from a small knot with two short tails. Measured from frame 26 of the 1892 crest book.
- **蔓崩し祇園守 (`tsuru-kuzushi-gion-mamori`).** Crossed scrolls stand over a ring among curling vines. Measured from frame 31 of the 1892 crest book.
- **花笠米沢 (`hanagasa-yonezawa`).** Leafy shoots and flowering cloth frame a ribbed canopy. Measured from frame 16 of the 1892 crest book.
- **三つ葉柏 (Three notched oak leaves).** One shallow-notched oak leaf is placed three times, with the upright leaf larger. Four paired veins keep the same physical width. Measured from frame 16 of the 1892 crest book.
- **抱き梶の葉 (Embracing paper-mulberry leaves).** Two matching bent mulberry leaves rise from crossed stalks. Ruled veins join their curved parent ribs. Measured from frame 17 of the 1892 crest book.
- **三つ梶の葉 (Three paper-mulberry leaves).** One scalloped mulberry leaf turns three times, and the identical stalks cross in a cycle. Measured from frame 17 of the 1892 crest book.
- **下葉菊 (Chrysanthemum with leaves below).** Two mirrored leaves join one chrysanthemum stalk. Pointed petals form two ranks above the calyx. Measured from frame 39 of the 1892 crest book.
- **違い稲 (Crossed rice stalks).** Two equal bundles of rice cross beneath a narrow tie. Six sprays repeat one compass-drawn grain. Measured from frame 5 of the 1892 crest book.
- **捩じ巴 (`neji-tomoe`).** Five hooks and their smaller inward curls turn around a round opening. Measured from frame 11 of the 1892 crest book.
- **蝶巴 (`cho-domoe`).** Three butterflies have dotted bands that curl around their upper wings. Measured from frame 34 of the 1892 crest book.
- **四つ目花菱 (`yotsume-hanabishi`).** Four pointed petals with white eyes sit around a narrow diagonal cross. Measured from frame 8 of the 1892 crest book.
- **四方蔓花菱 (`shiho-tsuru-hanabishi`).** Four flower petals leave room for paired curled vine tips. Measured from frame 8 of the 1892 crest book.
- **三つ寄せ花菱 (`mitsu-yose-hanabishi`).** Three fans of petals share a small round centre. Measured from frame 8 of the 1892 crest book.
- **三つ割り結び花菱 (`mitsu-wari-musubi-hanabishi`).** Three open loops tie into the thin rim between inward-facing petals. Measured from frame 8 of the 1892 crest book.
- **三つ割り花菱 (`mitsu-wari-hanabishi`).** Three broad inward petals and their shoulders leave a three-way opening. Measured from frame 9 of the 1892 crest book.
- **隅立て割り四花菱 (`sumi-tate-wari-yotsu-hanabishi`).** Four inward petals and scalloped shoulders fill the corners of a lozenge. Measured from frame 9 of the 1892 crest book.
- **糸輪に亀甲崩し (`itowa-ni-kikko-kuzushi`).** Two flower lozenges and two double hexagons leave clear gaps inside a thread ring. Measured from frame 40 of the 1892 crest book.
- **三つ割り組合せ亀甲 (`mitsuwari-kumiawase-kikko`).** Three cropped shells with layered bands and flowers leave a Y-shaped opening. Measured from frame 40 of the 1892 crest book.

## [0.34.0] - 2026-11-27

### Added


- **三つ割り立ち葵 (`mitsu-wari-tachi-aoi`).** The leaves leave paper between their shoulders, and the curved stems reach the rim. Measured from frame 36 of the 1892 crest book.

- **中三つ雁金 (`chu-mitsu-karigane`).** Three joined geese fill a fine ring, with one wing tip set just left of the upright axis. Measured from frame 18 of the 1892 crest book.
- **剣三つ葵 (`ken-mitsu-aoi`).** The flared blades are narrower through the shoulders to leave clear white seams between the leaves. Measured from frame 36 of the 1892 crest book.
- **六つ葵車 (`mutsu-aoi-guruma`).** The ruled stems and six leaves retain the printed radial layout. Each leaf inks in one step. Measured from frame 36 of the 1892 crest book.
- **松葉葵 (`matsuba-aoi`).** The curved stalks retain their narrow opening, and the unequal leaf silhouettes fit inside the layout. Measured from frame 31 of the 1892 crest book.
- **雪持ち根笹 (`yukimochi-ne-zasa`).** The five roots, leaf ribs and small marks in the snow fit inside the ruled layout. Measured from frame 38 of the 1892 crest book.
- **雪持ち熊笹 (`yukimochi-kuma-zasa`).** The scalloped snow spans the leaf fan and the stalks all stay within the guide circle. Measured from frame 38 of the 1892 crest book.
- **結び笹 (`musubi-sasa`).** The six joined leaves stay on their common circle and the outer tips meet the two axes. Measured from frame 37 of the 1892 crest book.
- **笹車 (`sasa-guruma`).** The five forked stalks and five leaves share one ruled layout within the guide circle. Measured from frame 38 of the 1892 crest book.
- **六角九枚笹 (`rokkaku-kumai-zasa`).** The compass steps six corners before the ruler draws the frame. Six side leaves keep their curved separations. Measured from frame 38 of the 1892 crest book.
- **大内菊車 (`ouchi-kiku-guruma`).** The three oval flowers and three alternating leaves leave clear paper channels. Measured from frame 39 of the 1892 crest book.
- **葉付き菊車 (`hatsuki-kiku-guruma`).** Longer outer petals take up the open sectors and keep a narrow gap beside the leaf sprays. Measured from frame 39 of the 1892 crest book.
- **三つ葉裏本菊 (`mitsuba-ura-hon-giku`).** The three leaf sprays match the paper reach around the broad rear flower. Measured from frame 39 of the 1892 crest book.
- **三つ蔓葵 (`mitsu-tsuru-aoi`).** Three larger leaf shoulders and longer roots narrow the paper channels beside the vines. Measured from frame 36 of the 1892 crest book.
- **三つ蔓葵丸 (`mitsu-tsuru-aoi-maru`).** The vines and leaf tips sit inside the curved perimeter. Measured from frame 36 of the 1892 crest book.
- **笹菱 (`sasa-bishi`).** The two ruled diamonds and all of the leaf points sit inside the outer circle. Measured from frame 37 of the 1892 crest book.

- **糸輪に丁子車 (`itowa-ni-choji-guruma`).** Three upright buds join a fan of three large cloves inside a thread ring. Measured from frame 12 of the 1892 crest book.

### Added
- **右三つ丁子巴 (`migi-mitsu-choji-tomoe`).** Three right-turning commas enclose clove petals separated by white seams. Measured from frame 12 of the 1892 crest book.
- **丁子蔓菱 (`choji-tsuru-bishi`).** Bowed vines with pointed white openings frame two outward cloves. Measured from frame 12 of the 1892 crest book.

- **丸に違い丁子 (`maru-ni-chigai-choji`).** Two crossed cloves retain their central opening and the seam at their pointed feet inside a ring. Measured from frame 12 of the 1892 crest book.
- **丸に一つ松葉 (`maru-ni-hitotsu-matsuba`).** A folded pine needle crosses the level shaft and continues to the inner rim. Measured from frame 31 of the 1892 crest book.
- **四つ割り松 (`yotsu-wari-matsu`).** Four banks of diagonal pine needles surround a cross with hooked feet. Measured from frame 30 of the 1892 crest book.
- **中輪五つ松 (`chuwa-itsutsu-matsu`).** Five pines fill the medium ring and meet around one round joint. Measured from frame 30 of the 1892 crest book.
- **左一つ丁子巴 (`hidari-hitotsu-choji-tomoe`).** A left-turning comma wraps around three round clove petals. Measured from frame 12 of the 1892 crest book.
- **細輪三つ松 (`hosowa-mitsu-matsu`).** Three broad pine crowns face inward inside a fine ring. Measured from frame 30 of the 1892 crest book.
- **丸に二つ割り菊 (`maru-ni-futatsu-wari-kiku`).** A medium ring encloses two staggered half chrysanthemums with nine petals each. Measured from frame 39 of the 1892 crest book.
- **三つ松葉松笠 (`mitsu-matsuba-matsukasa`).** Three scaled pine cones sit inside paired needle scrolls. Measured from frame 31 of the 1892 crest book.
- **禿八重菊 (`kaburo-yae-giku`).** Two tiers of pointed petals spread from a high centre. The lower petals reach further and leave fine seams where the tiers overlap. Measured from frame 39 of the 1892 crest book.
- **三つ割り黒松 (`mitsu-wari-kuro-matsu`).** Three crowded fans of needles open from small white joints. Measured from frame 30 of the 1892 crest book.
- **結び巴 (`musubi-tomoe`).** Three bands weave around a triangular opening, with large curled heads. Measured from frame 11 of the 1892 crest book.
- **石持ち橘 (`kokumochi-tachibana`).** A white tachibana fruit, five pointed leaves and a forked stem open in a solid round field. Measured from frame 20 of the 1892 crest book.
- **花桐 (`hana-kiri`).** Three starred stalks join long ribbed paulownia leaves. Measured from frame 39 of the 1892 crest book.
- **向かい桐菱 (`mukai-kiri-bishi`).** Two opposed paulownias leave an open lozenge around their small facing blossoms. Measured from frame 38 of the 1892 crest book.
- **石持ち五三桐 (`kokumochi-gosan-no-kiri`).** Rounded paulownia sprays and veined leaves open in a solid disc. Measured from frame 38 of the 1892 crest book.
- **中陰鬼桐 (`chukage-oni-kiri`).** The open serrated leaves keep their three white fields, with the construction contained inside the guide circle. Measured from frame 39 of the 1892 crest book.
- **中陰桐 (`chukage-kiri`).** The three scalloped flower spikes now meet the upper edge of the hollow leaf band. Measured from frame 38 of the 1892 crest book.
- **五七鬼桐 (`goshichi-oni-kiri`).** The pointed leaves and flower spikes sit wholly inside the outer guide circle. Measured from frame 38 of the 1892 crest book.
- **総角桐 (`agemaki-kiri`).** Four cord loops cross at a narrow knot under two small flowers. Measured from frame 38 of the 1892 crest book.
- **中輪に三つ四つ目菱 (`chuwa-ni-mitsu-yotsume-bishi`).** Three lozenges each contain four little pierced eyes in a medium ring. Measured from frame 20 of the 1892 crest book.

- **剣梅蛇の目 (`ken-ume-janome`).** Five swords with flared tips alternate with five round eyes around a smaller centre. Measured from frame 42 of the 1892 crest book.
- **折り井桁 (`ori-igeta`).** Four interwoven beams leave a small lozenge open between their short folded ends. Measured from frame 6 of the 1892 crest book.
- **金輪巴 (`kanawa-tomoe`).** Three linked rings with large curled heads weave around a small opening. Measured from frame 11 of the 1892 crest book.
- **丸に中陰桐 (`maru-ni-chukage-kiri`).** The stems meet the three hollow leaves while the short notches around the joint remain open. Measured from frame 39 of the 1892 crest book.
- **桐菱 (`kiri-bishi`).** Veined leaves and three broad clusters of flowers form a lozenge. Measured from frame 38 of the 1892 crest book.

- **五つ唐鐶に井桁 (`itsutsu-karakan-ni-igeta`).** Five continuous curled arches encircle an open well frame. Measured from frame 27 of the 1892 crest book.
- **鍵菱 (`kagi-bishi`).** Two pierced keys turn inward and enclose a small white lozenge. Measured from frame 17 of the 1892 crest book.

- **丸に十の字 (`maru-ni-ju-no-ji`).** A brush-shaped ten stands in the thin ring shown in frame 42 of the 1892 crest book.
- **兜貝 (`kabuto-gai`).** Smooth and ribbed shells overlap around a high hinge. Measured from frame 16 of the 1892 crest book.
- **クルス菱 (`kurusu-bishi`).** Four flared leaves surround a round centre in a lozenge with three-lobed caps. Measured from frame 28 of the 1892 crest book.

- **柴田藤 (`shibata-fuji`).** Two hanging wisteria sprays enclose a solid bar that flares at its rounded ends. Measured from frame 32 of the 1892 crest book.
- **丸に三つ輪宝崩し (`maru-ni-mitsu-rinpo-kuzushi`).** Three long blades with pierced necks alternate with three shorter tips inside a ring. Measured from frame 13 of the 1892 crest book.
- **輪宝菱 (`rinpo-bishi`).** Four axial blades and twelve rim points carry fine white facets around a lozenge. Measured from frame 13 of the 1892 crest book.
- **環輪つなぎ (`kan-wa-tsunagi`).** Four open bands curl inward around a shared space. Measured from frame 27 of the 1892 crest book.
- **抱き帆の丸 (`daki-ho-no-maru`).** Two facing sails meet under a pair of joined yards. Two fine seams divide each cloth. Measured from frame 10 of the 1892 crest book.
- **浮線井筒 (`fusen-izutsu`).** Two inward scrolls and six small openings surround a round knot and folded skirt. Measured from frame 6 of the 1892 crest book.
- **細輪に星付き三つ鍬形 (`hosowa-ni-hoshitsuki-mitsu-kuwagata`).** Three curled helmet horns and three stars sit within a thin ring. Measured from frame 28 of the 1892 crest book.
- **組合せ三つ井桁 (`kumiawase-mitsu-igeta`).** Nine projecting beams form an open perspective lattice. Measured from frame 6 of the 1892 crest book.
- **重ね井桁 (`kasane-igeta`).** Three pierced lozenges separate two notched openings in a stack of well frames. Measured from frame 6 of the 1892 crest book.
- **三つ井桁 (`mitsu-igeta`).** Three interwoven well faces meet at an isometric corner. Measured from frame 6 of the 1892 crest book.
- **三本並び矢 (`sanbon-narabi-ya`).** Three straight shafts share a baseline, with matched diagonal bars across their fletching. Measured from frame 29 of the 1892 crest book.
- **石持ち違い鷹の羽 (`kokumochi-chigai-takanoha`).** Two crossed feathers open in a black disc, with black shafts and angled bars. Measured from frame 21 of the 1892 crest book.
- **糸輪に三つ割り井桁 (`itowa-ni-mitsuwari-igeta`).** Three stepped planes and three angled rim cuts turn around a hexagonal opening. Measured from frame 6 of the 1892 crest book.

### Changed

- **轡菱 (`kutsuwa-bishi`).** Four triangular eyes leave a broad cross in a ruled lozenge. Measured from frame 26 of the 1892 crest book.
- **四つ入れ子山菱 (`yotsu-ireko-yamabishi`).** Three nested chevrons face each point of a lozenge. Diagonal white gaps separate the groups. Measured from frame 28 of the 1892 crest book.
- **桜井桜 (`sakurai-sakura`).** Five sharply notched cherry petals open from a round heart, with a branching white seam in each petal. Measured from frame 37 of the 1892 crest book.
- **三つ割り山桜 (`mitsu-wari-yamazakura`).** Three solid half blossoms turn inwards from the rim, with short white rays around their round hearts. Measured from frame 37 of the 1892 crest book.
- **中陰分銅 (`chukage-fundo`).** A broad outline with round side notches frames the open centre of a scale weight. Measured from frame 33 of the 1892 crest book.
- **丸に抱き角 (`maru-ni-daki-tsuno`).** White spots and fine basal cuts mark the broad antlers inside a thin ring. Measured from frame 23 of the 1892 crest book.
- **違い丁子 (`chigai-choji`).** Two clove buds cross at their curved feet, with a white seam between them. Measured from frame 12 of the 1892 crest book.
- **州浜切り口 (`suhama-kirikuchi`).** Twelve pairs of white ribs spread toward the rim of a black disc with an open centre. Measured from frame 45 of the 1892 crest book.
- **葉敷き桜 (`hashiki-sakura`).** Five notched petals with white stamens partly cover five pointed leaves. Measured from frame 37 of the 1892 crest book.
- **組合せ三つ雁金 (`kumiawase-mitsu-karigane`).** Three paired wings meet at their tips around three inward-facing heads. Measured from frame 18 of the 1892 crest book.
- **中輪に一つ錨 (`chuwa-ni-hitotsu-ikari`).** Four curved flukes spread above a round eye inside a narrow ring. Measured from frame 7 of the 1892 crest book.
- **六角茶の実 (`rokkaku-cha-no-mi`).** Three broad leaves and three tea fruits sit inside a ruled hexagon. Measured from frame 7 of the 1892 crest book.
- **割り入り三つ山 (`wari-iri-mitsu-yama`).** Three solid facets meet at forked white seams around an open centre. Measured from frame 29 of the 1892 crest book.
- **祇園守菱 (`gion-mamori-bishi`).** Two tied scrolls cross a horizontal bar inside a decorated lozenge. Measured from frame 31 of the 1892 crest book.
- **四つ環ふくら雀 (`yotsu-kan-fukura-suzume`).** Four filled curled bands surround a plump sparrow with white feather dividers. Measured from frame 27 of the 1892 crest book.
- **唐草輪 (`karakusa-wa`).** A bold vine makes sixteen round scrolls, alternating inside and outside a wide opening. Measured from frame 15 of the 1892 crest book.

## [0.33.1] - 2026-11-27

### Fixed

- **The release check no longer times out.** Tests that pass over every crest have thirty seconds, not five: with 638 crests they ran past the limit on a hosted runner, so 0.33.0 was tagged but never published. This release carries everything listed under 0.33.0.

## [0.33.0] - 2026-11-27

### Added

- **河骨菱 (`kohone-bishi`).** Two spatterdock leaves face out along a lozenge. Stalks link them to the two blooms above and below. Measured from frame 33 of the 1892 crest book.
- **瓜に違い鷹の羽 (`uri-ni-chigai-takanoha`).** Crossed hawk feathers sit inside five lobes with hooked bands. Measured from frame 28 of the 1892 crest book.
- **掛け三つ千切 (`kake-mitsu-chigiri`).** Three tilted frames join by paired parallel bars. Measured from frame 11 of the 1892 crest book.
- **石持ち三つ分銅 (`kokumochi-mitsu-fundo`).** Three nearly touching white circles open in a black disc. Measured from frame 33 of the 1892 crest book.
- **六つ結び釜敷 (`mutsu-musubi-kamashiki`).** Six curled loops enclose a binding ring and a smaller ring at the centre. Measured from frame 18 of the 1892 crest book.
- **八つ釜敷 (`yatsu-kamashiki`).** Eight rings weave around a larger open centre. Measured from frame 18 of the 1892 crest book.
- **環菱 (`kan-bishi`).** Four inward-bowed bands and eight round ends form an open lozenge. Measured from frame 27 of the 1892 crest book.
- **四つ唐環菱 (`yotsu-kara-kan-bishi`).** Four three-lobed bands frame an open centre. Measured from frame 27 of the 1892 crest book.
- **木下車 (`kinoshita-guruma`).** Twelve spokes meet a hub with three tomoe. Measured from frame 27 of the 1892 crest book.
- **花車 (`hana-guruma`).** Two scalloped wheel rims overlap around an eight-spoked face. Measured from frame 27 of the 1892 crest book.
- **剣輪宝 (`ken-rinpo`).** Six pierced sword tips and twelve smaller teeth surround the wheel. Measured from frame 13 of the 1892 crest book.
- **中輪に三つ星に一の字 (`chuwa-ni-mitsu-boshi-ni-ichi-no-ji`).** A brushed stroke sits beneath three stars inside a medium ring. Measured from frame 9 of the 1892 crest book.
- **だい菱 (`dai-hishi`).** Three shallow notches break each edge of a broad open lozenge. Measured from frame 43 of the 1892 crest book.
- **折り組み井 (`orikumi-i`).** Four square folds frame an open centre with short straight creases. Measured from frame 6 of the 1892 crest book.
- **折り込み井筒 (`orikomi-izutsu`).** Four diagonal creases connect the corner folds to a central lozenge. Measured from frame 6 of the 1892 crest book.
- **二つ帆巴 (`futatsu-ho-tomoe`).** Two curved sails turn around their long yards and short masts. Measured from frame 10 of the 1892 crest book.
- **陰重ね九曜 (`kage-kasane-kuyo`).** Eight outlined circles overlap around a larger outlined centre. Measured from frame 10 of the 1892 crest book.
- **朧輪 (`oboro-wa`).** Five soft lobes and five shallow inlets make a thin, even band. Measured from frame 15 of the 1892 crest book.
- **反り形亀甲崩し (`sorikata-kikko-kuzushi`).** Six inward-bowed sides enclose a smaller field with three lobed openings. Measured from frame 41 of the 1892 crest book.

### Added

- **春風の雪輪 (`harukaze-no-yukiwa`).** Six narrow lobes have scalloped shoulders and rounded inlets. Measured from frame 41 of the 1892 crest book.
- **春の雪 (`haru-no-yuki`).** Six rounded snow lobes surround a round opening. Measured from frame 41 of the 1892 crest book.
- **桛四つ目菱 (`kase-yotsume-bishi`).** A diagonal frame with four broad ends stands between four pierced lozenges.

### Changed

- The demo brings Samurai and Book into tabs, keeps Catalogue filters folded until opened, and draws catalogue crests on hover or keyboard focus.
- **違い金輪 (`chigai-kanawa`).** Two narrow metal rings interlace. The right ring passes in front at the upper crossing. Measured from frame 16 of the 1892 crest book.
- **卍鎌 (`manjigama`).** Four curved sickle blades surround their crossed handles. White lines mark the collars and blade edges. Measured from frame 19 of the 1892 crest book.

## [0.32.0] - 2026-11-27

### Added

- **繋ぎ松葉 (`tsunagi-matsuba`).** A thin curved outline joins three hooked feet and three almond-shaped loops around an open centre. Measured from frame 31 of the 1892 crest book.
- **六角松葉 (`rokkaku-matsuba`).** Six shallow inward arcs make a thin six-sided outline. A flared pine-needle foot stands at every other corner. Measured from frame 31 of the 1892 crest book.
- **三つ松葉 (`mitsu-matsuba`).** Three long curved needles with flared ends turn about the same centre. Measured from frame 31 of the 1892 crest book.
- **黒松 (`kuro-matsu`).** A scalloped pine canopy and curved branch stand above a row of straight trunks. Measured from frame 30 of the 1892 crest book.
- **中輪に六つ丁子 (`chuwa-ni-mutsu-choji`).** Six cloves form an even rosette within a medium ring. All their pointed feet meet around the joint. Measured from frame 12 of the 1892 crest book.
- **九つ丁子 (`kokonotsu-choji`).** Nine clove buds meet at a round centre, with grouped petals along the edge. Measured from frame 12 of the 1892 crest book.
- **八つ丁子 (`yatsu-choji`).** Eight veined cloves turn round a small circular joint, with outward three-lobed blossoms. Measured from frame 12 of the 1892 crest book.
- **六つ丁子 (`mutsu-choji`).** Six veined clove flowers radiate from a small round joint. Measured from frame 12 of the 1892 crest book.
- **隅立て四つ丁子 (`sumitate-yotsu-choji`).** Four clove buds face the four corners of a standing lozenge. Measured from frame 12 of the 1892 crest book.
- **五つ丁子 (`itsutsu-choji`).** Five clove buds radiate from a round joint, with three small lobes at each outer tip. Measured from frame 12 of the 1892 crest book.
- **三つ丁子 (`mitsu-choji`).** Three pointed buds meet at their narrow ends and turn the petals outward. Measured from frame 12 of the 1892 crest book.
- **剣に三つ丁子 (`ken-ni-mitsu-choji`).** Three cloves and three flared blades alternate round a small joint. Measured from frame 12 of the 1892 crest book.
- **丸に一つ丁子 (`maru-ni-hitotsu-choji`).** One pointed clove bud stands upright in its circular frame. Measured from frame 12 of the 1892 crest book.
- **丁子菱 (`choji-bishi`).** Eight cloves surround a round joint. The side buds extend farther, forming a lozenge. Measured from frame 12 of the 1892 crest book.
- **糸輪に違い金輪 (`itowa-ni-chigai-kanawa`).** Two slender interlaced bands sit inside a thread ring. Measured from frame 16 of the 1892 crest book.
- **捻じ輪 (`neji-wa`).** Slanted rounded folds run around both sides of a narrow concentric strip.

### Added

- **織部桐 (`oribe-kiri`).** Three heavily veined leaves spread under three spikes of round-lobed flowers. The middle spike has seven flowers and each side has five. Measured from frame 38 of the 1892 crest book.
- **埋み桐 (`uzumi-kiri`).** Three large veined leaves fill the lower half, with three broad lobed flowers just above their round joint. Narrow cuts inside each blossom follow its ribs. Measured from frame 38 of the 1892 crest book.
- **花桐車 (`hana-kiri-guruma`).** Six veined leaves turn around a small circular hub. The narrow lobes point outward and the white veins stop before the scalloped edges. Measured from frame 38 of the 1892 crest book.
- **輪違い巴 (`wachigai-tomoe`).** Two broad round heads accompany bands that cross twice. Measured from frame 11 of the 1892 crest book.
- **丸に鬼花菱 (`maru-ni-oni-hanabishi`).** Four angular petals enclose a small round heart inside a medium ring. Measured from frame 8 of the 1892 crest book.
- **裏花菱 (`ura-hanabishi`).** Rear scallops show between the four front petals. Measured from frame 8 of the 1892 crest book.

- **三つ割り桐 (`mitsu-wari-kiri`).** Three scalloped flower spikes point toward the centre. Divided leaves fill the curved outer sections, and white channels separate the three parts. Measured from frame 38 of the 1892 crest book.
- **桐車 (`kiri-guruma`).** Three toothed and veined leaves alternate with three sprigs around a round hub. The sprigs end in pointed buds. Measured from frame 38 of the 1892 crest book.
- **花菱崩し (`hanabishi-kuzushi`).** Four pointed tips frame four small diagonal openings. Measured from frame 8 of the 1892 crest book.
- **結び花菱 (`musubi-hanabishi`).** Two curled vertical ties and two side petals meet at a round heart. Measured from frame 8 of the 1892 crest book.
- **花菱浮線綾 (`hanabishi-fusen-ryo`).** A four-way flower sits between four outer flower panels and four small scrolls. Measured from frame 9 of the 1892 crest book.
- **中陰花菱崩し (`chu-kage-hanabishi-kuzushi`).** Four outlined petals stand in front of a second scalloped row, with four hollow stamens. Measured from frame 9 of the 1892 crest book.

- **丸に九枚笹崩し (`maru-ni-kumai-zasa-kuzushi`).** Three veined leaves and their six narrow companions stand in a ring, with a small open space between the broad leaves. Measured from frame 37 of the 1892 crest book.
- **丸に太九枚笹 (`maru-ni-futo-kyumai-zasa`).** Three broad ribbed blades and six narrow leaves sit inside a second, heavy circle within the outer ring. Measured from frame 37 of the 1892 crest book.
- **糸輪六枚笹 (`itowa-rokumai-zasa`).** Two broad veined leaves face out along the upright axis. Four slanting leaves turn toward the left and right sides of a fine ring. Measured from frame 38 of the 1892 crest book.
- **三枚熊笹 (`sanmai-kuma-zasa`).** Three broad pointed blades fan down from a single joint, above two shorter shoulder blades and below three projecting prongs. Measured from frame 38 of the 1892 crest book.
- **五つ松葉 (`itsutsu-matsuba`).** Five hooked pine-needle feet stand at the points of a curved star. Five small openings form a flower in its centre. Measured from frame 31 of the 1892 crest book.
- **松葉菱 (`matsuba-bishi`).** Two opposed needle pairs cross above and below the middle of a broad leaf-shaped lozenge. Measured from frame 31 of the 1892 crest book.
- **折り松葉菱 (`ori-matsuba-bishi`).** Two opposite pine-needle ends meet along the centre of a long ruled lozenge. A narrow division follows the horizontal axis. Measured from frame 31 of the 1892 crest book.
- **糸輪に五つ裏葵 (`itowa-ni-itsutsu-ura-aoi`).** Five pointed leaves turn around a round centre, with twin curled cuts at each leaf’s base. Two fine stems connect each leaf to the centre, and a thread ring encloses the design. Measured from frame 37 of the 1892 crest book.
- **三つ割り葵 (`mitsu-wari-aoi`).** Three long halves of hollyhock leaves turn inside a circular edge. Each half has one eye at the broad end and a fan of veins toward its tapering tip. Measured from frame 36 of the 1892 crest book.
- **葵車 (`aoi-guruma`).** Six veined hollyhock leaves point toward the hub. Every stem bends through the channel between two leaves and turns back into a leaf at the outer edge. Measured from frame 36 of the 1892 crest book.
- **二日月三つ星 (`futsuka-zuki-mitsu-boshi`).** Two narrow bars join three stars inside a second-day crescent.
- **月星 (`tsuki-hoshi`).** A single star stands between the horns of the crescent.
- **折り鶴 (`ori-zuru`).** An angular paper crane with ruled white seams at its wing folds.
- **長の字鶴 (`cho-no-ji-tsuru`).** The lower stroke of a cursive 長 ends in the crane’s head and beak.
- **三つ鱗鶴 (`mitsu-uroko-zuru`).** Three triangular cranes surround an inverted opening.
- **丸に反り菱 (`maru-ni-sori-bishi`).** Four inward-bowed arcs shape a broad lozenge inside a circle. Measured from frame 43 of the 1892 crest book.
- **才槌菱 (`saizuchi-bishi`).** A flower sits inside a notched diamond, with white seams along the diagonals. Measured from frame 43 of the 1892 crest book.
- **三つ松皮菱 (`mitsu-matsukawa-bishi`).** Three stepped lozenges gather in a broad, flat cluster. Measured from frame 43 of the 1892 crest book.
- **糸輪に三つ三階菱 (`itowa-ni-mitsu-sangai-bishi`).** Three hexagonal faces meet at white seams with two outward arrows on each seam. Measured from frame 43 of the 1892 crest book.

### Added

- **桐蝶 (`kiri-cho`).** The three hollow leaves spread like wings. Two curly feelers spread above the round join, with one three-lobed flower between them. Measured from frame 39 of the 1892 crest book.
- **光琳桐 (`korin-kiri`).** Three smooth wings curve around a small round joint, with a white opening inside each. Above them stand three branches with five round buds in the middle and three on each side. Measured from frame 38 of the 1892 crest book.
- **豆蔵桐 (`mamezo-kiri`).** Three cloak-like lobes hang from small pointed hats. Upright stems carry round weights, and the middle stem branches to two more weights. A thin ring encloses the design. Measured from frame 30 of the 1892 crest book.
- **子持ち輪 (`komochi-wa`).** One broad outer ring and one narrow inner ring enclose a fine white gap.


- **花形井筒 (`hanagata-izutsu`).** Upright and diagonal well rails surround an octagonal opening. Measured from frame 6 of the 1892 crest book.
- **隅立て井筒 (`sumitate-izutsu`).** Four broad well rails are set on a corner around a small square opening. Measured from frame 6 of the 1892 crest book.
- **隅立て細井筒 (`sumitate-hoso-izutsu`).** Narrow well rails frame a large square opening on point. Measured from frame 6 of the 1892 crest book.
- **糸輪に花菱 (`itowa-ni-hanabishi`).** The plain flower lozenge sits inside a thread ring. Measured from frame 8 of the 1892 crest book.
- **太陰花菱 (`futokage-hanabishi`).** Four white petal openings and a round heart sit within a broad scalloped shadow. Measured from frame 8 of the 1892 crest book.
- **三つ花菱 (`mitsu-hanabishi`).** Three full flower lozenges turn outwards from a common centre. Measured from frame 9 of the 1892 crest book.

- **結綿菱 (`yuiwata-bishi`).** Opposed cotton fans form a scalloped lozenge. Two long loops meet at the horizontal binding. Measured from frame 42 of the 1892 crest book.

- **尾合わせ三つ鍬形 (`oawase-mitsu-kuwagata`).** Three helmet horns and their circular bosses gather tail to tail around a small open centre. Measured from frame 28 of the 1892 crest book.
- **朧九曜 (`oboro-kuyo`).** Eight scalloped bays surround a separate central disc. Measured from frame 10 of the 1892 crest book.
- **割九曜 (`wari-kuyo`).** Eight rounded segments meet the rim around a plain central disc. Measured from frame 10 of the 1892 crest book.
- **三つ星崩し (`mitsu-boshi-kuzushi`).** Three curved seams divide a circular field. Measured from frame 10 of the 1892 crest book.
- **中輪に五つ星 (`chuwa-ni-itsutsu-boshi`).** Five stars form a cross within a medium ring. Measured from frame 10 of the 1892 crest book.
- **陰陽七つ星 (`inyo-nanatsu-boshi`).** Seven outlines overlap in a sixfold arrangement. Measured from frame 10 of the 1892 crest book.
- **三つ南天 (`mitsu-nanten`).** Three solid leaves and three berry clusters alternate around one round heart. Measured from frame 23 of the 1892 crest book.
- **四つ山形 (`yotsu-yamagata`).** Four broad mountain forms make a low lozenge with a white seam on each side. Measured from frame 28 of the 1892 crest book.
- **三つ寄り一つ巴 (`mitsuyori-hitotsu-tomoe`).** Three single-comma tomoe are set one above two, with the tails turned alike. Measured from frame 11 of the 1892 crest book.
- **巴七曜 (`tomoe-shichiyo`).** Six single-comma tomoe surround a seventh, with all seven tails turned alike. Measured from frame 11 of the 1892 crest book.
- **丸に一本矢 (`maru-ni-ippon-ya`).** One upright feathered shaft reaches towards a surrounding circle. Measured from frame 29 of the 1892 crest book.
- **糸輪に三つ矢 (`itowa-ni-mitsu-ya`).** Three feathered shafts radiate from a small pierced hub inside a thread ring. Measured from frame 29 of the 1892 crest book.
- **丸に違い矢筈 (`maru-ni-chigai-yahazu`).** Two broad notched ends cross diagonally within a ring. Measured from frame 29 of the 1892 crest book.
- **三つ剣矢 (`mitsu-ken-ya`).** Three flared blades alternate with three feathered ends around a round centre. Measured from frame 29 of the 1892 crest book.
- **三つ矢違い (`mitsu-ya-chigai`).** Three feathered shafts cross, with the white eye of one pointed head at the top. Measured from frame 29 of the 1892 crest book.
- **丸に三つ違い矢 (`maru-ni-mitsu-chigai-ya`).** Three whole arrows cross below the centre of a ring. Measured from frame 29 of the 1892 crest book.
- **三つ亀甲崩し (`mitsu-kikko-kuzushi`).** Three matching tortoise-shell bands open downwards. Measured from frame 40 of the 1892 crest book.
- **三つ寄り亀甲持ち (`mitsuyori-kikko-mochi`).** Three hexagons meet at the centre, with one round opening in each. Measured from frame 40 of the 1892 crest book.
- **亀甲花菱 (`kikko-hanabishi`).** A four-petalled flower lozenge sits in a roundel inside a single hexagonal band. Measured from frame 41 of the 1892 crest book.
- **源氏輪 (`genji-wa`).** Eight inset tiles and eight outer panels form a circular band with white seams.
- **陰輪 (`kage-wa`).** Four equally spaced thread rings share the same centre.
- **雁木輪 (`gangi-wa`).** The corners of an upright and a tilted square alternate around a stepped band.
- **八つ鷹の羽 (`yatsu-takanoha`).** Eight rounded hawk feathers radiate from a circular heart. Measured from frame 21 of the 1892 crest book.
- **三枚違い鷹の羽 (`sanmai-chigai-takanoha`).** An upright hawk feather crosses in front of two inclined feathers. Measured from frame 21 of the 1892 crest book.
- **丸に三枚鷹の羽 (`maru-ni-sanmai-takanoha`).** Three hawk feathers turn out from a pierced hub inside a ring. Measured from frame 21 of the 1892 crest book.
- **三重輪 (`sanju-wa`).** Three concentric black bands narrow toward the opening.
- **菊輪 (`kiku-wa`).** Sixteen rounded petals circle a wide opening.
- **三つ並び金輪 (`mitsu-narabi-kanawa`).** Three equal horizontal bands interlace at alternating crossings.
- **重ね三つ星 (`kasane-mitsu-boshi`).** Three equal stars each pass over one neighbour and under the other. Measured from frame 9 of the 1892 crest book.
- **中輪に二つ鱗 (`chuwa-ni-futatsu-uroko`).** Two triangular scales face tip to tip inside a medium circle. Measured from frame 25 of the 1892 crest book.
- **細輪に五つ鱗 (`hosowa-ni-itsutsu-uroko`).** Five scales turn from a shared point inside a thin circle. Measured from frame 25 of the 1892 crest book.
- **清明鱗 (`seimei-uroko`).** Six scales surround the open hexagon formed by two crossed equilateral triangles. Measured from frame 25 of the 1892 crest book.

### Changed

- **The demo card's colours sit under Options, and Parts opens on request.** The "Advanced" fold is now "Options" (オプション) and holds the Ink and Paper rows and Reset above the switches, closed to begin with and kept as it was left (a fold left open as Advanced stays open). Parts is a second small button beside it, closed to begin with and kept as left; a part shown alone, from a chip, a tap on the crest or `part=` in the address, opens it. The Build page's colours sit under the same Options button.
- **The demo's crest card fills its space at a desk.** The drawing is as wide as its column (large to begin with; S and M are the smaller choices), held in sight beside the player, the Options and Parts buttons and "How it is constructed", so no empty block is left under it. A phone keeps one column.

- A bilingual Book page for browsing the 1892 crest book by frame, family and label, with links between the catalogue and each National Diet Library spread.

## [0.31.0] - 2026-11-27

### Added


- **三つ割りクルス (`mitsuwari-kurusu`).** Three clipped floral crosses divide a round field with curved white seams. Measured from frame 28 of the 1892 crest book.

- **三つ枡大割蔦 (`mitsu-masu-owari-tsuta`).** Turn three nested square bands to stand on their corners. A large split ivy leaf with five lobes sits inside, its small round joint just above the leaf's middle. Measured from frame 31 of the 1892 crest book.
- **内田轡 (`uchida-kutsuwa`).** Four round eyes sit on the broad outer band at the ends of the cross. Measured from frame 26 of the 1892 crest book.
- **中陰唐桜 (`chu-kage-kara-zakura`).** A scalloped outline surrounds five rounded petals. Hollow, round-tipped stamens lead back towards a small circular heart. Measured from frame 18 of the 1892 crest book.
- **陰の轡 (`kage-no-kutsuwa`).** The outline of the horse bit leaves four white quadrant openings and a white cross. Measured from frame 26 of the 1892 crest book.
- **向こう牡丹 (`muko-botan`).** Three veined folds alternate with three scalloped fans around a small heart. Measured from frame 9 of the 1892 crest book.
- **捻じ轡 (`neji-kutsuwa`).** Three round bits overlap in a triangle. Measured from frame 26 of the 1892 crest book.
- **三つ蔓真桑 (`mitsu-tsuru-makuwa`).** Three striped melon fruits turn between curling vines. Measured from frame 28 of the 1892 crest book.

- **頭合わせ光琳三つ山の字 (`atamaawase-korin-mitsu-yama-no-ji`).** Three rounded 山 forms face a common centre. Each opens into broad curved shoulders and narrows to a point against the circular edge. Measured from frame 29 of the 1892 crest book.
- **光琳橘 (`korin-tachibana`).** A broad fruit and two foreground leaves stand on a slanting branch. Measured from frame 20 of the 1892 crest book.
- **手遊び団扇 (`teasobi-uchiwa`).** A round fan with ruled slats has a shaped handle and hanging cords. Measured from frame 26 of the 1892 crest book.
- **太輪に提灯 (`futowa-ni-chochin`).** A thick ring surrounds a scalloped lantern body and two inward curls. Two round openings pierce the body, the lower one larger and set a little left of the upper one. Measured from frame 11 of the 1892 crest book.
- **鼓 (`tsuzumi`).** The circular striking head sits in front of a second offset head. Measured from frame 22 of the 1892 crest book.
- **二つ瓶子 (`futatsu-heishi`).** Two covered offering flasks stand side by side. Measured from frame 10 of the 1892 crest book.
- **細輪に麻の葉 (`hosowa-ni-asa-no-ha`).** A fine ring encloses a broad sawtoothed hemp leaf with white veins. Measured from frame 35 of the 1892 crest book.
- **二つ蔓河骨 (`futatsu-tsuru-kohone`).** Two opposed leaves meet a pair of horizontal loops and four curls. Measured from frame 33 of the 1892 crest book.
- **丸に一つ河骨 (`maru-ni-hitotsu-kohone`).** A single ribbed leaf rises from the foot of a circle. Measured from frame 33 of the 1892 crest book.
- **三つ河骨 (`mitsu-kohone`).** Three pointed leaves turn around a small round heart. Measured from frame 33 of the 1892 crest book.
- **三つ胡桃 (`mitsu-kurumi`).** Three lobed walnut hulls alternate with pointed leaves about a round heart. Measured from frame 27 of the 1892 crest book.
- **花蕨 (`hana-warabi`).** Two broad curved fronds sit opposite one another around a small centre. Measured from frame 15 of the 1892 crest book.
- **三つ立ち蕨 (`mitsu-tachi-warabi`).** Three bracken fronds stand upright in a scalloped roundel. Measured from frame 15 of the 1892 crest book.
- **丸に一本杉 (`maru-ni-ippon-sugi`).** One pointed cedar rises inside a fine circle, with descending white branches. Measured from frame 45 of the 1892 crest book.
- **糸輪に杉 (`itowa-ni-sugi`).** A broad cedar with a flared trunk sits within a thread ring. Measured from frame 45 of the 1892 crest book.
- **丸に二本杉 (`maru-ni-nihon-sugi`).** Two upright cedars stand side by side in a circle. Measured from frame 45 of the 1892 crest book.
- **三つ割り麻の葉 (`mitsuwari-asa-no-ha`).** Three groups of pointed leaves surround a triangular opening. Measured from frame 35 of the 1892 crest book.
- **五つ弓 (`itsutsu-yumi`).** Five small bow silhouettes meet at one point. Measured from frame 42 of the 1892 crest book.
- **粟の丸 (`awa-no-maru`).** Two solid heads of grain rise among broad curved leaves in an open circle. Measured from frame 35 of the 1892 crest book.
- **丸に三つ梔子 (`maru-ni-mitsu-kuchinashi`).** Three cups alternate with three flared points inside a ring. Measured from frame 27 of the 1892 crest book.
- **三つ割り梔子 (`mitsuwari-kuchinashi`).** Three curved diamonds divide the roundel and three small cuts open at its rim. Measured from frame 27 of the 1892 crest book.
- **三つ痩せ茶の実 (`mitsu-yase-cha-no-mi`).** Three small fruits alternate with three pointed leaves. Measured from frame 12 of the 1892 crest book.
- **糸輪に一つ茶の実 (`itowa-ni-hitotsu-cha-no-mi`).** An upright tea fruit and its two leaves stand in a thread ring. Measured from frame 12 of the 1892 crest book.
- **一つ茶の実 (`hitotsu-cha-no-mi`).** Two leaves spread below a single upright fruit. Measured from frame 12 of the 1892 crest book.
- **向こう茶の実 (`muko-cha-no-mi`).** A six-rayed tea fruit sits over three pointed leaves. Measured from frame 12 of the 1892 crest book.
- **開き末扇 (`hiraki-sue-ogi`).** A stepped paper edge spreads above exposed ribs. Measured from frame 35 of the 1892 crest book.
- **袋 (`fukuro`).** A curved tie separates the flared mouth from the three round lobes of the bag. Measured from frame 32 of the 1892 crest book.
- **抱き菫 (`daki-sumire`).** Two violets curve together above crossed stems. Measured from frame 45 of the 1892 crest book.
- **三つ唐団扇 (`mitsu-kara-uchiwa`).** Three scroll-edged fans meet at a small eye. Measured from frame 25 of the 1892 crest book.
- **五つ蓮華 (`itsutsu-renge`).** Five fluted lotus seed cups turn about a small heart in a thin ring. Measured from frame 21 of the 1892 crest book.
- **散り桜 (`chiri-sakura`).** Three detached cherry blossoms descend in an uneven triangle. Measured from frame 37 of the 1892 crest book.
- **六つ扇 (`mutsu-ogi`).** Six fans radiate from an open eye. Measured from frame 36 of the 1892 crest book.
- **三つ豆蔵 (`mitsu-mamezo`).** Three balancing dolls turn around one another. Measured from frame 30 of the 1892 crest book.
- **三つ陣頭巾 (`mitsu-jin-zukin`).** Three pointed hoods are tied around an open centre. Measured from frame 23 of the 1892 crest book.
- **中輪に一つ頭巾 (`chuwa-ni-hitotsu-zukin`).** One rounded hood and its white folds sit inside a medium ring. Measured from frame 23 of the 1892 crest book.
- **太輪に一つ駒 (`futowa-ni-hitotsu-koma`).** One upright shogi tile marked と sits within a thick ring. Measured from frame 33 of the 1892 crest book.
- **丸に輪鼓 (`maru-ni-ryugo`).** The plain spool stands within a thin circle. Measured from frame 13 of the 1892 crest book.
- **三つ輪鼓 (`mitsu-ryugo`).** Three crossing bars divide a six-point arrangement of spools. Measured from frame 13 of the 1892 crest book.
- **輪鼓 (`ryugo`).** Two broad ends meet at a narrow spool waist. Measured from frame 13 of the 1892 crest book.
- **石持ち雪輪 (`kokumochi-yukiwa`).** Six pale scalloped snow lobes open in a black disc. Measured from frame 41 of the 1892 crest book.
- **金輪雁金 (`kanawa-karigane`).** Three wild-geese bodies interlace with pale seams at their crossings. Measured from frame 18 of the 1892 crest book.
- **三つ束ね熨斗 (`mitsu-tabane-noshi`).** Three turned noshi strips make nested courses. Measured from frame 26 of the 1892 crest book.
- **紐付き鼓 (`himotsuki-tsuzumi`).** A round drumhead is bound at six places and loops of cord end in two tassels. Measured from frame 22 of the 1892 crest book.
- **二つ瓶子 (`futatsu-heishi`).** Two covered offering flasks stand side by side. Measured from frame 10 of the 1892 crest book.
- **細輪に麻の葉 (`hosowa-ni-asa-no-ha`).** A fine ring encloses a broad sawtoothed hemp leaf with white veins. Measured from frame 35 of the 1892 crest book.
- **隅切り角に二つ瓶子 (`sumikiri-kaku-ni-futatsu-heishi`).** A pair of upright tied flasks stands inside an eight-sided frame with cut corners. Measured from frame 10 of the 1892 crest book.
- **二つ瓶子 (`futatsu-heishi`).** Two covered offering flasks stand side by side. Measured from frame 10 of the 1892 crest book.
- **細輪に麻の葉 (`hosowa-ni-asa-no-ha`).** A fine ring encloses a broad sawtoothed hemp leaf with white veins. Measured from frame 35 of the 1892 crest book.
- **三つ三味駒 (`mitsu-shamigoma`).** One wider bridge rests above two smaller bridges in a stack. Measured from frame 33 of the 1892 crest book.
- **二つ瓶子 (`futatsu-heishi`).** Two covered offering flasks stand side by side. Measured from frame 10 of the 1892 crest book.
- **細輪に麻の葉 (`hosowa-ni-asa-no-ha`).** A fine ring encloses a broad sawtoothed hemp leaf with white veins. Measured from frame 35 of the 1892 crest book.
- **五徳 (`gotoku`).** Three hooked rests point inward from a circular wall. Measured from frame 33 of the 1892 crest book.
- **二つ瓶子 (`futatsu-heishi`).** Two covered offering flasks stand side by side. Measured from frame 10 of the 1892 crest book.
- **細輪に麻の葉 (`hosowa-ni-asa-no-ha`).** A fine ring encloses a broad sawtoothed hemp leaf with white veins. Measured from frame 35 of the 1892 crest book.
- **中輪に三つ玉 (`chuwa-ni-mitsu-tama`).** Three jewels point outward within a medium ring. Measured from frame 21 of the 1892 crest book.
- **五つ玉 (`itsutsu-tama`).** Five broad jewels turn around a centre, with curved white bands inside each one. Measured from frame 21 of the 1892 crest book.
- **違い三つ山形 (`chigai-mitsu-yamagata`).** Two upright chevrons interlace with one pointing down. Measured from frame 28 of the 1892 crest book.
- **開き末扇 (`hiraki-sue-ogi`).** A stepped paper edge spreads above exposed ribs. Measured from frame 35 of the 1892 crest book.
- **袋 (`fukuro`).** A curved tie separates the flared mouth from the three round lobes of the bag. Measured from frame 32 of the 1892 crest book.
- **抱き菫 (`daki-sumire`).** Two violets curve together above crossed stems. Measured from frame 45 of the 1892 crest book.
- **三つ唐団扇 (`mitsu-kara-uchiwa`).** Three scroll-edged fans meet at a small eye. Measured from frame 25 of the 1892 crest book.
- **五つ蓮華 (`itsutsu-renge`).** Five fluted lotus seed cups turn about a small heart in a thin ring. Measured from frame 21 of the 1892 crest book.
- **散り桜 (`chiri-sakura`).** Three detached cherry blossoms descend in an uneven triangle. Measured from frame 37 of the 1892 crest book.
- **六つ扇 (`mutsu-ogi`).** Six fans radiate from an open eye. Measured from frame 36 of the 1892 crest book.
- **細輪に二つ袋 (`hosowa-ni-futatsu-fukuro`).** Two drawstring bags face belly to belly. Measured from frame 32 of the 1892 crest book.
- **開き末扇 (`hiraki-sue-ogi`).** A stepped paper edge spreads above exposed ribs. Measured from frame 35 of the 1892 crest book.
- **袋 (`fukuro`).** A curved tie separates the flared mouth from the three round lobes of the bag. Measured from frame 32 of the 1892 crest book.
- **抱き菫 (`daki-sumire`).** Two violets curve together above crossed stems. Measured from frame 45 of the 1892 crest book.
- **三つ唐団扇 (`mitsu-kara-uchiwa`).** Three scroll-edged fans meet at a small eye. Measured from frame 25 of the 1892 crest book.
- **五つ蓮華 (`itsutsu-renge`).** Five fluted lotus seed cups turn about a small heart in a thin ring. Measured from frame 21 of the 1892 crest book.
- **散り桜 (`chiri-sakura`).** Three detached cherry blossoms descend in an uneven triangle. Measured from frame 37 of the 1892 crest book.
- **六つ扇 (`mutsu-ogi`).** Six fans radiate from an open eye. Measured from frame 36 of the 1892 crest book.
- **五つ捻じ蛇の目 (`itsutsu-neji-janome`).** Five pierced eyes overlap in a turning arrangement, each masking part of the eye behind it. Measured from frame 42 of the 1892 crest book.
- **開き末扇 (`hiraki-sue-ogi`).** A stepped paper edge spreads above exposed ribs. Measured from frame 35 of the 1892 crest book.
- **袋 (`fukuro`).** A curved tie separates the flared mouth from the three round lobes of the bag. Measured from frame 32 of the 1892 crest book.
- **抱き菫 (`daki-sumire`).** Two violets curve together above crossed stems. Measured from frame 45 of the 1892 crest book.
- **三つ唐団扇 (`mitsu-kara-uchiwa`).** Three scroll-edged fans meet at a small eye. Measured from frame 25 of the 1892 crest book.
- **五つ蓮華 (`itsutsu-renge`).** Five fluted lotus seed cups turn about a small heart in a thin ring. Measured from frame 21 of the 1892 crest book.
- **散り桜 (`chiri-sakura`).** Three detached cherry blossoms descend in an uneven triangle. Measured from frame 37 of the 1892 crest book.
- **六つ扇 (`mutsu-ogi`).** Six fans radiate from an open eye. Measured from frame 36 of the 1892 crest book.
- **糸輪に角袋 (`itowa-ni-kaku-fukuro`).** A faceted pouch with small stitched sprigs is tied with a four-loop cord. Measured from frame 32 of the 1892 crest book.
- **開き末扇 (`hiraki-sue-ogi`).** A stepped paper edge spreads above exposed ribs. Measured from frame 35 of the 1892 crest book.
- **袋 (`fukuro`).** A curved tie separates the flared mouth from the three round lobes of the bag. Measured from frame 32 of the 1892 crest book.
- **抱き菫 (`daki-sumire`).** Two violets curve together above crossed stems. Measured from frame 45 of the 1892 crest book.
- **三つ唐団扇 (`mitsu-kara-uchiwa`).** Three scroll-edged fans meet at a small eye. Measured from frame 25 of the 1892 crest book.
- **五つ蓮華 (`itsutsu-renge`).** Five fluted lotus seed cups turn about a small heart in a thin ring. Measured from frame 21 of the 1892 crest book.
- **散り桜 (`chiri-sakura`).** Three detached cherry blossoms descend in an uneven triangle. Measured from frame 37 of the 1892 crest book.
- **六つ扇 (`mutsu-ogi`).** Six fans radiate from an open eye. Measured from frame 36 of the 1892 crest book.
- **三つ割り石畳 (`mitsuwari-ishidatami`).** Three primary paving stones and smaller bays fill a circle around a triangular opening. Measured from frame 7 of the 1892 crest book.
- **開き末扇 (`hiraki-sue-ogi`).** A stepped paper edge spreads above exposed ribs. Measured from frame 35 of the 1892 crest book.
- **袋 (`fukuro`).** A curved tie separates the flared mouth from the three round lobes of the bag. Measured from frame 32 of the 1892 crest book.
- **抱き菫 (`daki-sumire`).** Two violets curve together above crossed stems. Measured from frame 45 of the 1892 crest book.
- **三つ唐団扇 (`mitsu-kara-uchiwa`).** Three scroll-edged fans meet at a small eye. Measured from frame 25 of the 1892 crest book.
- **五つ蓮華 (`itsutsu-renge`).** Five fluted lotus seed cups turn about a small heart in a thin ring. Measured from frame 21 of the 1892 crest book.
- **散り桜 (`chiri-sakura`).** Three detached cherry blossoms descend in an uneven triangle. Measured from frame 37 of the 1892 crest book.
- **六つ扇 (`mutsu-ogi`).** Six fans radiate from an open eye. Measured from frame 36 of the 1892 crest book.
- **三つ提灯 (`mitsu-chochin`).** Three paired-curl lantern figures turn around the centre. Measured from frame 11 of the 1892 crest book.
- **丸に提灯 (`maru-ni-chochin`).** A paired-curl lantern with two openings sits inside the ring. Measured from frame 11 of the 1892 crest book.
- **提灯 (`chochin`).** A scalloped lantern body has two inward curls and two pierced openings. Measured from frame 11 of the 1892 crest book.
- **開き末扇 (`hiraki-sue-ogi`).** A stepped paper edge spreads above exposed ribs. Measured from frame 35 of the 1892 crest book.
- **袋 (`fukuro`).** A curved tie separates the flared mouth from the three round lobes of the bag. Measured from frame 32 of the 1892 crest book.
- **抱き菫 (`daki-sumire`).** Two violets curve together above crossed stems. Measured from frame 45 of the 1892 crest book.
- **三つ唐団扇 (`mitsu-kara-uchiwa`).** Three scroll-edged fans meet at a small eye. Measured from frame 25 of the 1892 crest book.
- **五つ蓮華 (`itsutsu-renge`).** Five fluted lotus seed cups turn about a small heart in a thin ring. Measured from frame 21 of the 1892 crest book.
- **散り桜 (`chiri-sakura`).** Three detached cherry blossoms descend in an uneven triangle. Measured from frame 37 of the 1892 crest book.
- **六つ扇 (`mutsu-ogi`).** Six fans radiate from an open eye. Measured from frame 36 of the 1892 crest book.
- **三つ立ち鉄線 (`mitsu-tachi-tessen`).** Three veined points alternate with three rounded petals. Measured from frame 34 of the 1892 crest book.
- **開き末扇 (`hiraki-sue-ogi`).** A stepped paper edge spreads above exposed ribs. Measured from frame 35 of the 1892 crest book.
- **袋 (`fukuro`).** A curved tie separates the flared mouth from the three round lobes of the bag. Measured from frame 32 of the 1892 crest book.
- **抱き菫 (`daki-sumire`).** Two violets curve together above crossed stems. Measured from frame 45 of the 1892 crest book.
- **三つ唐団扇 (`mitsu-kara-uchiwa`).** Three scroll-edged fans meet at a small eye. Measured from frame 25 of the 1892 crest book.
- **五つ蓮華 (`itsutsu-renge`).** Five fluted lotus seed cups turn about a small heart in a thin ring. Measured from frame 21 of the 1892 crest book.
- **散り桜 (`chiri-sakura`).** Three detached cherry blossoms descend in an uneven triangle. Measured from frame 37 of the 1892 crest book.
- **六つ扇 (`mutsu-ogi`).** Six fans radiate from an open eye. Measured from frame 36 of the 1892 crest book.
- **半鐘 (`hansho`).** A hanging fire bell has five studded panels and a flared rim. Measured from frame 8 of the 1892 crest book.
- **開き末扇 (`hiraki-sue-ogi`).** A stepped paper edge spreads above exposed ribs. Measured from frame 35 of the 1892 crest book.
- **袋 (`fukuro`).** A curved tie separates the flared mouth from the three round lobes of the bag. Measured from frame 32 of the 1892 crest book.
- **抱き菫 (`daki-sumire`).** Two violets curve together above crossed stems. Measured from frame 45 of the 1892 crest book.
- **三つ唐団扇 (`mitsu-kara-uchiwa`).** Three scroll-edged fans meet at a small eye. Measured from frame 25 of the 1892 crest book.
- **五つ蓮華 (`itsutsu-renge`).** Five fluted lotus seed cups turn about a small heart in a thin ring. Measured from frame 21 of the 1892 crest book.
- **散り桜 (`chiri-sakura`).** Three detached cherry blossoms descend in an uneven triangle. Measured from frame 37 of the 1892 crest book.
- **六つ扇 (`mutsu-ogi`).** Six fans radiate from an open eye. Measured from frame 36 of the 1892 crest book.
- **開き末扇 (`hiraki-sue-ogi`).** A stepped paper edge spreads above exposed ribs. Measured from frame 35 of the 1892 crest book.
- **袋 (`fukuro`).** A curved tie separates the flared mouth from the three round lobes of the bag. Measured from frame 32 of the 1892 crest book.
- **抱き菫 (`daki-sumire`).** Two violets curve together above crossed stems. Measured from frame 45 of the 1892 crest book.
- **三つ唐団扇 (`mitsu-kara-uchiwa`).** Three scroll-edged fans meet at a small eye. Measured from frame 25 of the 1892 crest book.
- **五つ蓮華 (`itsutsu-renge`).** Five fluted lotus seed cups turn about a small heart in a thin ring. Measured from frame 21 of the 1892 crest book.
- **散り桜 (`chiri-sakura`).** Three detached cherry blossoms descend in an uneven triangle. Measured from frame 37 of the 1892 crest book.
- **六つ扇 (`mutsu-ogi`).** Six fans radiate from an open eye. Measured from frame 36 of the 1892 crest book.
- **三つ割り羽根 (`mitsuwari-hane`).** Three folded vanes turn around the centre, each connected to a small weight in the rim. Measured from frame 8 of the 1892 crest book.
- **開き末扇 (`hiraki-sue-ogi`).** A stepped paper edge spreads above exposed ribs. Measured from frame 35 of the 1892 crest book.
- **袋 (`fukuro`).** A curved tie separates the flared mouth from the three round lobes of the bag. Measured from frame 32 of the 1892 crest book.
- **抱き菫 (`daki-sumire`).** Two violets curve together above crossed stems. Measured from frame 45 of the 1892 crest book.
- **三つ唐団扇 (`mitsu-kara-uchiwa`).** Three scroll-edged fans meet at a small eye. Measured from frame 25 of the 1892 crest book.
- **五つ蓮華 (`itsutsu-renge`).** Five fluted lotus seed cups turn about a small heart in a thin ring. Measured from frame 21 of the 1892 crest book.
- **散り桜 (`chiri-sakura`).** Three detached cherry blossoms descend in an uneven triangle. Measured from frame 37 of the 1892 crest book.
- **六つ扇 (`mutsu-ogi`).** Six fans radiate from an open eye. Measured from frame 36 of the 1892 crest book.
- **糸輪に槌 (`itowa-ni-tsuchi`).** A broad wooden mallet fills a thread ring. Measured from frame 23 of the 1892 crest book.
- **開き末扇 (`hiraki-sue-ogi`).** A stepped paper edge spreads above exposed ribs. Measured from frame 35 of the 1892 crest book.
- **袋 (`fukuro`).** A curved tie separates the flared mouth from the three round lobes of the bag. Measured from frame 32 of the 1892 crest book.
- **抱き菫 (`daki-sumire`).** Two violets curve together above crossed stems. Measured from frame 45 of the 1892 crest book.
- **三つ唐団扇 (`mitsu-kara-uchiwa`).** Three scroll-edged fans meet at a small eye. Measured from frame 25 of the 1892 crest book.
- **五つ蓮華 (`itsutsu-renge`).** Five fluted lotus seed cups turn about a small heart in a thin ring. Measured from frame 21 of the 1892 crest book.
- **散り桜 (`chiri-sakura`).** Three detached cherry blossoms descend in an uneven triangle. Measured from frame 37 of the 1892 crest book.
- **六つ扇 (`mutsu-ogi`).** Six fans radiate from an open eye. Measured from frame 36 of the 1892 crest book.
- **結綿 (`yuiwata`).** A scalloped fan and short cotton ends gather at three bands. Measured from frame 42 of the 1892 crest book.
- **三つ結綿 (`mitsu-yuiwata`).** Three tied cotton bundles turn around an open middle. Measured from frame 42 of the 1892 crest book.
- **開き末扇 (`hiraki-sue-ogi`).** A stepped paper edge spreads above exposed ribs. Measured from frame 35 of the 1892 crest book.
- **袋 (`fukuro`).** A curved tie separates the flared mouth from the three round lobes of the bag. Measured from frame 32 of the 1892 crest book.
- **抱き菫 (`daki-sumire`).** Two violets curve together above crossed stems. Measured from frame 45 of the 1892 crest book.
- **三つ唐団扇 (`mitsu-kara-uchiwa`).** Three scroll-edged fans meet at a small eye. Measured from frame 25 of the 1892 crest book.
- **五つ蓮華 (`itsutsu-renge`).** Five fluted lotus seed cups turn about a small heart in a thin ring. Measured from frame 21 of the 1892 crest book.
- **散り桜 (`chiri-sakura`).** Three detached cherry blossoms descend in an uneven triangle. Measured from frame 37 of the 1892 crest book.
- **六つ扇 (`mutsu-ogi`).** Six fans radiate from an open eye. Measured from frame 36 of the 1892 crest book.
- **中輪に一つ重ね枡 (`chuwa-ni-hitotsu-kasane-masu`).** Nested square rims sit upright within the medium ring. Measured from frame 31 of the 1892 crest book.
- **開き末扇 (`hiraki-sue-ogi`).** A stepped paper edge spreads above exposed ribs. Measured from frame 35 of the 1892 crest book.
- **袋 (`fukuro`).** A curved tie separates the flared mouth from the three round lobes of the bag. Measured from frame 32 of the 1892 crest book.
- **抱き菫 (`daki-sumire`).** Two violets curve together above crossed stems. Measured from frame 45 of the 1892 crest book.
- **三つ唐団扇 (`mitsu-kara-uchiwa`).** Three scroll-edged fans meet at a small eye. Measured from frame 25 of the 1892 crest book.
- **五つ蓮華 (`itsutsu-renge`).** Five fluted lotus seed cups turn about a small heart in a thin ring. Measured from frame 21 of the 1892 crest book.
- **散り桜 (`chiri-sakura`).** Three detached cherry blossoms descend in an uneven triangle. Measured from frame 37 of the 1892 crest book.
- **六つ扇 (`mutsu-ogi`).** Six fans radiate from an open eye. Measured from frame 36 of the 1892 crest book.
- **太輪に片もみ茶の実 (`futowa-ni-katamomi-cha-no-mi`).** Six rounded lobes turn around a round centre inside a thick ring. Each pair opens into a long central cut and two shorter folded cuts. Measured from frame 12 of the 1892 crest book.
- **隅切り角に三の字 (`sumikiri-kaku-ni-san-no-ji`).** Three horizontal strokes sit inside a cut-corner square. Measured from frame 19 of the 1892 crest book.
- **開き末扇 (`hiraki-sue-ogi`).** A stepped paper edge spreads above exposed ribs. Measured from frame 35 of the 1892 crest book.
- **袋 (`fukuro`).** A curved tie separates the flared mouth from the three round lobes of the bag. Measured from frame 32 of the 1892 crest book.
- **抱き菫 (`daki-sumire`).** Two violets curve together above crossed stems. Measured from frame 45 of the 1892 crest book.
- **三つ唐団扇 (`mitsu-kara-uchiwa`).** Three scroll-edged fans meet at a small eye. Measured from frame 25 of the 1892 crest book.
- **五つ蓮華 (`itsutsu-renge`).** Five fluted lotus seed cups turn about a small heart in a thin ring. Measured from frame 21 of the 1892 crest book.
- **散り桜 (`chiri-sakura`).** Three detached cherry blossoms descend in an uneven triangle. Measured from frame 37 of the 1892 crest book.
- **六つ扇 (`mutsu-ogi`).** Six fans radiate from an open eye. Measured from frame 36 of the 1892 crest book.

## [0.30.0] - 2026-11-27

### Added


## [0.30.0] - 2026-11-27

### Added


## [0.30.0] - 2026-11-27

### Added


## [0.30.0] - 2026-11-27

### Added


## [0.30.0] - 2026-11-27

### Added


## [0.30.0] - 2026-11-27

### Added


## [0.30.0] - 2026-11-27

### Added


## [0.30.0] - 2026-11-27

### Added


## [0.30.0] - 2026-11-27

### Added


## [0.30.0] - 2026-11-27

### Added


## [0.30.0] - 2026-11-27

### Added


## [0.30.0] - 2026-11-27

### Added


## [0.30.0] - 2026-11-27

### Added


## [0.30.0] - 2026-11-27

### Added



## [0.30.0] - 2026-11-27

### Added

- **捻じ牡丹 (`neji-botan`).** Five curving fans turn around a round peony heart. Measured from frame 9 of the 1892 crest book.
- **花形州浜 (`hanagata-suhama`).** Three rounded crowns meet around a filled centre. Measured from frame 45 of the 1892 crest book.
- **石持ち瓜 (`kokumochi-uri`).** Five pale lobes open in a black disc around a flower and curled band. Measured from frame 28 of the 1892 crest book.
- **花山形 (`hana-yamagata`).** Two rounded mountain bands overlap at a pair of blunt shoulders. Measured from frame 28 of the 1892 crest book.
- **三つ違い瓢箪 (`mitsu-chigai-hyotan`).** Three broad bottle gourds turn their narrow stems in toward the same point. Measured from frame 44 of the 1892 crest book.
- **丸に瓢箪 (`maru-ni-hyotan`).** One upright bottle gourd sits nearly the full height inside the ring. Measured from frame 44 of the 1892 crest book.
- **五つ瓢箪 (`itsutsu-hyotan`).** Five rounded gourds point their narrow stems toward the open middle. Measured from frame 44 of the 1892 crest book.
- **琴の爪 (`koto-no-tsume`).** Three short plectra form a triangle. Measured from frame 33 of the 1892 crest book.
- **たまづさ (`tamazusa`).** A narrow strip crosses the top and opens into two slanting tails. Measured from frame 32 of the 1892 crest book.
- **浮線石竹 (`fusen-sekichiku`).** Two upturned wings surround a narrow opening and paired curls. Measured from frame 45 of the 1892 crest book.
- **三つ割り石竹 (`mitsu-wari-sekichiku`).** Three serrated fans turn in from the rim. Measured from frame 45 of the 1892 crest book.
- **覗き石竹 (`nozoki-sekichiku`).** Three fan crowns rise from the foot of a thin circle. Measured from frame 45 of the 1892 crest book.
- **丸に石竹 (`maru-ni-sekichiku`).** The five-petal China pink sits in a circular frame. Measured from frame 45 of the 1892 crest book.
- **石竹 (`sekichiku`).** Five toothed petals circle a round heart. Measured from frame 45 of the 1892 crest book.
- **八重鉄線 (`yae-tessen`).** A row of smaller petals shows between the six main veined petals. Measured from frame 34 of the 1892 crest book.
- **かぶ柏 (`kabu-gashiwa`).** Three jagged oak leaves turn away from a round heart. Measured from frame 17 of the 1892 crest book.
- **桛 (`kase`).** Two wide bars cross on the centre axes. Measured from frame 16 of the 1892 crest book.
- **大割り牡丹 (`owari-botan`).** Broad, scalloped layers surround a low front petal. Measured from frame 9 of the 1892 crest book.
- **裏牡丹 (`ura-botan`).** Four ribbed sections spread around a pointed calyx. Measured from frame 9 of the 1892 crest book.
- **一葉牡丹 (`ichiyo-botan`).** A low, layered peony stands in a fan of pointed foliage. Measured from frame 9 of the 1892 crest book.
- **藤堂蔦 (`todo-tsuta`).** A broad low ivy leaf has fine veins and a small centre on its vertical axis. Measured from frame 22 of the 1892 crest book.
- **石持ち蔦 (`kokumochi-tsuta`).** Five broad ivy lobes and their veins open in a black roundel. Measured from frame 22 of the 1892 crest book.
- **光琳蔦 (`korin-tsuta`).** Five clear rounded lobes meet at a small heart, with no fine veins. Measured from frame 22 of the 1892 crest book.
- **七つ蛇の目 (`nanatsu-janome`).** Six round eyes gather around a seventh, each with its round hole. Measured from frame 42 of the 1892 crest book.
- **細抱き角 (`hoso-daki-tsuno`).** Two thin antlers curve together around a pair of pointed openings. Measured from frame 23 of the 1892 crest book.
- **五つ独楽 (`itsutsu-goma`).** Five angular tops point inward around a star-shaped opening. Measured from frame 33 of the 1892 crest book.
- **中輪鬼蔦 (`chuwa-ni-oni-tsuta`).** Five jagged, veined lobes keep their points inside a medium enclosing ring. Measured from frame 22 of the 1892 crest book.
- **丸に三つ千切 (`maru-ni-mitsu-chigiri`).** A round frame encloses three fitted weaving beams. Measured from frame 11 of the 1892 crest book.
- **丸に違い千切 (`maru-ni-chigai-chigiri`).** Two beams cross in a thin ring. Measured from frame 11 of the 1892 crest book.
- **丸に梨の切り口 (`maru-ni-nashi-no-kiriguchi`).** The eight-lobed cut pear and its round centre sit inside a ring. Measured from frame 24 of the 1892 crest book.
- **梨の切り口 (`nashi-no-kiriguchi`).** Four long lobes and four shorter lobes spread around the cut pear's round centre. Measured from frame 24 of the 1892 crest book.
- **糸輪に橘 (`itowa-ni-tachibana`).** A broad orange, five pointed leaves and a flared foot fit inside a thread ring. Measured from frame 20 of the 1892 crest book.
- **橘崩し (`tachibana-kuzushi`).** Two tapered crescent boughs wrap an orange and its pointed leaves. Measured from frame 20 of the 1892 crest book.
- **畳釜敷 (`tatami-kamashiki`).** Six triangular folds make a pot stand. Measured from frame 18 of the 1892 crest book.
- **立田川 (`tatsutagawa`).** An angled maple leaf lies across three parallel bands of a stream. Measured from frame 45 of the 1892 crest book.
- **三つ千切 (`mitsu-chigiri`).** Three slanting square heads fit together. Measured from frame 11 of the 1892 crest book.
- **花抱き茗荷 (`hanadaki-myoga`).** Two arched ginger shoots frame an opening and carry round flowers low on either side. Measured from frame 42 of the 1892 crest book.
- **江戸撫子 (`edo-nadeshiko`).** Deep gaps divide five pointed petals with ruled teeth. Measured from frame 24 of the 1892 crest book.
- **撫子 (`nadeshiko`).** Five broadly rounded petals with short teeth surround a round heart. Measured from frame 24 of the 1892 crest book.
- **蔓木瓜 (`tsuru-mokko`).** Crossed vines curl out between the four lobes of a quince blossom. Measured from frame 44 of the 1892 crest book.
- **角轡 (`kaku-kutsuwa`).** A rounded square contains four small square openings. Measured from frame 26 of the 1892 crest book.
- **丸に轡 (`maru-ni-kutsuwa`).** A circular bit with four rounded openings sits inside a ring. Measured from frame 26 of the 1892 crest book.
- **花轡 (`hana-kutsuwa`).** The broad cross of a horse bit reaches across four quadrant openings. Measured from frame 26 of the 1892 crest book.
- **太轡 (`futo-kutsuwa`).** A solid disc has four small openings cut in quadrants, leaving a broad cross and a wide shoulder of ink around it. Measured from frame 26 of the 1892 crest book.
- **糸輪に四つ角違い (`itowa-ni-yotsu-kaku-chigai`).** Four square frames interlace with a central square band inside a thread ring. Measured from frame 16 of the 1892 crest book.
- **細輪にいも柏 (`hosowa-ni-imo-kashiwa`).** Three narrow, rounded oak leaves stand in a fine enclosing ring. Measured from frame 16 of the 1892 crest book.
- **いも柏 (`imo-kashiwa`).** Three narrow, rounded oak leaves meet in a small round joint. Measured from frame 16 of the 1892 crest book.
- **蔓柏 (`tsuru-gashiwa`).** Three oak leaves surround a round heart. Three paired curls spring from the spaces between them. Measured from frame 17 of the 1892 crest book.
- **将棋駒 (`shogi-koma`).** A five-sided shogi piece shows one side and the two characters 龍王 on its face. Measured from frame 33 of the 1892 crest book.
- **五の字輪鼓 (`go-no-ji-ringo`).** Crossed bands join two rounded caps in the form of the character 五. Measured from frame 13 of the 1892 crest book.
- **古文字亀 (`komonji-kame`).** A turtle with four curved feet and eight angular shell markings within a thin ring. Measured from frame 19 of the 1892 crest book.
- **角入り角 (`kakuiri-kaku`).** An upright square band with curved and stepped corners. Measured from frame 19 of the 1892 crest book.
- **三階地紙 (`sangai-jigami`).** Three sheets overlap up one axis. Measured from frame 36 of the 1892 crest book.
- **長門沢瀉 (`nagato-omodaka`).** A straight central spray rises between two open folded lobes. Measured from frame 14 of the 1892 crest book.
- **抱き合わせ沢瀉 (`dakiawase-omodaka`).** Two curved arrowhead leaves cup one flowering spray. Their stalks cross below. Measured from frame 14 of the 1892 crest book.
- **丸に山道 (`maru-ni-yamamichi`).** Two shallow winding bands meet a round frame. Measured from frame 29 of the 1892 crest book.
- **丸に鞠挟み (`maru-ni-maribasami`).** Six points of a curved holder reach toward a circle. Measured from frame 30 of the 1892 crest book.
- **鞠挟みに鞠 (`maribasami-ni-mari`).** Six concave arcs meet at points around a ball. Measured from frame 30 of the 1892 crest book.
- **糸輪に違い櫂 (`itowa-ni-chigai-kai`).** Two paddles cross at the base of the blades. Measured from frame 16 of the 1892 crest book.
- **捻じ四つ目 (`neji-yotsume`).** Four partially overlapping diamond eyes turn around the middle. Measured from frame 20 of the 1892 crest book.
- **三つ入れ子糸巻 (`mitsu-ireko-itomaki`).** Concave-sided spool outlines nest about one centre. Measured from frame 7 of the 1892 crest book.
- **蔓雀 (`tsuru-suzume`).** Two rounded lobes curl back up beside a broad upper dome. Measured from frame 45 of the 1892 crest book.
- **唐花浮線綾 (`karahana-fusen-ryo`).** A scalloped central flower stands inside five split flowers along the outer circle. Short white rays face the heart of each blossom. Measured from frame 18 of the 1892 crest book.
- **裏唐花 (`ura-karahana`).** The black, scalloped flower turns around a white five-pointed calyx. A short bent stalk reaches down from its centre. Measured from frame 18 of the 1892 crest book.
- **五つ寄せ帆 (`itsutsu-yose-ho`).** Five curved sails lead to one point, each with a short yard and mast at the outside. Measured from frame 10 of the 1892 crest book.
- **丸に帆 (`maru-ni-ho`).** A sail hangs from a horizontal yard. Measured from frame 10 of the 1892 crest book.
- **七宝竜胆 (`shippo-rindo`).** Four gentian blossoms sit where the outer arcs join, around a central flower. Measured from frame 13 of the 1892 crest book.
- **糸輪に四つ竜胆 (`itowa-ni-yotsu-rindo`).** Four pointed gentians alternate with long leaves inside a fine ring. Measured from frame 13 of the 1892 crest book.
- **三つ葉竜胆 (`mitsuba-rindo`).** Three flowers alternate with three long leaves around a disc. Measured from frame 13 of the 1892 crest book.
- **隅立て十文字稲妻 (`sumitate-jumonji-inazuma`).** Four angular seams curl around the arms of a lightning cross. Measured from frame 6 of the 1892 crest book.
- **糸輪に三つ割り竜胆 (`itowa-ni-mitsu-wari-rindo`).** Three flowers face inwards, with buds and veined leaves near the thread ring. Measured from frame 13 of the 1892 crest book.
- **六角銀杏 (`rokkaku-icho`).** Three ginkgo fans and a round heart form a gently scalloped hexagon. Measured from frame 5 of the 1892 crest book.
- **五つ銀杏 (`itsutsu-icho`).** Five scalloped ginkgo leaves look inward along pale curves to a round heart. Measured from frame 5 of the 1892 crest book.
- **子持ち角 (`komochi-kaku`).** A wide square band surrounds a narrower band, both on their corners, from frame 19 of the 1892 crest book.
- **鉄砲角 (`teppo-kaku`).** A compass circle opens the centre of a corner-up square, from frame 19 of the 1892 crest book.
- **丸に三つ琴柱 (`maru-ni-mitsu-kotoji`).** Three bridges point their small ends toward the centre of the ring. Measured from frame 33 of the 1892 crest book.
- **押し琴柱 (`oshi-kotoji`).** A single koto bridge has a squared head, outward shoulders and two feet divided by a long rounded opening. Measured from frame 33 of the 1892 crest book.
- **丸に二つ竜胆 (`maru-ni-futatsu-rindo`).** Two opposed flowers and two long leaves surround a small heart inside the ring. Measured from frame 13 of the 1892 crest book.
- **竜胆菱 (`rindo-bishi`).** Two gentians lie between pointed leaves in a lozenge. Measured from frame 13 of the 1892 crest book.
- **朝顔竜胆 (`asagao-rindo`).** Faceted petals and eight separate angular points surround a central heart. Measured from frame 13 of the 1892 crest book.
- **三つ環 (`mitsu-kan`).** Three curled bands open outwards around a triangular space, from frame 27 of the 1892 crest book.
- **五つ環 (`itsutsu-kan`).** Five curled bands open inwards around a broad white centre, from frame 27 of the 1892 crest book.
- **三つ割り片喰 (`mitsu-wari-katabami`).** Three heart-shaped leaves turn inward from round hearts along the enclosing circle. Cut-off petals show to either side of each leaf. Measured from frame 16 of the 1892 crest book.
- **酒井片喰 (`sakai-katabami`).** Three broad heart-shaped leaves reach close to the inner edge of the ring. A pointed white stamen sits under each leaf’s notch. Measured from frame 16 of the 1892 crest book.
- **大膳雁金 (`daizen-karigane`).** Two opposing wild geese with broad wings and curled tails. Measured from frame 18 of the 1892 crest book.
- **五つ雁金 (`itsutsu-karigane`).** Five swept wings turn in a wheel, each with a small goose head. Measured from frame 18 of the 1892 crest book.
- **石畳車 (`ishidatami-guruma`).** Eight overlapping squares turn about their common corner. Measured from frame 7 of the 1892 crest book.
- **隅立て九つ石畳 (`sumitate-kokonotsu-ishidatami`).** Nine squares on point meet at their tips in three rows. Measured from frame 7 of the 1892 crest book.

## [0.29.0] - 2026-11-27

### Added

- **三つ兎 (`mitsu-usagi`).** Three rabbits with paired swept ears overlap in a rising row, from frame 25 of the 1892 crest book.
- **木瓜に梅鉢 (`mokko-ni-ume-bachi`).** Five round plum petals and their filaments inside a five-lobed frame with hooked bands, from frame 28 of the 1892 crest book.
- **丸に一つ桔梗 (`maru-ni-hitotsu-kikyo`).** A single side-view flower rises inside a ring. Measured from frame 41 of the 1892 crest book.
- **三つ山 (`mitsu-yama`).** Three round mountain facets meet at a curved triangular opening, from frame 29 of the 1892 crest book.
- **五つ山 (`itsutsu-yama`).** Five mountain facets fill a circle, with a small pointed opening between them, from frame 29 of the 1892 crest book.
- **掛け四つ目 (`kake-yotsume`).** Four diamond-shaped eyes each have two nested square bands, from frame 19 of the 1892 crest book.
- **四つ目崩し (`yotsume-kuzushi`).** Four pairs of triangular pieces with white notches form a pinwheel, from frame 20 of the 1892 crest book.
- **細輪に山の字 (`hosowa-ni-yama-no-ji`).** A three-peaked character 山 stands inside a thin ring. Measured from frame 29 of the 1892 crest book.
- **丸に本の字 (`maru-ni-hon-no-ji`).** The brush strokes of 本 sit inside a ring. Measured from frame 30 of the 1892 crest book.
- **糸輪に四つ稲妻菱 (`itowa-ni-yotsu-inazumabishi`).** Four lightning spirals fill a low diamond inside a thread ring, from frame 6 of the 1892 crest book.
- **五つ稲妻 (`itsutsu-inazuma`).** Five lozenge spirals turn around a small open centre, from frame 6 of the 1892 crest book.
- **花輪違い (`hana-wachigai`).** Four curved panels enclose an arabesque flower inside a circle, from frame 14 of the 1892 crest book.
- **菱輪違い (`hishi-wachigai`).** Four ruled sides enclose a curved lozenge with an arabesque flower, from frame 14 of the 1892 crest book.
- **三つ花輪違い (`mitsu-hana-wachigai`).** Three overlapping circles each hold a four-petalled flower inside curved panels, from frame 15 of the 1892 crest book.
- **中陰箙梅 (`chu-kage-ebira-ume`).** Three double-edged lobes sit under a shallow fan of stamens. The calyx is open and the stalk turns down to one side. Measured from frame 25 of the 1892 crest book.
- **陰捻じ梅 (`kage-neji-ume`).** Five open petals turn in one direction around a round heart. Two arcs and a short hooked stamen mark each petal. Measured from frame 25 of the 1892 crest book.
- **三つ組合せ桔梗 (`mitsu-kumiawase-kikyo`).** Three bellflowers share lens-shaped petals along the sides of a triangle. Measured from frame 40 of the 1892 crest book.
- **中陰裏桔梗 (`chukage-ura-kikyo`).** A broad five-pointed outline surrounds the reverse flower and its curved stem. Measured from frame 40 of the 1892 crest book.
- **石持ち桔梗 (`kokumochi-kikyo`).** Five pointed petals and a round heart are cut out of a black disc. Measured from frame 40 of the 1892 crest book.
- **中開き違い扇 (`nakahiraki-chigai-ogi`).** Two half-open fans cross on stepped paper and ruled folds, from frame 35 of the 1892 crest book.
- **雁木扇 (`gangi-ogi`).** A folding fan with a stepped rim and a straight guard, from frame 36 of the 1892 crest book.
- **三つ剣唐団扇 (`mitsu-ken-kara-uchiwa`).** Three Chinese round fans alternate with three ruled swords, from frame 26 of the 1892 crest book.
- **棕櫚団扇 (`shuro-uchiwa`).** Paired pleated palm blades form a round fan, from frame 26 of the 1892 crest book.
- **羽団扇 (`ha-uchiwa`).** Eleven pointed feathers spread from a round, scroll-edged handle, from frame 26 of the 1892 crest book.
- **中陰裏桜 (`chu-kage-ura-sakura`).** A five-pointed calyx and its short curved stalk sit inside the two outlines of the petals. Measured from frame 37 of the 1892 crest book.
- **中陰桜 (`chu-kage-sakura`).** A band between two notched outlines defines each of five petals. A short ruled ray reaches out from the round centre. Measured from frame 37 of the 1892 crest book.
- **重ね桜 (`kasane-sakura`).** Three five-petalled outlines sit one inside another, with fine gaps between them. Measured from frame 37 of the 1892 crest book.
- **細川桜 (`hosokawa-sakura`).** Three round-tipped stamens spread across each of five wide petals around the round centre. Measured from frame 37 of the 1892 crest book.
- **八重桜 (`yae-sakura`).** Five front petals with pointed stamens cover a second row of five petals. The rear petals show between the notched front ones. Measured from frame 37 of the 1892 crest book.
- **江戸桜 (`edo-sakura`).** Five broad petals enclose the heart. Small arc loops mark the points where the petals meet. Three stamens have round tips and two have leaf-shaped tips. Measured from frame 37 of the 1892 crest book.
- **桜 (`sakura`).** Five broad, notched petals enclose a round centre. A short pointed stamen stands on each petal. Measured from frame 37 of the 1892 crest book.
- **岩風の雪輪 (`iwakaze-no-yukiwa`).** Three compass lenses alternate with three ruled spokes, from frame 41 of the 1892 crest book.
- **つらら雪輪 (`tsurara-yukiwa`).** Six three-pronged stems extend from a hexagonal band, with small discs on their tips, from frame 41 of the 1892 crest book.
- **くもの雪輪 (`kumo-no-yukiwa`).** Three striped sectors meet on a Y-shaped layout with three leaflets at each tip, from frame 41 of the 1892 crest book.
- **折り入り角 (`oriiri-kaku`).** A corner-up square with four edge notches and a diamond opening, from frame 19 of the 1892 crest book.
- **角違い (`kaku-chigai`).** Two square frames weave over and under each other, from frame 16 of the 1892 crest book.
- **結び角 (`musubi-kaku`).** A cross-shaped band interlaces with a square around a white cross, from frame 16 of the 1892 crest book.
- **八つ入れ子角 (`yatsu-ireko-kaku`).** Four upright frames weave with four corner-up frames, from frame 16 of the 1892 crest book.
- **三つ七宝繋ぎ輪違い (`mitsu-shippo-tsunagi-wachigai`).** Three round sets of lenses share two lenses and leave three white openings, from frame 14 of the 1892 crest book.
- **七宝花菱 (`shippo-hanabishi`).** Four lenses and corner discs surround a four-petalled flower, from frame 14 of the 1892 crest book.
- **太輪に三つ輪違い (`futowa-ni-mitsu-wachigai`).** Three interwoven rings sit inside a thick circle, from frame 15 of the 1892 crest book.
- **三つ割り輪違い (`mitsu-wari-wachigai`).** Three curved bands weave inside a thin ring, from frame 15 of the 1892 crest book.
- **結び輪違い (`musubi-wachigai`).** Four round lobes of one band join through alternating diagonal crossings, from frame 14 of the 1892 crest book.
- **輪違い十 (`wachigai-ju`).** Four curved bands weave around a square opening inside a thin ring, from frame 14 of the 1892 crest book.
- **桔梗蝶 (`kikyo-cho`).** Five petals form a butterfly with curved antennae and seven rays from its heart. Measured from frame 40 of the 1892 crest book.
- **蔓桔梗 (`tsuru-kikyo`).** Five paired vine curls emerge from the spaces between the petals. Measured from frame 40 of the 1892 crest book.
- **花桔梗 (`hana-kikyo`).** Seven rays fan across the curved front flower, with five angular petals behind. Measured from frame 40 of the 1892 crest book.
- **結び桔梗 (`musubi-kikyo`).** Five curled bands form the petals of a knotted flower. Measured from frame 40 of the 1892 crest book.
- **花分銅 (`hana-fundo`).** Four pairs of little curls turn in from the scalloped shoulder of a scale weight. Measured from frame 33 of the 1892 crest book.
- **丸に花分銅 (`maru-ni-hana-fundo`).** A flower-edged scale weight with two larger side bites sits in a ring. Measured from frame 33 of the 1892 crest book.
- **丸に雁金 (`maru-ni-karigane`).** A goose spreads two level wings over a long pointed tail inside a medium ring, from frame 18 of the 1892 crest book.
- **飛び雁 (`tobi-gan`).** An outstretched goose lowers its long neck beneath two wings and a raised tail, from frame 18 of the 1892 crest book.
- **三羽雁金 (`sanba-karigane`).** Three geese descend diagonally towards the right, each with a ring around its eye, from frame 18 of the 1892 crest book.
- **八つ藤 (`yatsu-fuji`).** Eight paired sprays with plump florets turn around the four-petalled flower. Eight fine rays are cut from its heart. Measured from frame 32 of the 1892 crest book.
- **糸輪に三階枡 (`itowa-ni-sangai-masu`).** Three measuring boxes of different sizes stack inside a thin ring. Measured from frame 31 of the 1892 crest book.
- **中輪に枡 (`chuwa-ni-masu`).** A broad top crosspiece sits above the front of the measuring box in a medium ring. Measured from frame 31 of the 1892 crest book.
- **陰の枡 (`kage-no-masu`).** Two square outlines surround the diagonal brace of a measuring box. Measured from frame 31 of the 1892 crest book.
- **結び蝶 (`musubicho`).** A cord-like butterfly with four lobes and four raised curls, from frame 34 of the 1892 crest book.
- **小蝶 (`kocho`).** Four rounded wings with white veins, and two curled antennae, from frame 34 of the 1892 crest book.
- **六つ鎌 (`mutsu-kama`).** Six curved blades turn around a central hub. Measured from frame 19 of the 1892 crest book.
- **違い鎌 (`chigai-kama`).** Two sickles cross with their rounded handles down and the blades out. Measured from frame 18 of the 1892 crest book.
- **二つ鎌 (`futatsu-kama`).** Two sickles enclose an open diamond. Measured from frame 19 of the 1892 crest book.
- **五つ鉞 (`itsutsu-masakari`).** Five axe heads radiate around a circular hub. Measured from frame 30 of the 1892 crest book.
- **細三つ鉞 (`hoso-mitsu-masakari`).** Three axe heads turn toward the centre of a fine ring. Measured from frame 30 of the 1892 crest book.
- **細二本鉞 (`hoso-nihon-masakari`).** Two parallel axes face left inside a thin ring. Measured from frame 30 of the 1892 crest book.
- **額に二八 (`gaku-ni-nihachi`).** The brush characters 二 and 八 inside a curled rectangular plaque. Measured from frame 19 of the 1892 crest book.
- **園部額 (`sonobe-gaku`).** A plaque with a shallow scalloped border and an inset rectangular band, in a circle. Measured from frame 19 of the 1892 crest book.
- **大久保藤 (`okubo-fuji`).** The character 大 stands above the three leaves between two rising sprays of wisteria. Measured from frame 32 of the 1892 crest book.
- **重ね扇 (`kasane-ogi`).** Two open fans overlap with a white line between the arcs of the papers, from frame 36 of the 1892 crest book.
- **丸に二本扇 (`maru-ni-nihon-ogi`).** Two upright closed fans and their small rivet holes sit inside a circle, from frame 35 of the 1892 crest book.
- **違い扇 (`chigai-ogi`).** Two closed fans cross on diagonal axes, from frame 36 of the 1892 crest book.
- **稲妻菱 (`inazumabishi`).** A broad lightning spiral winds into a low lozenge, from frame 6 of the 1892 crest book.
- **六角稲妻 (`rokkaku-inazuma`).** A hexagonal spiral starts near the foot of the left side and winds towards a small hook, from frame 6 of the 1892 crest book.
- **隅立て稲妻 (`sumitate-inazuma`).** A wide lightning spiral turns within a square stood on its corner, from frame 6 of the 1892 crest book.
- **丸に三つ稲妻 (`maru-ni-mitsu-inazuma`).** Three broad lightning spirals fill the faces of a cube inside a thin ring, from frame 6 of the 1892 crest book.
- **細輪に二本団扇 (`hosowa-ni-nihon-uchiwa`).** Two upright scroll-edged fans in a thin ring, from frame 26 of the 1892 crest book.
- **一つ唐団扇 (`hitotsu-kara-uchiwa`).** Two matching scroll-edged lobes flank a straight handle with a pointed cap, from frame 26 of the 1892 crest book.
- **三つ団扇 (`mitsu-uchiwa`).** Three round fans with crossing handles and ruled ribs, from frame 26 of the 1892 crest book.
- **桔梗菱 (`kikyo-bishi`).** Two facing petals outlined with arcs in a wide lozenge. Measured from frame 40 of the 1892 crest book.
- **六つ結び桔梗 (`mutsu-musubi-kikyo`).** Three pointed bands weave into six ends. Measured from frame 40 of the 1892 crest book.
- **五つ桔梗組み (`itsutsu-kikyo-gumi`).** Five ruled bellflower petals meet around a point. Measured from frame 43 of the 1892 crest book.
- **四文銭 (`shi-mon-sen`).** A square-holed coin with four fields of ruled and curved bands, from frame 45 of the 1892 crest book.
- **長谷部銭 (`hasebe-zeni`).** Eight small coins encircle a larger coin, from frame 45 of the 1892 crest book.
- **二文銭 (`ni-mon-sen`).** Two square-holed coins overlap from left to right, from frame 45 of the 1892 crest book.
- **中輪に一つ板屋貝 (`chuwa-ni-hitotsu-itayagai`).** An upright scallop with eight plain ribs and two grooved ears inside a medium ring, from frame 7 of the 1892 crest book.
- **中輪に尻合わせ蛤 (`chuwa-ni-shiriawase-hamaguri`).** Three clams face outwards from a triangular opening inside a medium ring, from frame 7 of the 1892 crest book.
- **万字丸 (`manji-maru`).** Four curved white openings lead into a round disc, from frame 30 of the 1892 crest book.
- **万字崩し (`manji-kuzushi`).** Four branched slits meet the edges of a square standing on its corner, from frame 30 of the 1892 crest book.
- **四つ組み合い万字 (`yotsu-kumiai-manji`).** Four broad arms turn around a ruled opening with four bends, from frame 30 of the 1892 crest book.
- **丸に隅立て万字 (`maru-ni-sumitate-manji`).** Four narrow slits enter a square on its corner inside a thin ring, from frame 30 of the 1892 crest book.
- **風車 (`kazaguruma`).** Eight square vanes sit around an eight-spoked wheel. Measured from frame 27 of the 1892 crest book.
- **六つ割り源氏車 (`mutsu-wari-genji-guruma`).** Six spokes taper toward the hub, with the six joints of the tyre and felloes staggered. Measured from frame 27 of the 1892 crest book.
- **三つ割り源氏車 (`mitsu-wari-genji-guruma`).** Three intersecting wheels turn around the same circle. The three hubs sit on its perimeter. Measured from frame 27 of the 1892 crest book.

## [0.29.0] - 2026-11-27

### Added



## [0.28.0] - 2026-11-27

### Added

- **内藤藤 (`naito-fuji`).** A long oval leaf stands between two rounded shoulders. Two pairs of rows follow the white stems down to the low florets. Measured from frame 32 of the 1892 crest book.
- **上がり藤 (`agari-fuji`).** Two mirror-image racemes rise from the sides and nearly meet over the three long leaves. Measured from frame 32 of the 1892 crest book.
- **A Latest tab on the demo.** New, redrawn and fixed crests appear newest first by release, from this changelog, and each opens its catalogue card.
- **丸に六つ目 (`maru-ni-mutsume`).** Two rows of three eyes touch corner to corner inside a thin ring, from frame 20 of the 1892 crest book.
- **繋ぎ九つ目 (`tsunagi-kokonotsume`).** Three rows of three eyes touch corner to corner and leave four white diamonds, from frame 20 of the 1892 crest book.
- **結び四つ目 (`musubi-yotsume`).** A broad diamond band knots four square eyes together, from frame 20 of the 1892 crest book.
- **五つ目 (`itsutsume`).** One eye stands in front of four others and cuts across their openings, from frame 20 of the 1892 crest book.
- **扇車 (`ogi-guruma`).** Eight closed fans radiate from a round hub, from frame 36 of the 1892 crest book.
- **三本違い扇 (`sanbon-chigai-ogi`).** Three closed fans cross at the centre, from frame 35 of the 1892 crest book.
- **三つ組合せ扇 (`mitsu-kumiawase-ogi`).** Three closed fans point outwards from a small opening, from frame 35 of the 1892 crest book.
- **庵 (`iori`).** A simple roof on two square-ended posts, leaving the space between them open. Measured from frame 7 of the 1892 crest book.
- **二つ藤 (`futatsu-fuji`).** Two wisteria sprays form a wreath. Their curved stalks pass one another in the open centre. Measured from frame 32 of the 1892 crest book.
- **花藤 (`hana-fuji`).** A broad heart-shaped flower rises between two hanging sprays. Two wide leaves curve out above its shoulders. Measured from frame 32 of the 1892 crest book.
- **向かい板屋貝 (`mukai-itayagai`).** Two scallops face one another at their hinges. The ribs alternate between round pits and short white seams. Measured from frame 7 of the 1892 crest book.
- **四つ板屋貝 (`yotsu-itayagai`).** Four scallops spread outward from a small opening. Each fan is made from rounded ribs marked with small pits and seams. Measured from frame 7 of the 1892 crest book.
- **三つ組合せ板屋貝 (`mitsu-kumiawase-itayagai`).** Three scallop shells open from their hinges towards the centre. The outer ribs are longer, leaving a three-sided opening between the shells. Measured from frame 7 of the 1892 crest book.
- **丸に三つ蛤 (`maru-ni-mitsu-hamaguri`).** Three clams, each with a narrow opening and short growth marks, turn inside a thin ring. Measured from frame 7 of the 1892 crest book.
- **丸に二つ蛤 (`maru-ni-futatsu-hamaguri`).** Two open clams lie across the circle, one high and one low. The near shell has crossing white growth marks. Measured from frame 7 of the 1892 crest book.
- **三つ蛤 (`mitsu-hamaguri`).** Three open clams turn about the centre. Compass arcs define both valves and their growth lines. Measured from frame 7 of the 1892 crest book.

### Changed

- **下がり藤 (`sagari-fuji`) and 丸に下がり藤 (`maru-ni-sagari-fuji`) redrawn as compass constructions.** The hanging wisteria was a traced outline; it is now built from circles and arcs measured on its cell in the 1892 crest book (frame 32), with full rounded florets on two circular stems, and it draws itself step by step like the others.
- **One menu on every page of the demo.** The header shows the same pages in the same order on the front page, API, Coverage, Samurai and Build (Demo, Docs, API, Coverage, Samurai, Build, Contribute), with the current page marked. The language choice, the table cloth patches, Help, GitHub and npm are in one Menu button.
- **Colour the crest in the demo.** The crest card and the Build page have a colour row: the ink and the paper of the drawing, a few swatches and a colour of one's own for each, and Reset. The colours show at once without drawing the crest again, and Download SVG saves them (the ink as the colour, the paper as a square behind the crest only when one was chosen). The card's rare switches (Guides, Centres, Widths, Fill, Compass arm, Widths key, Draw the ink, Every place in full, Transitions, Invert) are under one Advanced fold, closed to begin with and remembered.

### Fixed

- **The demo's Build page drew the crest again whenever you only looked.** Choosing a kind of motif (Plants, Animals…) or the other language made the picture vanish and draw itself again; now it is drawn again only when the crest itself changes. The page also has the crest card's player (from the start, step back, play and pause, step forward, a scrubber, 0.5×, 1× and 2×) and an Animate switch, kept on the device: off, each change shows the finished crest at once.

## [0.27.0] - 2026-11-26

### Added

- **菊車 (`kiku-guruma`).** Sixteen broad, slanted petals that share fine white seams near the hub, from frame 39.
- **三つ割り菊 (`mitsu-wari-giku`).** Three half chrysanthemums turn inwards in a circle, from frame 39.
- **菊一 (`kiku-ichi`).** A half chrysanthemum above a bar with flared ends, from frame 39.
- **丸に離れ三つ引両 (`maru-ni-hanare-mitsu-hikiryo`).** Three level bars standing clear of the ring, from the 1892 crest book (frame 43, 丸ニはなれ三ッ引): the ring is the package's medium ring, and each bar ends on a circle 5.7 inside it.
- **繋ぎ菱 (`tsunagi-bishi`), linked lozenges.** Five lozenges joined tip to tip, one in the middle and one above, at each side and below, from the 1892 crest book (frame 43, つなぎひし).
- **三つ星に一つ引両 (`mitsu-boshi-ni-hitotsu-hikiryo`), three stars over one bar.** Three discs set like the character 品, one above two, with a level bar under them, from the 1892 crest book (frame 10, 三ッほし一ッ引).
- **五つ石 (`itsutsu-ishi`), five stones.** Five squares, each with its corners up, down, left and right, joined corner to corner, one in the middle and one above, at each side and below, from the 1892 crest book (frame 7, 五ッ石).

### Changed

- **Place notes always count columns from the right.** 38 crests' notes of where they stand on a page of the 1892 crest book said only "column N"; each now says "column N counted from the right" (「右からN列目」), the way the others do, and the cell is the same one.

## [0.26.0] - 2026-11-26

### Added

- **違い柏 (`chigai-gashiwa`), the crossed oak leaves.** Two oak leaves crossed, from the 1892 crest book (frame 17, ちがひかしは): one broad pointed leaf lies across from the lower left to the upper right at the cell's size and angle, over a second leaf, its mirror image a little smaller, that shows only its pointed upper-left end and a wedge at the lower right, a narrow white line round the front leaf. The edge of each leaf is a run of small scallops, about 26 long and 3 high as the book's bumps are, with a ruled midrib, five arc veins a side and a short bar for each stalk.
- **Two more squares and bars from the 1892 crest book.** 重ね角 (`kasane-kaku`, frame 19), a solid square in front of the four tips of a square on its corner, and 隅切り角に三つ引両 (`sumikiri-kaku-ni-mitsu-hikiryo`, frame 43), three separate slanting bars inside a cut-corner frame.
- **三つ沢瀉 (`mitsu-omodaka`), three water plantains.** Three slender-lobed heads from the 1892 crest book (frame 14, 三ッ沢瀉): a larger central head over a higher head each side, a spray of five florets on each side of the side heads, a stalk under the middle and a thin curved band behind, built with the same three-head construction as 三つ立ち沢瀉. Ring, tip and floret places are measured from the cell.
- **三つ立ち沢瀉 (`mitsu-tachi-omodaka`), three standing water plantains.** Three heads of three pointed lobes on one stalk, from the 1892 crest book (frame 14, 三ッ立ちおもだか): a central head and a lower head each side, each lobe the lens between two arcs with a white vein and a small ring where a head's lobes meet, a bar for the stalk and a curved band behind the heads, cut a white line short of the heads in front. Ring and tip places are measured from the cell.
- **Four more squares, eyes and bars from the 1892 crest book.** 陰角 (`kage-kaku`) and 丸に四つ目 (`maru-ni-yotsume`) from frame 19, 菱四つ目 (`hishi-yotsume`) from frame 20, and the crossed bars 丹羽違い棒 (`niwa-chigai-bo`) from frame 43, the first of the 引両 file. 陰角 keeps the book's four thin lines, each of the package's thread weight.
- **抱き鷹の羽 (`daki-takanoha`), two hawk feathers that embrace.** Two feathers bent round a round hole, their rounded tips meeting at the top and their quills crossing below, each striped across in three places, from the 1892 crest book (frame 21, だき鷹), solid like the other crests: the book's lines are white gaps. Each feather is a band between circles about the middle, its tip a circle and its stripes ruled; the right feather is the left one mirrored, built where it stands.
- **石持ち十四菊 (`kokumochi-jushi-giku`).** Fourteen petals cut out of a black disc, from frame 39.
- **九重菊 (`kokonoe-giku`).** Three visible rows of sixteen rounded chrysanthemum petals, from frame 39.
- **三つ菊菱 (`mitsu-kiku-bishi`).** Three sixteen-petalled chrysanthemum lozenges set close together, from the 1892 crest book (frame 39).
- **八つ矢車 (`yatsu-yaguruma`), the eight-arrow wheel.** Eight arrows round a small hub, each a shaft with a striped vane to either side, from the 1892 crest book (frame 29, 八ッ矢車), solid like the other crests: the book's lines are white gaps. One arrow, measured from the book's eight laid on one another, is built at the top and turned an eighth of a turn at a time, built where it stands; near the hub each arrow's left vane lies over the right vane of the arrow before it, as the book draws them.
- **糸輪に沢瀉 (`itowa-ni-omodaka`), the standing water plantain in a thin ring.** The standing water plantain set inside the thin ring, from the 1892 crest book (frame 14, 糸ワニおもだか): the leaf is drawn as 立ち沢瀉 is, at the size the book shows it in a thin ring, 83 of the ring's 96.
- **崩し蔦 (`kuzushi-tsuta`), the stylised ivy.** Five plain lobes with no ring and a white gap between neighbours, from the 1892 crest book (frame 22, くづし蔦): the two upper lobes lean together and leave a white lens, the side lobes lie under them and the lower lobe stands between the side ones, all meeting at one place; the gaps are the space between concentric circles.
- **大割蔦 (`owari-tsuta`), the large split ivy.** Five plain round-edged lobes about a small ring, from the 1892 crest book (frame 22, 大割蔦): a white line between neighbours, the upper two parted by an upright line and the white lines between the other lobes arcs of two large circles; the edge of each lobe is a run of circles fitted to the cell's outline. 丸に蔦 is named as the frame variant of the plain ivy (`TWIN_OF`), since the package now has two ivy crests with no frame.
- **丸に一枚柏 (`maru-ni-ichimai-gashiwa`), one oak leaf in a circle.** One upright oak leaf in the medium ring, from the 1892 crest book (frame 16, 丸ニ一枚かしは): the leaf's edge is seven arcs a side that meet in notches, fitted to the cell's outline, with a white midrib and four arc veins a side, and a short bar for the stalk.
- **抱き柏 (`daki-gashiwa`), the embracing oak leaves.** Two oak leaves face to face, from the 1892 crest book (frame 17, 抱かしは): each leaf's outer edge is four scallops and one wide arc across the top, with a white midrib and eleven arc veins, the two leaves parted by a white slit and their stalks crossing low. The circles are fitted to the cell's outline.
- **三つ寄せ裏梅 (`mitsu-yose-ura-ume`).** Three plum flowers seen from behind, pressed together, each with its cup and hooked stalk, from the 1892 crest book (frame 25).
- **三つ違い鍬形 (`mitsu-chigai-kuwagata`), three crossed helmet horns, the first of a new family, 鍬形 (`kuwagata`), with a new motif, `helmet-horn`.** Three helmet horns a third of a turn apart, each a cup whose sides flare out into two points with a circle sitting in it, over three bars that cross at the middle, from the 1892 crest book (frame 28, 三ッ違ひくはがた), solid like the other crests: the book's lines are white gaps. The horn is built from whole circles on grid points, measured from the book's three horns laid on one another, and turned a third and two thirds of a turn, built where it stands; the bars cross over and under as the book draws them.
- **四つ花菱 (`yotsu-hanabishi`), four flower lozenges.** Four flower lozenges laid in a lozenge, one above, one at each side and one below, from the 1892 crest book (frame 9, 四ッ花ひし). Each is the flower lozenge, built on its own centre; the two at the sides stand wider apart than the two above and below, as in the book.
- **二つ菱 (`futatsu-bishi`), two lozenges.** Two lozenges of one size, the lower over the upper with a narrow white line between, from the 1892 crest book (frame 43, 二ッひし).
- **五つ菱 (`itsutsu-bishi`), five lozenges.** One lozenge in the middle and one above, at the right, below and at the left, from the 1892 crest book (frame 43, 五ッひし); the middle one lies over the other four, with a narrow white line between.

### Changed

- **雨雲 (`ama-gumo`): the four places where the clouds' inner side is closed across the open middle are short arcs, not straight lines.** Each arc is struck through the two ends it joins and bowed a little into the cloud, so the edge of the open middle rounds into each corner instead of cutting across it.

### Fixed

- **The paulownia's veins branch from the midrib and its florets stand clear on a stalk** (五三桐, 五七桐, 丸に五三桐). The leaves had a straight midrib with short sideways veins. Now each leaf keeps its straight midrib and has four white veins on each side: the first leaves the joint and the others leave the midrib lower down, each sweeps out and down beside the leaf's edge, inside the vein above it, and stops short of the edge. None reaches the tip. The side leaves now start at the joint itself and are longer and narrower. Each spike was a packed, toothed cone; now it is a thin upright stalk with a three-lobed bud on its top and pairs of buds below it on short side stems. All of it was measured from the 五七きり and 丸に五三きり of the 1892 crest book (frame 38), and the floret places no longer rest on any other book.

## [0.25.0] - 2026-11-26

### Fixed

- The quince and melon crests have inner bands that open into hooked bulbs, drawn from tangent compass arcs. 三つ瓜 keeps the broad upper lobe printed in the 1892 crest book.

### Added

- **Six chrysanthemums from the 1892 crest book.** 菊水 (`kiku-sui`), a half flower over ribbons of water, 裏菊 (`ura-giku`), the flower from behind with its calyx and stalk, and 菊菱 (`kiku-bishi`), the flower drawn out to a lozenge, all from frame 39; 八重裏菊 (`yae-uragiku`), two ranks of pointed petals, from frame 39; 十六裏菊 (`juroku-uragiku`) and 裏菊菱 (`ura-kiku-bishi`) from frame 40.
- **Seven squares and eyes from the 1892 crest book.** 隅立ち角 (`sumitachi-kaku`, frame 19) and 隅入り角 (`sumiiri-kaku`, frame 45), and five of the 目結 family: 三つ目 (`mitsume`), 九つ目 (`kokonotsume`) and 十六目 (`juroku-me`) from frame 20, 横四つ目 (`yoko-yotsume`) and 繋ぎ四つ目 (`tsunagi-yotsume`) from frame 19. Two new motifs, the square frame (角) and the eye (目結), can be picked in the parts filter.
- **三つ盛り梅 (`mitsumori-ume`).** Three plum flowers with fan-shaped white rays, from the 1892 crest book (frame 24).
- **八重向こう梅 (`yae-muko-ume`).** The double front-facing plum blossom, with ringed stamens, from the 1892 crest book (frame 24).
- **向こう捻じ梅 (`muko-neji-ume`).** Five rounded petals and their curved stamens turn around a disc, measured from the 1892 crest book (frame 25).
- **覗き梅鉢 (`nozoki-umebachi`).** Three plum petals peek above the lower rim, measured from the 1892 crest book (frame 24).
- **うてな梅鉢 (`utena-umebachi`).** Five oval petals surround the calyx and its curved stalk, from frame 24 of the 1892 crest book.
- **八重梅 (`yae-ume`), the double plum blossom.** Five rounded petals stand behind the five front ones, measured from the 1892 crest book (frame 24).
- **毘沙門亀甲 (`bishamon-kikko`), the Bishamon tortoise shell.** Three trefoils of hexagons round one empty hexagon, from the 1892 crest book (frame 41, 毘沙門きっこう): each trefoil is three hexagons round a shared corner, with a heavy band along its outline, a thin line a narrow white gap inside it, and a three-armed Y; the trefoils share their outlines where they meet. The layout and the gap are measured from the cell, the weights are the house tortoise shell's, and the sides are 23, a little under the book's, to keep the whole inside the layout circle.
- **中輪に唐花 (`chuwa-ni-karahana`), the arabesque flower in a medium ring.** Restored under the full name from the 1892 crest book (frame 18), keeping catalogue number 175 and the narrow printed band.
- **板倉巴 (`itakura-tomoe`), the Itakura tomoe.** Nine three-comma tomoe, one in the middle and eight round it, from the 1892 crest book (frame 11, 板倉ともゑ): each is set out on its own centre in the same turn, none turned about the middle. Radii measured from the cell as fractions of the layout circle: 35 for the middle one, 26 for the eight, on a ring of 69.
- **A "Build your own crest" page in the demo (`build/`, linked from the header).** Pick a frame (none, a thin or a medium ring), a motif (any of the 64 the package draws as a whole crest), a count and an arrangement (single, turned about the centre, set round a circle, in a row, or a facing pair) and a turn, in a row of tabs with their chips under, and the crest draws itself with the construction animation, named in the crest grammar in English and Japanese (丸に三つ盛り梅鉢), says which crest of the catalogue has the same parts, and downloads as SVG. Nothing is drawn that the package has not drawn: the composing (`demo/compose.js`) places the package's own drawings, scaled, turned and mirrored, so a composed crest is still arcs of struck circles and ruled lines, and a test holds it to the construction rules. Nothing runs on a server, and `<kamon-crest>` is unchanged. The browser tests take their port from `KAMON_TEST_PORT` (8851 when it is not set).

### Changed

- **The documentation, checked against the code.** The README and the guides now say which guide answers what (a table in the README and in Getting started); the `<kamon-crest>` table has its `exit` and `invert` attributes; searching by frame, arrangement, turn and house is shown; loading a crest into an `<img>` is shown; the troubleshooting page covers an unregistered tag, a tag with no size and a crest that is still being redrawn; and the steps to send a crest (the browser to install, `pnpm coverage`, the README's counts) are in the contributor guide. Corrected: the animated examples named two crests that have no steps (`sasa-rindo`, `sagari-fuji`) and now use `kikyo`; a mitsuba-aoi module is about 9 KB, not 16; the `facets` and `stats` comments; the licence note, which said no crest comes from a crest book when the leaf and flower crests are vectorised from the 1892 one; and the Japanese animation guide, which still listed the phases in their old order.

## [0.24.0] - 2026-11-26

### Added

- **抱き柊 (`daki-hiiragi`), two holly leaves that embrace, and 丸に抱き柊 (`maru-ni-daki-hiiragi`), the same in a circle.** Each leaf curves from its tip at the top of the axis round to the foot, with five flame spines on its outer edge; the white between the two is a column of four hearts, and the stems cross under them. Measured from frame 44 of the 1892 crest book (だきひいらぎ, 丸にだきひいらぎ).
- **丸に抱き波 (`maru-ni-daki-nami`), the embracing waves in a thin ring, the first of a new family, 波 (`nami`), with a new motif, `wave`.** Two great waves that rise on either side and curl in towards each other, from the 1892 crest book (frame 23), solid like the other crests: the body of each wave is ink and the book's brush lines are the white gaps in it, at the book's own widths. The edges are the book's lines outlined in arcs of struck circles and ruled lines to within about a unit; the left half is outlined and the right is its mirror image, built where it stands.
- **雨雲 (`ama-gumo`), the rain clouds, the first of a new family, 雲 (`kumo`), with a new motif, `cloud`.** Two clouds that chase each other round an open middle, each ending in a curling head, from the 1892 crest book (frame 27, 雨くも), solid like the other crests: the clouds are ink and the book's brush lines are the white gaps in them, outlined in arcs of struck circles and ruled lines to within about a unit.

### Fixed

- **Every vein of the hollyhock leaf is a bowed arc** (三つ葉葵, 丸に三つ葉葵, 立ち葵, 丸に立ち葵). The short side veins were ruled straight lines, which made four-sided cells. Now seven veins fan from the curl to the edge in each half of a leaf, each with a branch that bows the other way, so the black cells between them are pointed lenses. The fan was measured from the 三ツあふひ of the 1892 crest book (frame 37), and both three-leaf crests now name that source for their veins.


## [0.23.0] - 2026-11-26

### Added

- **剣唐花崩し (`ken-karahana-kuzushi`), the stylized sword arabesque flower.** Five scalloped petals with a white sword in each, measured from frame 18 of the 1892 crest book.
- **三つ盛り唐花 (`mitsumori-karahana`), three clustered arabesque flowers.** Three upright flowers at the corners of a triangle, measured from frame 18 of the 1892 crest book.
- **六つ唐花 (`mutsu-karahana`), the six-petalled arabesque flower.** Six round-lobed petals around one small heart, measured from frame 18 of the 1892 crest book.

- **丸に剣花菱 (`maru-ni-ken-hanabishi`), the sword flower lozenge in a circle.** The separately labelled form in a thin ring on frame 8 of the 1892 crest book.

- **剣唐花 (`ken-karahana`), the sword arabesque flower.** Five scalloped petals alternate with five sword points, measured from frame 18 of the 1892 crest book.

- **剣花菱 (`ken-hanabishi`), the sword flower lozenge.** Four scalloped petals and four sword points form a broad lozenge, measured from frame 8 of the 1892 crest book.

- **唐花 (`karahana`), the arabesque flower.** Five scalloped petals, measured from frame 18 of the 1892 crest book. The centres of 木瓜, 丸に木瓜, 庵木瓜, 唐木瓜 and 堀田木瓜 are now tagged 唐花.
- **剣片喰 (`ken-katabami`), the sword wood sorrel.** Three curved blades alternate with three heart-shaped leaves, measured from frame 15 of the 1892 crest book.
- **丸に剣片喰 (`maru-ni-ken-katabami`), the sword wood sorrel in a circle.** The three blades come close to the inside of the ring, as shown in frame 15 of the 1892 crest book.
- **剣桔梗 (`ken-kikyo`), the sword balloon flower.** Five pointed blades alternate with five broad petals, measured from frame 40 of the 1892 crest book.
- **四つ稲妻 (`yotsu-inazuma`), four lightning spirals, in the family 稲妻 (`inazuma`).** Four square cells in a block, two by two, each a thin square frame holding a square spiral band that starts on the cell's right edge and winds inward to a short hook, as the 1892 crest book draws it (frame 6, 四ッいなづま). The top left cell is built in full and the other three are it turned a quarter turn each time. Measured as numbers from the book's strokes.
- **土岐桔梗 (`toki-kikyo`), the Toki balloon flower.** Five broad petals with a larger circular heart, measured from frame 40 of the 1892 crest book.
- **痩せ桔梗 (`yase-kikyo`), the thin balloon flower.** Five narrow pointed lenses with white stamens, measured from frame 40 of the 1892 crest book.
- **八重桔梗 (`yae-kikyo`), the double balloon flower.** Five angular petals show behind the five broad petals of the front, measured from frame 40 of the 1892 crest book.
- **丸に違い鉞 (`maru-ni-chigai-masakari`), the crossed battle axes in a ring.** The axes of the ringed cell of the 1892 crest book (frame 30, 丸にちがひまさかり), a different drawing from 違い鉞: bigger heads that sweep down and out to a point, a white wavy line along each blade's lower edge, three white strokes on each blade, and slimmer handles leaning 42 degrees, in the medium ring. Measured as numbers from the book's strokes; the left head is mirrored to the right.
- **丸に並び柊 (`maru-ni-narabi-hiiragi`), two holly leaves side by side in a circle, the first of a new family, 柊 (`hiiragi`), with a new motif, `holly`.** Two upright leaves on thin stalks in a ring, measured from frame 44 of the 1892 crest book (丸にならび柊). A leaf's edge is shallow bays, each an arc of a large circle whose centre stands outside the leaf, with a spine like a small flame between one and the next: a small circle hooks the edge up to the point and another is the flame's round back. A white midrib, and four white veins a side that curve up, each with a short fork.

## [0.22.0] - 2026-11-25

### Added

- **A Samurai page on the demo site, and credit for the people who help.** The [Samurai page](https://johnmorrisdotca.github.io/kamon-crests/samurai/) shows twenty famous samurai, from Oda Nobunaga and Tokugawa Ieyasu to Takeda Shingen, Date Masamune and Sanada Yukimura, each with a line on who they were and the crests their house bore, drawing themselves; a crest still to draw links to the issue where it can be taken. The README gains a short section on it and a **People who helped** list, and a crest drawn by a contributor says *Contributed by* them on its card. The demo's header links to the Samurai page and to the guide for contributing.
- **違い鉞 (`chigai-masakari`), the crossed battle axes, the first of a new family, 鉞 (`masakari`), with a new motif, `axe`.** Two axes as mirror images, their heads up and out and their long handles crossed below, as the 1892 crest book draws them (frame 30, 違ひまさかり). A head is the ground between four circles and a ruled line, with a white saw-toothed line along its bevel and three white strokes on its blade; the handles are 12 wide at half a right angle, each going under its own head and the rising one over the falling one at the crossing, a white gap of 2 beside each. Measured as numbers from the book's strokes.
- **A guide for anyone who wants to draw a crest: [Draw a crest](docs/guides/draw-a-crest.md), in English and Japanese.** How to take a crest from the issues labelled *draw a crest*, find its cell in the public-domain 1892 crest book, build it, check it on a side-by-side sheet and open a pull request; the strict rules on sources (shapes only from the book, Commons for checking only) and on attribution (your own name, no tool names); three prompts for an AI agent (build, check, sheet); and what to expect after sending it. The repository now carries a *Draw a crest* issue form, a pull request template that asks for the sheet, two agent skills (draw a crest, review a crest), a strict crest reviewer, a project setting that switches off one tool's attribution lines, and a file that brings `AGENTS.md` into one more agent.
- **永楽銭 (`eiraku-sen`), the Yongle coin, in a thin ring.** A coin with two thin square frames round its hole and the four characters 永楽通寳 round them, 永 above, 寳 to the left, 通 to the right and 樂 below, as the 1892 crest book draws it (frame 45). The ring and the squares are compass and ruler; the characters are the book's own brush strokes, outlined in arcs of struck circles and ruled lines to within about a unit.
- **木瓜 (`mokko`), the plain quince blossom.** Four lobes and their curled bands around a four-petalled flower. Measured from frame 44 of the 1892 crest book.
- **丸に木瓜 (`maru-ni-mokko`), the quince blossom in a circle.** The four-lobed quince with fuller upper and lower lobes, in a medium ring. Measured from frame 44 of the 1892 crest book.
- **庵木瓜 (`iori-mokko`), the quince blossom in a hut.** The four-lobed quince between two posts under a triangular roof, measured from frame 44 of the 1892 crest book.
- **唐木瓜 (`kara-mokko`), the Chinese quince blossom.** Each of the four outer lobes ends in three rounded scallops, measured from frame 44 of the 1892 crest book.
- **堀田木瓜 (`hotta-mokko`), the Hotta quince blossom.** The upright quince with four lobes cut out of a disc, measured from frame 44 of the 1892 crest book.
- **瓜 (`uri`), the plain five-lobed melon.** Five broad lobes and a curled band around a five-petalled flower, measured from frame 28 of the 1892 crest book.
- **三つ稲妻 (`mitsu-inazuma`), the cube of three lightning spirals, the first of a new family, 稲妻 (`inazuma`), with a new motif, `lightning`.** A regular hexagon drawn as a cube, a rim and three edges that part its faces, each face holding a square spiral band whose runs lie along the face's two edges, as the 1892 crest book draws it (frame 6, 三ッいなづま). The spiral's turns are measured as fractions of the face's edge, and the other two faces are the first turned a third and two thirds of a turn.
- **丸に立ち木瓜 (`maru-ni-tachi-mokko`), the upright quince blossom in a circle.** Four nested-arc petals meet at the middle of a ring, measured from frame 44 of the 1892 crest book.
- **剣木瓜 (`ken-mokko`), the sword quince blossom.** Four curved blades spring from the flower between the four lobes, measured from frame 44 of the 1892 crest book.
- **三つ瓜 (`mitsu-uri`), the three-lobed melon.** A triple of rounded lobes around three curled bands and a three-petalled heart, measured from frame 28 of the 1892 crest book.

## [0.21.0] - 2026-11-25

### Added

- **四方花菱 (`shiho-hanabishi`), the four-way flower lozenge.** The flower lozenge with four petals of one size, a quarter turn apart, so that the flower fills a circle and not a lozenge, as the 1892 crest book draws it (frame 8, 四方花びし). A petal is a middle lobe of 25 with its tip on the outer circle and a shoulder of 18 each side; the lines between the petals rise and fall one in one, and the middle, the stamens and the white lines are the flower lozenge's own. The petal that points up is built in full and the other three where they stand. The build keeps the petal as data (`HANABISHI_FOUR`).
- **丸に梶の葉 (`maru-ni-kaji-no-ha`), the paper-mulberry leaf in a circle.** The leaf of 梶の葉 by its own construction inside a ring about a tenth of the diameter thick, as the 1892 crest book draws it (frame 17, 丸に梶の葉).

## [0.20.0] - 2026-11-25

### Added

- **宝結び (`takara-musubi`), the treasure knot, the first of its family, with a new motif, `knot`.** One cord 8 wide tied in a knot twice as wide as it is high: six straight runs that rise or fall three in four, a loop at each side whose legs cross and four U-turns at the corners, all circles of 15 with the cord 4 each side of them. At the nine places where two runs cross one passes over the other, over and under alternating along the cord, the run beneath stopping a gap of 2 short of the other along lines struck beside it. Measured as numbers from the 1892 crest book (frame 21, 宝むすび) and a Wikimedia Commons picture; the whole crest is 12 circles and 25 ruled lines.
- **一つ丁子 (`hitotsu-choji`), the single clove, the first crest of a new family, 丁子 (`choji`), with a new motif, `clove`.** A drop-shaped bud, a round head that narrows to a point at the foot, with three round petals standing on the head and a white stamen along each, as the 1892 crest book draws it inside a ring (frame 12, 丸に一ッ丁子). The bud lies over the petals and the middle petal over the other two, a white line round each. The whole crest is nine circles and five ruled lines; the build takes how far it reaches, so the ringed and the counted cloves can follow.
- **梶の葉 (`kaji-no-ha`), the paper-mulberry leaf, the first crest of a new family, 梶 (`kaji`), with a new motif, `paper-mulberry`.** Five round lobes with scalloped edges on a short stem, one at the top, one to each side and two below, as the 1892 crest book draws it (frame 17, 梶の葉). A white rib runs along each lobe from the point where the ribs meet, with white veins leaving it on both sides, four a side in the top lobe and three a side in the others. Each scallop is a circle on a grid point, and every vein ends on a circle a little inside its lobe.
- **ふくら雀 (`fukura-suzume`), the puffed sparrow, the first crest of a new family, 雀 (`suzume`), with a new motif, `sparrow`.** A plump sparrow seen from the front with its wings and tail spread into a fan, as the 1892 crest book draws it (frame 45, ふくらすゞめ). The belly, the back and the fan are circles about one point; the tail is ten feathers with a white line between any two, each wing has four white lines along it, a white line goes round the top of the head, and the eyes are white discs with a dot over a white beak. The right half of the tail is built in full and the left half where it stands.
- **祇園守 (`gion-mamori`), the Gion amulet, the crest of the Tachibana of Yanagawa and the first of its family.** Two scrolls crossed on a ring and tied where they cross, with a band with a round head on the left, a hooked band over the top, a cloud with two white curls on the right and a ginkgo leaf below, as the 1892 crest book draws it (frame 31, ぎおんまもり) and as it is drawn today. The scroll that rises to the right lies on top and the other is cut where it passes under; each has a roll, a shorter sheet, a round face and two knobs. Every edge is an arc or a ruled line: the scrolls' edges are lines through grid points that rise or fall one in one. It comes with a new motif, `gion-amulet`, and a new family, 祇園守 (`gion-mamori`).
- **丸に立ち葵 (`maru-ni-tachi-aoi`), the standing hollyhock in a circle, the Honda house's crest.** The same three leaves and stems in a ring. The leaves stand closer to the centre than in the crest on its own and the branches are shorter, so that the three fill the ring, as the 1892 crest book (frame 36, 丸に左りはなれ葵) and the drawing of today both have it. The left branch's upper edge touches the upright stem, and the white line beside the stem is 4 wide.
- **立ち葵 (`tachi-aoi`), the standing hollyhock.** Three hollyhock leaves on stems that rise from one foot, one upright and one a quarter turn to each side, as the 1892 crest book draws it (frame 36, 立あふひ) and as it is drawn today. The leaf is the three-leaf hollyhock's own, stood with its notch on its stem: the hollyhock's build now gives the leaf as data (`AOI_LEAF`). A stem comes in between a leaf's two lobes and runs on as its black spindle. The left branch joins the upright stem and the right one passes behind it, with a white line between the two down to the foot. The top leaf is built in full, then the right and the left leaf where they stand, and the stems last.
- **Seven crests in a ring or in other numbers: 丸に九枚笹 (`maru-ni-kumai-zasa`), 丸に蔦 (`maru-ni-tsuta`), 丸に抱き茗荷 (`maru-ni-daki-myoga`), 丸に麻の葉 (`maru-ni-asa-no-ha`), 丸に左二つ巴 (`maru-ni-hidari-futatsu-tomoe`), 丸に一つ鷹の羽 (`maru-ni-hitotsu-takanoha`) and 丸に並び鷹の羽 (`maru-ni-narabi-takanoha`).** Each is a motif already drawn, set by its own construction inside a ring about a tenth of the diameter thick, as the 1892 crest book draws it (frames 37, 22, 42, 35, 11 and 21); the hawk feather stands upright, one or two, the feather of the crossed pair turned to stand. `futatsuBuild` takes the radius it is laid out in.
- **三つ盛り亀甲に花菱 (`mitsumori-kikko-ni-hanabishi`), 亀甲に花菱 (`kikko-ni-hanabishi`) and 丸に三つ盛り亀甲に花菱 (`maru-ni-mitsumori-kikko-ni-hanabishi`), the flower lozenge in tortoise-shell hexagons.** A hexagon with a corner up, a thick band, a narrow white line and a thin line round the 花菱; three of them, one above two, a narrow white line apart, are the Azai crest; and the three inside a ring. Drawn from the 1892 crest book (frame 41, 亀甲 and 三ッきっこう), with the band weights and the ring read from the Wikimedia Commons pictures. `hanabishiBuild` takes a place on the page, and `Placing` an `at`, so that a motif can stand off the centre.

### Fixed

- **Invert no longer starts the drawing again.** Switching it on or off, while a crest is drawing or once it is finished, leaves the drawing where it is: the crest's parts take the paper colour where they stand instead of being moved into a new group, which made a browser play each one from the start.
- **An inverted crest in a ring shows no light rim outside the ring.** The disc now ends where the crest's ink does, a hair inside it, rather than at the full width of the drawing.

## [0.19.0] - 2026-11-25

### Added

- **A crest can be shown inverted, cut out of a disc of its colour.** `invert="on"` on `<kamon-crest>` draws the crest in the page's colour (the `--kamon-paper` custom property, else the page's own background) on a solid disc in the crest's colour, as a crest is often dyed on a noren, a lantern or a kimono; the guides and the pen's ink are drawn the same way, and the widths key beside it keeps the crest's colour. It works still or animated and can be switched while a drawing plays. In the demo the switch **Invert** (反転) turns it on and off and is kept for the session.
- **In the demo, a still crest's parts answer the pointer, and the keyboard drives the player.** While the drawing stands still, hovering a part of the crest dims the rest, and a tap shows that part alone with its words, as its chip in Parts does; a second tap, or a tap off the crest's shapes, shows the whole crest again, and play lets the part go and plays the whole crest. A tap need not land on ink: on a leaf's white vein it still means the leaf. A click on the crest while it plays pauses it. Space plays and pauses, the arrow keys step back and forward, Home draws from the start and End shows the finished crest; a focused field, the scrubber, or a focused button's Space keep their own keys.
- **花菱 (`hanabishi`), the flower lozenge, the first of its family.** Four petals about a round middle, the two at the sides longer than the two above and below, so that the flower fills a lozenge, as the 1892 crest book draws it (frame 8, 花びし). A petal is three round lobes; a white line runs between any two petals, a white stamen lies along each, and the middle is a disc with a white dot in a white ring. The petal that points up and the one that points right are built in full, and the other two where they stand. The build keeps the two petals as data (`HANABISHI_UP`, `HANABISHI_SIDE`), so the ringed and the sworded lozenges can use them. It comes with a new motif, `flower-lozenge`, and a new family, 花菱 (`hanabishi`).
- **鶴の丸 (`tsuru-no-maru`), the crane in a circle, the first crane.** A crane seen from the front with its wings raised round a round window, one feather of each wing crossing over the top of the window to the other side, as the 1892 crest book draws it (frame 21, 鶴の丸). In the window the head looks to the left, with a ringed eye, three white slivers for its crest of feathers, a long beak and a neck that comes down into the breast with a white line down its front. A wing's long feathers follow the rim: the white lines between them are four arcs about one point on the other side of the axis, crossed by lines that run in from the rim. The breast is six rows of round scales, each with a white tick, and the tail is a lens at the foot. The right half is built in full, then the head and the neck, and the left half where it stands. The book draws it by hand and in outline; the drawing makes the two wings mirror images, follows a modern drawing (measured for comparison only) in setting the head higher, and leaves out the feet. It comes with a new motif, `crane`, and a new family, 鶴 (`tsuru`), so the other cranes can follow.
- **丸に州浜 (`maru-ni-suhama`), the sandbar tray in a circle.** The tray at 0.72 of the plain one's size inside the medium ring, centred, with a good white round it: circles of 48 and 32, so every width is a whole number. It reads as the Wikimedia Commons picture Japanese Crest Maru ni Suhama does; the 1892 book draws it as 丸にすはま (frame 45) with a double-line ring and a longer slit.
- **北条鱗 (`hojo-uroko`), the Hojo scales.** A wide triangle, 180 across and 66 high, cut into four by the lines that join the midpoints of its sides: the three corner triangles are inked and the middle one, upside down, is left white, so the three touch at their corners; the base corners are on the outer circle. It reads as the Wikimedia Commons picture Japanese Crest Houjou Uroko does (0.368 high to wide); the 1892 book draws the same triangle as 北条鱗 (frame 25) a little taller, 0.43. 三つ鱗 (`mitsu-uroko`) stays the book's upright one.
- **州浜 (`suhama`), the sandbar tray.** A round lobe of 67 above two of 44 side by side, the top of the upper one on the outer circle, with a narrow slit between the lower two that rises to a little roof of two ruled lines. Every compass width is a whole number and every centre a grid point. It reads as the Wikimedia Commons picture Japanese Crest Suhama does; the 1892 book draws it in a ring (丸にすはま, frame 45) with a longer slit and the lower lobes closer, and its plain 州浜 has no slit at all.
- **違い釘抜 (`chigai-kuginuki`), the crossed nail pullers.** Two hooked brackets stood on their corner, one hooked into the other: a spine and two arms of one thickness, each arm ending in a short tab turned in, and the second bracket the first turned half a turn. All twenty lines are ruled full length and the two outermost corners stand on the outer circle. It reads as the Wikimedia Commons picture Chigai kuginuki does; the 1892 book draws the same pair (frame 26, 違ひ釘ぬき) with thicker bars and the diamond a little wider than high.
- **割菱 (`wari-bishi`), the split lozenge.** A lozenge four wide to three high, cut into four like lozenges by a narrow white cross along its sides, with no ring: its side corners on the outer circle. It is the lozenge of 丸に割菱 (`maru-ni-wari-bishi`) at the full size, and reads as the Wikimedia Commons picture Japanese Crest wari Hisi does (0.75 against its 0.757 high to wide); the 1892 book draws it in a ring as 九こ武田ひし (frame 43), a little taller (0.78) and slightly tilted.
- **分銅 (`fundo`), the scale weight.** A disc of 96 with a round bite of 32 taken from each side, about the points 65 either side of the centre, so that each bite leaves two sharp points where it passes the disc's edge. Measured from the 1892 crest book (frame 32, ふんどう) and read the same in the Wikimedia Commons picture Fundou-Kamon; the right bite is struck first and the left one where it stands.

### Changed

- **Beside the crest, the widths ruler stands upright.** The ruler to the right of the crest lay level, as long as the widest width, so a crest of wide circles had a margin wider than itself and sat far to the left of a wide view. It now rises from its dot just right of the crest, its ticks across the bar, the scale's numbers in two columns to its right and the width the compass is set to in bold on its left. The margin is about a sixth of the crest's width, so the crest sits near the middle of the view; the box is taller than the crest only where the widest width is longer than it. More numbers fit too: 揚羽蝶 (`agehacho`) numbers most of its widths. Below the crest, the ruler still lies level and centred.

### Fixed

- **Changing the speed, the guides or the loop no longer starts the drawing again from step 1.** The element counts the time so far at the pace it was drawn at and draws again from the same moment; a drawing held on a step stays on it. In the demo, the speed buttons, Guides and Loop take the drawing on from where it is; only the from-the-start button (and Home) begin again.
- **A crest with a very wide compass width no longer shrinks to a corner of its box.** 鳥居 (`torii`) strikes its posts from circles of 400 to 860, 一文字 (`ichimonji`) and 蜻蛉 (`tonbo`) from up to 685 and 372; the ruler held them to scale, so the drawing's box grew several times the crest's height (beside it) or width (below it), and the crest, finished or not, sat small at the top. The ruler now holds widths to scale up to 168, the most a crest's box has room for; a wider one stands past a break in the bar, two short slanting strokes, with its true number, so the box is the crest's own height whatever the widths. 揚羽蝶 (`agehacho`) and 九枚笹 (`kumai-zasa`), with widths just over 168, show the break too.
- **The numbers on the drawing can no longer be selected.** The element sets its drawing as a picture, so a drag or a long press across the ruler's numbers selects nothing (the demo's buttons were fixed in 0.18.0).
- **The upright ruler stands two units higher,** clear of the box's foot at every size.

## [0.18.0] - 2026-11-25

### Added

- **A looping crest can leave before it is drawn again, a different way each time.** With `exit="on"` on `<kamon-crest loop>` (the `exit` option of `animatedSvg`), the finished crest is held two seconds, then goes in about a second by one of six exits, chosen at random each time round and never the same twice running: `fade` fades it out; `scatter` sends each part out from the centre, turning, while a part at the middle grows and fades; `spin` turns the whole crest and shrinks it to nothing; `twirl` spins each part about its own middle as it shrinks; `fall` drops the parts out of sight; `close` closes a circle over it like a shutter. Name one to have only that one. Each part (the shapes of one place) moves as one group by transform, opacity or clip only, so a phone does no more work than for the drawing itself, and a reader who asks for less motion sees only the finished crest. `EXITS` (and `EXIT_NAMES` in /element) lists them; `loopSeconds` gives one time round. In the demo the switch **Transitions** (消え方) turns them off and on; it is on, and they show while Loop is on.

### Changed

- **The demo's buttons can no longer be selected as text.** A drag or a long press across a row of switches highlighted their words; buttons, chips and tabs are now labels only.
- **Touching the demo's crest no longer starts its drawing again.** The crest in a card is drawn with `replay="off"`; the player's from-the-start button draws it again.

## [0.17.0] - 2026-11-25

### Added

- **九枚笹 (`kumai-zasa`), the nine bamboo-grass leaves, the first crest of a new family, 笹 (`sasa`).** Three groups of three leaves a third of a turn apart: a broad leaf with a white midrib from the centre to the outer circle, and a narrow leaf from under each side of it to a point on the circle, as the 1892 crest book draws it inside a ring (frame 37, 丸に九枚笹). The whole crest is four circles and one ruled line; the right half of the top group is built in full and every other half where it stands.
- **一つ松 (`hitotsu-matsu`), the single pine, the first crest of a new family, 松 (`matsu`), with a new motif, `pine`.** A cloud-shaped crown of five scallops over an arched branch, on a short trunk that spreads to a flat foot, as the 1892 crest book draws it (frame 30, 一ツまつ). Ten white needles a side fan up from a white midrib and from the branch, and white marks lie on the bark. The round lobe at each end of the crown lies over the branch, with a white line round it.

### Changed

- **The demo's player holds every play control in one row.** Draw it and Loop were text buttons among the drawing switches. Draw from the start is now an icon button at the head of the player, before step back, play or pause and step forward, and repeat is an icon button after them, lit while it is on; the scrubber and the speed follow. The text buttons left above are only the drawing switches (guides, centres, widths, fill, compass arm, widths key, the pen's ink and every place in full). In full screen, where only the player shows, from the start and repeat are now there too.

### Fixed

- **On a ring, or any shape with a hole, the pen's ink no longer runs ahead of the compass arm.** A browser starts a path's dashes again at each of its subpaths, so with the pen drawing the ink, a ring's outer and inner circles (and a square eye and its hole) were inked at the same time while the arm went round them one after the other, and the ink ran ahead of the arm. Each subpath is now drawn as its own outline, in its share of the time, in the order the arm takes them, for the tracing and for the thickening alike; the shape's own outline shows whole once the last is done. 丸に隅立て四つ目 (`maru-ni-sumitate-yotsume`) shows it plainly: the ring's outer circle is inked first, then its inner one, the arm on the pen throughout.

## [0.16.0] - 2026-11-25

### Added

- **雪輪 (`yukiwa`), the snow ring.** A band that rises and falls in twelve round bumps, a big one and a small one in turn, and curls into an ear in each big bump, with a small white drop in the curl, as the 1892 crest book draws it (frame 15, ゆきわ). Every bump is an arc of a struck circle, and the band is the space between each circle and the same circle taken in by its width; one unit is built in full and the other five where they stand, clockwise. The build is written so that a ring with a motif inside it, 雪輪に…, can use it: it returns how far the clear room inside reaches. It comes with a new motif, `snow-ring`, and a new family, 雪輪 (`yukiwa`). A Wikimedia Commons picture was read for comparison only.
- **鳥居 (`torii`), the torii gate.** A lintel hollowed along its top and curved up at its ends, over a plain bar; two posts that lean out and widen towards the foot, with a strut between them; and a crossbar whose ends stand out past the posts, each in a notch with a white line round it. The lintel's ends, the posts and the crossbar's ends are arcs and lines on struck circles; the posts' edges are arcs of very wide circles. The right post and the right end of the crossbar are built in full and the left ones where they stand. No frame of the 1892 crest book draws a torii, so the proportions are measured, as numbers only, from a Wikimedia Commons picture. It comes with a new motif, `torii`, and a new family, 鳥居 (`torii`), so the ringed and framed gates can follow.

### Changed

- **A step that only repeats a shape already drawn plays twice as fast.** When a construction outlines, thickens or fills a copy of a shape an earlier step of the same kind already drew (the same unit moved, turned or mirrored to another place), that step takes half the time, and the next starts half as soon after it. The first showing keeps its full pace, so the eye learns the shape once and then sees it repeated quickly. 平四つ目 (`hira-yotsume`) outlines its first eye in about 2.8 seconds and the other three in about 1.4 each, and with the pen drawing the ink it now plays in 17 seconds where it took 22; 30 of the 119 crests are quicker, the most 角九曜 (`kaku-kuyo`), from 29 seconds to 20. `durationOf`, `stepTimes` and `stepAt` count the new pace.
- **The wood sorrel's, round fan's and swallowtail's construction texts say again how each is built and where the rest follow, and the plover says where its construction comes from.** The plover's note says plainly, in English and Japanese, that its construction re-strikes the compass construction of a modern drawing manual, and that it will be rebuilt from a public-domain source when one with a plain plover is found. The drawing is unchanged.

### Fixed

- **The wood sorrel's centre is a plain ring with small sepals, and its leaves are slimmer.** 片喰 (`katabami`) had three white spokes ending in dots between its leaves, and lobes a little plumper than the 1892 crest book's. Its centre is now a plain disc in a white ring, and on each leaf's axis a small white sepal runs down to the ring between two ruled lines, under the point where the leaf's two lobes cross, as the book draws it (frame 15, 片ばミ), which the crest now cites. Each lobe is a circle of 29 about a grid point, (±24, 52), drawn at the crest's own size so every compass width is a whole number: in a reach of 100 the lobes are circles of 34 standing 66 out, where they were 36 and 64. 丸に片喰 (`maru-ni-katabami`) and 亀甲に片喰 (`kikko-ni-katabami`) are the same sorrel.
- **The round fan's handle is thinner and shorter, and its ribs are the 1892 book's.** 団扇 (`uchiwa`) and 丸に団扇 (`maru-ni-uchiwa`) had a handle a little too thick and long, a black hub at the foot of the paper, and 21 ribs with ten shorter ones between them. Measured again from the book (frame 26, 丸にうちは) in units of the paper's radius, the fan now has 20 white ribs 6.4 degrees apart that run from close by the pivot out to a narrow rim, bound by one white arc; the pivot stands a little inside the paper's circle; and the paper is cut below by two ruled lines that run into the top of a handle 0.2 of the paper's radius wide and 0.69 long (it was 0.25 and 0.74). Drawn at its own size, every compass width is a whole number. The book draws the fan in outline; its lines are the white lines here.
- **The swallowtail's hindwing, tails and legs are the real crest's, and it fills its ring.** 揚羽蝶 (`agehacho`) and 丸に揚羽蝶 (`maru-ni-agehacho`) had a hindwing like a round mass, tails like small round blobs, and three plain arcs for legs that read as motion lines; in its ring the butterfly sat small. The hindwing's rim is now cut into three deep scallops, as the 1892 crest book (frame 34) draws it wavy. The two tails are mittens, each a long finger and a short thumb with round ends on ruled bars, with a white bay between them and a round white hole in the lower one's palm. Each leg is a shin ruled up from the foot to a round knee and a short thigh down to the wing. The butterfly is laid out at the page's own size, to the layout circle of 96 (it was laid out to 104 and scaled down), so every compass width is a whole number: it has 49 widths where it had 73. The parts that ran past the circle (the top of the near forewing, the curled feeler, the hook, the bars and the bean) are brought inside it, and in the ring it reaches 0.79 of the radius in most directions, as every ringed crest does. Measured, as numbers only, from a present-day drawing of 丸に揚羽蝶, and checked against the book.

## [0.15.0] - 2026-11-25

### Added

- **蔦 (`tsuta`), the ivy leaf, one of the ten most common crests.** Five round lobes with scalloped edges about a small ring: the largest points down, one reaches out to each side and two stand above, as the 1892 crest book draws it (frame 22, つた). Each lobe is a round body with smaller circles on grid points along its edge; the lower lobe lies over the side lobes and they over the upper two, with a white line round each, and white veins run from the ring. The right half is built in full and the left half where it stands. It comes with a new motif, `ivy`, and a new family, 蔦 (`tsuta`), so the ringed and framed ivies can follow. A Wikimedia Commons picture was read for comparison only.
- **抱き茗荷 (`daki-myoga`), the embracing ginger, one of the ten most common crests.** Two buds of myoga ginger stand face to face, their backs one circle, with a white slit between them that opens into a drop, and a round foot each, as the 1892 crest book draws it (frame 42, だきめうが). A bud has three inner scales whose tops are arcs about points on the axis, four outer scales along its back, a white line between any two, the white outline of a lens on each, and a flower of four round petals on top. The right bud is built in full and the left bud where it stands. It comes with a new motif, `ginger`, and a new family, 茗荷 (`myoga`), so the ringed and framed forms can follow. A Wikimedia Commons picture was read for comparison only.

### Changed

- **The guides' flash is gentler.** Before they are rubbed out the guides brighten for a third of a second and keep their own width; in 0.14.1 they went to full strength and twice as wide, which looked heavy.
- **The widths key is a ruler.** In place of one line that grew and shrank to each width, the key is one bar as long as the widest the compass opens, with a tick at every width the crest uses, so a compass can be set from it. The width in use is marked on it, its tick long and its number bold above the bar, while a circle is struck and again while each arc is traced and thickened. The other numbers sit faint in two rows under it, as many as have room, the widest always shown (on the swallowtail butterflies, with over 70 widths, about a third are numbered). Below the crest, the drawing's box is 226 high, up from 218, to hold the two rows.
- **A crest's construction text is no longer on the manifest's records.** The line each record carried about how its crest is set out (`construction`, in English and Japanese) now loads per crest through `crestConstruction(id)` from `@johnmorrisdotca/kamon-crests/load`, from the same file as the crest's steps (`/steps/<id>` also exports it as `description`). `CrestRecord.construction` is now optional and absent on the manifest's records, and code that read `record.construction` synchronously must use the getter. `crestConstruction(id)` answers `{ en, ja }`, or `null` for an id that is no crest. The manifest is 96,371 bytes, down from 164,515 (41% less, about 68 KB), and its budget is now 4 KB and 800 bytes a crest (it was 1,350); a crest's steps module grows by its text (the largest, `agehacho`, is now 50.0 KB, and its limit 50 KB), which no page that only lists or draws a crest loads. The reasons are in `docs/sizes.md`. The demo reads the text with the getter when a card opens.

## [0.14.1] - 2026-11-25

### Changed

- **The README's pictures show the crests as they are drawn now**, retaken after the plum, maple, water plantain, tomoe, quince and coin redraws. The catalogue picture is now the plants and the animals in full. A test fails whenever a crest's drawing changes and the pictures are not taken again (`pnpm pictures`).
- **The guides flash before they are rubbed out.** At the last step every guide goes to full strength and twice its width for a third of a second, so the eye sees what is about to go, and then fades as before (the widths key with it). The animation is a third of a second longer. A still step, and a reader who asks for less motion, see no flash.

## [0.14.0] - 2026-11-25

### Added

- **加賀梅鉢 (`kaga-umebachi`), the Kaga plum bowl of the Maeda house.** The plum bowl with a sunburst of ten blocks round its middle disc, which `ume-bachi` had been drawn as, now has its own entry, its discs measured from the 1892 crest book (frame 24).

### Changed

- **Better search words on npm.** The package's keywords grow from 16 to 30: what the crests are (family crest, 家紋, heraldry), how they are made (compass and straightedge, geometric construction, line drawing, SVG animation) and the best-known families (paulownia, hollyhock, tomoe, chrysanthemum, wisteria, cherry blossom).

### Fixed

- **The maple leaf has seven pointed lobes, spread and shortened as the modern drawings have them.** 紅葉 (`momiji`) had fat, rounded lobes, veins that started from an arc across the foot and never met, stubby lower lobes and a stem like a spade. It is now seven pointed lenses about a small ring low on the leaf: the top one the longest, the side lobes standing 48, 93 and 132 degrees from upright and 0.85, 0.61 and 0.45 as long as the top one, each leaning up from its vein, with deep gaps between them; a straight white vein runs from the ring towards every tip, and a short stem hangs under the ring, a little wider at its flat end. Every lobe is the lens between two circles of one width on grid points, the left side is the right side mirrored where it stands, and the crest has six compass widths (it had eight). The leaf's proportions are measured, as numbers only, from a present-day drawing of 一つ楓; the 1892 crest book (frame 44, 紅葉) is cited as the crest's period source. The maple's own line in the parts list now says seven pointed lobes with smooth edges (it said five toothed ones).
- **The plum bowl has a plain middle.** 梅鉢 (`ume-bachi`) was drawn with the sunburst of the Kaga plum bowl. It is now the plain form of the 1892 crest book (frame 24): five discs, each a little smaller and apart from its neighbours, round a plain middle disc. The sunburst form is 加賀梅鉢 (`kaga-umebachi`), and Maeda is now listed under it, not under 梅鉢. 丸に梅鉢 (`maru-ni-ume-bachi`) is the same plum bowl in its ring, so it is plain too.
- **The six coins have a rim.** 六文銭 (`roku-mon-sen`) had plain black discs with a small hole. Each coin is now a disc with a narrow white ring inside its black rim and a square hole a third of its width, the six touching, measured from the 1892 crest book (frame 45).
- **The one-comma tomoe's tail wraps round its head.** 左一つ巴 (`hidari-hitotsu-tomoe`) and 右一つ巴 (`migi-hitotsu-tomoe`) were a black disc with a short white crescent at the lower right, and did not read as a tomoe. Each is now the comma of the 1892 crest book (frame 11, 左り一ツ巴): a round head, and a tail that sweeps all the way round it and thins to a point on the outer circle at the upper right (the upper left for the right-hand crest). The outer circle stays whole and the white is one horn, as in the two- and three-comma crests. Four circles on grid points with whole-number widths make it: two that touch the outer circle from inside at the tail's tip (0.75 and 0.70 of the radius), and two that touch those from inside and carry each edge on round (0.51 and 0.53, the head), crossing at the horn's other point. Measured from the book's cell, which the left crest now cites.
- **The Oda quince is a quince.** 織田木瓜 (`oda-mokko`) had five round lobes and a flower of five discs, and read as a plum blossom. It is now the five-lobed quince with a Chinese flower (五つ木瓜に唐花): each lobe's outer edge is the outer circle itself between two round shoulders, so that two lobes meet in a point with a white line between them; inside each lobe lies its piece of a thin band, a round curl at each end; and the flower has five petals of three round ends each, a white stamen up the middle of each petal, and a disc at the centre in a white ring. The lobe on top and the petal on top are built in full (circles of whole-number widths on grid points, the white lines ruled full length) and the other four of each where they stand, clockwise. Measured from the 1892 crest book (frame 28, two five-lobed cells), which the crest now cites, with a Wikimedia Commons picture read for comparison. The band's curls are plain round ends where the book draws small hooks. The flower keeps the motif id `plum`.

## [0.13.0] - 2026-11-25

### Fixed

- **The water plantain's three lobes are one size.** 立ち沢瀉 (`omodaka`) and 丸に立ち沢瀉 (`maru-ni-omodaka`) had a tall upright lobe and two smaller, thinner ones lying almost level. The three are now one lens, the length from the centre to the tip the same for each, the lower two pointing down and out, 45 degrees from straight down (the 1892 book has about 50, modern drawings about 41 to 46). The upright lobe is built in full (two circles of one width on grid points, a white vein from the small ring at the centre) and the other two are built the same way where they stand, clockwise. Each side has a spray of five three-petalled flowers, every petal a circle on a grid point, and three stems hang under the leaf: the middle one straight and thickest, the outer two thin and bowed outward, each cut a white line short of the lobe over it. Measured from the 1892 crest book (frame 14, 立ちおもだか and 丸に沢瀉), which both crests now cite. The construction's Japanese was checked by a reviewer and reworded.
- **The demo's Parts tab lines up its buttons** at the bottom of every card, and one crest reads "Show 1 crest".

### Added

- **The coverage list reads the 1892 crest book.** 伊呂波分新撰紋帳 (NDL 780550) is read in full: 527 crest names it prints that the list lacked, and 245 names it confirms as a second source; 2,579 names in all. Names it could not read for certain are listed in `docs/coverage/1892-unread.md`, never guessed.

## [0.12.0] - 2026-11-25

### Changed

- **The widths key is one row: the width the compass is set to.** It no longer lists every width the crest uses. As each circle is struck, the row's number changes and its line grows or shrinks to that radius, at the crest's own scale, with the tick at the pen's end following it. The box holds the longest width from the first step to the last, so it never changes size: beside the crest it is as wide as before, and with `below` it adds one row (200 by 218) whatever the crest. A crest of many widths (the swallowtail's 73) had a key of dozens of rows that made the drawing far taller and slowed the animation; it now has the same one row as any other. The still steps (`stepSvg`) show that row, and none before the first circle.

- **The outer circle is struck first.** A part's circles about the crest's centre now come first, the outermost first and inwards, so the field is set out before anything inside it; the part's other circles follow by compass width, the smallest first, as before. A frame's outer circle now comes before its inner one, and a cherry's outer circle before its stamens' dots. Each "mark the centres" step marks the circles struck right after it, never ones of the same width struck later. The finished drawings are unchanged.

- **Nothing under the drawing moves as the steps go by.** The demo's caption keeps the height of the crest's longest step (measured once for each crest, view and language, and again when the card's width changes), so the buttons under it stay put. The widths key's room stays when the guides are rubbed out: `stepSvg` and the animation keep one view box from the first step to the finished crest, so the drawing no longer shrinks at the last step.

### Fixed

- **A part shown alone is built as the crest is.** `isolated` left out a part's own guides in its arrangement view (and a frame's circles in every view): a cherry petal's sides were inked with no ruled line under them, and its lobes with no circle. Every view of a part now strikes, before any ink, what the crest strikes before that part begins (a frame's circles, which a motif in it reaches to) and the part's own circles and full-length lines, as the crest does; the arrangement's lines are ruled after them, each full length through the centre from edge to edge, clockwise from 12 o'clock, where they had been half-lines from the centre (a line that is both a place's line and a mirror line is ruled once). A test now holds every part view of every crest to the same rule as the whole crest: every arc and straight edge inked on a circle or line struck before it.

## [0.11.0] - 2026-11-25

### Added

- **The books' order.** Every record carries its place in the order of the crest books: `family` (the id of its motif family: `fuji` for every wisteria), `familyReading`, `base` (the crest it is a variant of: for a frame variant the same crest with no frame, for any other the family's plain form, for that form itself), `variantKind` (`base`, `form`, `tone`, `count`, `frame`, `arrangement`, `combination`, `house`), `variantRank`, and a catalogue number `no`, given once in the books' order and never changed (`scripts/crests/numbers.ts` is the ledger; a new crest takes the next number). The 116 crests are in 50 families in 6 chapters, set out in `scripts/crests/families.ts`: a crest's family comes from its motif, its kind from its parts (a frame variant is the same crest with a frame, a combination has a motif more, an arrangement is set out differently), and the few the parts cannot say are named there. New in `/manifest`: `CHAPTERS`, `MOTIF_FAMILIES`, `motifFamily(id)`, `variantsOf(id)` and the types `Chapter`, `MotifFamily` and `VariantKind`. Tests hold every base to its family, every frame variant to its plain twin (the same motifs and as many shapes outside the frame), the numbers to a snapshot, and the families to the coverage list's names.
- **Search finds a family first.** A `text` that is the name of a motif family (`fuji`, `藤`, `wisteria`, `ふじ`) puts that family's crests first, the plain form leading; `findCrests({ motifFamily: "fuji" })` finds the family alone.
- **The demo's catalogue in the books' order, with Group by motif.** Each family stands under a light header (its name in both languages, its reading, how many crests it has) under its chapter, every crest on its own tile with its number, nothing folded. The option Group by motif (図柄でまとめる), off to begin with and kept in the address (`grouped=1`), counts a crest's frame variants on the plain crest's tile as `+N in frames` (枠付き＋N); a crest that differs in more than its frame (another count, another arrangement, another motif added) always keeps its own tile, and a frame variant whose plain crest is not in the list is shown. A crest's card has a Variants row (変わり紋) of the family's crests in order, the current one marked, and a tap shows another without closing the card, and its number and family.
- **The Coverage page's order.** Its families are in the books' order by default (by chapter, then by reading), and a crest of ours stands in its family where the catalogue has it; most missing first is an option (`order=missing`).

### Changed

- **`MANIFEST` and `CREST_IDS` are in the books' order.** They were in the order of the crest's file and name, which put 丸に下がり藤 and 丸に橘 before 下がり藤 and 橘. A search that is not ranked by a count returns that order, so `findCrests({ text: "fuji" })` leads with the wisteria.
- **The manifest's budget is 1,350 bytes a crest** (it was 1,200): the new fields are about 125 bytes in each record, and the table of the families and chapters about 45 bytes a crest. The reason is in `docs/sizes.md`.

## [0.10.0] - 2026-11-25

### Added

- **Arrows.** 違い矢 (`chigai-ya`), 並び矢 (`narabi-ya`), 丸に違い矢 (`maru-ni-chigai-ya`), 丸に並び矢 (`maru-ni-narabi-ya`) and 矢筈 (`yahazu`), all ruled lines but for the two arrowheads. The crossed arrows with no ring are the 1892 crest book's (frame 29): whole arrows, one with a forked head and one with a leaf head. The pair side by side and the ringed crossed pair are measured from Wikimedia Commons pictures and checked against the same page; the ringed pair side by side is measured from the book. The nock is the ringed crest's nock with its ring left out, as no picture of it alone was found. Two new motifs, 矢 (`arrow`) and 矢筈 (`arrow-nock`).
- **Arrow nock in a circle.** 丸に矢筈 (`maru-ni-yahazu`): the nock set on the centre of the package's standard ring, measured from a Wikimedia Commons picture of the ringed crest.
- **Five-rib fans.** 五本骨扇 (`gohonbone-ogi`) and 丸に五本骨扇 (`maru-ni-gohonbone-ogi`): the open folding fan of five ribs, 30 degrees apart, with the guard on top and its white beside it, the other four ribs passing under it and ending in round-ended butts. Measured from Wikimedia Commons pictures of both crests. The crest book of 1892 (frame 35) has the same fan with a sun disc.
- **Round fans.** 団扇 (`uchiwa`) and 丸に団扇 (`maru-ni-uchiwa`): the round fan of the 1892 crest book (frame 26, 丸にうちは), a circle of paper with a plain handle, twenty-one white ribs to a narrow black rim and a white arc binding the shorter ribs below. The book draws it in outline, and its lines are the white lines here. A new motif, 団扇 (`round-fan`).
- **A widths key beside the drawing, opt-in.** With `widthsKey: true` in `animatedSvg` and `stepSvg`, or `widths-key="on"` on `<kamon-crest>` (`below` puts it under the crest), a key in the margin shows the compass opened to each width the crest uses, in the order the numbers are given: a line as long as that radius at the crest's own scale, with the centre dot and the number at its left end, and the width the compass is set to in bold while its circles are struck. The crest never moves or shrinks: the view box (and so the element's box) is wider, or taller with `below`. It is off unless asked for, so an embedder's box does not change on upgrade; the demo's Widths key button is on to begin with and kept for the session. A crest of many widths has its rows in columns, and a crest of no circle has none. The finished crest, its data and its counts are not changed.
- **The pen draws the ink, opt-in.** With `inkDraw: true`, `ink-draw="on"` or the demo's Draw the ink button (on to begin with there), the trace and the thickening no longer fade: each takes two and a half to four seconds, the pen going along each outline in turn, clockwise, the heavy line drawn over the thin one, with the compass arm following the pen on arcs. Left out, the ink fades in quickly as before. With it on the animation is longer (a crest's inking is held to about 20 seconds in all); the finished crest and a still step are the same.
- **Every place in full, opt-in.** `fullBuild: true`, `full-build="on"` and an Every place in full button (off to begin with, so the short route stays the default) build each place a unit is turned or mirrored to as the first was: its circles struck one by one, its lines ruled, then traced, thickened and filled, one place after another, clockwise, each in its own position. `fullBuilt(construction)` is the longer list of steps, each marked `place`, so that the scrubber, the step count and the captions ("Place 3 of 5, clockwise: ...", in English and Japanese) follow. The finished crest is the same.

### Changed

- **The budgets for `/animate` and the element are raised** (25 KB to 36 KB, 12 KB to 14 KB) for these three switches; the reason is in `docs/sizes.md`.

## [0.9.0] - 2026-11-25

### Fixed

- **A quick double tap on a phone no longer zooms the demo.** On an iPhone, tapping a button twice quickly zoomed the page in. The page now asks the browser to treat taps as presses only (pinch to zoom still works).

## [0.8.0] - 2026-11-25

### Added

- **Twelve plain crests, the third round of geometric tier-1 crests.** The rings alone: 糸輪 (`itowa`), 細輪 (`hosowa`) and 中輪 (`chuwa`), each the layout circle and a circle struck inside it at the package's thread, thin and medium weights (2.4, 6.4 and 16.8 of the 192; the 1892 crest book's 細丸 reads 0.030 of the diameter, the thin ring's 0.033), and the black disc 石持ち (`kokumochi`). The crosses 十文字 (`jumonji`) and 丸に十文字 (`maru-ni-jumonji`, the Shimazu cross, its arms 0.204 of the ring's inner width across and 0.876 of it long, with a white gap to the ring), measured from three Wikimedia Commons pictures. The bars 二つ引両 (`futatsu-hikiryo`, recorded for the Ashikaga) and 三つ引両 (`mitsu-hikiryo`), each bar the space between level lines ruled full length, measured from two Commons pictures. The cut-corner square 隅切り角 (`sumikiri-kaku`), an octagon frame measured from the 1892 crest book (frame 45, 角切): its corners on the outer circle a third of the radius from the axes, its band 0.145 of the width. The manji 卍 as the ringed crest draws it, a square of nine cells with four narrow slits, ruled from twelve full-length lines: 左卍 (`hidari-manji`), its mirror 右卍 (`migi-manji`) and 丸に左万字 (`maru-ni-hidari-manji`, recorded for the Hachisuka), measured from a Commons picture and read against the book's 丸にまんじ (frame 30). Four new motifs, 輪 (`plain-ring`), 石持ち (`black-disc`), 隅切り角 (`cut-corner-square`) and 卍 (`manji`). Twelve more lines of the coverage list are ticked; 島津十文字, 足利二つ引両, 卍, 丸に卍 and 左万字 are found by name as aliases of the crests above. The crest count is now 106.
- **A record can carry a note.** `CrestRecord.note`, `{ en, ja }`, is optional: the card shows it under the construction, in the page's language, and `docs/provenance.md` and `docs/strings/ja/` list it. The three manji carry the same note: the manji (卍) is a Buddhist sign used as a Japanese family crest for centuries, unrelated to the Nazi swastika.
- **A coverage list.** `docs/coverage.md` and the demo's new Coverage page list 2,049 named crests from the crest name indexes, by chapter and family, each marked drawn or still to draw, with tiers for the base forms and famous crests (1), common variants (2) and rarer ones (3). 94 are drawn (4.6%). Names only: no pictures or text are copied. Run `pnpm coverage` to write it again.

### Changed

- **The paulownia's florets are a packed, jagged cone.** 五三桐, 五七桐 and 丸に五三桐 showed separate bell-shaped florets on a bare stalk. Each spike is now one cone with no stalk showing, measured from the 1892 crest book: a floret is a disc beside the stem with its outer edge bitten twice into three teeth, a white hook three wide runs over its top and down beside the stem to a circle struck on the stem, each floret lies over the one above it, and the top floret is a disc bitten into points. 五七桐's spikes are no taller than 五三桐's (76 of the layout's 100 above the centre in the middle, 52 at the sides): it has more and smaller florets in the same height. The leaves are as they were. The provenance and the notice now say the paulownia is measured from the book, not drawn from it. The florets are still being refined: the book's flat-bottomed fan shape of each floret, the tall bud at the top in the 1892 book, and the stamen lines are not drawn yet.

## [0.7.0] - 2026-11-25

### Added

- **Three more crests in a ring.** 丸に輪違い (`maru-ni-wachigai`), measured from the 1892 crest book (frame 15): inside the ring the two rings stand further apart than in the crest with no ring, their centres 0.36 either side of the middle and their outer edges 0.64 across the radius. 丸に籠目 (`maru-ni-kagome`) and 丸に隅立て四つ目 (`maru-ni-sumitate-yotsume`, recorded for the Wada house), each measured from a Wikimedia Commons picture of the crest; the ringed basket eye's bands are the picture's, 0.144 of the star's radius wide, each edge a line ruled full length. Each is the ring's two circles, then the motif's own construction struck in place inside it. The crest count is now 94.

### Changed

- **The `/names` budget is counted by the crest.** The entry is the table of every crest's id and its two names, about 64 bytes a crest: it stood at 5,814 bytes of a flat 6 KB at 91 crests, and three more crests would have broken the test. The limit is now 0.5 KB for the entry's own code and 72 bytes for each crest, which still catches a table that gains a third string per crest.

## [0.6.0] - 2026-11-25

### Added

- **The wild goose.** 雁金 (`karigane`) and 向かい嘴合い雁金 (`mukai-hashiai-karigane`), measured from the crests as 波戸場承龍 drew them for NHK's デザインあ. The flying goose is the black between four circles: two struck from below for the wings' upper edges, two for the hollows under them, which meet in the point of the tail; its head is a circle with a dot, a ring and the cheek's arc about one centre, a ruled beak and a ruled collar, every centre a grid point and every compass width a whole number. The facing pair is the goose stood on end with its head turned to the front, struck at the left and built in place at the right as its mirror image, the two beaks joined on the centre. A new motif, 雁金 (`goose`), and a new arrangement, 向かい (`facing`).

- **The plover.** 千鳥 (`chidori`), set out as the drawing manuals do, with compass circles placed against one another: the head, the wing and the belly are three circles and the breast one long arc; the saddle of the back, the bite under the wing tip, the notch of the tail and the throat are circles struck from outside; the beak is ruled to touch the head; the wing's line and the four claws are crescents left between two circles. Measured from a picture of the crest. A new motif, 千鳥 (`plover`). The crest count is now 91.

### Changed

- **The `/load` budget is counted by the crest.** The entry is the table of every crest's two loaders, so it grows with the catalogue: it had reached its flat 14 KB at 88 crests, and adding a crest broke the test. The limit is now 3.5 KB for the entry's own code and 140 bytes for each crest (the code is 3.1 KB today and a crest's two lines about 125 bytes), which still catches a table that grows by the crest. The main entry, the element, its controls and `/animate` keep their budgets.
- **The swallowtail is a compass-and-ruler construction.** 揚羽蝶 (`agehacho`) and 丸に揚羽蝶 were Bézier wings with stroked feelers and legs. They are now struck and ruled, measured from the crest as it is drawn today and read against the 1892 crest book (frame 34): the near forewing stands behind a ruled front edge, a band of four round lobes with three eyes (a ring and two white arcs under each) over three scallops of paired white lines, its veins white lines ruled from the centre of the head; the far forewing shows at the left with two eyes; the hindwing's veins are arcs of one compass width with their centres stepped along a line, with two lobes at its rim and two forked tails; one feeler curls above the far wing and the other hooks at its foot. The ringed crest is the same butterfly inside the measured ring, on the ring's centre. Their records no longer say `redrawing: true`; seven crests are still being redrawn. The finished drawings change. The forewings are measured against the crest as it is drawn today; the hindwing's rim, the tails and the legs are still being refined (the rim is rounder and the tails smaller than the usual drawing's, and the legs are plain arcs).

## [0.5.0] - 2026-11-25

### Fixed

- **The one-comma tomoe's white crescent is long and thin.** 左一つ巴 (`hidari-hitotsu-tomoe`) took its swirl for a circle of 0.50 of the radius that touches the rim, so its crescent was short and fat. The two edges of the crescent were read, row by row, from a public picture and a circle taken through each: the swirl is 0.554 of the radius with its centre 0.482 out along a spoke 13 degrees from the downward one, the head 0.50 with its centre 0.51 down. The crescent now runs up past the upright line through the middle, as the picture's does. 右一つ巴 is its mirror.

### Added

- **Plain crests, drawn from measured numbers.** 釘抜 (`kuginuki`) and 丸に釘抜, 平四つ目 (`hira-yotsume`), 角九曜 (`kaku-kuyo`), 三階菱 (`sangai-bishi`), 重ね三階菱 (`kasane-sangai-bishi`), 一つ菱 and 丸に一つ菱, 丸に七曜, 一文字 (`ichimonji`), 丸に竪二つ引両 and 丸に竪三つ引両, and the right-turning 右一つ巴, 右二つ巴 and 丸に右三つ巴, each built in place as the mirror of its left-turning crest. The bars, squares and lozenges are the space between full-length ruled lines, the discs are struck on their crossings. A new motif, 釘抜 (`nail-puller`).

## [0.4.0] - 2026-11-25

The first release with new crests since 0.2.0 (0.3.0 was prepared but never published; its crests are here).

### Added

- **Ten geometric crests.** 三つ星 (`mitsu-boshi`), 丸に三つ星, 七曜 (`shichiyo`), 丸に九曜, 丸に一つ引両, 丸に三つ引両, 丸に割菱, 松皮菱 (`matsukawa-bishi`), 井筒 (`izutsu`) and 丸に井筒. Each is a compass-and-ruler construction: the discs on circles the compass is stepped round, the bars, lozenges and curbs the space between long ruled lines. A new arrangement, 重ね (`stacked`), names the pine-bark lozenge's three lozenges set on one another. The crest count goes from 61 to 71.
- **Two tomoe.** 左二つ巴 (`hidari-futatsu-tomoe`) and 左一つ巴 (`hidari-hitotsu-tomoe`), laid out like the three-comma tomoe on circles that touch the outer circle from inside; their proportions were measured from public pictures of the crests (distances along the axis and across the horns) and set out with the compass. The crest count is now 73.

### Changed

- **The paulownia is a compass construction.** 五三桐, 五七桐 and 丸に五三桐 were outlines traced from the 1892 crest book. They are now struck with compass and ruler: each leaf is a rounded heart, its two upper edges one circle and its mirror, with five round scallops of one width round a body circle; its veins leave the midrib on both sides and bow toward the tip, each the white between two circles two apart, and stop short of the edge on a circle of their own; the midrib is the white between two ruled lines. The side leaves are the same plan at four fifths, turned out on a 5-12-13 triangle and cut by circles offset from the middle leaf where they pass under it. A floret is a pointed bell of three petals fanned from its base, each petal the pointed lens of two circles of one width; the florets stand in pairs leaning out from a stalk that is the black between two upright lines, one on its top, none touching another. The left half is struck first and the right half in place as its mirror. Their records no longer say `redrawing: true`, so they have steps, counts and a place in the ranking; nine crests are still being redrawn. The finished drawings change. The leaves are measured against the crest books; the florets are still being refined (they stand apart on the spike, where the books pack them into a cone).

### Fixed

- **The demo's SVG download opens in drawing programs.** The file said its colour was `currentColor` (the web page's text colour), which Illustrator and other drawing programs do not read, so a crest could open unfilled. It now writes the colour on screen into the file, and gives it a printed size of 100 mm.

## [0.2.0] - 2026-11-24

### Changed

- **A complexity meter replaces the old score.** `stats.score` was circles, lines and arcs added together. It is now `3 × arcs + 2 × circles + lines + 5 × (compass widths − 1)`, from the corrected counts: an arc is the most careful work, and resetting the compass is the slowest move. `stats.meter` puts it on a fixed scale of 0 to 100 (`round(25 × log10(score))`: 10 is 25, 100 is 50, 1000 is 75), and `stats.grade` is 1 to 5, in bands of the score at round numbers, so a crest's grade never moves as crests are added: Simple under 25, Easy 25 to 99, Moderate 100 to 299, Hard 300 to 999, Master 1000 and over (入門, 初級, 中級, 上級, 達人; the Japanese names are still to be checked by a native reader). `rankCrests()` ranks by the new score, `findCrests({ grade: 4 })` and `findCrests({ meter: { min: 70 } })` search by them, `topCrests(n)` gives the most complex, and `GRADES` names the grades and gives their score bands. `sort: "strokes"` is still circles, lines and arcs together. The demo's Complexity tab shows a meter bar and the grade on each tile, and the card says "Complexity 58 · Moderate"; the crests being redrawn show neither. The reasons are in `docs/guides/complexity.md`, in English and Japanese.

### Fixed

- **A crest's counts are what the animation does.** `stats.circles` and `stats.lines` counted only the first unit's guides: 丸に桔梗 said 10 circles while its animation strikes the petal's circles again at each of the other four places. Every count is now over every place a turn or a mirror builds, like a character's stroke count, and a guide that lands on one already struck counts once (丸に桔梗: 26 circles, 30 lines). `stats.arcs` now joins arcs by the struck circle they are taken from, not by a centre worked out from rounded ends, so a long arc written in pieces is one arc (三つ銀杏: 76, was 110). `stats.score`, the Complexity order and `findCrests` by count follow; the compass widths are still the distinct widths. A test counts each again from the animation's own paths.

## [0.1.0] - 2026-11-24

The first release: the 61 crests, their parts, search, construction counts and the Complexity ranking, the drawing animation with its player, the compass arm, and one part shown alone.

### Added

- **61 crests**, each its own module (`/crests/<id>`) and each drawn from its compass-and-ruler construction: clan crests (Tokugawa, Takeda, Sanada, Oda, Shimazu, Hojo, Mori, Ashikaga), the paulownia and the chrysanthemum, and the plants, animals, objects and plain shapes the crests are made of.
- **Parts.** A vocabulary of frames, motifs, arrangements and turns, in English and Japanese with readings (`/parts`), and every crest described by it (`/manifest`).
- **Search** by parts, names, readings, houses and present-day users (`/search`).
- **Construction animation** for every crest: the layout guides, each shape traced and filled, the guides rubbed out; pure SVG and CSS; the finished crest at once for a reader who asks for less motion (`/animate`, `/steps/<id>`, `animatedCrest`).
- **`<kamon-crest>`**, the custom element, with `animate`, `speed`, `loop`, `color`, `size`, replay on a click, and events (`/element`, `/element/define`).
- **Present-day users** with their sources, for three crests (`usedBy`).
- The demo, the API reference, the guides in English and Japanese, and the README's pictures.
- **The compass stepped round a circle.** A hexagon or a triangle is no longer set out with a polygon for a guide. Its circle is struck, then a new `mark` step keeps the compass at that width and steps it round the circle from the top, clockwise, marking six points (`Guide.marks`), and the lines through neighbouring corners are ruled full length; the hexagon is where they cross, and a thin inner hexagon has its own parallel lines. `stepCaption` says "Underdrawing: keep the compass at width 1 and step it round the circle from the top, clockwise, to mark the six corners". The tortoise shell (both), the basket eye, the three scales (both) and the hemp leaf are set out this way, the Takeda lozenge's short corners stand on a struck circle, and no guide is a polygon's outline any more: every guide line is one line.
- **The compass arm.** While a circle is struck, and while an arc is inked, a thin line runs from that circle's centre to the pen and follows it round, and the centre's dot is bold for as long; the arm is gone when the curve ends. It shows that each arc came from a compass standing on that centre: an arm with no bold dot under it is an arc whose centre the underdrawing never marked. `stepSvg` shows the arm where the step's last curve ended (after a circle is struck, or a trace with an arc in it). It has its own switch, on by default and apart from the others: `compassArm: false` on `animatedSvg` and `stepSvg`, `compass-arm="off"` on `<kamon-crest>` or anything the drawing is in, and Compass arm (コンパスの腕) on the demo's card. "Nothing moves" is about the crest's pieces: the arm is the tool, and is the one thing that turns.
- **The demo's card draws at three sizes and in the whole window.** S, M and L under the drawing (300, 480 and 640 pixels; on a phone L is the screen's width), kept for the session, and a Full screen button that fills the window with the drawing, its player and its caption until Esc. The drawing is the same SVG at every size.
- **The craftsman's six phases.** The construction plays as a crest painter works: the underdrawing by compass width (each run of circles after a `centres` step that marks their centres with a dot and the width's number), `trace` only what is needed, `thicken` the outline, rule the straight lines, fill, and the finish. `stepCaption` names the phase and the width, in English and Japanese ("Underdrawing: set the compass to width 2, put its point on 2, strike the circle"; "strike the gap circles" where one piece passes under another). Each circle of a construction says its centre (`at`) and its width's number (`width`), the widths numbered from the smallest. The steps of a crest are more than they were, so `stats.steps` is higher.
- **Centres, Widths and Fill switches.** `animatedSvg` and `stepSvg` take `centres`, `widths` and `fill` (`false` leaves each out), and the same three are attributes (`off`) on `<kamon-crest>`. With the fill off the crest is line art, each shape's own outline; `staticSvg(construction, { fill: false })` is the finished crest that way. The demo's card has the three switches beside Guides, kept for the session, and its downloads follow the Fill switch. `/animate` may now be up to 20 KB.
- **One part alone.** `<kamon-crest>` has `isolate(part, show?)` and `clear()`, and `/animate` has `isolated(construction, part, show?)`: one part's steps, with the rest of the crest faint in `stepSvg` and `animatedSvg`. Every shape and guide of a construction says its `part` and its `unit` (0 for the unit that is drawn, 1 and up for each place it is turned to).
- **Complexity.** A crest's score is its circles, ruled lines and arcs together (`stats.score`), with the steps to break a tie. `rankCrests({ by, order })` ranks crests by it or by any count, and the demo has a Complexity tab (複雑さ): every crest from the simplest to the most complex with its counts under it, ranked by any count, narrowed by the parts chips, each opening its card and its drawing.
- **Counts for every crest.** Each record has `stats`, counted from the crest's construction and never typed: the circles struck, the lines ruled, the arcs inked, the steps, the distinct compass widths, the fills and the symmetry (how many turns, and whether it has a mirror line). The demo's card says them in English and Japanese (円 12・直線 6・手順 23・コンパス幅 3種). `findCrests()` takes any count exactly or as a range (`{ circles: 5 }`, `{ circles: { min: 10 } }`) and sorts by one, or by `strokes` (circles, lines and arcs together), as kanji are ordered by 画数. See [parts and search](docs/guides/parts-and-search.md).
- **Pause, step and scrub the drawing.** `<kamon-crest controls>` shows play and pause, step back and forward, a scrubber across the steps and the step's caption, in English or Japanese. The element has `pause()`, `play()` (which goes on from where it was held), `step(n)`, `at` and `paused`, and the events `kamon-play`, `kamon-pause` and `kamon-step`. Space holds or goes on, the arrow keys step. `stepSvg(construction, n)` in `/animate` is the still drawing at a step.

### Changed

- **The rulebook says when a turned place is struck.** `docs/construction-rules.md` said that everything is struck before anything is traced. That holds for the first unit and the layout. A place a turn builds has its circles struck and its lines ruled before its own ink, each place finished, clockwise, before the next; rule 7 and the tests it names now say so, in English and Japanese.
- **Every guide is struck before anything is traced, and every line is ruled full length.** The ruled lines are now part of the underdrawing: the circles by compass width, then the lines (each parallel set together, from the top down), then the trace, the thickening, the fill and the finish. Before, a crest's lines were ruled after its outline had been traced and thickened. Each line runs from edge to edge of the layout circle, which is struck for it even in a crest with no ring, so a bar, a square or a lattice is the space between long lines that cross; a shape of straight edges only is no longer built by a turn, and its lines are all ruled in the underdrawing. `stepCaption` says "Underdrawing: rule the parallel lines, edge to edge, from the top down" or "rule the lines through the centre, edge to edge, clockwise". A crest with ruled lines has more guides and steps than it had (`stats.guides`, `stats.steps`), and a guide line's `d` is a whole chord. New tests hold every inked arc and edge to a circle or a line struck in an earlier step, each edge between two crossings, and every line to the outer circle at both ends. The finished crests are unchanged.
- **一文字に三つ星 is redrawn: its 一 is a brushed stroke, not a box.** The bar was a plain rectangle. It is now the character as the brush writes it, measured from pictures of the Mōri crest and set out again with the compass and the ruler: a ruled top, a wide arc underneath, the left end a circle as large as a disc and cut slantwise above, the right end a smaller circle with a slanting line under it, and the top rising to a point at each end. The three discs stand a little apart, as on the crest, and no longer touch. This is the one finished drawing that changes.
- **`/animate` may now be up to 25 KB** (it was 23): the ruled lines and the stepped marks have their own captions. It is loaded only when a crest is animated.
- **A shape's outline is traced at an even pace**, so that the compass arm stays on the pen; it eased in and out before.
- **`/animate` may now be up to 23 KB** (it was 20): the arm reads each shape's arcs from its path as it draws. It is loaded only when a crest is animated.
- **A crest still being redrawn shows no steps.** The twelve crests still traced from the crest book (`redrawing: true`) had steps that struck a few circles and then inked a traced outline no circle gave. Their constructions now say `redrawing: true` and hold no guides and no steps, so `animatedSvg`, `stepSvg` and `<kamon-crest animate>` give the finished crest. The demo's card shows it finished with the note "Being redrawn as a compass construction" in place of the player, and says "being redrawn" in place of the counts.
- **Crests being redrawn come last in the ranking.** The twelve crests still traced from the crest book say `redrawing: true` in their records. Their arc counts are far more than there is to draw, so `rankCrests()` ranks them among themselves and puts them last (`{ redrawing: true }` ranks them among the rest), and the demo's Complexity tab greys them and marks them "Being redrawn" (描き直し中).
- **The turn strikes every unit's circles, clockwise.** After the unit is drawn, the `turn` step goes round its other places clockwise, one at a time: the unit's circles and lines are struck there, then the unit is inked there (it no longer fans out from the unit); `stepSvg` shows them from that step on. Before, only the first unit's guides were ever shown. Every guide circle is now written, and struck, clockwise from its top; a part's circles come by compass width, the smallest first, and its ruled lines after them, from the centre outwards. The plum's middle blocks are bound by three struck circles. A new test counts ruled lines that stand on nothing struck before them, and lists the forty crests that still have some. The finished crests are unchanged. `/animate` may now be up to 16 KB (it is loaded only when a crest is animated).
- **Nothing moves.** A mirror or a turn is built in its place, never shown as a flip or a slide; a test fails on any animated transform.
- **The leaf and flower crests redrawn from a period crest book.** The paulownia (五三桐, 五七桐, 丸に五三桐), the hanging wisteria (下がり藤, 丸に下がり藤), the tachibana (橘, 丸に橘), bamboo grass and gentian (笹竜胆, now the Minamoto form of three gentians over five leaves, without a ring) and the maple (紅葉) are vectorised from 伊呂波分新撰紋帳 (1892, National Diet Library, public domain), cleaned and mirrored exactly; each crest cites the book, the frame and the place (`docs/provenance.md`, `NOTICE.md`).
- **The chrysanthemum** (十六八重表菊, 丸に菊) is struck from the sixteen-division: sixteen petals packed edge to edge with thin white lines between, each ending in a round tip, round a small disc, with the tips of sixteen behind at the rim.
- **The tomoe** (左三つ巴, 右三つ巴, 丸に左三つ巴) is struck from its compass circles: on each of three spokes a head (0.45 of the radius) and a swirl (0.66) that both touch the outer circle at the spoke's end, so the white is three horns, each tail thins to a point on the rim, and the outer edge is a whole circle.
- **The Tokugawa hollyhock** (三つ葉葵, 丸に三つ葉葵) is a compass-and-ruler construction: every edge an arc of a circle or a ruled line, the circles on grid points or placed by touching the ones before. In the ring each leaf's spindle widens into a wedge that joins the ring; without it the spindle ends in a point at the notch.
- **The crossed hawk feathers** (違い鷹の羽, 丸に違い鷹の羽) are redrawn: two ruled feathers with round ends crossed at right angles, a shaft, two bars of three chevrons, and down at the quill.
- **The rabbit** is redrawn as the front-facing rabbit (真向き兎), without a ring: a body of two circles, a pointed back, two lens ears and a round face.
- **The ginkgo** is now the three ginkgo leaves (三つ銀杏, 丸に三つ銀杏; `mitsu-icho`, `maru-ni-mitsu-icho`), after the 1892 crest book; the single leaf (`icho`, `maru-ni-icho`), which matched no recorded crest, is gone.
- **The maple's stalk** is ruled, flaring to a flat cut end as the book draws it.
- **Arcs and ruled lines only.** A curve is an arc of a compass circle struck first, a straight edge is a ruled line, and a white line is the gap left between black fills: no Bézier curve and no stroke in a finished crest. A test holds every crest to it, and names the twelve still to be rebuilt (the paulownias, the wisterias, the tachibana, the bamboo grass and gentian, the butterfly and the ship). Rings are now the black between two circles.
- **Redrawn to this rule and to real references**: the well frame (now stood on its corner, as 井桁 is), the snake's eye, the Takeda lozenges (solid, without eyes), the cross in a circle, the two bars, the wood sorrel (with its stamens), the bellflower, the plum bowl, the mountain cherry (with stamens), the three oak leaves, the water plantain (now the standing form, 立ち沢瀉), the maple, the hemp leaf, the Genji wheel, the two fans, the tortoise shell (one corner up, with its inner line), the crescent, the Oda quince, the seven treasures, the four eyes, the nine luminaries, the basket eye and the linked rings.
- **The Mōri crest** is now 一文字に三つ星: the bar over the three stars, without a ring (it was drawn the other way up, in a ring).
- **Whole circles, then one unit, then the turn.** A guide is a whole compass circle or a ruled line; the `arc` guide type is gone. Every arc of a finished crest lies on a circle the animation strikes in full first, and every straight edge on a line it rules. A repeated unit is laid out and drawn once, and a new `turn` step shows it turned or flipped to its other places (`Shape.turn`, `Shape.flip`). The finished crests are unchanged. A test holds every rebuilt crest to it.
- **The construction is the data.** These crests' guides are the compass circles and ruled lines they are inked from, and the animation strikes them before it draws (`scripts/construct/compass.ts`).
- **Rings** are heavier and their motifs fill them: a medium ring is 16.8 of the 192 (0.087 of the diameter, the median of fifteen real ringed crests), with 3.5 of white inside it.
- **Search** finds a crest by its name as English writes it: "Marunigosan-kiri", "gosan-kiri", "Maru ni Gosan no Kiri" and "Kikkou" all find their crests; and by more common names ("Tokugawa crest", "Imperial Seal of Japan", "Takeda-bishi", "Rokumonsen", "Sanada crest").

- **The demo's card has the player beside its other buttons**: play and pause, a step back and forward and a scrubber next to Draw it, Loop, Guides and the speeds, on by default, with the step's caption while the drawing is held. The same card opens from the Complexity tab.
- **The element is smaller again.** Its controls, and the still drawing of one step, are a file of their own (`dist/element-controls.js`, under 6 KB) that the element loads when `controls` is set or when `step()`, `isolate()`, `clear()`, a control or a key first needs it. The element itself is back under 12 KB.

### Fixed

- **丸に二つ引両: the bars end at the ring.** Each bar ran a little past the ring's outer edge and showed as a small black stub on either side. A bar is now the space between its two ruled lines inside the ring's outer circle: its ends are arcs of that circle, and its lines run from edge to edge of it, like every other crest's. Only this crest's drawing changes.
- **The demo shows words, not their keys.** The header's Help button read "help" and the footer's groups read "family_board", "family_cards" and so on: the page's script wrote its own words over the family's header and footer, which have words of their own. It now leaves those two alone. A word the page lacks in Japanese is said in English, never as its key, and a browser test reads every text, label and tip on the page in both languages and fails on a key.
- **The demo never runs the last build's scripts under a new page.** GitHub Pages lets a browser keep each file for ten minutes, so just after a release a new page could load the old script and words: a button read "compass_arm" and the arm was missing. `pnpm site` now stamps every local script and stylesheet address with the build (the commit on Pages, the version otherwise), in the pages and in every module's own imports, and a browser test fails on any address without its stamp.
- **The demo's PNG size no longer touches its Download button.** The card's row of downloads has a gap and wraps on a narrow card, and a browser test holds every control on the card clear of the others at 1280 and at 390 wide.
- **The parts chips show their part alone.** On a crest of one motif and no frame, the demo's Motif, Count and Arrangement chips all named the same shapes, so pressing one changed nothing, and the dimming went to the wrong shapes on a stepped drawing. Each chip now shows its own part: its shapes at full strength, the rest faint, and its own guides. Count shows one of the motif and then the turn; Arrangement shows the lines it is turned about and mirrored in; Frame says "No frame" when there is none. A second press or Esc shows the whole crest. "Draw this part" plays only that part's steps, and "More crests with this part" opens the catalogue narrowed to it.

[Unreleased]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.37.0...HEAD
[1.37.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.36.0...v1.37.0
[1.36.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.35.0...v1.36.0
[1.35.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.34.0...v1.35.0
[1.34.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.33.0...v1.34.0
[1.33.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.32.0...v1.33.0
[1.32.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.31.1...v1.32.0
[1.31.1]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.31.0...v1.31.1
[1.31.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.30.0...v1.31.0
[1.30.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.29.0...v1.30.0
[1.29.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.28.0...v1.29.0
[1.28.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.27.0...v1.28.0
[1.21.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.20.0...v1.21.0
[1.20.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.19.0...v1.20.0
[1.19.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.18.0...v1.19.0
[1.18.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.17.0...v1.18.0
[1.17.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.16.0...v1.17.0
[1.16.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.15.0...v1.16.0
[1.15.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.14.0...v1.15.0
[1.14.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.13.0...v1.14.0
[1.13.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.12.0...v1.13.0
[1.12.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.11.0...v1.12.0
[1.11.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.10.0...v1.11.0
[1.10.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.9.0...v1.10.0
[1.9.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.8.0...v1.9.0
[1.8.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.7.0...v1.8.0
[1.7.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.6.0...v1.7.0
[1.6.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.37.0...v1.0.0
[0.37.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.36.0...v0.37.0
[0.36.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.35.0...v0.36.0
[0.35.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.34.0...v0.35.0
[0.34.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.33.1...v0.34.0
[0.33.1]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.33.0...v0.33.1
[0.33.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.32.0...v0.33.0
[0.32.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.31.0...v0.32.0
[0.31.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.30.0...v0.31.0
[0.30.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.29.0...v0.30.0
[0.29.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.28.0...v0.29.0
[0.28.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.27.0...v0.28.0
[0.27.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.26.0...v0.27.0
[0.26.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.25.0...v0.26.0
[0.25.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.24.0...v0.25.0
[0.24.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.23.0...v0.24.0
[0.23.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.22.0...v0.23.0
[0.22.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.21.0...v0.22.0
[0.21.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.20.0...v0.21.0
[0.20.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.19.0...v0.20.0
[0.19.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.18.0...v0.19.0
[0.18.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.17.0...v0.18.0
[0.17.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.16.0...v0.17.0
[0.16.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.15.0...v0.16.0
[0.15.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.14.1...v0.15.0
[0.14.1]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.14.0...v0.14.1
[0.14.0]: https://github.com/johnmorrisdotca/kamon-crests/compare/v0.13.0...v0.14.0
[0.1.0]: https://github.com/johnmorrisdotca/kamon-crests/releases/tag/v0.1.0
