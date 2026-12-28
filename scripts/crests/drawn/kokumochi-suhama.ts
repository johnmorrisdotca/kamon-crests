// 石持ち州浜: a sandbar tray left white in a disc. Measured from frame 45 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { arcTo, carveWhere, circleCircle, disc, inside, lineCircle, nearest, seg, toPath } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";

export function kokumochiSuhamaBuild(c: Builder): void {
  const top: Circle = { c:[0,39], r:47 };
  const x = Math.sqrt(54**2-17**2);
  const right: Circle = { c:[x,-17], r:42 };
  const left: Circle = { c:[-x,-17], r:42 };
  const apex: V = [0,12];
  const roof = nearest(lineCircle(apex,[12,4],right.c,right.r),[12,4]);
  const shoulder = nearest(circleCircle(top.c,top.r,right.c,right.r),[46,24]);
  const other: V = [-shoulder[0],shoulder[1]];
  const foot: V = [-roof[0],roof[1]];
  const tray: Region = [
    arcTo(top,shoulder,other,true),arcTo(left,other,foot,true),
    seg(foot,apex),seg(apex,roof),arcTo(right,roof,shoulder,true),
  ];
  c.precision(4);
  c.guideCircle(C0,R);
  const rim = disc([0,0],R);
  const inner = disc([0,0],R-2);
  const overlap = disc([0,0],R-3);
  const ink = (p: V) => inside(rim,p) && !inside(tray,p);
  const ground = carveWhere([...rim,...overlap,...tray],p=>ink(p)&&!inside(overlap,p));
  const centre = carveWhere([...inner,...tray],p=>ink(p)&&inside(inner,p));
  c.fill("black-disc",toPath(ground.map(clockwiseOutline),{k:1}),"evenodd");
  c.fill("sandbar",toPath(centre.map(clockwiseOutline),{k:1}),"evenodd");
}
