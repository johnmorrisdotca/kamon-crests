import * as ichoBishi from "./icho-bishi.ts";
import * as fusenryo from "./fusen-ryo.ts";
import * as daikon from "./daikon.ts";
import * as kotojiKikyo from "./kotoji-kikyo.ts";
import * as iNoJiBishi from "./i-no-ji-bishi.ts";
import * as rice from "./rice.ts";
import * as orchidBranches from "./orchid-branches.ts";
// Every crest, in the order of the catalogue: by family of motif, plain shapes first.
import type { CrestDef } from "./types.ts";
import * as hoshi from "./hoshi.ts";
import * as kuyoArrangements from "./kuyo-arrangements.ts";
import * as geometric from "./geometric.ts";
import * as janome from "./janome.ts";
import * as kan from "./kan.ts";
import * as flowers from "./flowers.ts";
import * as hanabishiDetail from "./hanabishi-detail.ts";
import * as hanabishiClusters from "./hanabishi-clusters.ts";
import * as hanabishiDivisions from "./hanabishi-divisions.ts";
import * as hanabishiKage from "./hanabishi-kage.ts";
import * as kiri from "./kiri.ts";
import * as leaves from "./leaves.ts";
import * as birds from "./birds.ts";
import * as oyakoBato from "./oyako-bato.ts";
import * as hatoCells from "./hato-cells.ts";
import * as suzumeMore from "./suzume-more.ts";
import * as kame from "./kame.ts";
import * as horns from "./horns.ts";
import * as antlerPairs from "./antler-pairs.ts";
import * as hornPairs from "./horn-pairs.ts";
import * as kariganeVariants from "./karigane-variants.ts";
import * as kariganeWheels from "./karigane-wheels.ts";
import * as natural from "./natural.ts";
import * as awaSprays from "./awa-sprays.ts";
import * as nanten from "./nanten.ts";
import * as usagiVariants from "./usagi-variants.ts";
import * as choTomoe from "./cho-tomoe.ts";
import * as choFlight from "./cho-flight.ts";
import * as choGuruma from "./cho-guruma.ts";
import * as mitsuKarahaCho from "./mitsu-kurui-cho.ts";
import * as choMore from "./cho-more.ts";
import * as yoshidaCho from "./yoshida-cho.ts";
import * as oikakeFutatsuKame from "./oikake-futatsu-kame.ts";
import * as mukaiEbi from "./mukai-ebi.ts";
import * as horaiKame from "./horai-kame.ts";
import * as choVariants from "./cho-variants.ts";
import * as yama from "./yama.ts";
import * as kuginukiForms from "./kuginuki-forms.ts";
import * as ya from "./ya.ts";
import * as yaWheels from "./ya-wheels.ts";
import * as takanohaArrangements from "./takanoha-arrangements.ts";
import * as izutsuForms from "./izutsu-forms.ts";
import * as fusenIcho from "./fusen-izutsu.ts";
import * as igetaArrangements from "./igeta-arrangements.ts";
import * as kuwagata from "./kuwagata.ts";
import * as hoshiKuwagata from "./hoshi-kuwagata.ts";
import * as yamamichi from "./yamamichi.ts";
import * as yamagataPairs from "./yamagata-pairs.ts";
import * as yotsuYamagata from "./yotsu-yamagata.ts";
import * as kasumiZuki from "./kasumi-zuki.ts";
import * as yamagata from "./yamagata.ts";
import * as iriYamagata from "./iri-yamagata.ts";
import * as sashiawaseIriYamagata from "./sashiawase-iri-yamagata.ts";
import * as itsutsuYamagata from "./itsutsu-yamagata.ts";
import * as itsutsuYamagataGuruma from "./itsutsu-yamagata-guruma.ts";
import * as mitsuChigaiYamagata from "./mitsu-chigai-yamagata.ts";
import * as kenYotsuBoshi from "./ken-yotsu-boshi.ts";
import * as fubukiNoYukiwa from "./fuki-no-yukiwa.ts";
import * as janomeWa from "./janome-wa.ts";
import * as kenYotsume from "./ken-yotsume.ts";
import * as oboroSuhama from "./oboro-suhama.ts";
import * as yamaNoJiBishi from "./yama-no-ji-bishi.ts";
import * as mitsuRinpo from "./mitsu-rinpo.ts";
import * as mitsuKashiraAwaseYamagata from "./mitsu-kumiawase-yamagata.ts";
import * as itowaNiKenMitsuBoshi from "./itowa-ni-hoso-mitsu-boshi.ts";
import * as ume from "./ume.ts";
import * as kiku from "./kiku.ts";
import * as karahana from "./karahana.ts";
import * as karahanaSplit from "./karahana-split.ts";
import * as karahanaVine from "./karahana-vine.ts";
import * as karahanaFusenRing from "./karahana-fusen-ring.ts";
import * as karahanaSide from "./karahana-side.ts";
import * as mokko from "./mokko.ts";
import * as mokkoVariants from "./mokko-variants.ts";
import * as mokkoBands from "./mokko-bands.ts";
import * as mokkoSplit from "./mokko-split.ts";
import * as uriSwords from "./uri-swords.ts";
import * as mokkoArrangements from "./mokko-arrangements.ts";
import * as objects from "./objects.ts";
import * as noshi from "./noshi.ts";
import * as tsuchi from "./tsuchi.ts";
import * as heishi from "./heishi.ts";
import * as hei from "./hei.ts";
import * as fukuro from "./fukuro.ts";
import * as suhama from "./suhama.ts";
import * as kotoNoTsume from "./koto-no-tsume.ts";
import * as fumi from "./fumi.ts";
import * as yumi from "./yumi.ts";
import * as kase from "./kase.ts";
import * as karakasa from "./karakasa.ts";
import * as kasa from "./kasa.ts";
import * as koma from "./koma.ts";
import * as mamezo from "./mamezo.ts";
import * as spoolToy from "./spool-toy.ts";
import * as kamashiki from "./kamashiki.ts";
import * as chigiri from "./chigiri.ts";
import * as kutsuwa from "./kutsuwa.ts";
import * as shogiKoma from "./shogi-koma.ts";
import * as jigami from "./jigami.ts";
import * as maribasami from "./maribasami.ts";
import * as paddles from "./paddles.ts";
import * as kotoji from "./kotoji.ts";
import * as kagi from "./kagi.ts";
import * as itomaki from "./itomaki.ts";
import * as ho from "./ho.ts";
import * as fundo from "./fundo.ts";
import * as ikari from "./ikari.ts";
import * as masu from "./masu.ts";
import * as kama from "./kama.ts";
import * as ogi from "./ogi.ts";
import * as uchiwa from "./uchiwa.ts";
import * as zeni from "./zeni.ts";
import * as kuruma from "./kuruma.ts";
import * as plainForms from "./plain-forms.ts";
import * as arms from "./arms.ts";
import * as masakariVariants from "./masakari-variants.ts";
import * as shapes from "./shapes.ts";
import * as hishiForms from "./hishi-forms.ts";
import * as hishiClusters from "./hishi-clusters.ts";
import * as kuyoHosokawa from "./kuyo-hosokawa.ts";
import * as hishiBark from "./hishi-bark.ts";
import * as hishiPyramid from "./hishi-pyramid.ts";
import * as hishiLinks from "./hishi-links.ts";
import * as hishiKage from "./hishi-kage.ts";
import * as hishiUke from "./hishi-uke.ts";
import * as kakuHizumi from "./kaku-hizumi.ts";
import * as kakuHakkaku from "./kaku-hakkaku.ts";
import * as manjiUke from "./manji-uke.ts";
import * as manjiBishi from "./manji-bishi.ts";
import * as hikiryoTsunagi from "./hikiryo-tsunagi.ts";
import * as kanawaFive from "./kanawa-five.ts";
import * as kanSix from "./kan-six.ts";
import * as kuyoMusubi from "./kuyo-musubi.ts";
import * as ishidatami from "./ishidatami.ts";
import * as tomoe from "./tomoe.ts";
import * as tomoeRings from "./tomoe-rings.ts";
import * as tomoeTwists from "./tomoe-twists.ts";
import * as tomoeLinks from "./tomoe-links.ts";
import * as juNoJi from "./ju-no-ji.ts";
import * as kurusuBishi from "./kurusu-bishi.ts";
import * as hanabishiEyes from "./hanabishi-eyes.ts";
import * as tier1 from "./tier1.ts";
import * as kikkoWithFlowers from "./kikko-with-flowers.ts";
import * as kikkoShellPanels from "./kikko-shell-panels.ts";
import * as kikkoVariants from "./kikko-variants.ts";
import * as kikkoArrangements from "./kikko-arrangements.ts";
import * as urokoForms from "./uroko-forms.ts";
import * as hanabishiVines from "./hanabishi-vines.ts";
import * as hanabishiFans from "./hanabishi-fans.ts";
import * as hanabishiRingKnots from "./hanabishi-ring-knots.ts";
import * as hanabishiPanels from "./hanabishi-panels.ts";
import * as hanabishiSplit from "./hanabishi-split.ts";
import * as hanabishiCrane from "./hanabishi-crane.ts";
import * as hanabishiCornerPanels from "./hanabishi-corner-panels.ts";
import * as hanabishiForms from "./hanabishi-forms.ts";
import * as greatLeaves from "./great-leaves.ts";
import * as variants from "./variants.ts";
import * as kakuMeyui from "./kaku-meyui.ts";
import * as hikiryo from "./hikiryo.ts";
import * as lattice from "./lattice.ts";
import * as meyui from "./meyui.ts";
import * as meyuiVariants from "./meyui-variants.ts";
import * as meyuiSets from "./meyui-sets.ts";
import * as inazuma from "./inazuma.ts";
import * as inazumaVariants from "./inazuma-variants.ts";
import * as inazumaFrets from "./inazuma-frets.ts";
import * as wachigai from "./wachigai.ts";
import * as wachigaiFlowers from "./wachigai-flowers.ts";
import * as shippo from "./shippo.ts";
import * as kaku from "./kaku.ts";
import * as kakuWoven from "./kaku-woven.ts";
import * as kakuMore from "./kaku-more.ts";
import * as kakuCorners from "./kaku-corners.ts";
import * as yukiwa from "./yukiwa.ts";
import * as yukiwaYamakaze from "./yukiwa-yamakaze.ts";
import * as manji from "./manji.ts";
import * as manjiKnot from "./manji-knot.ts";

import * as kai from "./kai.ts";
import * as kabutoGai from "./kabuto-gai.ts";
import * as kaiVariants from "./kai-variants.ts";
import * as iori from "./iori.ts";

import * as fuji from "./fuji.ts";
import * as dragons from "./dragons.ts";
import * as gaku from "./gaku.ts";
import * as kikyoCurled from "./kikyo-curled.ts";

import * as rinpo from "./rinpo.ts";

import * as oikakeBishiKakitsubata from "./oikake-bishi-kakitsubata.ts";
import * as mitsuwariNadeshiko from "./mitsuwari-nadeshiko.ts";
const modules: Record<string, unknown>[] = [ichoBishi, mitsuwariNadeshiko, oikakeBishiKakitsubata, fusenryo, daikon, geometric, fuji, dragons, kai, shapes, plainForms, tomoe, flowers, kiku, ume, karahana, mokko, leaves, kiri, objects, arms, natural, birds, oyakoBato, hatoCells, tier1, kikkoVariants, greatLeaves, variants, kakuMeyui, hikiryo, lattice, meyui, ogi, iori, inazuma, uchiwa, gaku, wachigai, shippo, kaku, yukiwa, sakura, kikyo, kikyoKnots, zeni, kaiVariants, manji, kuruma, kikyoCurled, fundo, kariganeVariants, masu, usagiVariants, choVariants, choFlight, mokkoVariants, kikyoProfile, yama, kama, meyuiVariants, ringedCharacters, inazumaVariants, masakariVariants, wachigaiFlowers, kakuMore, kotoji, itomaki, gentianWheels, kan, katabami, suzumeMore, ho, gentianLeaves, inazumaFrets, gentianThread, icho, shogiKoma, goRingo, kariganeWheels, kame, ishidatami, kakuCorners, jigami, omodaka, yamamichi, maribasami, paddles, kamashiki, mapleStream, meyuiSets, chigiri, myoga, dianthus, mokkoArrangements, kutsuwa, kakuWoven, kashiwa, kashiwaLeaves, kase, peonyFaces, tsuta, janome, horns, koma, tsutaArrangements, nashi, tachibanaBoughs, peonyOrbits, suhama, yamagataPairs, hyotan, kotoNoTsume, fumi, chinaPink, tessen, yumi, awaSprays, kuchinashi, heishi, teaFruit, asaArrangements, spatterdock, fukuro, kurumi, warabi, sugi, sumire, renge, asaTail, mamezo, hoju, zukin, gotoku, futowaKoma, shamigoma, spoolToy, tsuzumi, noshi, chigaiMitsuYamagata, chochin, hansho, hane, tsuchi, yuiwata, sanNoJi, mitsuwariKurusu, mitsuTsuruMakuwa, yotsuYamagata, nanten, hoshi, kuyoArrangements, aoiVariants, ya, yaWheels, kikkoArrangements, waClassA, takanohaArrangements, waAndKanawa, kasaneMitsuBoshi, urokoForms, aoiWheels, tsukiClassA, tsuruClassA, hishiForms, hishiClusters, hishiBark, kiriVariants, komochiWa, izutsuForms, hanabishiForms, kuginukiForms, yuiwataBishi, fujiWa, kiriStanding, kiriRosettes, wellLattice, tomoeRings, hanabishiDetail, kiriSplit, kiriWheels, wellProjection, hanabishiClusters, hanabishiDivisions, wellKnots, foldedWells, hanabishiKage, sasaGroups, sasaGeometry, takanohaFramed, sasaStems, kuwagata, matsuFolded, matsuLinked, matsuCurled, matsuCrowns, chojiCircles, chojiSpokes, chojiShaped, rinpo, ogiLattices, spatterdockLozenge, uchiwaPine, kutsuwaBishi, ikari, gionBishi, chojiTomoe, tomoeLinks, kagi, fusenIcho, hoshiKuwagata, igetaArrangements, juNoJi, kabutoGai, kurusuBishi, hanabishiEyes, tomoeTwists, choTomoe, hanabishiVines, hanabishiFans, hanabishiRingKnots, hanabishiPanels, hanabishiCornerPanels, kikkoWithFlowers, kikkoShellPanels, sakuraBranches, kasa, rice, orchidBranches, hishiPyramid, hishiLinks, hishiKage, yamagata, hishiUke, iriYamagata, kakuHizumi, karahanaSplit, sashiawaseIriYamagata, itsutsuYamagata, kakuHakkaku, itsutsuYamagataGuruma, karahanaVine, manjiUke, mitsuChigaiYamagata, manjiBishi, antlerPairs, hikiryoTsunagi, kenYotsuBoshi, manjiKnot, hanabishiSplit, kanawaFive, hanabishiCrane, kanSix, fubukiNoYukiwa, karahanaFusenRing, karahanaSide, mokkoBands, mokkoSplit, kuyoMusubi, kuyoHosokawa, janomeWa, kenYotsume, yukiwaYamakaze, oboroSuhama, yamaNoJiBishi, shoNoJi, karakasa, chojiVine, chojiKiri, mitsuRinpo, kasumiZuki, tsuruVariants, togarashi, hoya, yamabuki, kakitsubata, mitsuKashiraAwaseYamagata, hornPairs, itowaNiKenMitsuBoshi, uriSwords, kotojiKikyo, iNoJiBishi, musubiKarigane, musubiKariganeVariants, asaNoHaGuruma, mitsuwariUmebachi, mukoOmodaka, kokumochiKatabami, hei, choGuruma, mitsuKarahaCho, choMore, yoshidaCho, horaiKame, mukaiEbi, oikakeFutatsuKame];
import * as ogiLattices from "./ogi-lattices.ts";

import * as spatterdockLozenge from "./spatterdock-lozenge.ts";

import * as uchiwaPine from "./uchiwa-pine.ts";

import * as kutsuwaBishi from "./kutsuwa-bishi.ts";

import * as matsuLinked from "./matsu-linked.ts";

import * as matsuCrowns from "./matsu-crowns.ts";

import * as matsuCurled from "./matsu-curled.ts";

import * as chojiCircles from "./choji-circles.ts";

import * as chojiSpokes from "./choji-spokes.ts";

import * as chojiShaped from "./choji-shaped.ts";
import * as chojiTomoe from "./choji-tomoe.ts";
import * as hoya from "./hoya.ts";
import * as yamabuki from "./yamabuki.ts";
import * as kakitsubata from "./kakitsubata.ts";
import * as chojiVine from "./choji-vine.ts";
import * as chojiKiri from "./choji-kiri.ts";
import * as togarashi from "./togarashi.ts";

import * as kiriRosettes from "./kiri-rosettes.ts";

import * as kiriStanding from "./kiri-standing.ts";

import * as wellLattice from "./well-lattice.ts";

import * as kiriWheels from "./kiri-wheels.ts";

import * as kiriSplit from "./kiri-split.ts";

import * as wellProjection from "./well-projection.ts";

import * as wellKnots from "./well-knots.ts";
import * as foldedWells from "./folded-wells.ts";

import * as sasaGeometry from "./sasa-geometry.ts";

import * as sasaGroups from "./sasa-groups.ts";

import * as takanohaFramed from "./takanoha-framed.ts";

import * as sasaStems from "./sasa-stems.ts";

import * as matsuFolded from "./matsu-folded.ts";

import * as aoiVariants from "./aoi-variants.ts";

import * as aoiWheels from "./aoi-wheels.ts";

import * as kiriVariants from "./kiri-variants.ts";

import * as mitsuwariKurusu from "./mitsuwari-kurusu.ts";
import * as mitsuTsuruMakuwa from "./mitsu-tsuru-makuwa.ts";
import * as waClassA from "./wa-class-a.ts";
import * as waAndKanawa from "./wa-and-kanawa.ts";
import * as kasaneMitsuBoshi from "./kasane-mitsu-boshi.ts";
import * as tsukiClassA from "./tsuki-class-a.ts";
import * as tsuruClassA from "./tsuru-class-a.ts";
import * as tsuruVariants from "./tsuru-variants.ts";
import * as komochiWa from "./komochi-wa.ts";
import * as fujiWa from "./neji-wa.ts";
import * as chigaiMitsuYamagata from "./chigai-mitsu-yamagata.ts";

import * as chochin from "./chochin.ts";

import * as hansho from "./hansho.ts";

import * as hane from "./hane.ts";

import * as kurumi from "./kurumi.ts";

import * as warabi from "./warabi.ts";

import * as sugi from "./sugi.ts";

import * as sumire from "./sumire.ts";

import * as renge from "./renge.ts";

import * as asaTail from "./asa-tail.ts";

import * as hoju from "./hoju.ts";

import * as zukin from "./zukin.ts";

import * as gotoku from "./gotoku.ts";
import * as gionBishi from "./gion-bishi.ts";

import * as futowaKoma from "./futowa-koma.ts";

import * as shamigoma from "./shamigoma.ts";

import * as tsuzumi from "./tsuzumi.ts";

import * as tessen from "./tessen.ts";
import * as yuiwata from "./yuiwata.ts";
import * as yuiwataBishi from "./yuiwata-bishi.ts";

import * as kuchinashi from "./kuchinashi.ts";

import * as asaArrangements from "./asa-arrangements.ts";

import * as tsutaArrangements from "./tsuta-arrangements.ts";

import * as nashi from "./nashi.ts";

import * as hyotan from "./hyotan.ts";

import * as kashiwa from "./kashiwa.ts";

import * as kashiwaLeaves from "./kashiwa-leaves.ts";

import * as tsuta from "./tsuta.ts";

import * as omodaka from "./omodaka.ts";

import * as myoga from "./myoga.ts";

import * as katabami from "./katabami.ts";

import * as icho from "./icho.ts";

import * as sakuraBranches from "./sakura-branches.ts";
import * as sakura from "./sakura.ts";

import * as kikyo from "./kikyo.ts";

import * as kikyoKnots from "./kikyo-knots.ts";


import * as kikyoProfile from "./kikyo-profile.ts";
import * as ringedCharacters from "./ringed-characters.ts";
import * as sanNoJi from "./san-no-ji.ts";
import * as gentianWheels from "./gentian-wheels.ts";

import * as gentianLeaves from "./gentian-leaves.ts";

import * as gentianThread from "./gentian-thread.ts";
import * as goRingo from "./go-no-ji-ringo.ts";
import * as shoNoJi from "./sho-no-ji.ts";
import * as mapleStream from "./maple-stream.ts";
import * as tachibanaBoughs from "./tachibana-boughs.ts";
import * as dianthus from "./dianthus.ts";
import * as chinaPink from "./china-pink.ts";
import * as teaFruit from "./tea-fruit.ts";
import * as spatterdock from "./spatterdock.ts";
import * as peonyFaces from "./peony-faces.ts";
import * as peonyOrbits from "./peony-orbits.ts";
import * as musubiKarigane from "./musubi-karigane.ts";
import * as musubiKariganeVariants from "./musubi-karigane-variants.ts";
import * as asaNoHaGuruma from "./asa-no-ha-guruma.ts";
import * as mitsuwariUmebachi from "./mitsuwari-umebachi.ts";
import * as mukoOmodaka from "./muko-omodaka.ts";
import * as kokumochiKatabami from "./kokumochi-katabami.ts";

import * as headwear from "./headwear.ts";
modules.push(headwear);
import * as nasubi from "./nasubi.ts";
modules.push(nasubi);
import * as basho from "./basho.ts";
modules.push(basho);

import * as umeNariOmodaka from "./ume-nari-omodaka.ts";
modules.push(umeNariOmodaka);

import * as wariOmodaka from "./wari-omodaka.ts";
modules.push(wariOmodaka);

import * as komochibaDakiOmodaka from "./komochiba-daki-omodaka.ts";
modules.push(komochibaDakiOmodaka);

import * as nejiOmodaka from "./neji-omodaka.ts";
modules.push(nejiOmodaka);

import * as mitsuTsuruKohone from "./mitsu-tsuru-kohone.ts";
modules.push(mitsuTsuruKohone);

import * as mitsuOiKohone from "./mitsu-oi-kohone.ts";
modules.push(mitsuOiKohone);

import * as dakiKohone from "./daki-kohone.ts";
modules.push(dakiKohone);

import * as edaKohone from "./eda-kohone.ts";
modules.push(edaKohone);

import * as mukaiNami from "./mukai-nami.ts";
modules.push(mukaiNami);

import * as oikakeNami from "./oikake-nami.ts";
modules.push(oikakeNami);

import * as mitsuwariNami from "./mitsuwari-nami.ts";
modules.push(mitsuwariNami);

import * as okuriNami from "./odori-nami.ts";
modules.push(okuriNami);

import * as chuwaNiTachiNami from "./chuwa-ni-tachi-nami.ts";
modules.push(chuwaNiTachiNami);

import * as mitsuKasaneKakeGumo from "./mitsu-kasane-kake-gumo.ts";
modules.push(mitsuKasaneKakeGumo);

import * as tomoeGumo from "./tomoe-gumo.ts";
modules.push(tomoeGumo);

import * as yaeGumo from "./yae-gumo.ts";
modules.push(yaeGumo);

import * as goheiGumo from "./gohei-gumo.ts";
modules.push(goheiGumo);

import * as hitotsuTsuruAoi from "./hitotsu-tsuru-aoi.ts";
modules.push(hitotsuTsuruAoi);

import * as futabaAoi from "./futaba-aoi.ts";
modules.push(futabaAoi);

import * as hanatsukiFutabaAoi from "./hanatsuki-futaba-aoi.ts";
modules.push(hanatsukiFutabaAoi);

import * as futatsuIne from "./futatsu-ine.ts";
modules.push(futatsuIne);

import * as dakiAwa from "./daki-awa.ts";
modules.push(dakiAwa);

import * as yotsuAmi from "./kawari-yotsu-awa.ts";
modules.push(yotsuAmi);

import * as maruNiHidariHanareAoi from "./maru-ni-hidari-hanare-aoi.ts";
modules.push(maruNiHidariHanareAoi);

import * as maruNiWariHiiragi from "./maru-ni-wari-hiiragi.ts";
modules.push(maruNiWariHiiragi);

import * as kiriTakeZasa from "./kiri-take-zasa.ts";
modules.push(kiriTakeZasa);

import * as takewaNiSangaiMatsu from "./takewa-ni-sangai-matsu.ts";
modules.push(takewaNiSangaiMatsu);

import * as mitsuYoseNashiNoHana from "./mitsu-yose-nashi-no-hana.ts";
modules.push(mitsuYoseNashiNoHana);

import * as edaMaruNoHisago from "./eda-maru-no-hisago.ts";
modules.push(edaMaruNoHisago);

import * as torikabuto from "./torikabuto.ts";
modules.push(torikabuto);

import * as mizuOmodaka from "./mizu-omodaka.ts";
modules.push(mizuOmodaka);

import * as mitsumoriOmodaka from "./mitsumori-omodaka.ts";
modules.push(mitsumoriOmodaka);

import * as chuwaNiDakiOmodaka from "./chuwa-ni-daki-omodaka.ts";
modules.push(chuwaNiDakiOmodaka);

import * as mitsuOmodakaNoMaru from "./mitsu-omodaka-no-maru.ts";
modules.push(mitsuOmodakaNoMaru);

import * as mitsuwariOmodaka from "./mitsuwari-omodaka.ts";
modules.push(mitsuwariOmodaka);

import * as haBotan from "./ha-botan.ts";
modules.push(haBotan);

import * as edaBotan from "./eda-botan.ts";
modules.push(edaBotan);

import * as botanEdaMaru from "./botan-eda-maru.ts";
modules.push(botanEdaMaru);

import * as sendaiBotan from "./sendai-botan.ts";
modules.push(sendaiBotan);

import * as konoeBotan from "./konoe-botan.ts";
modules.push(konoeBotan);

import * as rikyuBotan from "./rikyu-botan.ts";
modules.push(rikyuBotan);

import * as mitsuRan from "./mitsu-ran.ts";
modules.push(mitsuRan);

import * as mamukiRan from "./mamuki-ran.ts";
modules.push(mamukiRan);

import * as mukaiBotan from "./mukai-botan.ts";
modules.push(mukaiBotan);

import * as dakiKikuNoHa from "./daki-kiku-no-ha.ts";
modules.push(dakiKikuNoHa);

import * as edaIchiyoBotan from "./eda-ichiyo-botan.ts";
modules.push(edaIchiyoBotan);

import * as itowaNiEBotan from "./itowa-ni-e-botan.ts";
modules.push(itowaNiEBotan);

import * as hatsukiKyoGiku from "./hatsuki-kyo-giku.ts";
modules.push(hatsukiKyoGiku);

import * as korinZuru from "./korin-zuru.ts";
modules.push(korinZuru);

import * as mamukiTsuruNoMaru from "./mamuki-tsuru-no-maru.ts";
modules.push(mamukiTsuruNoMaru);

import * as maiZuru from "./mai-zuru.ts";
modules.push(maiZuru);

import * as matsubaMaruNiKiriZuru from "./matsuba-maru-ni-kiri-zuru.ts";
modules.push(matsubaMaruNiKiriZuru);

import * as takaNoMaru from "./taka-no-maru.ts";
modules.push(takaNoMaru);

import * as hooNoMaru from "./hoo-no-maru.ts";
modules.push(hooNoMaru);

import * as kiriNiHoo from "./kiri-ni-hoo.ts";
modules.push(kiriNiHoo);

import * as izutsuKuzushi from "./izutsu-kuzushi.ts";
modules.push(izutsuKuzushi);

import * as itsutsuYoseHeishi from "./itsutsu-yose-heishi.ts";
modules.push(itsutsuYoseHeishi);

import * as tama from "./tama.ts";
modules.push(tama);

import * as mamezoBishi from "./mamezo-bishi.ts";
modules.push(mamezoBishi);

import * as futatsuYuiwata from "./futatsu-yuiwata.ts";
modules.push(futatsuYuiwata);

import * as itowaNiIchoBishi from "./itowa-ni-icho-bishi.ts";
modules.push(itowaNiIchoBishi);

import * as yukiwaNiChigaiOriNoshi from "./yukiwa-ni-chigai-ori-noshi.ts";
modules.push(yukiwaNiChigaiOriNoshi);

import * as kawariTorikabuto from "./kawari-torikabuto.ts";
modules.push(kawariTorikabuto);

import * as mitsugumiKuwagata from "./mitsugumi-kuwagata.ts";
modules.push(mitsugumiKuwagata);

import * as mitsuYoseMitsubaRindo from "./mitsu-yose-mitsuba-rindo.ts";
modules.push(mitsuYoseMitsubaRindo);

import * as sekichikuCho from "./sekichiku-cho.ts";
modules.push(sekichikuCho);

import * as shinNoDaikon from "./shin-no-daikon.ts";
modules.push(shinNoDaikon);

import * as mitsuRenge from "./mitsu-renge.ts";
modules.push(mitsuRenge);

import * as oikakeKakitsubata from "./oikake-kakitsubata.ts";
modules.push(oikakeKakitsubata);

import * as katateWarabiMaru from "./katate-warabi-maru.ts";
modules.push(katateWarabiMaru);

import * as kyoYamabuki from "./kyo-yamabuki.ts";
modules.push(kyoYamabuki);

import * as ineBishi from "./ine-bishi.ts";
modules.push(ineBishi);

import * as komochiDakiHiiragi from "./komochi-daki-hiiragi.ts";
modules.push(komochiDakiHiiragi);

import * as matsubaZuru from "./matsuba-zuru.ts";
modules.push(matsubaZuru);

import * as dakiIneNoMaru from "./daki-ine-no-maru.ts";
modules.push(dakiIneNoMaru);

import * as wariWakamatsu from "./wari-wakamatsu.ts";
modules.push(wariWakamatsu);

import * as mitsuwariWakamatsu from "./mitsuwari-wakamatsu.ts";
modules.push(mitsuwariWakamatsu);

import * as dakiWakamatsu from "./daki-wakamatsu.ts";
modules.push(dakiWakamatsu);

import * as wakatakeNoMaru from "./wakatake-no-maru.ts";
modules.push(wakatakeNoMaru);

import * as uwajimaZasa from "./uwajima-zasa.ts";
modules.push(uwajimaZasa);

import * as hatoNoMaru from "./hato-no-maru.ts";
modules.push(hatoNoMaru);

import * as kobatoSanbaBato from "./komochi-sanwa-bato.ts";
modules.push(kobatoSanbaBato);

import * as mitsuFukuraSuzume from "./mitsu-fukura-suzume.ts";
modules.push(mitsuFukuraSuzume);

import * as suzumeBishi from "./suzume-bishi.ts";
modules.push(suzumeBishi);

import * as mukaiKarigane from "./mukai-karigane.ts";
modules.push(mukaiKarigane);

import * as musubiMitsuKarigane from "./musubi-mitsu-karigane.ts";
modules.push(musubiMitsuKarigane);

import * as namiNiUsagi from "./nami-ni-usagi.ts";
modules.push(namiNiUsagi);

import * as ebiNoMaru from "./ebi-no-maru.ts";
modules.push(ebiNoMaru);

import * as tachiNamiNiUsagi from "./tachi-nami-ni-usagi.ts";
modules.push(tachiNamiNiUsagi);

import * as hanaKaji from "./hana-kaji.ts";
modules.push(hanaKaji);

import * as oniKajiNoHaBishi from "./oni-kaji-no-ha-bishi.ts";
modules.push(oniKajiNoHaBishi);

import * as oniKajiNoHa from "./oni-kaji-no-ha.ts";
modules.push(oniKajiNoHa);

import * as hosowaNiMitsuKakitsubata from "./hosowa-ni-mitsu-kakitsubata.ts";
modules.push(hosowaNiMitsuKakitsubata);

import * as mitsuKameNoMaru from "./mitsu-kame-no-maru.ts";
modules.push(mitsuKameNoMaru);

import * as mukaiZuru from "./mukai-zuru.ts";
modules.push(mukaiZuru);

import * as chuwaNiNanbuZuru from "./chuwa-ni-nanbu-zuru.ts";
modules.push(chuwaNiNanbuZuru);

import * as tsuruBishi from "./tsuru-bishi.ts";
modules.push(tsuruBishi);
import * as kaedeKiri from "./kaede-kiri.ts";
modules.push(kaedeKiri);

import * as irekoKanIzutsu from "./ireko-kan-izutsu.ts";
modules.push(irekoKanIzutsu);

import * as mitsuwariRan from "./mitsuwari-ran.ts";
modules.push(mitsuwariRan);

import * as uraHanaAoi from "./ura-hana-aoi.ts";
modules.push(uraHanaAoi);

import * as yashimaOgi from "./yashima-ogi.ts";
modules.push(yashimaOgi);

import * as hanaUsagi from "./hana-usagi.ts";
modules.push(hanaUsagi);

import * as hiiragiTomoe from "./hiiragi-tomoe.ts";
modules.push(hiiragiTomoe);

import * as tabaneAwa from "./tachi-ine-awa.ts";
modules.push(tabaneAwa);

import * as mitsuHiOgi from "./mitsu-hi-ogi.ts";
modules.push(mitsuHiOgi);

import * as kikuNiMizu from "./kiku-ni-mizu.ts";
modules.push(kikuNiMizu);

import * as sendaiZasa from "./sendai-zasa.ts";
modules.push(sendaiZasa);

import * as chigaiYajiri from "./chigai-yajiri.ts";
modules.push(chigaiYajiri);

import * as orikae from "./orikae.ts";
modules.push(orikae);

import * as taishiKaku from "./taishi-kaku.ts";
modules.push(taishiKaku);

import * as soNoFujiWa from "./so-no-fuji-wa.ts";
modules.push(soNoFujiWa);

import * as hanareYukiwa from "./hanare-yukiwa.ts";
modules.push(hanareYukiwa);

import * as itowaNiKasaneYamamichi from "./itowa-ni-kasane-yamamichi.ts";
modules.push(itowaNiKasaneYamamichi);

import * as oikakeChoji from "./oikake-choji.ts";
modules.push(oikakeChoji);

import * as wariYa from "./wari-ya.ts";
modules.push(wariYa);

import * as matsubaChichirin from "./matsuba-chichirin.ts";
modules.push(matsubaChichirin);

import * as futatsuMatsubaChichirin from "./futatsu-matsuba-chichirin.ts";
modules.push(futatsuMatsubaChichirin);

import * as chichirinMatsubaBishi from "./chichirin-matsuba-bishi.ts";
modules.push(chichirinMatsubaBishi);

import * as mushikuiSanbonYa from "./mushikui-sanbon-ya.ts";
modules.push(mushikuiSanbonYa);

import * as ichoKuzushiGionMamori from "./icho-kuzushi-gion-mamori.ts";
modules.push(ichoKuzushiGionMamori);

import * as shinpoGasa from "./shinpo-gasa.ts";
modules.push(shinpoGasa);

import * as oriNoshiCho from "./ori-noshi-cho.ts";
modules.push(oriNoshiCho);

import * as miyakeRinpo from "./miyake-rinpo.ts";
modules.push(miyakeRinpo);

import * as tsunotateKabuto from "./tsunotate-kabuto.ts";
modules.push(tsunotateKabuto);

import * as tatsugashiraKabuto from "./tatsugashira-kabuto.ts";
modules.push(tatsugashiraKabuto);

import * as oikuzushiGionMamori from "./oikuzushi-gion-mamori.ts";
modules.push(oikuzushiGionMamori);

import * as matsubaCho from "./matsuba-cho.ts";
modules.push(matsubaCho);

import * as kudariKame from "./kudari-kame.ts";
modules.push(kudariKame);

import * as tsukaiTaka from "./tsukai-taka.ts";
modules.push(tsukaiTaka);

import * as ebaraMitsuZuru from "./ebara-mitsu-zuru.ts";
modules.push(ebaraMitsuZuru);

import * as rokkakuTakeSasaOriZuru from "./rokkaku-take-sasa-ori-zuru.ts";
modules.push(rokkakuTakeSasaOriZuru);

import * as fusaKiriOgiMaru from "./fusa-kiri-ogi-maru.ts";
modules.push(fusaKiriOgiMaru);

import * as mitsuwariKa from "./mitsuwari-ka.ts";
modules.push(mitsuwariKa);

import * as tsutsuMamori from "./tsutsu-mamori.ts";
modules.push(tsutsuMamori);

import * as hanairiMitsuKikkoKuzushi from "./hanairi-mitsu-kikko-kuzushi.ts";
modules.push(hanairiMitsuKikkoKuzushi);

import * as kenJanome from "./ken-janome.ts";
modules.push(kenJanome);

import * as yabureAsaNoHa from "./yabure-asa-no-ha.ts";
modules.push(yabureAsaNoHa);

import * as kuzushiKikkoHanabishi from "./kuzushi-kikko-hanabishi.ts";
modules.push(kuzushiKikkoHanabishi);

import * as shimabaraOgi from "./shimabara-ogi.ts";
modules.push(shimabaraOgi);

import * as takasakiOgi from "./takasaki-ogi.ts";
modules.push(takasakiOgi);

import * as shuro from "./shuro.ts";
modules.push(shuro);

import * as kineyaZakura from "./kineya-zakura.ts";
modules.push(kineyaZakura);

import * as sekkaNoYukiwa from "./sekka-no-yukiwa.ts";
modules.push(sekkaNoYukiwa);

import * as ochibaBune from "./ochiba-bune.ts";
modules.push(ochibaBune);

import * as kugeEboshi from "./kuge-eboshi.ts";
modules.push(kugeEboshi);

import * as kannushiEboshi from "./kannushi-eboshi.ts";
modules.push(kannushiEboshi);

import * as samuraiEboshi from "./samurai-eboshi.ts";
modules.push(samuraiEboshi);

import * as tsuruTsubaNiAoi from "./tsuru-tsuba-ni-aoi.ts";
modules.push(tsuruTsubaNiAoi);

import * as mizuNiHashikiGiku from "./mizu-ni-hashiki-giku.ts";
modules.push(mizuNiHashikiGiku);

import * as wariDakiHaGiku from "./wari-daki-ha-giku.ts";
modules.push(wariDakiHaGiku);

import * as kikuOriEda from "./kiku-ori-eda.ts";
modules.push(kikuOriEda);

import * as fusenHanaRyo from "./fusen-hana-ryo.ts";
modules.push(fusenHanaRyo);

import * as mukaiBizenCho from "./mukai-bizen-cho.ts";
modules.push(mukaiBizenCho);

import * as chuwaNiTsuchiyaIshi from "./chuwa-ni-tsuchiya-ishi.ts";
modules.push(chuwaNiTsuchiyaIshi);

import * as kawariHanabishiKuzushi from "./kawari-hanabishi-kuzushi.ts";
modules.push(kawariHanabishiKuzushi);

import * as oniHanabishi from "./oni-hanabishi.ts";
modules.push(oniHanabishi);

import * as yoBotan from "./yo-botan.ts";
modules.push(yoBotan);

import * as itsutsuSakuraIkari from "./itsutsu-sakura-ikari.ts";
modules.push(itsutsuSakuraIkari);

import * as katabamiMitsuIkari from "./katabami-mitsu-ikari.ts";
modules.push(katabamiMitsuIkari);

import * as ikariGiri from "./ikari-giri.ts";
modules.push(ikariGiri);

import * as tsuruHanabishi from "./tsuru-hanabishi.ts";
modules.push(tsuruHanabishi);

import * as tsuruIchoBishi from "./tsuru-icho-bishi.ts";
modules.push(tsuruIchoBishi);

import * as dansenChoban from "./dansen-choban.ts";
modules.push(dansenChoban);

import * as mitsuWariChoban from "./mitsu-wari-choban.ts";
modules.push(mitsuWariChoban);

import * as chobanBishi from "./choban-bishi.ts";
modules.push(chobanBishi);

import * as itowaNiChobanBishi from "./itowa-ni-choban-bishi.ts";
modules.push(itowaNiChobanBishi);

import * as yukiwaGataHansho from "./yukiwa-gata-hansho.ts";
modules.push(yukiwaGataHansho);

import * as chigaiHaboki from "./chigai-haboki.ts";
modules.push(chigaiHaboki);

import * as dakiHaboki from "./daki-haboki.ts";
modules.push(dakiHaboki);

import * as maruNiHashikiEdaBotan from "./maru-ni-hashiki-eda-botan.ts";
modules.push(maruNiHashikiEdaBotan);

import * as sakariNoBotan from "./sakari-no-botan.ts";
modules.push(sakariNoBotan);

import * as yotsuChigaiIshi from "./yotsu-chigai-ishi.ts";
modules.push(yotsuChigaiIshi);

import * as komochiBishi from "./komochi-bishi.ts";
modules.push(komochiBishi);

import * as yoseKaku from "./yose-kaku.ts";
modules.push(yoseKaku);

import * as kokumochiI from "./kokumochi-i.ts";
modules.push(kokumochiI);

import * as itowaNiWariYotsume from "./itowa-ni-wari-yotsume.ts";
modules.push(itowaNiWariYotsume);

import * as nakatsuMokko from "./nakatsu-mokko.ts";
modules.push(nakatsuMokko);

import * as mitsuBunsen from "./mitsu-bunsen.ts";
modules.push(mitsuBunsen);

import * as mitsuTomoeJi from "./mitsu-tomoe-ji.ts";
modules.push(mitsuTomoeJi);

import * as maruNiINoKanji from "./maru-ni-i-no-kanji.ts";
modules.push(maruNiINoKanji);

import * as chuwaNiFutatsuSuzu from "./chuwa-ni-futatsu-suzu.ts";
modules.push(chuwaNiFutatsuSuzu);

import * as wariTsuno from "./wari-tsuno.ts";
modules.push(wariTsuno);

import * as mitsumoriTsuno from "./mitsumori-tsuno.ts";
modules.push(mitsumoriTsuno);
import * as asaNoHana from "./asa-no-hana.ts";
modules.push(asaNoHana);

import * as tsutaBana from "./tsuta-bana.ts";
modules.push(tsutaBana);

import * as hosowaNiRengeHa from "./hosowa-ni-renge-ha.ts";
modules.push(hosowaNiRengeHa);

import * as janomeTakanoha from "./janome-takanoha.ts";
modules.push(janomeTakanoha);

import * as oreTakanoha from "./ore-takanoha.ts";
modules.push(oreTakanoha);

import * as orebaHiiragi from "./oreba-hiiragi.ts";
modules.push(orebaHiiragi);

import * as kawariTachibanaBishi from "./kawari-tachibana-bishi.ts";
modules.push(kawariTachibanaBishi);

import * as mukaiTachibanaBishi from "./mukai-tachibana-bishi.ts";
modules.push(mukaiTachibanaBishi);

import * as fusenTachibana from "./fusen-tachibana.ts";
modules.push(fusenTachibana);

import * as gyoyoTachibana from "./gyoyo-tachibana.ts";
modules.push(gyoyoTachibana);

import * as tachiTachibana from "./tachi-tachibana.ts";
modules.push(tachiTachibana);

import * as midareBotan from "./midare-botan.ts";
modules.push(midareBotan);

import * as futamataDaikon from "./futamata-daikon.ts";
modules.push(futamataDaikon);
import * as kagiGiri from "./kagi-giri.ts";
modules.push(kagiGiri);

import * as uchiwaGiri from "./uchiwa-giri.ts";
modules.push(uchiwaGiri);

import * as kanGiri from "./kan-giri.ts";
modules.push(kanGiri);

import * as kikyoGiri from "./kikyo-giri.ts";
modules.push(kikyoGiri);

import * as rikyuGiri from "./rikyu-giri.ts";
modules.push(rikyuGiri);

import * as noshiGiri from "./noshi-giri.ts";
modules.push(noshiGiri);

import * as sagiGiri from "./sagi-giri.ts";
modules.push(sagiGiri);

import * as ioriZasaFukuraSuzume from "./iori-zasa-fukura-suzume.ts";
modules.push(ioriZasaFukuraSuzume);

import * as karamomoKabuto from "./karamomo-kabuto.ts";
modules.push(karamomoKabuto);

import * as kashidateKabuto from "./kashidate-kabuto.ts";
modules.push(kashidateKabuto);

import * as goheidateKabuto from "./goheidate-kabuto.ts";
modules.push(goheidateKabuto);

import * as hiryudateKabuto from "./hiryudate-kabuto.ts";
modules.push(hiryudateKabuto);

import * as mamukiKakitsubata from "./mamuki-kakitsubata.ts";
modules.push(mamukiKakitsubata);

import * as mitsuKakitsubata from "./mitsu-kakitsubata.ts";
modules.push(mitsuKakitsubata);

import * as mukaiKakitsubata from "./mukai-kakitsubata.ts";
modules.push(mukaiKakitsubata);

import * as nebikiNirinKakitsubata from "./nebiki-nirin-kakitsubata.ts";
modules.push(nebikiNirinKakitsubata);

import * as kikkoChaNoMi from "./kikko-cha-no-mi.ts";
modules.push(kikkoChaNoMi);

import * as maruNiMitsuChaNoMi from "./maru-ni-mitsu-cha-no-mi.ts";
modules.push(maruNiMitsuChaNoMi);

import * as chaNoMiBishi from "./cha-no-mi-bishi.ts";
modules.push(chaNoMiBishi);

import * as dansenChobanSukashi from "./dansen-choban-sukashi.ts";
modules.push(dansenChobanSukashi);

import * as fusenChoban from "./fusen-choban.ts";
modules.push(fusenChoban);

import * as futasujiTsutsuMamori from "./futasuji-tsutsu-mamori.ts";
modules.push(futasujiTsutsuMamori);

import * as yosujiIchoKuzushiGionMamori from "./yosuji-icho-kuzushi-gion-mamori.ts";
modules.push(yosujiIchoKuzushiGionMamori);

import * as itowaNiMutsuTsumiIshi from "./itowa-ni-mutsu-tsumi-ishi.ts";
modules.push(itowaNiMutsuTsumiIshi);

import * as jusanIshi from "./jusan-ishi.ts";
modules.push(jusanIshi);

import * as maruNiMasu from "./maru-ni-masu.ts";
modules.push(maruNiMasu);
import * as nittaNakaguro from "./nitta-nakaguro.ts";
modules.push(nittaNakaguro);

import * as hosowaNiMitsuHiki from "./hosowa-ni-mitsu-hiki.ts";
modules.push(hosowaNiMitsuHiki);

import * as maruNiDeFutatsuHiki from "./maru-ni-de-futatsu-hiki.ts";
modules.push(maruNiDeFutatsuHiki);

import * as sumikiriKakuNiFutatsuHiki from "./sumikiri-kaku-ni-futatsu-hiki.ts";
modules.push(sumikiriKakuNiFutatsuHiki);

import * as kasaneIzutsu from "./kasane-izutsu.ts";
modules.push(kasaneIzutsu);

import * as chuwaNiYaseManji from "./chuwa-ni-yase-manji.ts";
modules.push(chuwaNiYaseManji);

import * as dakiMyogaKuzushi from "./daki-myoga-kuzushi.ts";
modules.push(dakiMyogaKuzushi);

import * as korinDakiMyoga from "./korin-daki-myoga.ts";
modules.push(korinDakiMyoga);

import * as wachigaiKuzushi from "./wachigai-kuzushi.ts";
modules.push(wachigaiKuzushi);

import * as itsutsuWachigai from "./itsutsu-wachigai.ts";
modules.push(itsutsuWachigai);

import * as itowachigaiKanawa from "./itowachigai-kanawa.ts";
modules.push(itowachigaiKanawa);

import * as mitsuwariIcho from "./mitsuwari-icho.ts";
modules.push(mitsuwariIcho);

import * as kikkoMitsuIcho from "./kikko-mitsu-icho.ts";
modules.push(kikkoMitsuIcho);

import * as janomeIcho from "./janome-icho.ts";
modules.push(janomeIcho);

import * as kenIcho from "./ken-icho.ts";
modules.push(kenIcho);

import * as kasaneIcho from "./kasane-icho.ts";
modules.push(kasaneIcho);

import * as chuwaNiTsukuriZuru from "./chuwa-ni-tsukuri-zuru.ts";
modules.push(chuwaNiTsukuriZuru);

import * as itowaNiKenMitsuKarahana from "./itowa-ni-ken-mitsu-karahana.ts";
modules.push(itowaNiKenMitsuKarahana);

import * as kenYotsuKarahana from "./ken-yotsu-karahana.ts";
modules.push(kenYotsuKarahana);

import * as yaeKarahana from "./yae-karahana.ts";
modules.push(yaeKarahana);

import * as maruNiKasaneFutatsuBoshi from "./maru-ni-kasane-futatsu-boshi.ts";
modules.push(maruNiKasaneFutatsuBoshi);

import * as kokumochiMitsuBoshi from "./kokumochi-mitsu-boshi.ts";
modules.push(kokumochiMitsuBoshi);

import * as maruNiYotsuBoshi from "./maru-ni-yotsu-boshi.ts";
modules.push(maruNiYotsuBoshi);
import * as itowaNiSangaiBishi from "./itowa-ni-sangai-bishi.ts";
modules.push(itowaNiSangaiBishi);
import * as futatsuKasaneBishi from "./futatsu-kasane-bishi.ts";
modules.push(futatsuKasaneBishi);
import * as chukageBishi from "./chukage-bishi.ts";
modules.push(chukageBishi);
import * as takewaNiNikaiMatsu from "./takewa-ni-nikai-matsu.ts";
modules.push(takewaNiNikaiMatsu);
import * as itowaNiMatsuBishi from "./itowa-ni-matsu-bishi.ts";
modules.push(itowaNiMatsuBishi);
import * as chigaiOgiBishi from "./chigai-ogi-bishi.ts";
modules.push(chigaiOgiBishi);
import * as nihonOgi from "./nihon-ogi.ts";
modules.push(nihonOgi);
import * as chobanGiri from "./choban-giri.ts";
modules.push(chobanGiri);

import * as futatsuFujiKuzushi from "./futatsu-fuji-kuzushi.ts";
modules.push(futatsuFujiKuzushi);

import * as hatsukiMitsuFuji from "./hatsuki-mitsu-fuji.ts";
modules.push(hatsukiMitsuFuji);

import * as ozekiOmodaka from "./ozeki-omodaka.ts";
modules.push(ozekiOmodaka);

import * as maruNiMukaiOmodaka from "./maru-ni-mukai-omodaka.ts";
modules.push(maruNiMukaiOmodaka);

import * as mitsuTachiOmodakaSanmai from "./mitsu-tachi-omodaka-sanmai.ts";
modules.push(mitsuTachiOmodakaSanmai);

import * as mitsuYoseOmodaka from "./mitsu-yose-omodaka.ts";
modules.push(mitsuYoseOmodaka);

import * as uraZakura from "./ura-zakura.ts";
modules.push(uraZakura);

import * as kameiZasaTake from "./kamei-zasa-take.ts";
modules.push(kameiZasaTake);

import * as itsutsuTachibana from "./itsutsu-tachibana.ts";
modules.push(itsutsuTachibana);

import * as mitsubaTachibana from "./mitsuba-tachibana.ts";
modules.push(mitsubaTachibana);

import * as futowaNiKageYahazu from "./futowa-ni-kage-yahazu.ts";
modules.push(futowaNiKageYahazu);

import * as futatsuYahazu from "./futatsu-yahazu.ts";
modules.push(futatsuYahazu);

import * as yaguruma from "./yaguruma.ts";
modules.push(yaguruma);
import * as kaBishi from "./ka-bishi.ts";
modules.push(kaBishi);

import * as kenUriNuki from "./ken-uri-nuki.ts";
modules.push(kenUriNuki);

import * as wariTachiAoi from "./wari-tachi-aoi.ts";
modules.push(wariTachiAoi);

import * as otaKikyo from "./ota-kikyo.ts";
modules.push(otaKikyo);

import * as tomoeForms from "./tomoe-forms.ts";
modules.push(tomoeForms);

import * as kakuFrames from "./kaku-frames.ts";
modules.push(kakuFrames);
import * as kashiwaMeiji from "./kashiwa-meiji.ts";
modules.push(kashiwaMeiji);

import * as chojiMeiji from "./choji-meiji.ts";
modules.push(chojiMeiji);

import * as hosowaNiHishiYotsume from "./hosowa-ni-hishi-yotsume.ts";
modules.push(hosowaNiHishiYotsume);

import * as kurumaYotsumeKuzushi from "./kuruma-yotsume-kuzushi.ts";
modules.push(kurumaYotsumeKuzushi);

import * as mitsumoriMitsume from "./mitsumori-mitsume.ts";
modules.push(mitsumoriMitsume);

import * as maruNiItsutsuIshi from "./maru-ni-itsutsu-ishi.ts";
modules.push(maruNiItsutsuIshi);

import * as yotsuIshi from "./yotsu-ishi.ts";
modules.push(yotsuIshi);

import * as maruNiItsutsuKakuIshi from "./maru-ni-itsutsu-kaku-ishi.ts";
modules.push(maruNiItsutsuKakuIshi);

export const ALL: CrestDef[] = modules.flatMap((m) => Object.values(m)).filter((v): v is CrestDef => typeof v === "object" && v !== null && "build" in v);
