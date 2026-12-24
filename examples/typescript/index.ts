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
