---
title: TypeScript と Node
section: how-to
order: 19
description: Node で ES モジュールとして使う方法と、TypeScript の型です。
---

## Node

パッケージは ES モジュールでできていて、ページがなくても家紋の SVG を取り出せます。

```js
import aoi from "@johnmorrisdotca/kamon-crests/crests/mitsuba-aoi";
import { crest } from "@johnmorrisdotca/kamon-crests/load";

const red = await crest("maru-ni-juji", { color: "#8a1c1c" });
console.log(aoi.startsWith("<svg"), red.includes("#8a1c1c"));
```

## TypeScript

型はパッケージに入っています。`CrestId` はすべての家紋の ID、`KamonCrestElement` は要素の型です。

```ts no-run
import type { CrestId } from "@johnmorrisdotca/kamon-crests";
import type { KamonCrestElement } from "@johnmorrisdotca/kamon-crests/element";
import { manifest } from "@johnmorrisdotca/kamon-crests/manifest";

const id: CrestId = "mitsuba-aoi";
console.log(id, manifest(id)?.revision);

export function redraw(element: KamonCrestElement): Promise<void> {
  element.crest = id;
  element.size = 192;
  return element.play();
}
```
