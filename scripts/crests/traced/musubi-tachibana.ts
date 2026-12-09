// むすびたちばな, frame 20 L r2c1. The upper fruit hangs and the lower fruit stands.
import type { Builder } from "../../construct/builder.ts";
import { C0, parsePath, R } from "../../construct/geo.ts";

const bough = parsePath(`
M178 63 C162 33 139 17 117 10 C125 25 143 44 157 56 C168 65 183 78 194 95
C191 83 185 72 178 63 Z
M115 16 C123 32 138 47 153 58 C170 71 182 82 194 95
C172 77 166 75 150 65 C141 59 131 56 126 51 C123 41 120 26 115 16 Z
`);

const leaves = parsePath(`
M141 54 C152 62 157 70 161 82 C153 77 145 77 139 73 C140 67 142 60 141 54 Z
M138 76 C145 78 152 79 161 85 C151 88 139 87 130 82 Z
`);

const orange = parsePath(`
M100 77 C113 90 137 78 138 62 C139 46 121 33 109 31 L109 16 L114 14 L93 14 L97 19 L97 30 C77 31 61 46 61 62 C61 79 82 89 100 77 Z
M100 77 C94 74 91 69 90 65 C84 75 73 74 70 65 C68 57 73 48 78 45
C81 43 82 46 80 48 C75 54 71 60 74 66 C77 72 85 69 89 61
C88 56 88 52 89 48 C89 46 92 46 92 49 C91 58 93 68 100 74
C107 68 109 58 108 49 C108 46 111 46 111 48 C112 52 112 56 111 61
C115 69 123 72 126 66 C129 60 125 54 120 48 C118 46 119 43 122 45
C127 48 132 57 130 65 C127 74 116 75 110 65 C109 69 106 74 100 77 Z
M100 33 C103 33 103 42 100 42 C97 42 97 33 100 33 Z
M87 35 C89 32 94 33 95 35 C93 39 88 41 87 38 Z
M113 35 C111 32 106 33 105 35 C107 39 112 41 113 38 Z
`);

const knot = parsePath(`
M84 82 C89 84 95 90 100 97 C106 92 111 87 116 85 L119 86
C108 94 100 102 100 102 C93 93 88 88 82 84 Z
M100 81 C103 81 106 84 107 87 L102 91 L102 97 L98 97 L98 91 L93 87
C95 84 97 82 100 81 Z
M100 84 L97 87 L100 89 L103 87 Z
`);

export function musubiTachibanaBuild(c: Builder): void {
  c.guideCircle(C0, R);
  c.guideSpokes(4);
  const cap = parsePath(`M82 10 C93 7 107 7 118 10 L114 16 L86 16 Z`);
  const unit = bough.join(bough.mirror(), leaves, leaves.mirror(), orange);
  for (const angle of [0, 180]) c.group(() => {
    c.fill("tachibana", unit.rotate(angle), "evenodd");
    c.fill("tachibana", cap.rotate(angle));
    c.fill("tachibana", knot.rotate(angle), "evenodd");
  });
}
