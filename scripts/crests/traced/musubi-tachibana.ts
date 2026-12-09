// むすびたちばな, frame 20 L r2c1. The upper fruit hangs and the lower fruit stands.
import type { Builder } from "../../construct/builder.ts";
import { C0, parsePath, R } from "../../construct/geo.ts";

const bough = parsePath(`
M178 63 C162 33 139 17 117 10 C123 24 143 41 157 53 C168 62 178 72 194 95
C191 83 185 72 178 63 Z
M118 24 C127 37 139 47 150 57 C157 63 165 68 171 76
C158 66 142 61 129 53 C126 44 124 32 118 24 Z
`);

const leaves = parsePath(`
M141 54 C152 62 157 70 161 82 C153 77 145 77 139 73 C140 67 142 60 141 54 Z
M138 76 C145 78 152 79 161 85 C151 88 139 87 130 82 Z
`);

const orange = parsePath(`
M100 77 C113 90 137 78 138 62 C139 46 121 33 109 31 L108 20 L112 18 L94 18 L97 22 L97 30 C77 31 61 46 61 62 C61 79 82 89 100 77 Z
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

const tie = parsePath(`
M85 84 L89 84 L100 94 L111 84 L115 84 L102 97 L101.5 99 L98.5 99 L98 97 Z
M98.5 82 C99 83 101 83 101.5 82 L101.5 93 L100 94 L98.5 93 Z
`);

export function musubiTachibanaBuild(c: Builder): void {
  c.guideCircle(C0, R);
  c.guideSpokes(4);
  const cap = parsePath(`M82 10 C93 7 107 7 118 10 L114 16 L86 16 Z`);
  const unit = cap.join(bough, bough.mirror(), leaves, leaves.mirror(), orange, tie);
  c.fill("tachibana", unit, "evenodd");
  c.fill("tachibana", unit.rotate(180), "evenodd");
}
