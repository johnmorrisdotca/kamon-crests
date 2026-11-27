---
title: Complexity
section: concept
order: 10
description: How working steps, estimated time and difficulty give a crest its complexity score, meter and grade.
---

# Complexity

Complexity combines estimated working time with the precision each crest requires. The catalogue also ranks by Steps, Estimated time and Difficulty independently. [日本語](ja/complexity.md)

## The formula

```
score = round(estimated working seconds ÷ 6) + difficulty
meter = round(25 × log10(max(1, score))), kept between 0 and 100
grade = 1 to 5, with minimum scores of 0, 25, 75, 225 and 700
```

## What each measure counts

- **Steps** counts guides struck or ruled, outline runs inked and regions filled, including the work at each turned or mirrored place. A full circle is one run. Black disc takes three working steps. Its animation uses six steps to show the work.
- **Estimated time** gives each action a setup cost and adds smaller amounts for travel, inked area and compass changes. The time shown in minutes is an estimate.
- **Difficulty** estimates the precision needed for short outline runs, small parts, tight joins and curves, very fine spaces, diagonal lines and distinct compass settings. A long stroke can take more time while requiring less precision.

## The meter

The meter shows the score on a fixed scale from 0 to 100. It goes up by 25 for each tenfold increase in score.

| Score | 1 | 10 | 100 | 1000 | 10000 |
| --- | --- | --- | --- | --- | --- |
| Meter | 0 | 25 | 50 | 75 | 100 |

## The grades

The grades are bands of the score, at round numbers. They are fixed too, so a crest's grade never moves as crests are added.

| Grade | Score | English | 日本語 |
| --- | --- | --- | --- |
| 1 | under 25 | Simple | 入門 |
| 2 | 25 to 74 | Easy | 初級 |
| 3 | 75 to 224 | Moderate | 中級 |
| 4 | 225 to 699 | Hard | 上級 |
| 5 | 700 and over | Master | 達人 |

Snake’s eye takes five working steps. It scores 9, with a meter of 24 and a grade of Simple.

## In code

```ts
import { GRADES, findCrests, rankCrests, topCrests } from "@johnmorrisdotca/kamon-crests/search";
import { manifest } from "@johnmorrisdotca/kamon-crests/manifest";

const stats = manifest("janome")?.stats;
console.log(stats?.workSteps, stats?.score);           // 5 9
console.log(GRADES[2].en, GRADES[2].ja);                 // "Moderate" "中級"

rankCrests();                        // every crest by its score, the simplest first
rankCrests({ by: "workSteps" });     // every crest by its working steps
topCrests(5);                        // the five most complex
findCrests({ grade: 4 });            // every Hard crest
findCrests({ meter: { min: 70 } });  // by the meter, like any count
```

The crests still being redrawn from a crest book have no meter to show: their counts are of a traced drawing. `rankCrests()` puts them last and `topCrests()` leaves them out.
