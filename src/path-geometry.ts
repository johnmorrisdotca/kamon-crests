type XY = [number, number];

/** An edge of some path data: a ruled line, an arc of the circle (`c`, `r`) from angle `a0` through `da`, or a curve by its two handles. */
export interface Edge {
  /** Which closed outline of the path it belongs to. */
  sub: number;
  a: XY;
  b: XY;
  c?: XY;
  r?: number;
  a0?: number;
  da?: number;
  via?: [XY, XY];
}

export const TAU = Math.PI * 2;

/** The edges of some path data, as the package writes it: moves, lines, circular arcs and curves, absolute or relative. */
export const edgesOf = (d: string, minimum = 0.02): Edge[] => {
  const tokens = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? [];
  const out: Edge[] = [];
  let i = 0;
  let at: XY = [0, 0];
  let start: XY = [0, 0];
  let sub = -1;
  let command = "";
  const take = (): number => Number(tokens[i++]);
  const line = (to: XY): void => {
    if (Math.hypot(to[0] - at[0], to[1] - at[1]) > minimum) out.push({ sub, a: at, b: to });
    at = to;
  };
  while (i < tokens.length) {
    if (/^[A-Za-z]$/.test(tokens[i])) {
      command = tokens[i];
      i += 1;
      if (command.toLowerCase() === "z") {
        line(start);
        continue;
      }
    }
    const rel = command === command.toLowerCase();
    const [ox, oy] = rel ? at : [0, 0];
    const k = command.toLowerCase();
    if (k === "m") {
      at = [ox + take(), oy + take()];
      start = at;
      sub += 1;
      command = rel ? "l" : "L";
    } else if (k === "l") line([ox + take(), oy + take()]);
    else if (k === "h") line([ox + take(), at[1]]);
    else if (k === "v") line([at[0], oy + take()]);
    else if (k === "c") {
      const via: [XY, XY] = [[ox + take(), oy + take()], [ox + take(), oy + take()]];
      const to: XY = [ox + take(), oy + take()];
      out.push({ sub, a: at, b: to, via });
      at = to;
    } else if (k === "a") {
      let r = take();
      take();
      take();
      const large = take();
      const sweep = take();
      const to: XY = [ox + take(), oy + take()];
      const chord = Math.hypot(to[0] - at[0], to[1] - at[1]);
      if (chord === 0 || chord < minimum) continue;
      r = Math.max(r, chord / 2);
      const u: XY = [(at[1] - to[1]) / chord, (to[0] - at[0]) / chord];
      const h = Math.sqrt(Math.max(0, r * r - (chord * chord) / 4)) * (large === sweep ? -1 : 1);
      const c: XY = [(at[0] + to[0]) / 2 + h * u[0], (at[1] + to[1]) / 2 + h * u[1]];
      const a0 = Math.atan2(at[1] - c[1], at[0] - c[0]);
      const span = (((Math.atan2(to[1] - c[1], to[0] - c[0]) - a0) * (sweep === 1 ? 1 : -1)) % TAU + TAU) % TAU;
      out.push({ sub, a: at, b: to, c, r, a0, da: sweep === 1 ? span : -span });
      at = to;
    } else throw new Error(`edgesOf: ${command} is not a move, a line, an arc or a curve`);
  }

  return out;
};

export const pointAt = (e: Edge, t: number): XY => {
  if (e.c !== undefined) return [e.c[0] + e.r! * Math.cos(e.a0! + e.da! * t), e.c[1] + e.r! * Math.sin(e.a0! + e.da! * t)];
  if (e.via === undefined) return [e.a[0] + (e.b[0] - e.a[0]) * t, e.a[1] + (e.b[1] - e.a[1]) * t];
  const s = 1 - t;
  const w = [s * s * s, 3 * s * s * t, 3 * s * t * t, t * t * t];

  return [0, 1].map((x) => w[0] * e.a[x] + w[1] * e.via![0][x] + w[2] * e.via![1][x] + w[3] * e.b[x]) as XY;
};

