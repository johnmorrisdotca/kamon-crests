// うらたちばな, frame 20 L r4c2. The fruit is seen from the back, without the curved segment marks.
import type { Builder } from "../../construct/builder.ts";
import { C0, parsePath, R } from "../../construct/geo.ts";

const leaves = parsePath(`
M15 52 C32 49 45 43 59 47 C64 48 68 50 70 52
C56 57 49 65 46 75 C43 81 43 87 45 91 C29 86 22 73 15 52 Z
M57 96 C66 115 79 125 89 131 C86 144 78 153 69 156
C58 159 43 157 36 162 C38 136 30 114 58 95 Z
`);

const fruit = parsePath(`
M107 65 C122 46 152 50 160 68 C166 79 168 91 165 99 L156 91 C149 110 137 123 119 129
L122 149 C116 150 112 154 107 158 C102 154 98 150 92 149 L95 129
C77 123 65 110 58 91 L49 99 C46 91 48 79 54 68 C62 50 92 46 107 65 Z
`);

const stalk = parsePath(`
M91 134 L94 132 L92 146 L86 149 Z
M123 134 L120 132 L122 146 L128 149 Z
M107 162 C119 153 127 151 130 155 C120 169 121 178 122 191
L92 191 C93 178 94 169 84 155 C87 151 95 153 107 162 Z
`);

export function uraTachibanaBuild(c: Builder): void {
  c.guideCircle(C0, R);
  c.guideLine(C0, [100, 4]);
  const centred = leaves.move(-7, 0);
  const uprightLeaf = parsePath(`M100 11 C82 21 74 36 70 51 C83 48 95 52 100 61 C105 52 117 48 130 51 C125 34 115 23 100 11 Z`);
  c.group(() => {
    c.fill("tachibana", centred, "evenodd");
    c.fill("tachibana", centred.mirror(), "evenodd");
    c.fill("tachibana", uprightLeaf);
  });
  c.fill("tachibana", fruit.move(-7, 0));
  c.fill("tachibana", stalk.move(-7, 0), "evenodd");
}
