---
title: Complexity
section: explanation
order: 10
description: A crest's score, its meter of 0 to 100 and its grade, and why arcs and compass widths weigh most.
---
A single number for how hard a crest is to draw, which a page can sort by and display. It is computed only from the crest's counts, never entered by hand. The Japanese is in [ja/complexity.md](ja/complexity.md).

## The formula

```text
score = 3 × arcs + 2 × circles + 1 × lines + 5 × (compass widths − 1)
meter = round(25 × log10(score)), kept between 0 and 100
grade = 1 to 5, in bands of the score: under 25, 25 to 99, 100 to 299, 300 to 999, 1000 and over
```

The counts come from the animation, including every rotated or mirrored position ([the counts](parts-and-search.md)): the arcs inked, the circles struck, the lines ruled, and the distinct compass widths.

## Why these weights

- **An arc is 3.** Inking an arc takes the most care: the pen follows the circle only between two crossings, and must start and stop exactly on them.
- **A circle is 2.** A circle is struck in one sweep, but its point has to be set on the right centre first.
- **A line is 1.** A ruled line is the fastest stroke: two points and the ruler.
- **Each compass width after the first is 5.** Changing the compass width is the slowest step: the new width has to be measured, after every circle of the old width is done. A crest with thirty widths is far more work than one with three widths and as many circles.

## The meter

The meter is the score on a scale of 0 to 100, for display as a bar. The scale is fixed rather than relative to other crests, so a crest's meter does not change as crests are added. It rises by 25 for each tenfold increase in score.

| Score | 1 | 10 | 100 | 1000 | 10000 |
| --- | --- | --- | --- | --- | --- |
| Meter | 0 | 25 | 50 | 75 | 100 |

## The grades

The grades are bands of the score, at round numbers. They are fixed too, so a crest's grade never changes as crests are added.

| Grade | Score | English | 日本語 |
| --- | --- | --- | --- |
| 1 | under 25 | Simple | 入門 |
| 2 | 25 to 99 | Easy | 初級 |
| 3 | 100 to 299 | Moderate | 中級 |
| 4 | 300 to 999 | Hard | 上級 |
| 5 | 1000 and over | Master | 達人 |

The Japanese names have not yet been checked by a native reader. Currently the snake's eye scores 15 (Simple, meter 29) and the hollyhock in a ring 1448 (Master, meter 79); every grade is in use.

## In code

```ts
import { GRADES, findCrests, rankCrests, topCrests } from "@johnmorrisdotca/kamon-crests/search";
import { manifest } from "@johnmorrisdotca/kamon-crests/manifest";

const stats = manifest("maru-ni-kikyo")?.stats;
console.log(stats?.score, stats?.meter, stats?.grade);   // 216 58 3
console.log(GRADES[2].en, GRADES[2].ja);                 // "Moderate" "中級"

rankCrests();                        // every crest by its score, the simplest first
topCrests(5);                        // the five most complex
findCrests({ grade: 4 });            // every Hard crest
findCrests({ meter: { min: 70 } });  // by the meter, like any count
```

Crests still being redrawn from a crest book have no meter, because their counts come from a traced drawing. `rankCrests()` puts them last and `topCrests()` leaves them out.
