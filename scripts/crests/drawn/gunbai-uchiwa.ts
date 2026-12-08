// ぐんばいうちは, frame 26, right page, fourth row, first cell from the right.
// Cell pixels are measured about the midpoint of the two lobes (144, 164).
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, reversedRun, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const at = ([x, y]: V): V => [x - 144, 164 - y];
const line = (a: V, b: V): Piece => seg(at(a), at(b));
const arc = (a: V, b: V, bow: number): Piece => bowedArc(at(a), at(b), bow);
const narrow = (a: V, b: V, w: number): Region => thickSeg(at(a), at(b), w);
const ribbon = (a: V, b: V, bow: number, width: number): Region => {
  const edge = arc(a, b, bow);
  return edge.t === "L" ? narrow(a, b, width) : thickArc(edge.c, edge.r, width, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1));
};
const cord = (a: V, middle: V, b: V): Region => {
  const path = edge(a, middle, b);
  return path.t === "L" ? narrow(a, b, 4.5) : thickArc(path.c, path.r, 4.5, Math.min(path.a0, path.a1), Math.max(path.a0, path.a1));
};
// Set a short arc through the two ends using its rise read at the middle of the print.
const edge = (a: V, middle: V, b: V): Piece => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const rise = (dy * (middle[0] - a[0]) - dx * (middle[1] - a[1])) / Math.hypot(dx, dy);

  return arc(a, b, rise);
};

export function gunbaiUchiwaBuild(c: Builder): void {
  c.precision(3);
  const k = 0.506;
  const fill = (loops: Region[]): void => c.fill("war-fan", toPath(loops, { k }), "evenodd");

  // The tie loops sit behind the two lobes. The two long sides have separately measured end points.
  const cords = [
    ribbon([194, 69], [235, 134], 17, 4.5),
    ribbon([235, 134], [223, 160], 6, 4.5),
    ribbon([208, 130], [258, 152], 13, 4.5),
    ribbon([258, 152], [259, 204], 13, 4.5),
    ribbon([265, 158], [283, 115], -1, 4.5),
    ribbon([283, 115], [278, 75], -5, 4.5),
    ribbon([236, 178], [262, 155], -10, 7),
    ribbon([61, 233], [70, 192], -4, 7),
    cord([137, 274], [95, 267], [69, 241]),
    cord([69, 241], [67, 220], [74, 201]),
    cord([116, 241], [71, 237], [47, 221]),
    cord([47, 221], [39, 202], [40, 176]),
    cord([103, 306], [78, 295], [61, 276]),
    cord([61, 276], [54, 253], [58, 229]),
    ...([[69, 241], [47, 221], [61, 276]] as V[]).map((p) => disc(at(p), 2.25)),
  ];

  // The left rise and the right rise have different reaches and are measured separately.
  const leftBlade: Region = [
    edge([103, 117], [103, 98], [87, 87]),
    edge([87, 87], [63, 84], [40, 91]),
    edge([40, 91], [24, 111], [22, 137]),
    edge([22, 137], [28, 161], [47, 176]),
    edge([47, 176], [83, 206], [114, 242]),
    edge([114, 242], [128, 269], [151, 282]),
    edge([151, 282], [175, 281], [196, 268]),
    edge([196, 268], [200, 248], [186, 234]),
    edge([186, 234], [177, 236], [174, 243]),
    edge([174, 243], [184, 246], [189, 253]),
    edge([189, 253], [183, 265], [169, 271]),
    edge([169, 271], [148, 268], [136, 251]),
    edge([136, 251], [109, 207], [65, 172]),
    edge([65, 172], [42, 151], [35, 127]),
    edge([35, 127], [45, 106], [70, 99]),
    edge([70, 99], [82, 103], [84, 111]),
    edge([84, 111], [91, 119], [103, 117]),
  ];
  const rightBlade: Region = [
    edge([112, 106], [100, 89], [104, 66]),
    edge([104, 66], [119, 45], [143, 37]),
    edge([143, 37], [174, 39], [194, 54]),
    edge([194, 54], [206, 80], [209, 109]),
    edge([209, 109], [219, 149], [243, 183]),
    edge([243, 183], [256, 201], [255, 222]),
    edge([255, 222], [238, 242], [214, 249]),
    edge([214, 249], [194, 246], [193, 234]),
    edge([193, 234], [202, 226], [211, 235]),
    edge([211, 235], [227, 235], [241, 225]),
    edge([241, 225], [242, 208], [232, 195]),
    edge([232, 195], [207, 165], [196, 125]),
    edge([196, 125], [186, 82], [175, 60]),
    edge([175, 60], [145, 55], [123, 62]),
    edge([123, 62], [116, 74], [117, 83]),
    edge([117, 83], [130, 83], [135, 93]),
    edge([135, 93], [130, 105], [112, 106]),
  ];
  c.group(() => {
    for (const piece of cords) fill(carve([piece], [leftBlade, rightBlade]).map(reversedRun));
  });

  // The fastening has open eyelets, and the crossed runs remain visible between the lobes.
  const eyes: V[] = [[130, 115], [170, 125], [108, 156], [162, 169], [143, 204], [191, 207], [172, 243]];
  const laces = [
    narrow(eyes[0], eyes[2], 5), narrow(eyes[0], eyes[1], 5), narrow(eyes[0], eyes[3], 4),
    narrow(eyes[1], eyes[3], 5), narrow(eyes[2], eyes[4], 5),
    narrow(eyes[3], eyes[4], 5), narrow(eyes[3], eyes[5], 5),
    narrow(eyes[4], eyes[5], 5), narrow(eyes[5], eyes[6], 5),
    narrow([56, 132], eyes[2], 4),
    narrow([102, 111], [185, 224], 2.8), narrow([142, 117], [206, 235], 2.8),
    narrow([214, 125], [243, 125], 4),
    narrow([56, 132], [68, 125], 4), narrow([68, 125], [100, 152], 4),
    narrow([56, 132], [57, 146], 4), narrow([57, 146], [102, 153], 4),
  ];
  const eyeHoles = eyes.map((p) => disc(at(p), 4.5));
  c.group(() => {
    for (const lace of laces) fill(carve([lace], eyeHoles).map(reversedRun));
    for (const eye of eyes) fill([reversedRun(disc(at(eye), 9)), reversedRun(disc(at(eye), 4.5))]);
  });

  fill([rightBlade]);
  fill([reversedRun(leftBlade)]);

  // Split-end tabs at the two ends of the fan, retaining the different cut edges.
  const upperTab: Region = [
    arc([32, 79], [53, 55], 6), line([53, 55], [58, 27]),
    arc([58, 27], [84, 33], 4), arc([84, 33], [117, 25], -3),
    arc([117, 25], [97, 51], -2), arc([97, 51], [95, 83], -5),
    arc([95, 83], [32, 79], -8),
  ];
  const lowerTab: Region = [
    arc([196, 249], [231, 267], -3), arc([231, 267], [268, 277], -5),
    arc([268, 277], [253, 311], 4), arc([253, 311], [229, 308], -3),
    arc([229, 308], [209, 317], -3), arc([209, 317], [196, 249], -7),
  ];
  const badge = [
    narrow([69, 46], [75, 46], 3.3), narrow([75, 46], [73, 57], 3.3),
    narrow([73, 57], [67, 57], 3.3), narrow([67, 57], [69, 46], 3.3),
    narrow([87, 51], [85, 68], 3.6), narrow([85, 68], [66, 68], 3.6),
  ];
  fill([...carve([upperTab], badge).map(reversedRun), lowerTab]);
  const upperTassel: Region = [
    arc([267, 67], [237, 52], 9), arc([237, 52], [242, 27], 8),
    arc([242, 27], [270, 18], 6), arc([270, 18], [281, 33], 5),
    arc([281, 33], [278, 59], 4), line([278, 59], [267, 67]),
  ];
  const ribs = ([[241, 49], [248, 38], [260, 29], [272, 32]] as V[]).map((p) => narrow([268, 64], p, 3));
  fill([reversedRun(disc(at([274, 68]), 11)), ...carve([upperTassel], ribs).map(reversedRun)]);
  const lowerTassel: Region = [
    arc([118, 296], [146, 297], 6), arc([146, 297], [152, 312], 5),
    arc([152, 312], [131, 318], 4), arc([131, 318], [118, 296], 5),
  ];
  fill([reversedRun(disc(at([108, 302]), 10)), ...carve([lowerTassel], [
    narrow([123, 300], [145, 302], 2.7), narrow([122, 302], [146, 309], 2.7), narrow([122, 305], [137, 315], 2.7),
  ]).map(reversedRun)]);
}
