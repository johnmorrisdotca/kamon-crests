import "@johnmorrisdotca/kamon-crests/element/define";
import { crest } from "@johnmorrisdotca/kamon-crests/load";

const element = document.createElement("kamon-crest");
element.setAttribute("crest", "maru-ni-juji");
element.setAttribute("size", "192");
document.body.append(element);
void crest("kikyo").then((svg) => console.log(svg?.startsWith("<svg")));
