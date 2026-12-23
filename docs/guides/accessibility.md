---
title: Accessibility
section: reference
order: 14
description: What a screen reader hears, reduced motion, and the demo's controls.
---

The element is `role="img"` with an `aria-label` of the crest's name in English or Japanese (by `lang`), or of its `label`; with `controls` on a crest that is animated it holds buttons and a slider, so it is `role="group"` instead (`controls` on a still crest draws no controls and leaves it `role="img"`), and the controls are labelled in the element's language. The construction animation is SVG and CSS only; a reader whose system asks for less motion is shown the finished crest at once, and the element then draws no animation. A crest drawn through `paint()` with a `title` carries a `<title>` and `role="img"`. The demo's controls are buttons of 44 pixels or more, in a row. A few small folds hide settings until asked for (a crest card's Options and Parts, the Build page's Options, and the catalogue's filters); each is a button with `aria-expanded`, and nothing else is folded away.
