import aoi from "@johnmorrisdotca/kamon-crests/crests/mitsuba-aoi";
import { crest } from "@johnmorrisdotca/kamon-crests/load";

const red = await crest("maru-ni-juji", { color: "#8a1c1c" });
console.log(aoi.startsWith("<svg"), red.includes("#8a1c1c"));
