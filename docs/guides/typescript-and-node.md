---
title: TypeScript and Node
section: how-to
order: 19
description: Use the crests in Node as ES modules, and with their TypeScript types.
---

## Node

The package is made of ES modules, and needs no page to give you a crest's SVG.

```js
import aoi from "@johnmorrisdotca/kamon-crests/crests/mitsuba-aoi";
import { crest } from "@johnmorrisdotca/kamon-crests/load";

const red = await crest("maru-ni-juji", { color: "#8a1c1c" });
console.log(aoi.startsWith("<svg"), red.includes("#8a1c1c"));
```

## TypeScript

The types come with the package. `CrestId` is every crest's id, and `KamonCrestElement` is the element.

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
