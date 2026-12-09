// 三ッ橘くづし, frame 20 L r1c2. The upright fruit and its two leaves repeat around the round hub.
import type { Builder } from "../../construct/builder.ts";
import { C0, circle, parsePath, R } from "../../construct/geo.ts";

const orange = parsePath(`
M100 27 C108 20 122 18 131 22 C144 28 145 44 139 57
C132 70 118 75 101 75 C83 75 69 69 63 57 C57 44 59 28 71 22
C81 18 92 20 100 27 Z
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

const leaf = parsePath(`
M24 46 C37 27 52 15 74 17 C65 20 61 28 59 34 C45 34 34 40 24 46 Z
M24 49 C34 44 46 38 58 37 C57 46 58 52 61 57 C43 59 35 52 24 49 Z
M38 57 C47 60 53 62 63 60 C73 72 83 75 93 76 C91 79 89 83 89 86
C73 83 56 70 38 57 Z
`);

const crown = parsePath(`
M78 17 C82 11 91 7 98.5 5 L98.5 23 C92 19 85 17 78 17 Z
`);

// The radial leaves between fruits meet in pairs below the hub.
const radialLeaf = parsePath(`
M98.5 115 C85 130 83 153 93 177 C95 181 97 184 98.5 187 Z
`);

const stem = parsePath(`
M93 77 C97 78 103 78 107 77 L104 86 C101 85 99 85 96 86 Z
`);

export function mitsuTachibanaKuzushiBuild(c: Builder): void {
  c.guideCircle(C0, R);
  c.guideCircle(C0, 13);
  c.guideSpokes(3);
  const unit = orange.join(leaf, leaf.mirror(), crown, crown.mirror(), stem).scale(.97);
  for (const angle of [0, 120, 240]) c.group(() => {
    c.fill("tachibana", unit.rotate(angle), "evenodd");
    c.fill("tachibana", radialLeaf.join(radialLeaf.mirror()).rotate(angle), "evenodd");
  });
  c.fill("tachibana", circle(C0, 13));
}
