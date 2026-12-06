# Caption and part-name strings

The step captions, the part names and the control words in Chinese (Simplified and Traditional), German, French, Spanish and Korean, each beside its English, for review. The English column is the package's own English, which since 1.4.0 says "Guide lines" for the underdrawing ("Finished: erase the guide lines" at the end); the other languages keep their own word for the underdrawing. A crest's own name stays English or Japanese.

A caption is one sentence of `stepCaption`. `{n}`, `{total}`, `{width}` and `{name}` stand where a number or a part name is filled in. The part names are what `termName` returns, including `frame`, the word for a crest's frame.

## Chinese (Simplified) (`zh-Hans`)

| Kind | Key | English | Chinese (Simplified) |
| --- | --- | --- | --- |
| caption | `place` | Place {n} of {total}, clockwise:  | 第{n}处，共{total}处，顺时针： |
| caption | `under` | Guide lines:  | 底稿： |
| caption | `centreOne` | mark the centre for width {width} | 标出宽度{width}的圆心 |
| caption | `centreMany` | mark the centres for width {width} | 标出宽度{width}的各圆心 |
| caption | `mark` | keep the compass at width {width} and step it round the circle from the top, clockwise, to mark the six corners | 圆规保持宽度{width}不变，从最上端起顺时针沿圆周依次截取，标出六个角点 |
| caption | `ruleCentre` | rule the lines through the centre, edge to edge, clockwise | 用直尺画经过圆心的直线，从边到边，顺时针 |
| caption | `ruleParallel` | rule the parallel lines, edge to edge, from the top down | 用直尺画平行直线，从一端到另一端，从上到下 |
| caption | `circle` | strike a circle with the compass | 用圆规画圆 |
| caption | `gap` | strike the gap circles, where one piece passes under another (compass at width {width}, its point on {width}) | 画重叠处的间隙圆，一件从另一件下面穿过（圆规宽度{width}，针尖放在标有{width}的点上） |
| caption | `strike` | set the compass to width {width}, put its point on {width}, strike the circle | 把圆规调到宽度{width}，针尖放在标有{width}的圆心上，画圆 |
| caption | `trace` | Trace only what is needed: the {name} | 只描需要的部分：{name} |
| caption | `thicken` | Thicken the outline | 把轮廓加粗 |
| caption | `fade` | Finished: erase the guide lines | 完成：擦去底稿 |
| caption | `mirror` | Build its mirror on the other side: the same circles and lines, then the ink | 在另一侧画出它的镜像：同样的圆和直线，然后上墨 |
| caption | `turn` | Build it at each other place, clockwise: the same circles and lines, then the ink | 按顺时针方向，在其余每个位置各画一次：同样的圆和直线，然后上墨 |
| caption | `fill` | Fill the {name} | 填色：{name} |
| control | `back` | Step back | 上一步 |
| control | `play` | Play | 播放 |
| control | `pause` | Pause | 暂停 |
| control | `forward` | Step forward | 下一步 |
| control | `step` | Step | 步骤 |
| part | `none` | No frame | 无框 |
| part | `ring-thread` | Thread ring | 丝线圆框 |
| part | `ring-thin` | Thin ring | 细圆框 |
| part | `ring-medium` | Medium ring | 中粗圆框 |
| part | `ring-thick` | Thick ring | 粗圆框 |
| part | `hexagon` | Hexagon | 六角框 |
| part | `iori` | Hut frame | 草庵框 |
| part | `mokko` | Lobed frame | 木瓜纹框 |
| part | `paulownia` | Paulownia | 泡桐 |
| part | `chrysanthemum` | Chrysanthemum | 菊花 |
| part | `peony` | Peony | 牡丹 |
| part | `quince-lobes` | Quince lobes | 木瓜纹裂片 |
| part | `plum` | Plum blossom | 梅花 |
| part | `cherry` | Cherry blossom | 樱花 |
| part | `wisteria` | Wisteria | 紫藤 |
| part | `wood-sorrel` | Wood sorrel | 酢浆草 |
| part | `hollyhock` | Hollyhock | 葵（双叶葵） |
| part | `gentian` | Gentian | 龙胆 |
| part | `bellflower` | Bellflower | 桔梗 |
| part | `sword-leaf` | Water plantain | 泽泻 |
| part | `oak` | Oak | 槲树 |
| part | `bamboo-grass` | Bamboo grass | 细竹 |
| part | `dianthus` | Pink (dianthus) | 瞿麦 |
| part | `china-pink` | China pink | 石竹 |
| part | `tea-fruit` | Tea fruit | 茶籽 |
| part | `spatterdock` | Spatterdock | 萍蓬草 |
| part | `tachibana` | Tachibana orange | 橘 |
| part | `rice` | Rice | 稻 |
| part | `millet` | Millet | 粟 |
| part | `makuwa-melon` | Makuwa melon | 真桑瓜 |
| part | `nanten` | Nandina | 南天竹 |
| part | `ginkgo` | Ginkgo leaf | 银杏叶 |
| part | `maple` | Maple leaf | 枫叶 |
| part | `hemp-foliage` | Hemp foliage | 麻叶 |
| part | `ivy` | Ivy leaf | 地锦叶 |
| part | `gardenia` | Gardenia | 栀子 |
| part | `bracken` | Bracken | 蕨 |
| part | `pear-section` | Pear cross-section | 梨的切面 |
| part | `pear-blossom` | Pear blossom | 梨花 |
| part | `bottle-gourd` | Bottle gourd | 葫芦 |
| part | `clematis` | Clematis | 铁线莲 |
| part | `ginger` | Myoga ginger | 蘘荷 |
| part | `walnut` | Walnut | 核桃 |
| part | `cedar` | Cedar | 柳杉 |
| part | `violet` | Violet | 堇菜 |
| part | `lotus` | Lotus | 莲 |
| part | `pine` | Pine | 松 |
| part | `karahana` | Arabesque flower | 唐花纹 |
| part | `holly` | Holly leaf | 柊树叶（异叶木犀） |
| part | `clove` | Clove | 丁香 |
| part | `chili-pepper` | Chili pepper | 辣椒 |
| part | `mistletoe` | Mistletoe | 槲寄生 |
| part | `kerria` | Kerria | 棣棠 |
| part | `rock-iris` | Rock iris | 燕子花 |
| part | `orchid` | Orchid | 兰 |
| part | `paper-mulberry` | Paper-mulberry leaf | 构树叶 |
| part | `tortoise-shell` | Tortoise shell | 龟甲纹 |
| part | `shell` | Shell | 贝壳 |
| part | `butterfly` | Swallowtail butterfly | 凤蝶 |
| part | `dragonfly` | Dragonfly | 蜻蜓 |
| part | `rabbit` | Rabbit | 兔 |
| part | `goose` | Wild goose | 雁 |
| part | `horn` | Horn | 兽角 |
| part | `turtle` | Turtle | 龟 |
| part | `sparrow` | Sparrow | 雀 |
| part | `plover` | Plover | 鸻（千鸟） |
| part | `crane` | Crane | 鹤 |
| part | `tomoe` | Tomoe | 巴纹 |
| part | `hawk-feather` | Hawk feather | 鹰羽 |
| part | `sword` | Sword | 剑 |
| part | `arrow` | Arrow | 箭 |
| part | `arrow-nock` | Arrow nock | 箭括 |
| part | `hood` | Hood | 头巾 |
| part | `fire-bell` | Fire bell | 火警钟 |
| part | `conical-hat` | Conical hat | 斗笠 |
| part | `umbrella` | Umbrella | 伞 |
| part | `round-fan` | Round fan | 团扇 |
| part | `kara-uchiwa` | Chinese round fan | 唐团扇 |
| part | `fan` | Folding fan | 折扇 |
| part | `wheel` | Cart wheel | 车轮 |
| part | `ship` | Ship | 船 |
| part | `coin` | Coin | 铜钱 |
| part | `sacred-jewel` | Sacred jewel | 宝珠 |
| part | `well-frame` | Well frame | 井栏（井字形） |
| part | `key` | Key | 钥匙 |
| part | `weight` | Scale weight | 砝码 |
| part | `anchor` | Anchor | 锚 |
| part | `sake-flask` | Sake flask | 酒瓶 |
| part | `skein-frame` | Skein-winding frame | 绕线架 |
| part | `spinning-top` | Spinning top | 陀螺 |
| part | `brazier-trivet` | Brazier trivet | 炉架 |
| part | `noshi` | Folded gift strip | 折纸礼条（熨斗） |
| part | `mallet` | Mallet | 木槌 |
| part | `pot-stand` | Pot stand | 锅垫 |
| part | `folded-letter` | Folded letter | 打结书信 |
| part | `cotton-bundle` | Knotted cotton bundle | 扎结棉束 |
| part | `bow` | Bow | 弓 |
| part | `bag` | Bag | 布袋 |
| part | `mamezo-doll` | Balancing doll | 平衡人偶 |
| part | `spool-toy` | String-spun spool | 空竹 |
| part | `paper-lantern` | Paper lantern | 灯笼 |
| part | `weaving-beam` | Weaving beam | 卷经轴 |
| part | `horse-bit` | Horse bit | 马衔 |
| part | `promoted-shogi-pawn` | Promoted shogi pawn | と金（升变的步兵） |
| part | `shogi-piece` | Shogi piece | 将棋棋子 |
| part | `fan-paper` | Fan paper | 扇面 |
| part | `ball-holder` | Ball holder | 夹球架 |
| part | `paddle` | Paddle | 桨 |
| part | `shuttlecock` | Shuttlecock | 毽子 |
| part | `thread-spool` | Thread spool | 线轴 |
| part | `sail` | Sail | 帆 |
| part | `measuring-box` | Measuring box | 方升 |
| part | `sickle` | Sickle | 镰刀 |
| part | `koto-plectrum` | Koto plectrum | 琴爪 |
| part | `shamisen-bridge` | Shamisen bridge | 三味线琴马 |
| part | `hand-drum` | Hand drum | 细腰鼓 |
| part | `koto-bridge` | Koto bridge | 琴柱 |
| part | `sandbar` | Sandbar tray | 沙洲形盘 |
| part | `gion-amulet` | Gion amulet | 祇园护身符 |
| part | `torii` | Torii gate | 鸟居 |
| part | `hermitage` | Hermitage | 草庵 |
| part | `framed-plaque` | Framed plaque | 匾额 |
| part | `dharma-wheel` | Dharma wheel | 轮宝 |
| part | `nail-puller` | Nail-puller | 起钉器 |
| part | `knot` | Knot | 绳结 |
| part | `axe` | Battle axe | 钺 |
| part | `helmet-horn` | Helmet horns | 锹形盔饰 |
| part | `mountain-path` | Mountain path | 山道 |
| part | `lightning` | Lightning | 雷纹 |
| part | `stream` | Flowing water | 流水 |
| part | `wave` | Wave | 波浪 |
| part | `cloud` | Cloud | 云 |
| part | `bar` | Bar | 一字 |
| part | `line` | Pulled lines | 横条 |
| part | `linked-rings` | Linked rings | 套环 |
| part | `seven-treasures` | Seven treasures | 七宝纹 |
| part | `snake-eye` | Snake's eye | 蛇目 |
| part | `plain-ring` | Plain ring | 圆环 |
| part | `black-disc` | Black disc | 黑圆 |
| part | `cut-corner-square` | Cut-corner square | 切角方形 |
| part | `paving-square` | Paving square | 铺石方砖 |
| part | `square-frame` | Square | 方形 |
| part | `knot-eye` | Knot-eye | 绞缬方目 |
| part | `curled-band` | Curled band | 卷环 |
| part | `manji` | Manji | 卍 |
| part | `cross` | Cross | 十字 |
| part | `ju-no-ji` | Character ten | “十”字形 |
| part | `go-no-ji` | Character five | “五”字形 |
| part | `sho-no-ji` | Character small | “小”字形 |
| part | `san-no-ji` | Character three | “三”字形 |
| part | `hon-no-ji` | Character origin | “本”字形 |
| part | `yama-no-ji` | Character mountain | “山”字形 |
| part | `star` | Star | 星 |
| part | `diamond` | Diamond | 菱形 |
| part | `scale` | Scale | 鳞 |
| part | `hexagram` | Hexagram | 六芒星（笼目） |
| part | `flower-lozenge` | Flower lozenge | 花菱 |
| part | `hemp-leaf` | Hemp leaf | 麻叶纹 |
| part | `four-eyes` | Four eyes | 四目 |
| part | `crescent` | Crescent moon | 新月 |
| part | `mountain` | Mountain peak | 山形 |
| part | `snow-ring` | Snow ring | 雪轮 |
| part | `sun-disc` | Sun disc | 日轮 |
| part | `single` | Single | 单独 |
| part | `radial` | Turned about the centre | 环绕中心 |
| part | `triangle` | In a triangle | 品字形 |
| part | `rows` | In rows | 成列 |
| part | `quartered` | Quartered | 四等分 |
| part | `crossed` | Crossed | 交叉 |
| part | `upright` | Upright | 直立 |
| part | `hanging` | Hanging | 下垂 |
| part | `ring` | In a ring | 环列 |
| part | `stacked` | Stacked | 叠放 |
| part | `facing` | Facing | 相对 |
| part | `left` | Left | 左 |
| part | `right` | Right | 右 |
| part | `frame` | frame | 外框 |

## Chinese (Traditional) (`zh-Hant`)

| Kind | Key | English | Chinese (Traditional) |
| --- | --- | --- | --- |
| caption | `place` | Place {n} of {total}, clockwise:  | 第{n}處，共{total}處，順時針： |
| caption | `under` | Guide lines:  | 底稿： |
| caption | `centreOne` | mark the centre for width {width} | 標出寬度{width}的圓心 |
| caption | `centreMany` | mark the centres for width {width} | 標出寬度{width}的各圓心 |
| caption | `mark` | keep the compass at width {width} and step it round the circle from the top, clockwise, to mark the six corners | 圓規保持寬度{width}不變，從最上端起順時針沿圓周依次截取，標出六個角點 |
| caption | `ruleCentre` | rule the lines through the centre, edge to edge, clockwise | 用直尺畫經過圓心的直線，從邊到邊，順時針 |
| caption | `ruleParallel` | rule the parallel lines, edge to edge, from the top down | 用直尺畫平行直線，從一端到另一端，從上到下 |
| caption | `circle` | strike a circle with the compass | 用圓規畫圓 |
| caption | `gap` | strike the gap circles, where one piece passes under another (compass at width {width}, its point on {width}) | 畫重疊處的間隙圓，一件從另一件下面穿過（圓規寬度{width}，針尖放在標有{width}的點上） |
| caption | `strike` | set the compass to width {width}, put its point on {width}, strike the circle | 把圓規調到寬度{width}，針尖放在標有{width}的圓心上，畫圓 |
| caption | `trace` | Trace only what is needed: the {name} | 只描需要的部分：{name} |
| caption | `thicken` | Thicken the outline | 把輪廓加粗 |
| caption | `fade` | Finished: erase the guide lines | 完成：擦去底稿 |
| caption | `mirror` | Build its mirror on the other side: the same circles and lines, then the ink | 在另一側畫出它的鏡像：同樣的圓和直線，然後上墨 |
| caption | `turn` | Build it at each other place, clockwise: the same circles and lines, then the ink | 依順時針方向，在其餘每個位置各畫一次：同樣的圓和直線，然後上墨 |
| caption | `fill` | Fill the {name} | 填色：{name} |
| control | `back` | Step back | 上一步 |
| control | `play` | Play | 播放 |
| control | `pause` | Pause | 暫停 |
| control | `forward` | Step forward | 下一步 |
| control | `step` | Step | 步驟 |
| part | `none` | No frame | 無框 |
| part | `ring-thread` | Thread ring | 絲線圓框 |
| part | `ring-thin` | Thin ring | 細圓框 |
| part | `ring-medium` | Medium ring | 中粗圓框 |
| part | `ring-thick` | Thick ring | 粗圓框 |
| part | `hexagon` | Hexagon | 六角框 |
| part | `iori` | Hut frame | 草庵框 |
| part | `mokko` | Lobed frame | 木瓜紋框 |
| part | `paulownia` | Paulownia | 泡桐 |
| part | `chrysanthemum` | Chrysanthemum | 菊花 |
| part | `peony` | Peony | 牡丹 |
| part | `quince-lobes` | Quince lobes | 木瓜紋裂片 |
| part | `plum` | Plum blossom | 梅花 |
| part | `cherry` | Cherry blossom | 櫻花 |
| part | `wisteria` | Wisteria | 紫藤 |
| part | `wood-sorrel` | Wood sorrel | 酢漿草 |
| part | `hollyhock` | Hollyhock | 葵（雙葉葵） |
| part | `gentian` | Gentian | 龍膽 |
| part | `bellflower` | Bellflower | 桔梗 |
| part | `sword-leaf` | Water plantain | 澤瀉 |
| part | `oak` | Oak | 槲樹 |
| part | `bamboo-grass` | Bamboo grass | 細竹 |
| part | `dianthus` | Pink (dianthus) | 瞿麥 |
| part | `china-pink` | China pink | 石竹 |
| part | `tea-fruit` | Tea fruit | 茶籽 |
| part | `spatterdock` | Spatterdock | 萍蓬草 |
| part | `tachibana` | Tachibana orange | 橘 |
| part | `rice` | Rice | 稻 |
| part | `millet` | Millet | 粟 |
| part | `makuwa-melon` | Makuwa melon | 真桑瓜 |
| part | `nanten` | Nandina | 南天竹 |
| part | `ginkgo` | Ginkgo leaf | 銀杏葉 |
| part | `maple` | Maple leaf | 楓葉 |
| part | `hemp-foliage` | Hemp foliage | 麻葉 |
| part | `ivy` | Ivy leaf | 地錦葉 |
| part | `gardenia` | Gardenia | 梔子 |
| part | `bracken` | Bracken | 蕨 |
| part | `pear-section` | Pear cross-section | 梨的切面 |
| part | `pear-blossom` | Pear blossom | 梨花 |
| part | `bottle-gourd` | Bottle gourd | 葫蘆 |
| part | `clematis` | Clematis | 鐵線蓮 |
| part | `ginger` | Myoga ginger | 蘘荷 |
| part | `walnut` | Walnut | 胡桃 |
| part | `cedar` | Cedar | 柳杉 |
| part | `violet` | Violet | 堇菜 |
| part | `lotus` | Lotus | 蓮 |
| part | `pine` | Pine | 松 |
| part | `karahana` | Arabesque flower | 唐花紋 |
| part | `holly` | Holly leaf | 柊樹葉（異葉木犀） |
| part | `clove` | Clove | 丁香 |
| part | `chili-pepper` | Chili pepper | 辣椒 |
| part | `mistletoe` | Mistletoe | 槲寄生 |
| part | `kerria` | Kerria | 棣棠 |
| part | `rock-iris` | Rock iris | 燕子花 |
| part | `orchid` | Orchid | 蘭 |
| part | `paper-mulberry` | Paper-mulberry leaf | 構樹葉 |
| part | `tortoise-shell` | Tortoise shell | 龜甲紋 |
| part | `shell` | Shell | 貝殼 |
| part | `butterfly` | Swallowtail butterfly | 鳳蝶 |
| part | `dragonfly` | Dragonfly | 蜻蜓 |
| part | `rabbit` | Rabbit | 兔 |
| part | `goose` | Wild goose | 雁 |
| part | `horn` | Horn | 獸角 |
| part | `turtle` | Turtle | 龜 |
| part | `sparrow` | Sparrow | 雀 |
| part | `plover` | Plover | 鴴（千鳥） |
| part | `crane` | Crane | 鶴 |
| part | `tomoe` | Tomoe | 巴紋 |
| part | `hawk-feather` | Hawk feather | 鷹羽 |
| part | `sword` | Sword | 劍 |
| part | `arrow` | Arrow | 箭 |
| part | `arrow-nock` | Arrow nock | 箭括 |
| part | `hood` | Hood | 頭巾 |
| part | `fire-bell` | Fire bell | 火警鐘 |
| part | `conical-hat` | Conical hat | 斗笠 |
| part | `umbrella` | Umbrella | 傘 |
| part | `round-fan` | Round fan | 團扇 |
| part | `kara-uchiwa` | Chinese round fan | 唐團扇 |
| part | `fan` | Folding fan | 摺扇 |
| part | `wheel` | Cart wheel | 車輪 |
| part | `ship` | Ship | 船 |
| part | `coin` | Coin | 銅錢 |
| part | `sacred-jewel` | Sacred jewel | 寶珠 |
| part | `well-frame` | Well frame | 井欄（井字形） |
| part | `key` | Key | 鑰匙 |
| part | `weight` | Scale weight | 砝碼 |
| part | `anchor` | Anchor | 錨 |
| part | `sake-flask` | Sake flask | 酒瓶 |
| part | `skein-frame` | Skein-winding frame | 繞線架 |
| part | `spinning-top` | Spinning top | 陀螺 |
| part | `brazier-trivet` | Brazier trivet | 爐架 |
| part | `noshi` | Folded gift strip | 摺紙禮條（熨斗） |
| part | `mallet` | Mallet | 木槌 |
| part | `pot-stand` | Pot stand | 鍋墊 |
| part | `folded-letter` | Folded letter | 打結書信 |
| part | `cotton-bundle` | Knotted cotton bundle | 紮結棉束 |
| part | `bow` | Bow | 弓 |
| part | `bag` | Bag | 布袋 |
| part | `mamezo-doll` | Balancing doll | 平衡人偶 |
| part | `spool-toy` | String-spun spool | 扯鈴 |
| part | `paper-lantern` | Paper lantern | 燈籠 |
| part | `weaving-beam` | Weaving beam | 捲經軸 |
| part | `horse-bit` | Horse bit | 馬銜 |
| part | `promoted-shogi-pawn` | Promoted shogi pawn | と金（升變的步兵） |
| part | `shogi-piece` | Shogi piece | 將棋棋子 |
| part | `fan-paper` | Fan paper | 扇面 |
| part | `ball-holder` | Ball holder | 夾球架 |
| part | `paddle` | Paddle | 槳 |
| part | `shuttlecock` | Shuttlecock | 毽子 |
| part | `thread-spool` | Thread spool | 線軸 |
| part | `sail` | Sail | 帆 |
| part | `measuring-box` | Measuring box | 方升 |
| part | `sickle` | Sickle | 鐮刀 |
| part | `koto-plectrum` | Koto plectrum | 琴爪 |
| part | `shamisen-bridge` | Shamisen bridge | 三味線琴馬 |
| part | `hand-drum` | Hand drum | 細腰鼓 |
| part | `koto-bridge` | Koto bridge | 琴柱 |
| part | `sandbar` | Sandbar tray | 沙洲形盤 |
| part | `gion-amulet` | Gion amulet | 祇園御守 |
| part | `torii` | Torii gate | 鳥居 |
| part | `hermitage` | Hermitage | 草庵 |
| part | `framed-plaque` | Framed plaque | 匾額 |
| part | `dharma-wheel` | Dharma wheel | 輪寶 |
| part | `nail-puller` | Nail-puller | 起釘器 |
| part | `knot` | Knot | 繩結 |
| part | `axe` | Battle axe | 鉞 |
| part | `helmet-horn` | Helmet horns | 鍬形盔飾 |
| part | `mountain-path` | Mountain path | 山道 |
| part | `lightning` | Lightning | 雷紋 |
| part | `stream` | Flowing water | 流水 |
| part | `wave` | Wave | 波浪 |
| part | `cloud` | Cloud | 雲 |
| part | `bar` | Bar | 一字 |
| part | `line` | Pulled lines | 橫條 |
| part | `linked-rings` | Linked rings | 套環 |
| part | `seven-treasures` | Seven treasures | 七寶紋 |
| part | `snake-eye` | Snake's eye | 蛇目 |
| part | `plain-ring` | Plain ring | 圓環 |
| part | `black-disc` | Black disc | 黑圓 |
| part | `cut-corner-square` | Cut-corner square | 切角方形 |
| part | `paving-square` | Paving square | 鋪石方磚 |
| part | `square-frame` | Square | 方形 |
| part | `knot-eye` | Knot-eye | 絞纈方目 |
| part | `curled-band` | Curled band | 捲環 |
| part | `manji` | Manji | 卍 |
| part | `cross` | Cross | 十字 |
| part | `ju-no-ji` | Character ten | 「十」字形 |
| part | `go-no-ji` | Character five | 「五」字形 |
| part | `sho-no-ji` | Character small | 「小」字形 |
| part | `san-no-ji` | Character three | 「三」字形 |
| part | `hon-no-ji` | Character origin | 「本」字形 |
| part | `yama-no-ji` | Character mountain | 「山」字形 |
| part | `star` | Star | 星 |
| part | `diamond` | Diamond | 菱形 |
| part | `scale` | Scale | 鱗 |
| part | `hexagram` | Hexagram | 六芒星（籠目） |
| part | `flower-lozenge` | Flower lozenge | 花菱 |
| part | `hemp-leaf` | Hemp leaf | 麻葉紋 |
| part | `four-eyes` | Four eyes | 四目 |
| part | `crescent` | Crescent moon | 新月 |
| part | `mountain` | Mountain peak | 山形 |
| part | `snow-ring` | Snow ring | 雪輪 |
| part | `sun-disc` | Sun disc | 日輪 |
| part | `single` | Single | 單獨 |
| part | `radial` | Turned about the centre | 環繞中心 |
| part | `triangle` | In a triangle | 品字形 |
| part | `rows` | In rows | 成列 |
| part | `quartered` | Quartered | 四等分 |
| part | `crossed` | Crossed | 交叉 |
| part | `upright` | Upright | 直立 |
| part | `hanging` | Hanging | 下垂 |
| part | `ring` | In a ring | 環列 |
| part | `stacked` | Stacked | 疊放 |
| part | `facing` | Facing | 相對 |
| part | `left` | Left | 左 |
| part | `right` | Right | 右 |
| part | `frame` | frame | 外框 |

## German (`de`)

| Kind | Key | English | German |
| --- | --- | --- | --- |
| caption | `place` | Place {n} of {total}, clockwise:  | Stelle {n} von {total}, im Uhrzeigersinn:  |
| caption | `under` | Guide lines:  | Vorzeichnung:  |
| caption | `centreOne` | mark the centre for width {width} | die Mitte für Breite {width} markieren |
| caption | `centreMany` | mark the centres for width {width} | die Mitten für Breite {width} markieren |
| caption | `mark` | keep the compass at width {width} and step it round the circle from the top, clockwise, to mark the six corners | den Zirkel auf Breite {width} lassen und ihn von oben im Uhrzeigersinn auf dem Kreis abtragen, um die sechs Ecken zu markieren |
| caption | `ruleCentre` | rule the lines through the centre, edge to edge, clockwise | mit dem Lineal die Geraden durch die Mitte ziehen, von Rand zu Rand, im Uhrzeigersinn |
| caption | `ruleParallel` | rule the parallel lines, edge to edge, from the top down | mit dem Lineal die parallelen Geraden ziehen, von Rand zu Rand, von oben nach unten |
| caption | `circle` | strike a circle with the compass | mit dem Zirkel einen Kreis schlagen |
| caption | `gap` | strike the gap circles, where one piece passes under another (compass at width {width}, its point on {width}) | die Lückenkreise schlagen, wo ein Teil unter einem anderen hindurchgeht (Zirkel auf Breite {width}, seine Spitze auf {width}) |
| caption | `strike` | set the compass to width {width}, put its point on {width}, strike the circle | den Zirkel auf Breite {width} stellen, die Spitze auf {width} setzen, den Kreis schlagen |
| caption | `trace` | Trace only what is needed: the {name} | Nur das Nötige nachziehen: {name} |
| caption | `thicken` | Thicken the outline | Die Kontur verdicken |
| caption | `fade` | Finished: erase the guide lines | Fertig: die Vorzeichnung ausradieren |
| caption | `mirror` | Build its mirror on the other side: the same circles and lines, then the ink | Auf der anderen Seite das Spiegelbild konstruieren: dieselben Kreise und Geraden, dann mit Tusche nachziehen |
| caption | `turn` | Build it at each other place, clockwise: the same circles and lines, then the ink | Es an jeder weiteren Stelle im Uhrzeigersinn konstruieren: dieselben Kreise und Geraden, dann mit Tusche nachziehen |
| caption | `fill` | Fill the {name} | Ausmalen: {name} |
| control | `back` | Step back | Schritt zurück |
| control | `play` | Play | Wiedergabe |
| control | `pause` | Pause | Pause |
| control | `forward` | Step forward | Schritt vor |
| control | `step` | Step | Schritt |
| part | `none` | No frame | Ohne Rahmen |
| part | `ring-thread` | Thread ring | Fadenring |
| part | `ring-thin` | Thin ring | Dünner Ring |
| part | `ring-medium` | Medium ring | Mittlerer Ring |
| part | `ring-thick` | Thick ring | Dicker Ring |
| part | `hexagon` | Hexagon | Sechseck |
| part | `iori` | Hut frame | Hüttenrahmen |
| part | `mokko` | Lobed frame | Gelappter Rahmen |
| part | `paulownia` | Paulownia | Paulownie |
| part | `chrysanthemum` | Chrysanthemum | Chrysantheme |
| part | `peony` | Peony | Pfingstrose |
| part | `quince-lobes` | Quince lobes | Quittenlappen |
| part | `plum` | Plum blossom | Pflaumenblüte |
| part | `cherry` | Cherry blossom | Kirschblüte |
| part | `wisteria` | Wisteria | Blauregen |
| part | `wood-sorrel` | Wood sorrel | Sauerklee |
| part | `hollyhock` | Hollyhock | Stockrose (Aoi) |
| part | `gentian` | Gentian | Enzian |
| part | `bellflower` | Bellflower | Ballonblume (Kikyō) |
| part | `sword-leaf` | Water plantain | Pfeilkraut |
| part | `oak` | Oak | Eiche |
| part | `bamboo-grass` | Bamboo grass | Bambusgras |
| part | `dianthus` | Pink (dianthus) | Nelke |
| part | `china-pink` | China pink | Chinesische Nelke |
| part | `tea-fruit` | Tea fruit | Teefrucht |
| part | `spatterdock` | Spatterdock | Teichrose |
| part | `tachibana` | Tachibana orange | Tachibana-Orange |
| part | `rice` | Rice | Reis |
| part | `millet` | Millet | Hirse |
| part | `makuwa-melon` | Makuwa melon | Makuwa-Melone |
| part | `nanten` | Nandina | Himmelsbambus (Nanten) |
| part | `ginkgo` | Ginkgo leaf | Ginkgoblatt |
| part | `maple` | Maple leaf | Ahornblatt |
| part | `hemp-foliage` | Hemp foliage | Hanfblatt |
| part | `ivy` | Ivy leaf | Efeublatt |
| part | `gardenia` | Gardenia | Gardenie |
| part | `bracken` | Bracken | Adlerfarn |
| part | `pear-section` | Pear cross-section | Birnen-Querschnitt |
| part | `pear-blossom` | Pear blossom | Birnblüte |
| part | `bottle-gourd` | Bottle gourd | Flaschenkürbis |
| part | `clematis` | Clematis | Waldrebe |
| part | `ginger` | Myoga ginger | Myoga-Ingwer |
| part | `walnut` | Walnut | Walnuss |
| part | `cedar` | Cedar | Japanische Zeder |
| part | `violet` | Violet | Veilchen |
| part | `lotus` | Lotus | Lotos |
| part | `pine` | Pine | Kiefer |
| part | `karahana` | Arabesque flower | Arabeskenblüte |
| part | `holly` | Holly leaf | Osmanthusblatt (Hiiragi) |
| part | `clove` | Clove | Gewürznelke |
| part | `chili-pepper` | Chili pepper | Chilischote |
| part | `mistletoe` | Mistletoe | Mistel |
| part | `kerria` | Kerria | Kerrie |
| part | `rock-iris` | Rock iris | Japanische Schwertlilie |
| part | `orchid` | Orchid | Orchidee |
| part | `paper-mulberry` | Paper-mulberry leaf | Papiermaulbeerblatt |
| part | `tortoise-shell` | Tortoise shell | Schildkrötenpanzer |
| part | `shell` | Shell | Muschel |
| part | `butterfly` | Swallowtail butterfly | Schwalbenschwanz |
| part | `dragonfly` | Dragonfly | Libelle |
| part | `rabbit` | Rabbit | Hase |
| part | `goose` | Wild goose | Wildgans |
| part | `horn` | Horn | Horn |
| part | `turtle` | Turtle | Schildkröte |
| part | `sparrow` | Sparrow | Spatz |
| part | `plover` | Plover | Regenpfeifer |
| part | `crane` | Crane | Kranich |
| part | `tomoe` | Tomoe | Tomoe |
| part | `hawk-feather` | Hawk feather | Habichtfeder |
| part | `sword` | Sword | Schwert |
| part | `arrow` | Arrow | Pfeil |
| part | `arrow-nock` | Arrow nock | Pfeilnocke |
| part | `hood` | Hood | Kapuze |
| part | `fire-bell` | Fire bell | Feuerglocke |
| part | `conical-hat` | Conical hat | Kegelhut |
| part | `umbrella` | Umbrella | Schirm |
| part | `round-fan` | Round fan | Runder Fächer |
| part | `kara-uchiwa` | Chinese round fan | Chinesischer runder Fächer |
| part | `fan` | Folding fan | Faltfächer |
| part | `wheel` | Cart wheel | Wagenrad |
| part | `ship` | Ship | Schiff |
| part | `coin` | Coin | Münze |
| part | `sacred-jewel` | Sacred jewel | Wunschjuwel |
| part | `well-frame` | Well frame | Brunnenrahmen |
| part | `key` | Key | Schlüssel |
| part | `weight` | Scale weight | Waaggewicht |
| part | `anchor` | Anchor | Anker |
| part | `sake-flask` | Sake flask | Sakegefäß |
| part | `skein-frame` | Skein-winding frame | Strähnenhaspel |
| part | `spinning-top` | Spinning top | Kreisel |
| part | `brazier-trivet` | Brazier trivet | Kesselständer |
| part | `noshi` | Folded gift strip | Noshi |
| part | `mallet` | Mallet | Schlägel |
| part | `pot-stand` | Pot stand | Topfuntersetzer |
| part | `folded-letter` | Folded letter | Gefalteter Brief |
| part | `cotton-bundle` | Knotted cotton bundle | Baumwollbündel |
| part | `bow` | Bow | Bogen |
| part | `bag` | Bag | Beutel |
| part | `mamezo-doll` | Balancing doll | Balancierpuppe |
| part | `spool-toy` | String-spun spool | Diabolo |
| part | `paper-lantern` | Paper lantern | Papierlaterne |
| part | `weaving-beam` | Weaving beam | Kettbaum |
| part | `horse-bit` | Horse bit | Pferdegebiss |
| part | `promoted-shogi-pawn` | Promoted shogi pawn | Beförderter Bauer |
| part | `shogi-piece` | Shogi piece | Shogi-Stein |
| part | `fan-paper` | Fan paper | Fächerblatt |
| part | `ball-holder` | Ball holder | Ballhalter |
| part | `paddle` | Paddle | Paddel |
| part | `shuttlecock` | Shuttlecock | Federball |
| part | `thread-spool` | Thread spool | Garnspule |
| part | `sail` | Sail | Segel |
| part | `measuring-box` | Measuring box | Messkasten |
| part | `sickle` | Sickle | Sichel |
| part | `koto-plectrum` | Koto plectrum | Koto-Plektrum |
| part | `shamisen-bridge` | Shamisen bridge | Shamisen-Steg |
| part | `hand-drum` | Hand drum | Sanduhrtrommel (Tsuzumi) |
| part | `koto-bridge` | Koto bridge | Koto-Steg |
| part | `sandbar` | Sandbar tray | Sandbankschale |
| part | `gion-amulet` | Gion amulet | Gion-Amulett |
| part | `torii` | Torii gate | Torii |
| part | `hermitage` | Hermitage | Einsiedelei |
| part | `framed-plaque` | Framed plaque | Gerahmte Tafel |
| part | `dharma-wheel` | Dharma wheel | Dharmarad |
| part | `nail-puller` | Nail-puller | Nagelzieher |
| part | `knot` | Knot | Knoten |
| part | `axe` | Battle axe | Streitaxt |
| part | `helmet-horn` | Helmet horns | Helmhörner |
| part | `mountain-path` | Mountain path | Bergpfad |
| part | `lightning` | Lightning | Blitz |
| part | `stream` | Flowing water | Fließendes Wasser |
| part | `wave` | Wave | Welle |
| part | `cloud` | Cloud | Wolke |
| part | `bar` | Bar | Balken |
| part | `line` | Pulled lines | Gezogene Balken |
| part | `linked-rings` | Linked rings | Verschlungene Ringe |
| part | `seven-treasures` | Seven treasures | Sieben Schätze |
| part | `snake-eye` | Snake's eye | Schlangenauge |
| part | `plain-ring` | Plain ring | Schlichter Ring |
| part | `black-disc` | Black disc | Schwarze Scheibe |
| part | `cut-corner-square` | Cut-corner square | Quadrat mit abgeschnittenen Ecken |
| part | `paving-square` | Paving square | Pflasterquadrat |
| part | `square-frame` | Square | Quadrat |
| part | `knot-eye` | Knot-eye | Knotenauge |
| part | `curled-band` | Curled band | Eingerolltes Band |
| part | `manji` | Manji | Manji |
| part | `cross` | Cross | Kreuz |
| part | `ju-no-ji` | Character ten | Schriftzeichen Zehn |
| part | `go-no-ji` | Character five | Schriftzeichen Fünf |
| part | `sho-no-ji` | Character small | Schriftzeichen Klein |
| part | `san-no-ji` | Character three | Schriftzeichen Drei |
| part | `hon-no-ji` | Character origin | Schriftzeichen Ursprung |
| part | `yama-no-ji` | Character mountain | Schriftzeichen Berg |
| part | `star` | Star | Stern |
| part | `diamond` | Diamond | Raute |
| part | `scale` | Scale | Schuppe |
| part | `hexagram` | Hexagram | Hexagramm |
| part | `flower-lozenge` | Flower lozenge | Blütenraute |
| part | `hemp-leaf` | Hemp leaf | Hanfblattmuster (Asa-no-ha) |
| part | `four-eyes` | Four eyes | Vier Augen |
| part | `crescent` | Crescent moon | Mondsichel |
| part | `mountain` | Mountain peak | Bergspitze |
| part | `snow-ring` | Snow ring | Schneering |
| part | `sun-disc` | Sun disc | Sonnenscheibe |
| part | `single` | Single | Einzeln |
| part | `radial` | Turned about the centre | Um die Mitte gedreht |
| part | `triangle` | In a triangle | Im Dreieck |
| part | `rows` | In rows | In Reihen |
| part | `quartered` | Quartered | Geviertelt |
| part | `crossed` | Crossed | Gekreuzt |
| part | `upright` | Upright | Aufrecht |
| part | `hanging` | Hanging | Hängend |
| part | `ring` | In a ring | Im Ring |
| part | `stacked` | Stacked | Gestapelt |
| part | `facing` | Facing | Einander zugewandt |
| part | `left` | Left | Links |
| part | `right` | Right | Rechts |
| part | `frame` | frame | Rahmen |

## French (`fr`)

| Kind | Key | English | French |
| --- | --- | --- | --- |
| caption | `place` | Place {n} of {total}, clockwise:  | Position {n} sur {total}, dans le sens horaire :  |
| caption | `under` | Guide lines:  | Tracé de construction :  |
| caption | `centreOne` | mark the centre for width {width} | marquer le centre pour la largeur {width} |
| caption | `centreMany` | mark the centres for width {width} | marquer les centres pour la largeur {width} |
| caption | `mark` | keep the compass at width {width} and step it round the circle from the top, clockwise, to mark the six corners | garder le compas à la largeur {width} et le reporter sur le cercle, à partir du haut, dans le sens horaire, pour marquer les six sommets |
| caption | `ruleCentre` | rule the lines through the centre, edge to edge, clockwise | à la règle, tirer les droites passant par le centre, d'un bord à l'autre, dans le sens horaire |
| caption | `ruleParallel` | rule the parallel lines, edge to edge, from the top down | à la règle, tirer les droites parallèles, d'un bord à l'autre, de haut en bas |
| caption | `circle` | strike a circle with the compass | tracer un cercle au compas |
| caption | `gap` | strike the gap circles, where one piece passes under another (compass at width {width}, its point on {width}) | tracer les cercles de coupure, là où une pièce passe sous une autre (compas à la largeur {width}, sa pointe sur {width}) |
| caption | `strike` | set the compass to width {width}, put its point on {width}, strike the circle | régler le compas à la largeur {width}, poser la pointe sur {width}, tracer le cercle |
| caption | `trace` | Trace only what is needed: the {name} | Repasser à l'encre seulement ce qui est nécessaire : {name} |
| caption | `thicken` | Thicken the outline | Épaissir le contour |
| caption | `fade` | Finished: erase the guide lines | Terminé : effacer le tracé de construction |
| caption | `mirror` | Build its mirror on the other side: the same circles and lines, then the ink | Construire son symétrique de l'autre côté : mêmes cercles et mêmes droites, puis l'encrage |
| caption | `turn` | Build it at each other place, clockwise: the same circles and lines, then the ink | Le construire à chacune des autres positions, dans le sens horaire : mêmes cercles et mêmes droites, puis l'encrage |
| caption | `fill` | Fill the {name} | Remplir : {name} |
| control | `back` | Step back | Étape précédente |
| control | `play` | Play | Lecture |
| control | `pause` | Pause | Pause |
| control | `forward` | Step forward | Étape suivante |
| control | `step` | Step | Étape |
| part | `none` | No frame | Sans cadre |
| part | `ring-thread` | Thread ring | Anneau filiforme |
| part | `ring-thin` | Thin ring | Anneau fin |
| part | `ring-medium` | Medium ring | Anneau moyen |
| part | `ring-thick` | Thick ring | Anneau épais |
| part | `hexagon` | Hexagon | Hexagone |
| part | `iori` | Hut frame | Cadre en forme de hutte |
| part | `mokko` | Lobed frame | Cadre lobé |
| part | `paulownia` | Paulownia | Paulownia |
| part | `chrysanthemum` | Chrysanthemum | Chrysanthème |
| part | `peony` | Peony | Pivoine |
| part | `quince-lobes` | Quince lobes | Lobes de cognassier |
| part | `plum` | Plum blossom | Fleur de prunier |
| part | `cherry` | Cherry blossom | Fleur de cerisier |
| part | `wisteria` | Wisteria | Glycine |
| part | `wood-sorrel` | Wood sorrel | Oxalide |
| part | `hollyhock` | Hollyhock | Rose trémière (aoi) |
| part | `gentian` | Gentian | Gentiane |
| part | `bellflower` | Bellflower | Campanule ballon (kikyō) |
| part | `sword-leaf` | Water plantain | Sagittaire (omodaka) |
| part | `oak` | Oak | Chêne |
| part | `bamboo-grass` | Bamboo grass | Bambou nain |
| part | `dianthus` | Pink (dianthus) | Œillet |
| part | `china-pink` | China pink | Œillet de Chine |
| part | `tea-fruit` | Tea fruit | Fruit du théier |
| part | `spatterdock` | Spatterdock | Nénuphar jaune |
| part | `tachibana` | Tachibana orange | Orange tachibana |
| part | `rice` | Rice | Riz |
| part | `millet` | Millet | Millet |
| part | `makuwa-melon` | Makuwa melon | Melon makuwa |
| part | `nanten` | Nandina | Nandina |
| part | `ginkgo` | Ginkgo leaf | Feuille de ginkgo |
| part | `maple` | Maple leaf | Feuille d'érable |
| part | `hemp-foliage` | Hemp foliage | Feuillage de chanvre |
| part | `ivy` | Ivy leaf | Feuille de lierre |
| part | `gardenia` | Gardenia | Gardénia |
| part | `bracken` | Bracken | Fougère aigle |
| part | `pear-section` | Pear cross-section | Section de poire |
| part | `pear-blossom` | Pear blossom | Fleur de poirier |
| part | `bottle-gourd` | Bottle gourd | Calebasse |
| part | `clematis` | Clematis | Clématite |
| part | `ginger` | Myoga ginger | Gingembre myōga |
| part | `walnut` | Walnut | Noix |
| part | `cedar` | Cedar | Cèdre du Japon |
| part | `violet` | Violet | Violette |
| part | `lotus` | Lotus | Lotus |
| part | `pine` | Pine | Pin |
| part | `karahana` | Arabesque flower | Fleur d'arabesque (karahana) |
| part | `holly` | Holly leaf | Feuille d'osmanthe (hiiragi) |
| part | `clove` | Clove | Clou de girofle |
| part | `chili-pepper` | Chili pepper | Piment |
| part | `mistletoe` | Mistletoe | Gui |
| part | `kerria` | Kerria | Corête du Japon |
| part | `rock-iris` | Rock iris | Iris lisse (kakitsubata) |
| part | `orchid` | Orchid | Orchidée |
| part | `paper-mulberry` | Paper-mulberry leaf | Feuille de mûrier à papier |
| part | `tortoise-shell` | Tortoise shell | Écaille de tortue |
| part | `shell` | Shell | Coquillage |
| part | `butterfly` | Swallowtail butterfly | Papillon porte-queue |
| part | `dragonfly` | Dragonfly | Libellule |
| part | `rabbit` | Rabbit | Lapin |
| part | `goose` | Wild goose | Oie sauvage |
| part | `horn` | Horn | Corne |
| part | `turtle` | Turtle | Tortue |
| part | `sparrow` | Sparrow | Moineau |
| part | `plover` | Plover | Pluvier |
| part | `crane` | Crane | Grue |
| part | `tomoe` | Tomoe | Tomoe |
| part | `hawk-feather` | Hawk feather | Plume d'épervier |
| part | `sword` | Sword | Épée |
| part | `arrow` | Arrow | Flèche |
| part | `arrow-nock` | Arrow nock | Encoche de flèche |
| part | `hood` | Hood | Capuchon |
| part | `fire-bell` | Fire bell | Cloche d'alarme |
| part | `conical-hat` | Conical hat | Chapeau conique |
| part | `umbrella` | Umbrella | Parapluie |
| part | `round-fan` | Round fan | Éventail rond |
| part | `kara-uchiwa` | Chinese round fan | Éventail rond chinois |
| part | `fan` | Folding fan | Éventail pliant |
| part | `wheel` | Cart wheel | Roue de char |
| part | `ship` | Ship | Navire |
| part | `coin` | Coin | Pièce de monnaie |
| part | `sacred-jewel` | Sacred jewel | Joyau sacré |
| part | `well-frame` | Well frame | Cadre de puits |
| part | `key` | Key | Clé |
| part | `weight` | Scale weight | Poids de balance |
| part | `anchor` | Anchor | Ancre |
| part | `sake-flask` | Sake flask | Flacon à saké |
| part | `skein-frame` | Skein-winding frame | Dévidoir |
| part | `spinning-top` | Spinning top | Toupie |
| part | `brazier-trivet` | Brazier trivet | Trépied de brasero |
| part | `noshi` | Folded gift strip | Noshi |
| part | `mallet` | Mallet | Maillet |
| part | `pot-stand` | Pot stand | Dessous de marmite |
| part | `folded-letter` | Folded letter | Lettre pliée |
| part | `cotton-bundle` | Knotted cotton bundle | Coton noué |
| part | `bow` | Bow | Arc |
| part | `bag` | Bag | Sac |
| part | `mamezo-doll` | Balancing doll | Poupée d'équilibre |
| part | `spool-toy` | String-spun spool | Diabolo à ficelle |
| part | `paper-lantern` | Paper lantern | Lanterne en papier |
| part | `weaving-beam` | Weaving beam | Ensouple |
| part | `horse-bit` | Horse bit | Mors |
| part | `promoted-shogi-pawn` | Promoted shogi pawn | Pion promu |
| part | `shogi-piece` | Shogi piece | Pièce de shogi |
| part | `fan-paper` | Fan paper | Feuille d'éventail |
| part | `ball-holder` | Ball holder | Porte-balle |
| part | `paddle` | Paddle | Pagaie |
| part | `shuttlecock` | Shuttlecock | Volant |
| part | `thread-spool` | Thread spool | Bobine de fil |
| part | `sail` | Sail | Voile |
| part | `measuring-box` | Measuring box | Boisseau |
| part | `sickle` | Sickle | Faucille |
| part | `koto-plectrum` | Koto plectrum | Onglet de koto |
| part | `shamisen-bridge` | Shamisen bridge | Chevalet de shamisen |
| part | `hand-drum` | Hand drum | Tambour en sablier (tsuzumi) |
| part | `koto-bridge` | Koto bridge | Chevalet de koto |
| part | `sandbar` | Sandbar tray | Plateau suhama (banc de sable) |
| part | `gion-amulet` | Gion amulet | Amulette de Gion |
| part | `torii` | Torii gate | Torii |
| part | `hermitage` | Hermitage | Ermitage |
| part | `framed-plaque` | Framed plaque | Plaque encadrée |
| part | `dharma-wheel` | Dharma wheel | Roue du dharma |
| part | `nail-puller` | Nail-puller | Arrache-clou |
| part | `knot` | Knot | Nœud |
| part | `axe` | Battle axe | Hache d'armes |
| part | `helmet-horn` | Helmet horns | Cornes de casque |
| part | `mountain-path` | Mountain path | Sentier de montagne |
| part | `lightning` | Lightning | Éclair |
| part | `stream` | Flowing water | Eau vive |
| part | `wave` | Wave | Vague |
| part | `cloud` | Cloud | Nuage |
| part | `bar` | Bar | Barre |
| part | `line` | Pulled lines | Barres tirées |
| part | `linked-rings` | Linked rings | Anneaux enlacés |
| part | `seven-treasures` | Seven treasures | Sept trésors |
| part | `snake-eye` | Snake's eye | Œil de serpent |
| part | `plain-ring` | Plain ring | Anneau simple |
| part | `black-disc` | Black disc | Disque noir |
| part | `cut-corner-square` | Cut-corner square | Carré à coins coupés |
| part | `paving-square` | Paving square | Dalle de pavage |
| part | `square-frame` | Square | Carré |
| part | `knot-eye` | Knot-eye | Œil de nœud |
| part | `curled-band` | Curled band | Bande enroulée |
| part | `manji` | Manji | Manji |
| part | `cross` | Cross | Croix |
| part | `ju-no-ji` | Character ten | Caractère « dix » |
| part | `go-no-ji` | Character five | Caractère « cinq » |
| part | `sho-no-ji` | Character small | Caractère « petit » |
| part | `san-no-ji` | Character three | Caractère « trois » |
| part | `hon-no-ji` | Character origin | Caractère « origine » |
| part | `yama-no-ji` | Character mountain | Caractère « montagne » |
| part | `star` | Star | Étoile |
| part | `diamond` | Diamond | Losange |
| part | `scale` | Scale | Écaille |
| part | `hexagram` | Hexagram | Hexagramme |
| part | `flower-lozenge` | Flower lozenge | Losange fleuri |
| part | `hemp-leaf` | Hemp leaf | Feuille de chanvre |
| part | `four-eyes` | Four eyes | Quatre yeux |
| part | `crescent` | Crescent moon | Croissant de lune |
| part | `mountain` | Mountain peak | Cime |
| part | `snow-ring` | Snow ring | Anneau de neige |
| part | `sun-disc` | Sun disc | Disque solaire |
| part | `single` | Single | Seul |
| part | `radial` | Turned about the centre | Tourné autour du centre |
| part | `triangle` | In a triangle | En triangle |
| part | `rows` | In rows | En rangées |
| part | `quartered` | Quartered | Divisé en quatre |
| part | `crossed` | Crossed | Croisé |
| part | `upright` | Upright | Dressé |
| part | `hanging` | Hanging | Pendant |
| part | `ring` | In a ring | En anneau |
| part | `stacked` | Stacked | Superposé |
| part | `facing` | Facing | Face à face |
| part | `left` | Left | Gauche |
| part | `right` | Right | Droite |
| part | `frame` | frame | Cadre |

## Spanish (`es`)

| Kind | Key | English | Spanish |
| --- | --- | --- | --- |
| caption | `place` | Place {n} of {total}, clockwise:  | Posición {n} de {total}, en sentido horario:  |
| caption | `under` | Guide lines:  | Dibujo preparatorio:  |
| caption | `centreOne` | mark the centre for width {width} | marcar el centro para la anchura {width} |
| caption | `centreMany` | mark the centres for width {width} | marcar los centros para la anchura {width} |
| caption | `mark` | keep the compass at width {width} and step it round the circle from the top, clockwise, to mark the six corners | dejar el compás en la anchura {width} y llevarlo por el círculo desde arriba, en sentido horario, para marcar las seis esquinas |
| caption | `ruleCentre` | rule the lines through the centre, edge to edge, clockwise | con la regla, trazar las rectas por el centro, de borde a borde, en sentido horario |
| caption | `ruleParallel` | rule the parallel lines, edge to edge, from the top down | con la regla, trazar las rectas paralelas, de borde a borde, de arriba abajo |
| caption | `circle` | strike a circle with the compass | trazar un círculo con el compás |
| caption | `gap` | strike the gap circles, where one piece passes under another (compass at width {width}, its point on {width}) | trazar los círculos del hueco, donde una pieza pasa bajo otra (compás en la anchura {width}, su punta en {width}) |
| caption | `strike` | set the compass to width {width}, put its point on {width}, strike the circle | poner el compás en la anchura {width}, apoyar su punta en {width}, trazar el círculo |
| caption | `trace` | Trace only what is needed: the {name} | Repasar solo lo necesario: {name} |
| caption | `thicken` | Thicken the outline | Engrosar el contorno |
| caption | `fade` | Finished: erase the guide lines | Terminado: borrar el dibujo preparatorio |
| caption | `mirror` | Build its mirror on the other side: the same circles and lines, then the ink | Construir su simétrico en el otro lado: los mismos círculos y rectas, y luego pasarlo a tinta |
| caption | `turn` | Build it at each other place, clockwise: the same circles and lines, then the ink | Construirlo en cada uno de los demás lugares, en sentido horario: los mismos círculos y rectas, y luego pasarlo a tinta |
| caption | `fill` | Fill the {name} | Rellenar: {name} |
| control | `back` | Step back | Paso anterior |
| control | `play` | Play | Reproducir |
| control | `pause` | Pause | Pausa |
| control | `forward` | Step forward | Paso siguiente |
| control | `step` | Step | Paso |
| part | `none` | No frame | Sin marco |
| part | `ring-thread` | Thread ring | Anillo de hilo |
| part | `ring-thin` | Thin ring | Anillo fino |
| part | `ring-medium` | Medium ring | Anillo mediano |
| part | `ring-thick` | Thick ring | Anillo grueso |
| part | `hexagon` | Hexagon | Hexágono |
| part | `iori` | Hut frame | Marco de cabaña |
| part | `mokko` | Lobed frame | Marco lobulado |
| part | `paulownia` | Paulownia | Paulonia |
| part | `chrysanthemum` | Chrysanthemum | Crisantemo |
| part | `peony` | Peony | Peonía |
| part | `quince-lobes` | Quince lobes | Lóbulos de membrillo |
| part | `plum` | Plum blossom | Flor de ciruelo |
| part | `cherry` | Cherry blossom | Flor de cerezo |
| part | `wisteria` | Wisteria | Glicina |
| part | `wood-sorrel` | Wood sorrel | Acederilla |
| part | `hollyhock` | Hollyhock | Malva real (aoi) |
| part | `gentian` | Gentian | Genciana |
| part | `bellflower` | Bellflower | Campanilla china |
| part | `sword-leaf` | Water plantain | Sagitaria (omodaka) |
| part | `oak` | Oak | Roble |
| part | `bamboo-grass` | Bamboo grass | Bambú enano |
| part | `dianthus` | Pink (dianthus) | Clavelina |
| part | `china-pink` | China pink | Clavel chino |
| part | `tea-fruit` | Tea fruit | Fruto del té |
| part | `spatterdock` | Spatterdock | Nenúfar amarillo |
| part | `tachibana` | Tachibana orange | Naranja tachibana |
| part | `rice` | Rice | Arroz |
| part | `millet` | Millet | Mijo |
| part | `makuwa-melon` | Makuwa melon | Melón makuwa |
| part | `nanten` | Nandina | Nandina |
| part | `ginkgo` | Ginkgo leaf | Hoja de ginkgo |
| part | `maple` | Maple leaf | Hoja de arce |
| part | `hemp-foliage` | Hemp foliage | Hoja de cáñamo |
| part | `ivy` | Ivy leaf | Hoja de hiedra |
| part | `gardenia` | Gardenia | Gardenia |
| part | `bracken` | Bracken | Helecho |
| part | `pear-section` | Pear cross-section | Corte de pera |
| part | `pear-blossom` | Pear blossom | Flor de peral |
| part | `bottle-gourd` | Bottle gourd | Calabaza de peregrino |
| part | `clematis` | Clematis | Clemátide |
| part | `ginger` | Myoga ginger | Jengibre myoga |
| part | `walnut` | Walnut | Nuez |
| part | `cedar` | Cedar | Cedro japonés |
| part | `violet` | Violet | Violeta |
| part | `lotus` | Lotus | Loto |
| part | `pine` | Pine | Pino |
| part | `karahana` | Arabesque flower | Flor arabesca |
| part | `holly` | Holly leaf | Hoja de osmanto (hiiragi) |
| part | `clove` | Clove | Clavo de olor |
| part | `chili-pepper` | Chili pepper | Chile |
| part | `mistletoe` | Mistletoe | Muérdago |
| part | `kerria` | Kerria | Kerria |
| part | `rock-iris` | Rock iris | Iris japonés |
| part | `orchid` | Orchid | Orquídea |
| part | `paper-mulberry` | Paper-mulberry leaf | Hoja de morera de papel |
| part | `tortoise-shell` | Tortoise shell | Caparazón de tortuga |
| part | `shell` | Shell | Concha |
| part | `butterfly` | Swallowtail butterfly | Mariposa cola de golondrina |
| part | `dragonfly` | Dragonfly | Libélula |
| part | `rabbit` | Rabbit | Conejo |
| part | `goose` | Wild goose | Ganso salvaje |
| part | `horn` | Horn | Cuerno |
| part | `turtle` | Turtle | Tortuga |
| part | `sparrow` | Sparrow | Gorrión |
| part | `plover` | Plover | Chorlito |
| part | `crane` | Crane | Grulla |
| part | `tomoe` | Tomoe | Tomoe |
| part | `hawk-feather` | Hawk feather | Pluma de halcón |
| part | `sword` | Sword | Espada |
| part | `arrow` | Arrow | Flecha |
| part | `arrow-nock` | Arrow nock | Muesca de flecha |
| part | `hood` | Hood | Capucha |
| part | `fire-bell` | Fire bell | Campana de alarma |
| part | `conical-hat` | Conical hat | Sombrero cónico |
| part | `umbrella` | Umbrella | Paraguas |
| part | `round-fan` | Round fan | Abanico redondo |
| part | `kara-uchiwa` | Chinese round fan | Abanico redondo chino |
| part | `fan` | Folding fan | Abanico plegable |
| part | `wheel` | Cart wheel | Rueda de carro |
| part | `ship` | Ship | Barco |
| part | `coin` | Coin | Moneda |
| part | `sacred-jewel` | Sacred jewel | Joya sagrada |
| part | `well-frame` | Well frame | Marco de pozo |
| part | `key` | Key | Llave |
| part | `weight` | Scale weight | Pesa |
| part | `anchor` | Anchor | Ancla |
| part | `sake-flask` | Sake flask | Frasco de sake |
| part | `skein-frame` | Skein-winding frame | Devanadera |
| part | `spinning-top` | Spinning top | Trompo |
| part | `brazier-trivet` | Brazier trivet | Trípode de brasero |
| part | `noshi` | Folded gift strip | Noshi |
| part | `mallet` | Mallet | Mazo |
| part | `pot-stand` | Pot stand | Soporte para olla |
| part | `folded-letter` | Folded letter | Carta plegada |
| part | `cotton-bundle` | Knotted cotton bundle | Haz de algodón |
| part | `bow` | Bow | Arco |
| part | `bag` | Bag | Bolsa |
| part | `mamezo-doll` | Balancing doll | Muñeco equilibrista |
| part | `spool-toy` | String-spun spool | Diábolo de hilo |
| part | `paper-lantern` | Paper lantern | Farol de papel |
| part | `weaving-beam` | Weaving beam | Enjulio |
| part | `horse-bit` | Horse bit | Bocado |
| part | `promoted-shogi-pawn` | Promoted shogi pawn | Peón promovido |
| part | `shogi-piece` | Shogi piece | Pieza de shogi |
| part | `fan-paper` | Fan paper | Hoja de abanico |
| part | `ball-holder` | Ball holder | Sujeta-pelota |
| part | `paddle` | Paddle | Remo |
| part | `shuttlecock` | Shuttlecock | Volante de bádminton |
| part | `thread-spool` | Thread spool | Carrete de hilo |
| part | `sail` | Sail | Vela |
| part | `measuring-box` | Measuring box | Caja medidora |
| part | `sickle` | Sickle | Hoz |
| part | `koto-plectrum` | Koto plectrum | Púa de koto |
| part | `shamisen-bridge` | Shamisen bridge | Puente de shamisen |
| part | `hand-drum` | Hand drum | Tambor de reloj de arena (tsuzumi) |
| part | `koto-bridge` | Koto bridge | Puente de koto |
| part | `sandbar` | Sandbar tray | Bandeja de banco de arena |
| part | `gion-amulet` | Gion amulet | Amuleto de Gion |
| part | `torii` | Torii gate | Torii |
| part | `hermitage` | Hermitage | Ermita |
| part | `framed-plaque` | Framed plaque | Placa enmarcada |
| part | `dharma-wheel` | Dharma wheel | Rueda del dharma |
| part | `nail-puller` | Nail-puller | Sacaclavos |
| part | `knot` | Knot | Nudo |
| part | `axe` | Battle axe | Hacha de guerra |
| part | `helmet-horn` | Helmet horns | Cuernos de casco |
| part | `mountain-path` | Mountain path | Senda de montaña |
| part | `lightning` | Lightning | Rayo |
| part | `stream` | Flowing water | Agua corriente |
| part | `wave` | Wave | Ola |
| part | `cloud` | Cloud | Nube |
| part | `bar` | Bar | Barra |
| part | `line` | Pulled lines | Barras tendidas |
| part | `linked-rings` | Linked rings | Anillos enlazados |
| part | `seven-treasures` | Seven treasures | Siete tesoros |
| part | `snake-eye` | Snake's eye | Ojo de serpiente |
| part | `plain-ring` | Plain ring | Anillo liso |
| part | `black-disc` | Black disc | Disco negro |
| part | `cut-corner-square` | Cut-corner square | Cuadrado de esquinas cortadas |
| part | `paving-square` | Paving square | Baldosa |
| part | `square-frame` | Square | Cuadrado |
| part | `knot-eye` | Knot-eye | Ojo de nudo |
| part | `curled-band` | Curled band | Banda enroscada |
| part | `manji` | Manji | Manji |
| part | `cross` | Cross | Cruz |
| part | `ju-no-ji` | Character ten | Carácter diez |
| part | `go-no-ji` | Character five | Carácter cinco |
| part | `sho-no-ji` | Character small | Carácter pequeño |
| part | `san-no-ji` | Character three | Carácter tres |
| part | `hon-no-ji` | Character origin | Carácter origen |
| part | `yama-no-ji` | Character mountain | Carácter montaña |
| part | `star` | Star | Estrella |
| part | `diamond` | Diamond | Rombo |
| part | `scale` | Scale | Escama |
| part | `hexagram` | Hexagram | Hexagrama |
| part | `flower-lozenge` | Flower lozenge | Rombo floral |
| part | `hemp-leaf` | Hemp leaf | Patrón de hoja de cáñamo (asa-no-ha) |
| part | `four-eyes` | Four eyes | Cuatro ojos |
| part | `crescent` | Crescent moon | Luna creciente |
| part | `mountain` | Mountain peak | Cima |
| part | `snow-ring` | Snow ring | Anillo de nieve |
| part | `sun-disc` | Sun disc | Disco solar |
| part | `single` | Single | Individual |
| part | `radial` | Turned about the centre | Girado alrededor del centro |
| part | `triangle` | In a triangle | En triángulo |
| part | `rows` | In rows | En hileras |
| part | `quartered` | Quartered | En cuatro partes |
| part | `crossed` | Crossed | Cruzado |
| part | `upright` | Upright | Erguido |
| part | `hanging` | Hanging | Colgante |
| part | `ring` | In a ring | En anillo |
| part | `stacked` | Stacked | Apilado |
| part | `facing` | Facing | Enfrentados |
| part | `left` | Left | Izquierda |
| part | `right` | Right | Derecha |
| part | `frame` | frame | Marco |

## Korean (`ko`)

| Kind | Key | English | Korean |
| --- | --- | --- | --- |
| caption | `place` | Place {n} of {total}, clockwise:  | {total}곳 중 {n}번째, 시계 방향:  |
| caption | `under` | Guide lines:  | 밑그림:  |
| caption | `centreOne` | mark the centre for width {width} | 너비 {width}인 원의 중심을 표시한다 |
| caption | `centreMany` | mark the centres for width {width} | 너비 {width}인 원들의 중심을 표시한다 |
| caption | `mark` | keep the compass at width {width} and step it round the circle from the top, clockwise, to mark the six corners | 컴퍼스 너비는 {width} 그대로 두고, 원 둘레를 맨 위에서부터 시계 방향으로 차례로 옮기며 여섯 꼭짓점을 표시한다 |
| caption | `ruleCentre` | rule the lines through the centre, edge to edge, clockwise | 자로, 중심을 지나는 직선을 끝에서 끝까지 시계 방향으로 긋는다 |
| caption | `ruleParallel` | rule the parallel lines, edge to edge, from the top down | 자로, 평행한 직선을 끝에서 끝까지 위에서부터 차례로 긋는다 |
| caption | `circle` | strike a circle with the compass | 컴퍼스로 원을 그린다 |
| caption | `gap` | strike the gap circles, where one piece passes under another (compass at width {width}, its point on {width}) | 한 조각이 다른 조각 아래를 지나는 곳의 틈 원을 그린다 (컴퍼스 너비 {width}, 침은 {width} 표시에) |
| caption | `strike` | set the compass to width {width}, put its point on {width}, strike the circle | 컴퍼스를 너비 {width}에 맞추고, 침을 {width}의 표시에 놓아 원을 그린다 |
| caption | `trace` | Trace only what is needed: the {name} | 필요한 부분만 따라 그린다: {name} |
| caption | `thicken` | Thicken the outline | 윤곽을 굵게 그린다 |
| caption | `fade` | Finished: erase the guide lines | 완성: 밑그림을 지운다 |
| caption | `mirror` | Build its mirror on the other side: the same circles and lines, then the ink | 반대쪽에 거울상을 만든다: 같은 원과 직선을 그린 다음 잉크로 그린다 |
| caption | `turn` | Build it at each other place, clockwise: the same circles and lines, then the ink | 나머지 자리마다 시계 방향으로 만든다: 같은 원과 직선을 그린 다음 잉크로 그린다 |
| caption | `fill` | Fill the {name} | 색을 칠한다: {name} |
| control | `back` | Step back | 이전 단계 |
| control | `play` | Play | 재생 |
| control | `pause` | Pause | 일시 정지 |
| control | `forward` | Step forward | 다음 단계 |
| control | `step` | Step | 단계 |
| part | `none` | No frame | 테두리 없음 |
| part | `ring-thread` | Thread ring | 실테 |
| part | `ring-thin` | Thin ring | 가는 테 |
| part | `ring-medium` | Medium ring | 중간 굵기 테 |
| part | `ring-thick` | Thick ring | 굵은 테 |
| part | `hexagon` | Hexagon | 육각 테 |
| part | `iori` | Hut frame | 암자 테 |
| part | `mokko` | Lobed frame | 모과 테 |
| part | `paulownia` | Paulownia | 오동나무 |
| part | `chrysanthemum` | Chrysanthemum | 국화 |
| part | `peony` | Peony | 모란 |
| part | `quince-lobes` | Quince lobes | 모과 갈래 |
| part | `plum` | Plum blossom | 매화 |
| part | `cherry` | Cherry blossom | 벚꽃 |
| part | `wisteria` | Wisteria | 등나무 |
| part | `wood-sorrel` | Wood sorrel | 괭이밥 |
| part | `hollyhock` | Hollyhock | 접시꽃(아오이) |
| part | `gentian` | Gentian | 용담 |
| part | `bellflower` | Bellflower | 도라지 |
| part | `sword-leaf` | Water plantain | 택사 |
| part | `oak` | Oak | 떡갈나무 |
| part | `bamboo-grass` | Bamboo grass | 조릿대 |
| part | `dianthus` | Pink (dianthus) | 술패랭이꽃 |
| part | `china-pink` | China pink | 패랭이꽃 |
| part | `tea-fruit` | Tea fruit | 차나무 열매 |
| part | `spatterdock` | Spatterdock | 개연꽃 |
| part | `tachibana` | Tachibana orange | 다치바나 |
| part | `rice` | Rice | 벼 |
| part | `millet` | Millet | 조 |
| part | `makuwa-melon` | Makuwa melon | 참외 |
| part | `nanten` | Nandina | 남천 |
| part | `ginkgo` | Ginkgo leaf | 은행잎 |
| part | `maple` | Maple leaf | 단풍잎 |
| part | `hemp-foliage` | Hemp foliage | 삼잎 |
| part | `ivy` | Ivy leaf | 담쟁이잎 |
| part | `gardenia` | Gardenia | 치자 |
| part | `bracken` | Bracken | 고사리 |
| part | `pear-section` | Pear cross-section | 배 단면 |
| part | `pear-blossom` | Pear blossom | 배꽃 |
| part | `bottle-gourd` | Bottle gourd | 조롱박 |
| part | `clematis` | Clematis | 으아리 |
| part | `ginger` | Myoga ginger | 양하 |
| part | `walnut` | Walnut | 호두 |
| part | `cedar` | Cedar | 삼나무 |
| part | `violet` | Violet | 제비꽃 |
| part | `lotus` | Lotus | 연꽃 |
| part | `pine` | Pine | 소나무 |
| part | `karahana` | Arabesque flower | 당화문(唐花紋) |
| part | `holly` | Holly leaf | 구골나무 잎 |
| part | `clove` | Clove | 정향 |
| part | `chili-pepper` | Chili pepper | 고추 |
| part | `mistletoe` | Mistletoe | 겨우살이 |
| part | `kerria` | Kerria | 황매화 |
| part | `rock-iris` | Rock iris | 제비붓꽃 |
| part | `orchid` | Orchid | 난초 |
| part | `paper-mulberry` | Paper-mulberry leaf | 닥나무잎 |
| part | `tortoise-shell` | Tortoise shell | 귀갑문 |
| part | `shell` | Shell | 조개 |
| part | `butterfly` | Swallowtail butterfly | 호랑나비 |
| part | `dragonfly` | Dragonfly | 잠자리 |
| part | `rabbit` | Rabbit | 토끼 |
| part | `goose` | Wild goose | 기러기 |
| part | `horn` | Horn | 뿔 |
| part | `turtle` | Turtle | 거북 |
| part | `sparrow` | Sparrow | 참새 |
| part | `plover` | Plover | 물떼새 |
| part | `crane` | Crane | 학 |
| part | `tomoe` | Tomoe | 도모에 |
| part | `hawk-feather` | Hawk feather | 매 깃 |
| part | `sword` | Sword | 검 |
| part | `arrow` | Arrow | 화살 |
| part | `arrow-nock` | Arrow nock | 오늬 |
| part | `hood` | Hood | 두건 |
| part | `fire-bell` | Fire bell | 반종(半鐘, 작은 경종) |
| part | `conical-hat` | Conical hat | 삿갓 |
| part | `umbrella` | Umbrella | 우산 |
| part | `round-fan` | Round fan | 둥근 부채 |
| part | `kara-uchiwa` | Chinese round fan | 중국식 둥근 부채 |
| part | `fan` | Folding fan | 접부채 |
| part | `wheel` | Cart wheel | 수레바퀴 |
| part | `ship` | Ship | 배 |
| part | `coin` | Coin | 엽전 |
| part | `sacred-jewel` | Sacred jewel | 보주 |
| part | `well-frame` | Well frame | 우물 틀 |
| part | `key` | Key | 열쇠 |
| part | `weight` | Scale weight | 저울추 |
| part | `anchor` | Anchor | 닻 |
| part | `sake-flask` | Sake flask | 술병(헤이시) |
| part | `skein-frame` | Skein-winding frame | 얼레 |
| part | `spinning-top` | Spinning top | 팽이 |
| part | `brazier-trivet` | Brazier trivet | 화로 받침 |
| part | `noshi` | Folded gift strip | 노시 |
| part | `mallet` | Mallet | 망치 |
| part | `pot-stand` | Pot stand | 솥깔개 |
| part | `folded-letter` | Folded letter | 묶은 편지 |
| part | `cotton-bundle` | Knotted cotton bundle | 묶은 솜 |
| part | `bow` | Bow | 활 |
| part | `bag` | Bag | 주머니 |
| part | `mamezo-doll` | Balancing doll | 오뚝이 |
| part | `spool-toy` | String-spun spool | 죽방울 |
| part | `paper-lantern` | Paper lantern | 초롱 |
| part | `weaving-beam` | Weaving beam | 베틀 도투마리 |
| part | `horse-bit` | Horse bit | 재갈 |
| part | `promoted-shogi-pawn` | Promoted shogi pawn | 도킨(승급한 보병) |
| part | `shogi-piece` | Shogi piece | 쇼기 말 |
| part | `fan-paper` | Fan paper | 부채 종이 |
| part | `ball-holder` | Ball holder | 공 받침대 |
| part | `paddle` | Paddle | 노 |
| part | `shuttlecock` | Shuttlecock | 제기 |
| part | `thread-spool` | Thread spool | 실감개 |
| part | `sail` | Sail | 돛 |
| part | `measuring-box` | Measuring box | 되 |
| part | `sickle` | Sickle | 낫 |
| part | `koto-plectrum` | Koto plectrum | 고토 손톱 |
| part | `shamisen-bridge` | Shamisen bridge | 샤미센 다리 |
| part | `hand-drum` | Hand drum | 장구 |
| part | `koto-bridge` | Koto bridge | 고토 안족 |
| part | `sandbar` | Sandbar tray | 모래톱 쟁반 |
| part | `gion-amulet` | Gion amulet | 기온 부적 |
| part | `torii` | Torii gate | 도리이 |
| part | `hermitage` | Hermitage | 암자 |
| part | `framed-plaque` | Framed plaque | 현판 |
| part | `dharma-wheel` | Dharma wheel | 윤보 |
| part | `nail-puller` | Nail-puller | 못뽑이 |
| part | `knot` | Knot | 매듭 |
| part | `axe` | Battle axe | 큰도끼 |
| part | `helmet-horn` | Helmet horns | 투구 뿔 |
| part | `mountain-path` | Mountain path | 산길 |
| part | `lightning` | Lightning | 번개 |
| part | `stream` | Flowing water | 흐르는 물 |
| part | `wave` | Wave | 파도 |
| part | `cloud` | Cloud | 구름 |
| part | `bar` | Bar | 가로 막대 |
| part | `line` | Pulled lines | 가로줄(히키료) |
| part | `linked-rings` | Linked rings | 맞물린 고리 |
| part | `seven-treasures` | Seven treasures | 칠보 |
| part | `snake-eye` | Snake's eye | 뱀눈 |
| part | `plain-ring` | Plain ring | 민고리 |
| part | `black-disc` | Black disc | 검은 원 |
| part | `cut-corner-square` | Cut-corner square | 모깎이 네모 |
| part | `paving-square` | Paving square | 돌바닥 |
| part | `square-frame` | Square | 네모 |
| part | `knot-eye` | Knot-eye | 매듭눈 |
| part | `curled-band` | Curled band | 말린 띠 |
| part | `manji` | Manji | 만자 |
| part | `cross` | Cross | 십자 |
| part | `ju-no-ji` | Character ten | '十' 자 |
| part | `go-no-ji` | Character five | '五' 자 |
| part | `sho-no-ji` | Character small | '小' 자 |
| part | `san-no-ji` | Character three | '三' 자 |
| part | `hon-no-ji` | Character origin | '本' 자 |
| part | `yama-no-ji` | Character mountain | '山' 자 |
| part | `star` | Star | 별 |
| part | `diamond` | Diamond | 마름모 |
| part | `scale` | Scale | 비늘 |
| part | `hexagram` | Hexagram | 육망성(가고메) |
| part | `flower-lozenge` | Flower lozenge | 꽃마름모 |
| part | `hemp-leaf` | Hemp leaf | 삼잎무늬 |
| part | `four-eyes` | Four eyes | 네 눈 |
| part | `crescent` | Crescent moon | 초승달 |
| part | `mountain` | Mountain peak | 산봉우리 |
| part | `snow-ring` | Snow ring | 눈고리 |
| part | `sun-disc` | Sun disc | 해 원(히노마루) |
| part | `single` | Single | 하나 |
| part | `radial` | Turned about the centre | 가운데를 도는 배치 |
| part | `triangle` | In a triangle | '品' 자 배치 |
| part | `rows` | In rows | 늘어선 배치 |
| part | `quartered` | Quartered | 네 등분 |
| part | `crossed` | Crossed | 엇갈림 |
| part | `upright` | Upright | 곧게 세움 |
| part | `hanging` | Hanging | 드리움 |
| part | `ring` | In a ring | 고리 배치 |
| part | `stacked` | Stacked | 포갬 |
| part | `facing` | Facing | 마주 봄 |
| part | `left` | Left | 왼쪽 |
| part | `right` | Right | 오른쪽 |
| part | `frame` | frame | 테두리 |
