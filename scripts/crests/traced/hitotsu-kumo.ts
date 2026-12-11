// 一ッくも, frame 27 R r1c4. The outline and paper cuts are read from the two sides of the printed cell.
import type { Builder } from "../../construct/builder.ts";
import { C0, R, flipX, parsePath, smooth } from "../../construct/geo.ts";
import type { Pt } from "../../construct/geo.ts";

// Each half starts and ends on the centreline. Reflect only the intermediate points.
const reflected = (right: Pt[]): Pt[] => [
  ...right,
  ...right.slice(1, -1).reverse().map((point) => flipX(point)),
];

const crown = smooth(reflected([
  [100, 24], [111, 25], [120, 30], [124, 35], [137, 37], [149, 43], [158, 54],
  [144, 51], [132, 52], [120, 60], [111, 73], [100, 83],
]), true, 0.72);

const body = smooth(reflected([
  [100, 88], [109, 81], [119, 77], [123, 64], [132, 58], [145, 57], [155, 60], [166, 59],
  [177, 64], [186, 75], [190, 84], [195, 92], [195, 101], [191, 109], [193, 119],
  [189, 129], [182, 135], [171, 137], [165, 146], [154, 152], [147, 153],
  [139, 161], [128, 164], [118, 163], [110, 173], [100, 176],
]), true, 0.8);

// The two larger curls open into the cleft. A smaller hook and crescent lie inside each curl.
const sideCuts = parsePath(`
  M110 87 C108 97 113 105 121 106 C126 106 131 102 130 96
    C130 92 128 90 127 87 C130 80 136 77 142 77 C148 77 151 80 154 84
    C162 84 168 89 168 97 C168 108 166 118 160 124
    C154 130 146 130 140 135 C133 138 124 138 114 143
    C111 144 111 141 114 140 C122 135 132 134 139 132
    C145 127 154 127 158 122 C164 115 165 105 165 97
    C165 91 161 88 154 88 C152 88 151 87 150 85
    C146 79 136 78 131 87 C132 90 134 93 134 97
    C134 105 128 110 121 110 C111 110 104 101 106 92
    C107 88 108 86 110 87 Z
  M144 87 C151 89 160 96 160 103 C160 109 155 114 149 116
    C146 117 145 115 148 113 C153 110 157 107 157 103
    C157 97 150 92 144 90 C142 89 142 87 144 87 Z
  M102 94 C103 92 105 93 105 96 C105 106 115 116 125 116
    C132 116 137 114 141 109 C143 107 145 108 143 111
    C139 117 132 120 125 120 C113 120 101 108 102 94 Z
  M111 123 C116 126 123 128 130 125 C133 124 134 126 131 128
    C124 132 116 130 110 126 C108 124 108 122 111 123 Z`);

const crownCuts = parsePath(`
  M109 59 C110 53 114 47 119 44 C121 42 123 44 121 46
    C116 50 114 55 112 59 C111 61 109 61 109 59 Z
  M118 57 C124 50 133 44 141 43 C144 43 144 45 142 46
    C134 48 127 53 121 59 C119 61 116 59 118 57 Z`);

const middleCuts = parsePath(`
  M91 129 C96 131 104 131 109 129 C111 128 112 130 111 132
    C106 135 94 135 89 132 C88 130 89 128 91 129 Z
  M87 136 C91 139 95 141 100 141 C105 141 109 139 113 136
    C115 135 117 137 115 139 C111 143 105 145 100 145
    C95 145 89 143 85 139 C83 137 85 135 87 136 Z`);

export function hitotsuKumoBuild(c: Builder): void {
  c.precision(1);
  c.guideCircle(C0, R);
  c.guideLine([100, 4], [100, 196]);
  c.guideLine([4, 100], [196, 100]);
  c.fill("cloud", crown.join(crownCuts, crownCuts.mirror()), "evenodd");
  c.fill("cloud", body.join(sideCuts, sideCuts.mirror(), middleCuts), "evenodd");
}
