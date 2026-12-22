// The entry @johnmorrisdotca/kamon-crests/animate: the construction animation, for a site that draws a crest's steps
// itself or wants the SVG of the animation as a string. Pure functions on strings; the animation is SVG and CSS, no script.

import { termName } from "./parts.js";
import type { Lang } from "./parts.js";
import { animatedSvg, durationOf, EXITS, firstRepeat, fullBuilt, loopSeconds, staticSvg, stepSvg, stepsOf, stepTimes } from "./render";
import type { AnimateOptions, Construction, Exit, Guide, Shape, Step } from "./render";

type CaptionKey = "place" | "under" | "centreOne" | "centreMany" | "mark" | "ruleCentre" | "ruleParallel" | "circle" | "gap" | "strike" | "trace" | "thicken" | "fade" | "mirror" | "turn" | "fill";

const CAPTIONS: Record<Lang, Record<CaptionKey, string>> = {
  en: {
    place: "Place {n} of {total}, clockwise: ",
    under: "Guide lines: ",
    centreOne: "mark the centre for width {width}",
    centreMany: "mark the centres for width {width}",
    mark: "keep the compass at width {width} and step it round the circle from the top, clockwise, to mark the six corners",
    ruleCentre: "rule the lines through the centre, edge to edge, clockwise",
    ruleParallel: "rule the parallel lines, edge to edge, from the top down",
    circle: "strike a circle with the compass",
    gap: "strike the gap circles, where one piece passes under another (compass at width {width}, its point on {width})",
    strike: "set the compass to width {width}, put its point on {width}, strike the circle",
    trace: "Trace only what is needed: the {name}",
    thicken: "Thicken the outline",
    fade: "Finished: erase the guide lines",
    mirror: "Build its mirror on the other side: the same circles and lines, then the ink",
    turn: "Build it at each other place, clockwise: the same circles and lines, then the ink",
    fill: "Fill the {name}",
  },
  ja: {
    place: "{total}か所の{n}か所目、時計回り：",
    under: "下書き：",
    centreOne: "幅{width}の円の中心に印をつける",
    centreMany: "幅{width}の円の中心に印をつける",
    mark: "コンパスを幅{width}のまま、円の上をいちばん上から時計回りに進めて、六つの角に印をつける",
    ruleCentre: "定規で、中心を通る直線を端から端まで、時計回りに引く",
    ruleParallel: "定規で、平行な直線を端から端まで、上から順に引く",
    circle: "コンパスで円を描く",
    gap: "重なりのすき間の円を描く（コンパスは幅{width}、針は{width}の印）",
    strike: "コンパスを幅{width}に合わせ、{width}の印に針を置いて、円を描く",
    trace: "必要な部分だけなぞる：{name}",
    thicken: "線を太くする",
    fade: "仕上げ：下書きを消す",
    mirror: "反対側にも、同じ円と線を描いて作る",
    turn: "ほかの位置にも時計回りに一つずつ、同じ円と線を描いて作る",
    fill: "色を塗る：{name}",
  },
  "zh-Hans": {
    place: "第{n}处，共{total}处，顺时针：",
    under: "底稿：",
    centreOne: "标出宽度{width}的圆心",
    centreMany: "标出宽度{width}的各圆心",
    mark: "圆规保持宽度{width}不变，从最上端起顺时针沿圆周依次截取，标出六个角点",
    ruleCentre: "用直尺画经过圆心的直线，从边到边，顺时针",
    ruleParallel: "用直尺画平行直线，从一端到另一端，从上到下",
    circle: "用圆规画圆",
    gap: "画重叠处的间隙圆，一件从另一件下面穿过（圆规宽度{width}，针尖放在标有{width}的点上）",
    strike: "把圆规调到宽度{width}，针尖放在标有{width}的圆心上，画圆",
    trace: "只描需要的部分：{name}",
    thicken: "把轮廓加粗",
    fade: "完成：擦去底稿",
    mirror: "在另一侧画出它的镜像：同样的圆和直线，然后上墨",
    turn: "按顺时针方向，在其余每个位置各画一次：同样的圆和直线，然后上墨",
    fill: "填色：{name}",
  },
  "zh-Hant": {
    place: "第{n}處，共{total}處，順時針：",
    under: "底稿：",
    centreOne: "標出寬度{width}的圓心",
    centreMany: "標出寬度{width}的各圓心",
    mark: "圓規保持寬度{width}不變，從最上端起順時針沿圓周依次截取，標出六個角點",
    ruleCentre: "用直尺畫經過圓心的直線，從邊到邊，順時針",
    ruleParallel: "用直尺畫平行直線，從一端到另一端，從上到下",
    circle: "用圓規畫圓",
    gap: "畫重疊處的間隙圓，一件從另一件下面穿過（圓規寬度{width}，針尖放在標有{width}的點上）",
    strike: "把圓規調到寬度{width}，針尖放在標有{width}的圓心上，畫圓",
    trace: "只描需要的部分：{name}",
    thicken: "把輪廓加粗",
    fade: "完成：擦去底稿",
    mirror: "在另一側畫出它的鏡像：同樣的圓和直線，然後上墨",
    turn: "依順時針方向，在其餘每個位置各畫一次：同樣的圓和直線，然後上墨",
    fill: "填色：{name}",
  },
  de: {
    place: "Stelle {n} von {total}, im Uhrzeigersinn: ",
    under: "Vorzeichnung: ",
    centreOne: "die Mitte für Breite {width} markieren",
    centreMany: "die Mitten für Breite {width} markieren",
    mark: "den Zirkel auf Breite {width} lassen und ihn von oben im Uhrzeigersinn auf dem Kreis abtragen, um die sechs Ecken zu markieren",
    ruleCentre: "mit dem Lineal die Geraden durch die Mitte ziehen, von Rand zu Rand, im Uhrzeigersinn",
    ruleParallel: "mit dem Lineal die parallelen Geraden ziehen, von Rand zu Rand, von oben nach unten",
    circle: "mit dem Zirkel einen Kreis schlagen",
    gap: "die Lückenkreise schlagen, wo ein Teil unter einem anderen hindurchgeht (Zirkel auf Breite {width}, seine Spitze auf {width})",
    strike: "den Zirkel auf Breite {width} stellen, die Spitze auf {width} setzen, den Kreis schlagen",
    trace: "Nur das Nötige nachziehen: {name}",
    thicken: "Die Kontur verdicken",
    fade: "Fertig: die Vorzeichnung ausradieren",
    mirror: "Auf der anderen Seite das Spiegelbild konstruieren: dieselben Kreise und Geraden, dann mit Tusche nachziehen",
    turn: "Es an jeder weiteren Stelle im Uhrzeigersinn konstruieren: dieselben Kreise und Geraden, dann mit Tusche nachziehen",
    fill: "Ausmalen: {name}",
  },
  fr: {
    place: "Position {n} sur {total}, dans le sens horaire\u00a0: ",
    under: "Tracé de construction\u00a0: ",
    centreOne: "marquer le centre pour la largeur {width}",
    centreMany: "marquer les centres pour la largeur {width}",
    mark: "garder le compas à la largeur {width} et le reporter sur le cercle, à partir du haut, dans le sens horaire, pour marquer les six sommets",
    ruleCentre: "à la règle, tirer les droites passant par le centre, d'un bord à l'autre, dans le sens horaire",
    ruleParallel: "à la règle, tirer les droites parallèles, d'un bord à l'autre, de haut en bas",
    circle: "tracer un cercle au compas",
    gap: "tracer les cercles de coupure, là où une pièce passe sous une autre (compas à la largeur {width}, sa pointe sur {width})",
    strike: "régler le compas à la largeur {width}, poser la pointe sur {width}, tracer le cercle",
    trace: "Repasser à l'encre seulement ce qui est nécessaire\u00a0: {name}",
    thicken: "Épaissir le contour",
    fade: "Terminé\u00a0: effacer le tracé de construction",
    mirror: "Construire son symétrique de l'autre côté\u00a0: mêmes cercles et mêmes droites, puis l'encrage",
    turn: "Le construire à chacune des autres positions, dans le sens horaire\u00a0: mêmes cercles et mêmes droites, puis l'encrage",
    fill: "Remplir\u00a0: {name}",
  },
  es: {
    place: "Posición {n} de {total}, en sentido horario: ",
    under: "Dibujo preparatorio: ",
    centreOne: "marcar el centro para la anchura {width}",
    centreMany: "marcar los centros para la anchura {width}",
    mark: "dejar el compás en la anchura {width} y llevarlo por el círculo desde arriba, en sentido horario, para marcar las seis esquinas",
    ruleCentre: "con la regla, trazar las rectas por el centro, de borde a borde, en sentido horario",
    ruleParallel: "con la regla, trazar las rectas paralelas, de borde a borde, de arriba abajo",
    circle: "trazar un círculo con el compás",
    gap: "trazar los círculos del hueco, donde una pieza pasa bajo otra (compás en la anchura {width}, su punta en {width})",
    strike: "poner el compás en la anchura {width}, apoyar su punta en {width}, trazar el círculo",
    trace: "Repasar solo lo necesario: {name}",
    thicken: "Engrosar el contorno",
    fade: "Terminado: borrar el dibujo preparatorio",
    mirror: "Construir su simétrico en el otro lado: los mismos círculos y rectas, y luego pasarlo a tinta",
    turn: "Construirlo en cada uno de los demás lugares, en sentido horario: los mismos círculos y rectas, y luego pasarlo a tinta",
    fill: "Rellenar: {name}",
  },
  ko: {
    place: "{total}곳 중 {n}번째, 시계 방향: ",
    under: "밑그림: ",
    centreOne: "너비 {width}인 원의 중심을 표시한다",
    centreMany: "너비 {width}인 원들의 중심을 표시한다",
    mark: "컴퍼스 너비는 {width} 그대로 두고, 원 둘레를 맨 위에서부터 시계 방향으로 차례로 옮기며 여섯 꼭짓점을 표시한다",
    ruleCentre: "자로, 중심을 지나는 직선을 끝에서 끝까지 시계 방향으로 긋는다",
    ruleParallel: "자로, 평행한 직선을 끝에서 끝까지 위에서부터 차례로 긋는다",
    circle: "컴퍼스로 원을 그린다",
    gap: "한 조각이 다른 조각 아래를 지나는 곳의 틈 원을 그린다 (컴퍼스 너비 {width}, 침은 {width} 표시에)",
    strike: "컴퍼스를 너비 {width}에 맞추고, 침을 {width}의 표시에 놓아 원을 그린다",
    trace: "필요한 부분만 따라 그린다: {name}",
    thicken: "윤곽을 굵게 그린다",
    fade: "완성: 밑그림을 지운다",
    mirror: "반대쪽에 거울상을 만든다: 같은 원과 직선을 그린 다음 잉크로 그린다",
    turn: "나머지 자리마다 시계 방향으로 만든다: 같은 원과 직선을 그린 다음 잉크로 그린다",
    fill: "색을 칠한다: {name}",
  },
};

/**
 * The words that say what a step does, for a caption under the drawing, naming the phase it belongs to: the underdrawing
 * ("Guide lines: set the compass to width 2, put its point on 2, strike the circle", "Guide lines: rule the parallel lines, edge
 * to edge, from the top down"), "Trace only what is needed", "Thicken the outline", "Fill the wood sorrel", "Finished: erase the
 * guide lines".
 *
 * A step of a place built in full (`fullBuilt`) says which place first: "Place 3 of 5, clockwise: Guide lines: set the compass to width 1, put its point on 1, strike the circle".
 *
 * @param step - One of a construction's `steps`.
 * @param construction - The construction it belongs to.
 * @param lang - `en`, `ja`, `zh-Hans`, `zh-Hant`, `de`, `fr`, `es` or `ko`; English when left out.
 * @returns A short sentence.
 *
 * @example
 * ```ts
 * import { stepCaption } from "@johnmorrisdotca/kamon-crests/animate";
 * import { crestSteps } from "@johnmorrisdotca/kamon-crests/load";
 *
 * const construction = await crestSteps("maru-ni-juji");
 * console.log(construction && stepCaption(construction.steps[1], construction, "en")); // "Guide lines: set the compass to width 1, put its point on 1, strike the circle"
 * ```
 */
export const stepCaption = (step: Step, construction: Construction, lang: Lang = "en"): string => {
  const say = (key: CaptionKey, values: Record<string, string | number | undefined> = {}): string => CAPTIONS[lang][key].replace(/\{([a-z]+)\}/g, (_slot, name: string) => {
    const value = values[name];

    return value === undefined ? "undefined" : String(value);
  });
  // A step of a place built in full says which place it is, then what the step does as the unit's did.
  if (step.place !== undefined) return say("place", { n: step.place[0], total: step.place[1] }) + stepCaption({ ...step, place: undefined }, construction, lang);
  const named = (part: string): string => {
    const name = termName(part, lang);

    if (lang === "en") return name.toLowerCase();

    return lang === "es" || lang === "fr" ? name.charAt(0).toLowerCase() + name.slice(1) : name;
  };
  const under = (key: CaptionKey, values: Record<string, string | number | undefined> = {}): string => say("under") + say(key, values);
  if (step.op === "centres") {
    const width = construction.guides[step.guides[0]]?.width;

    return under(step.guides.length === 1 ? "centreOne" : "centreMany", { width });
  }
  if (step.op === "mark") {
    const width = construction.guides[step.guide]?.width;

    return under("mark", { width });
  }
  if (step.op === "guide") {
    const guide = construction.guides[step.guide];
    if (guide?.type !== "circle") {
      // A line through the centre is one of a round of them; any other is one of a set of parallels.
      const [x, y, dx, dy = 0] = (guide?.d.match(/-?[\d.]+/g) ?? []).map(Number);
      const across = /h/.test(guide?.d ?? "") ? [dx, 0] : /v/.test(guide?.d ?? "") ? [0, dx] : [dx, dy];
      const centred = Math.abs((x - 100) * across[1] - (y - 100) * across[0]) < 0.05 * Math.hypot(across[0], across[1]);

      return under(centred ? "ruleCentre" : "ruleParallel");
    }
    if (guide.width === undefined) return under("circle");
    if (guide.gap === true) return under("gap", { width: guide.width });

    return under("strike", { width: guide.width });
  }
  if (step.op === "trace") return say("trace", { name: named(construction.shapes[step.shapes[0]]?.part ?? "") });
  if (step.op === "white") return lang === "ja" ? "白い線の両側を引く" : "Rule the two edges of the white line";
  if (step.op === "thicken") return say("thicken");
  if (step.op === "fade") return say("fade");
  if (step.op === "turn") {
    return step.shapes.every((i) => construction.shapes[i]?.flip === true && construction.shapes[i].turn === 0) ? say("mirror") : say("turn");
  }

  return say("fill", { name: named(step.part) });
};

/**
 * The step a given time into the animation is at.
 *
 * @param construction - A construction.
 * @param seconds - Seconds from the start, at speed 1.
 * @returns The index of the step that has begun most recently, or -1 before the first.
 *
 * @example
 * ```ts
 * import { stepAt } from "@johnmorrisdotca/kamon-crests/animate";
 * import { crestSteps } from "@johnmorrisdotca/kamon-crests/load";
 *
 * const construction = await crestSteps("janome");
 * console.log(construction && stepAt(construction, 0));   // -1
 * console.log(construction && stepAt(construction, 99));  // the last step
 * ```
 */
export const stepAt = (construction: Construction, seconds: number): number => {
  const times = stepTimes(construction);
  let at = -1;
  for (let i = 0; i < times.length; i += 1) if (times[i] <= seconds) at = i;

  return at;
};

/**
 * One part of a crest shown alone: the same construction with only that part's steps, so that drawing it (`stepSvg`,
 * `animatedSvg`) strikes that part's guides and draws that part's shapes, the unit first and then its turn, and leaves the rest
 * of the crest faint. `rest` is the step to hold it at: everything of the part drawn and its guides still there.
 *
 * - `count` rests on one of the motif (the unit, and its other half where it is flipped over), before the step that turns it to its other places.
 * - `arrangement` strikes, in place of the part's own guides, the lines of its arrangement: a spoke for each place the unit is turned to, and the mirror line of each flip.
 *
 * A part with no shape (the frame of a crest that has none) has no steps, and the whole crest is faint.
 *
 * @param construction - A crest's construction (`crestSteps()` loads it).
 * @param part - "frame", or a motif's id.
 * @param show - `count` or `arrangement`, for that side of a motif; left out, the part as it is.
 * @returns A new construction; the one given is not changed.
 *
 * @example
 * ```ts
 * import { isolated, stepSvg } from "@johnmorrisdotca/kamon-crests/animate";
 * import construction from "@johnmorrisdotca/kamon-crests/steps/maru-ni-juji";
 *
 * const cross = isolated(construction, "cross");
 * console.log(cross.steps.length < construction.steps.length);            // true: the ring's steps are left out
 * console.log(stepSvg(cross, cross.rest ?? 0).includes('opacity=".12"')); // true: the ring is there, faint
 * ```
 */
export const isolated = (construction: Construction, part: string, show?: "count" | "arrangement"): Construction => {
  const guides = [...construction.guides];
  const axes = show === "arrangement";
  const mine = construction.shapes.map((shape) => shape.part === part);
  if (axes) {
    const at = (deg: number): string => `${Math.round(10000 + 9600 * Math.sin((deg * Math.PI) / 180)) / 100} ${Math.round(10000 - 9600 * Math.cos((deg * Math.PI) / 180)) / 100}`;
    const turned = construction.shapes.filter((shape, i) => mine[i] && shape.turn !== undefined);
    // A line for the unit and for each place it is turned to, and a flip's mirror line half its turn round from upright: each ruled
    // full length, edge to edge through the centre, as every line is. A line already ruled (a half turn's, or a mirror on a spoke) is not ruled again.
    const angles = turned.flatMap((shape) => (shape.flip === true ? [shape.turn! / 2] : [0, shape.turn!]));
    const once = new Set(angles.map((deg) => Math.round((((deg % 180) + 180) % 180) * 1000) / 1000));
    // Ruled clockwise from 12 o'clock. An axis is no unit's guide: a turn does not strike it again.
    for (const deg of [...once].sort((a, b) => a - b)) guides.push({ type: "line", d: `M${at(deg)}L${at(deg + 180)}`, part });
  }
  const steps: Step[] = [];
  // The part's own circles and lines are struck as the crest strikes them, whatever is shown, and so is what the crest strikes before
  // the part begins (a frame's circles, which a motif in it reaches to): no ink goes on a page without what it is drawn on.
  const begins = construction.steps.findIndex((step) => ((step.op === "guide" || step.op === "mark") && construction.guides[step.guide].part === part) || (step.op === "centres" && step.guides.some((i) => construction.guides[i].part === part)) || ((step.op === "trace" || step.op === "thicken") && step.shapes.some((i) => mine[i])));
  const before = new Set(construction.steps.slice(0, Math.max(0, begins)).flatMap((step) => (step.op === "guide" || step.op === "mark" ? [step.guide] : step.op === "centres" ? step.guides : [])));
  const own = (i: number): boolean => i < construction.guides.length && (guides[i].part === part || before.has(i));
  // The lines of an arrangement are ruled after the part's own guides, before the first trace.
  let ruled = !axes;
  let turned = -1;
  for (const step of construction.steps) {
    if ((step.op === "guide" || step.op === "mark") && own(step.guide)) steps.push(step);
    if (step.op === "centres" && step.guides.some(own)) steps.push({ ...step, guides: step.guides.filter(own) });
    if (step.op === "white" && mine[step.shape]) steps.push(step);
    if ((step.op === "trace" || step.op === "thicken") && step.shapes.some((i) => mine[i])) {
      if (!ruled) for (let i = construction.guides.length; i < guides.length; i += 1) steps.push({ op: "guide", guide: i });
      ruled = true;
      steps.push({ ...step, shapes: step.shapes.filter((i) => mine[i]) });
    }
    if (step.op !== "draw" && step.op !== "turn") continue;
    const shapes = step.shapes.filter((i) => mine[i]);
    // A turn is two steps here: the flip that makes one whole of the motif, then the turn to its other places.
    const whole = step.op === "turn" ? shapes.filter((i) => construction.shapes[i].turn === 0) : shapes;
    const others = shapes.filter((i) => !whole.includes(i));
    if (whole.length > 0) steps.push({ ...step, shapes: whole });
    if (others.length > 0 && turned < 0 && show === "count") turned = steps.length;
    if (others.length > 0) steps.push({ ...step, shapes: others });
  }
  let rest = steps.length - 1;
  if (turned >= 0) {
    // A fill of the one shown can wait for a white line of another place. Here it comes before the turn.
    const unit = new Set(firstRepeat(construction.shapes, part));
    const later = steps.splice(turned);
    const waited = later.filter((step) => (step.op === "white" ? unit.has(step.shape) : "shapes" in step && step.shapes.every((i) => unit.has(i))));
    steps.push(...waited);
    rest = steps.length - 1;
    steps.push(...later.filter((step) => !waited.includes(step)));
  }
  if (steps.some((step) => step.op === "guide")) steps.push({ op: "fade" });

  return { guides, shapes: construction.shapes, steps, rest };
};

export { animatedSvg, durationOf, EXITS, fullBuilt, loopSeconds, staticSvg, stepSvg, stepsOf, stepTimes };
export type { AnimateOptions, Construction, Exit, Guide, Shape, Step };
