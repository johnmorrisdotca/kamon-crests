import { describe, expect, it } from "vitest";

import { openGuide, openGuides } from "./unpack";

describe("openGuides", () => {
  it("opens a circle from its centre and radius, struck from its top, with its part and unit", () => {
    expect(openGuide([103.82, 54.12, 0.88, 1], ["leaf"])).toEqual({ type: "circle", d: "M103.82 53.24a0.88 0.88 0 1 1 0 1.76 0.88 0.88 0 1 1 0-1.76z", part: "leaf", unit: 0, at: [103.82, 54.12], width: 1 });
    expect(openGuide([100, 100, 96, 3, 1, 2], ["frame", "leaf"])).toMatchObject({ d: "M100 4a96 96 0 1 1 0 192 96 96 0 1 1 0-192z", part: "leaf", unit: 2 });
  });

  it("writes a circle's diameter and top as given when its path rounds them otherwise", () => {
    expect(openGuide([47.86, 79.41, 7.47, 5, 0, 0, 14.93], ["wisteria"]).d).toBe("M47.86 71.94a7.47 7.47 0 1 1 0 14.93 7.47 7.47 0 1 1 0-14.93z");
    expect(openGuide([81.24, 29.54, 11.57, 14, 0, 0, 23.13, 17.98], ["wisteria"]).d).toBe("M81.24 17.98a11.57 11.57 0 1 1 0 23.13 11.57 11.57 0 1 1 0-23.13z");
  });

  it("opens a line from its path, and leaves a guide written in full as it is", () => {
    const full = { type: "circle" as const, d: "M0 0", part: "frame", gap: true as const };
    expect(openGuides(["frame", "leaf"], [["M71.59 8.3l-0.55 183.23", 1], full])).toEqual([{ type: "line", d: "M71.59 8.3l-0.55 183.23", part: "leaf", unit: 0 }, full]);
  });
});
