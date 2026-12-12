// 三ッ橘くづし, frame 20 L r1c2. The upright fruit and its two leaves repeat around the round hub.
import type { Builder } from "../../construct/builder.ts";
import { C0, circle, parsePath, Path, R } from "../../construct/geo.ts";

const fruit = parsePath(`
M100 27 C108 20 122 18 131 22 C144 28 145 44 139 57
C132 70 118 75 100 75 C82 75 68 70 61 57 C55 44 56 28 69 22
C78 18 92 20 100 27 Z
`);

const fruitMarks = parsePath(`
M100 28 C106 28 112 33 114 38 C119 29 127 28 132 34
C137 41 133 51 129 57 C127 59 126 57 127 55 C131 49 134 40 130 36
C125 31 119 35 115 42 C117 46 117 51 116 54 C115 56 113 56 113 53
C114 46 111 38 106 34 C102 31 98 31 94 34 C89 38 86 46 87 53
C87 56 85 56 84 54 C83 51 83 46 85 42 C81 35 75 31 70 36
C66 40 69 49 73 55 C74 57 73 59 71 57 C67 51 63 41 68 34
C73 28 81 29 86 38 C88 33 94 28 100 28 Z
M100 59 C104 59 103 68 100 73 C97 68 96 59 100 59 Z
M84 65 C88 64 94 69 95 72 C90 72 85 69 84 65 Z
M116 65 C112 64 106 69 105 72 C110 72 115 69 116 65 Z
`);

const perimeter = parsePath(`
M100 7 C111 7 121 14 128 20 C150 15 170 33 180.5 53.5
C190 65 194 77 192 92 C191 103 187 110 181 116
C180 124 182 135 180.54 146.5
`);
const thirds = [0, 120, 240];

const leafCuts = parsePath(`
M21 54 C34 49 46 42 59 39 L59 41 C46 44 34 51 23 55 Z
M22 54 C34 57 48 64 64 60 L65 62 C49 66 35 60 23 56 Z
M93 76 L95 76 L96 86 L94 87 Z
`);
const betweenFruits = parsePath(`
M99 113 L101 113 C101 139 99 166 101 188 L101 193 L99 193
C98 168 99 140 99 113 Z
M89 117 L91 118 C85 133 83 150 92 164 C95 169 97 172 100 178
L100 183 C91 173 82 162 82 145 C82 134 84 125 89 117 Z
M111 117 L109 118 C115 133 117 150 108 164 C105 169 103 172 100 178
L100 183 C109 173 118 162 118 145 C118 134 116 125 111 117 Z
`);
const crownCut = parsePath(`M99 8 L101 8 L101 21 L99 21 Z`);

export function mitsuTachibanaKuzushiBuild(c: Builder): void {
  c.guideCircle(C0, R);
  c.guideCircle(C0, 13);
  c.guideCircle(C0, 10.5);
  c.guideSpokes(3);
  const field = new Path();
  field.cmds = thirds.flatMap((angle) => perimeter.rotate(angle).cmds.slice(angle === 0 ? 0 : 1));
  field.Z();
  const fruitBorder = fruit.join(fruit.scale(.947, [100, 48]));
  const details = fruitBorder.join(fruitMarks, leafCuts, leafCuts.mirror(), crownCut, betweenFruits);
  c.fill("tachibana", field.join(...thirds.map((angle) => details.rotate(angle)), circle(C0, 13), circle(C0, 10.5)), "evenodd");
}
