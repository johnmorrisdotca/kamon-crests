---
title: Accessibility
section: how-to
order: 14
description: What a screen reader hears, reduced motion, and the demo's controls.
---

The element has `role="img"` and an `aria-label` with the crest's name in English or Japanese (chosen by `lang`), or your `label`. An animated crest with `controls` contains buttons and a slider, so it has `role="group"` instead, and the controls are labelled in the element's language. On a still crest, `controls` draws nothing and the element keeps `role="img"`.

The construction animation is SVG and CSS only. When the user's system asks for reduced motion, the element shows the finished crest at once and does not animate. A crest drawn through `paint()` with a `title` has a `<title>` and `role="img"`.

The demo's controls are buttons of at least 44 pixels, in a row. A few settings are collapsed until opened (a crest card's Options and Parts, the Build page's Options, and the catalogue's filters). Each has a button with `aria-expanded`, and nothing else is collapsed.
