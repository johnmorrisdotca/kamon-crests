// The page a site puts in an <iframe>: one crest, drawn as its address says, and only that crest's files are fetched.
//   ?crest=mitsuba-aoi        the crest, by its id
//   &animate=1                draw it step by step
//   &guides=off               leave the layout guides out of the drawing
//   &controls=1               play, pause, step and a scrubber under the crest
//   &color=%238a1c1c          the crest's colour (the frame's text colour by default)
//   &background=%23f3efe4     a square behind the crest
//   &lang=ja                  the language of the controls, the credit line and the messages
import "../src/element-define.js";
import { byId, make } from "./dom.js";
import { attrsOf, choiceOf } from "./embed-code.js";

const choice = choiceOf(new URLSearchParams(location.search));
document.documentElement.lang = choice.lang === "" ? "en" : choice.lang;
const missing = () => {
  const japanese = document.documentElement.lang.startsWith("ja");
  byId("frame").replaceChildren(make("p", { role: "alert", textContent: japanese ? "この ID の家紋はありません。" : "There is no crest with this id." }));
};

const crest = document.createElement("kamon-crest");
crest.addEventListener("kamon-error", missing);
crest.addEventListener("kamon-load", () => {
  document.title = `${crest.getAttribute("aria-label")} · Kamon Crests`;
});
for (const [name, value] of attrsOf(choice)) crest.setAttribute(name, value);
crest.setAttribute("loading", "eager");
if (choice.crest === "") missing();
else byId("frame").append(crest);
