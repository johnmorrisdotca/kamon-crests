// 六角たちばな, frame 20 L r4c1. The leaves meet at the six corners of the construction.
import type { Builder } from "../../construct/builder.ts";
import { parsePath, polar, R } from "../../construct/geo.ts";

const fruit = parsePath(`
M88 13 C94 17 106 17 112 13 C128 21 139 37 138 51
C139 66 128 76 115 72 C108 71 103 66 100 63
C97 66 92 71 85 72 C72 76 61 66 62 51 C61 37 72 21 88 13 Z
M100 62 C107 61 109 54 109 44 C109 39 108 35 108 31 C108 28 110 28 111 31
C113 39 113 50 111 57 C117 65 126 60 125 50 C124 43 121 36 119 30
C118 27 121 27 122 30 C126 37 129 45 129 52 C129 64 117 68 110 61
C106 66 103 67 100 66 C97 67 94 66 90 61 C83 68 71 64 71 52
C71 45 74 37 78 30 C79 27 82 27 81 30 C79 36 76 43 75 50
C74 60 83 65 89 57 C87 50 87 39 89 31 C90 28 92 28 92 31
C92 35 91 39 91 44 C91 54 93 61 100 62 Z
M100 18 C103 18 103 28 100 29 C97 28 97 18 100 18 Z
M91 17 C94 18 91 25 87 26 C86 23 89 18 91 17 Z
M109 17 C106 18 109 25 113 26 C114 23 111 18 109 17 Z
`);

const side = parsePath(`
M18 52 L78 17 C70 23 63 34 61 46 C52 52 34 56 18 52 Z
M21 55 C34 59 49 56 60 50 C60 60 63 67 72 73
C55 77 37 68 21 55 Z
M18 56 C28 70 33 85 38 89 C32 94 24 100 17 108 Z
M22 57 C37 65 51 74 65 75 C61 82 57 87 54 90 C51 89 47 89 41 89 C35 75 30 65 22 57 Z
M69 77 C78 84 87 91 95 96 C84 92 69 92 58 91 C63 85 67 80 69 77 Z
M75 75 C82 76 87 74 92 71 C94 74 96 76 98.5 76 L98.5 97
C87 92 79 86 75 75 Z
`);

const cap = parsePath(`M100 5 L110 11 C107 14 93 14 90 11 Z`);

export function rokkakuTachibanaBuild(c: Builder): void {
  c.stepRound(R);
  for (let i = 0; i < 6; i += 1) c.guideLine(polar(R, i * 60), polar(R, (i + 1) * 60));
  const unit = fruit.join(cap, side, side.mirror());
  for (const angle of [0, 120, 240]) c.fill("tachibana", unit.rotate(angle), "evenodd");
}
