// <kamon-crest> in a real browser: the finished crest, the colour, the animation, the replay, and less motion.
import { expect, test } from "@playwright/test";

const host = async (page, markup) => {
  await page.goto("/");
  await page.evaluate(async (html) => {
    document.body.insertAdjacentHTML("beforeend", `<div id="host">${html}</div>`);
  }, markup);
};

test("draws the finished crest in the page's colour, sized by the page", async ({ page }) => {
  await host(page, '<div style="color:#8a1c1c"><kamon-crest id="a" crest="mitsuba-aoi" size="120" loading="eager"></kamon-crest></div><kamon-crest id="c" crest="janome" color="#1c4f8a" loading="eager"></kamon-crest>');
  const crest = page.locator("#a");
  await expect(crest.locator("svg")).toBeVisible();
  expect(await crest.evaluate((e) => getComputedStyle(e).width)).toBe("120px");
  expect(await crest.locator("svg path").first().evaluate((p) => getComputedStyle(p).fill)).toBe("rgb(138, 28, 28)");
  expect(await crest.getAttribute("role")).toBe("img");
  expect(await crest.getAttribute("aria-label")).toBe("Three hollyhock leaves");
  expect(await crest.locator("svg style").count()).toBe(0);
  await expect(page.locator("#c svg")).toBeVisible();
  expect(await page.locator("#c svg path").first().evaluate((p) => getComputedStyle(p).fill)).toBe("rgb(28, 79, 138)");
});

test("names the crest in Japanese for a Japanese page, and by its own label when given", async ({ page }) => {
  await host(page, '<kamon-crest id="a" crest="mitsuba-aoi" lang="ja" loading="eager"></kamon-crest><kamon-crest id="b" crest="janome" label="a ring" loading="eager"></kamon-crest>');
  await expect(page.locator("#a svg")).toBeVisible();
  expect(await page.locator("#a").getAttribute("aria-label")).toBe("三つ葉葵");
  expect(await page.locator("#b").getAttribute("aria-label")).toBe("a ring");
});

test("takes the id loosely, and says nothing is drawn for an id that is not one", async ({ page }) => {
  const warnings = [];
  page.on("console", (message) => message.type() === "warning" && warnings.push(message.text()));
  await host(page, '<kamon-crest id="a" crest="Maru Ni Juji" loading="eager"></kamon-crest><kamon-crest id="b" crest="no-such" loading="eager"></kamon-crest>');
  await expect(page.locator("#a svg")).toBeVisible();
  await expect(page.locator("#b")).toHaveAttribute("data-missing", "");
  expect(warnings.join("\n")).toContain('no crest for the id "no-such"');
});

test("plays the construction when animate is set, and ends on the finished crest", async ({ page }) => {
  await host(page, '<kamon-crest id="a" crest="maru-ni-juji" animate speed="4" loading="eager"></kamon-crest>');
  const crest = page.locator("#a");
  await expect(crest.locator("svg style")).toHaveCount(1);
  expect(await crest.locator("svg path").count()).toBeGreaterThan(3);
  await crest.evaluate((e) => e.finished);
  // The last fade can still be a frame from its end when the promise settles: wait for the guides to be gone.
  await expect.poll(() => crest.locator("svg path").evaluateAll((paths) => Math.max(0, ...paths.filter((p) => /-g\d/.test(p.getAttribute("class") ?? "")).map((p) => Number(getComputedStyle(p).opacity))))).toBe(0);
  const state = await crest.locator("svg path").evaluateAll((paths) => paths.map((p) => ({ cls: p.getAttribute("class") ?? "", o: getComputedStyle(p).opacity, fo: getComputedStyle(p).fillOpacity, so: getComputedStyle(p).strokeOpacity })));
  const guides = state.filter((p) => /-g\d/.test(p.cls));
  const shapes = state.filter((p) => !/-g\d/.test(p.cls));
  expect(guides.length).toBeGreaterThan(2);
  for (const guide of guides) expect(Number(guide.o)).toBe(0);
  for (const shape of shapes) expect(shape.so === "1" || shape.fo === "1").toBe(true);
});

test('reads a switch written "false" as off, as React 18 writes animate={false}, loop={false} and controls={false}', async ({ page }) => {
  await host(page, '<kamon-crest id="a" crest="maru-ni-juji" animate="false" loop="false" controls="false" loading="eager"></kamon-crest><kamon-crest id="b" crest="maru-ni-juji" animate="off" loading="eager"></kamon-crest>');
  for (const id of ["#a", "#b"]) {
    const crest = page.locator(id);
    await expect(crest.locator("svg")).toBeVisible();
    expect(await crest.locator("svg style").count()).toBe(0);
    expect(await crest.getAttribute("role")).toBe("img");
    expect(await crest.getAttribute("tabindex")).toBeNull();
    expect(await crest.evaluate((e) => [e.animate, e.loop, e.controls])).toEqual([false, false, false]);
  }
  expect(await page.locator("#a .kamon-controls").count()).toBe(0);
});

test("replays on a click, with a fresh drawing", async ({ page }) => {
  await host(page, '<kamon-crest id="a" crest="janome" animate speed="4" loading="eager"></kamon-crest>');
  const crest = page.locator("#a");
  await crest.evaluate((e) => e.finished);
  const first = await crest.locator("svg style").evaluate((s) => s.textContent);
  await crest.click();
  await expect.poll(async () => crest.locator("svg style").evaluate((s) => s.textContent)).not.toBe(first);
});

test("shows the finished crest at once when the reader asks for less motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await host(page, '<kamon-crest id="a" crest="janome" animate loading="eager"></kamon-crest>');
  const crest = page.locator("#a");
  await expect(crest.locator("svg")).toBeVisible();
  expect(await crest.locator("svg style").count()).toBe(0);
  expect(await crest.locator("svg path").count()).toBe(1);
});

test("draws again when an attribute changes, and from a property", async ({ page }) => {
  await host(page, '<kamon-crest id="a" crest="janome" loading="eager"></kamon-crest>');
  const crest = page.locator("#a");
  await expect(crest.locator("svg")).toBeVisible();
  const before = await crest.locator("svg path").first().getAttribute("d");
  await crest.evaluate((e) => {
    e.crest = "kuyo";
  });
  await expect.poll(async () => crest.locator("svg path").first().getAttribute("d")).not.toBe(before);
  expect(await crest.evaluate((e) => e.crest)).toBe("kuyo");
  expect(await crest.evaluate((e) => e.animate)).toBe(false);
});

// ---- Pause, play, step: the API, the controls and the keys ----
// The paths of the drawing itself: the compass arm, which stands only for the step just done, and the widths key are not counted.
const shown = (crest) => crest.locator('svg path:not([stroke-width=".5"] > path):not([font-size] path)').count();
const scrub = (range, value) =>
  range.evaluate((input, to) => {
    input.value = to;
    input.dispatchEvent(new window.Event("input", { bubbles: true }));
  }, String(value));
const events = (crest) =>
  crest.evaluate((e) => {
    window.heard = [];
    for (const name of ["kamon-play", "kamon-pause", "kamon-step", "kamon-end"]) e.addEventListener(name, (event) => window.heard.push({ name, ...event.detail }));
  });
const waitForPlayer = (crest, expected) =>
  expect.poll(() => crest.evaluate(async (e) => {
    const ready = e.ready;
    if (!(await ready) || ready !== e.ready) return null;
    return { at: e.at, paused: e.paused };
  })).toMatchObject(expected);
const holdStep = async (crest, at) => {
  expect(await crest.evaluate((e, n) => e.step(n), at)).toBe(at);
  await waitForPlayer(crest, { at, paused: true });
};

test("pause() holds the animation where it is, and play() goes on from there to the end", async ({ page }) => {
  await host(page, '<kamon-crest id="a" crest="maru-ni-juji" animate speed="0.5" loading="eager"></kamon-crest>');
  const crest = page.locator("#a");
  await waitForPlayer(crest, { paused: false });
  await holdStep(crest, 1);
  await events(crest);
  const held = await crest.evaluate(async (e) => {
    void e.play();
    if (!(await e.ready)) throw new Error("the resumed drawing is missing");
    e.pause();
    return e.at;
  });
  expect(held).toBeGreaterThanOrEqual(1);
  await waitForPlayer(crest, { at: held, paused: true });
  await expect(crest.locator("svg path").first()).toHaveCSS("animation-play-state", "paused");
  // Let the paused style take effect, then check the guide animation across two frames.
  const [before, after] = await crest.evaluate(async (e) => {
    const frame = () => new Promise((resolve) => window.requestAnimationFrame(resolve));
    const drawing = () => Array.from(e.querySelectorAll("svg path"), (path) => {
      const style = getComputedStyle(path);
      return [style.strokeDashoffset, style.opacity];
    });
    await frame();
    const first = drawing();
    await frame();
    return [first, drawing()];
  });
  expect(after).toEqual(before);
  await waitForPlayer(crest, { at: held, paused: true });
  expect(await page.evaluate(() => window.heard)).toEqual([
    { name: "kamon-play", crest: "maru-ni-juji" },
    { name: "kamon-pause", crest: "maru-ni-juji", step: held, steps: expect.any(Number) },
  ]);
  // On from there, faster, to the finished crest.
  await crest.evaluate((e) => {
    e.speed = 8;
    void e.play();
  });
  await waitForPlayer(crest, { paused: false });
  await expect.poll(() => crest.evaluate((e) => e.at)).toBeGreaterThan(held);
  await expect.poll(() => page.evaluate(() => window.heard.some((one) => one.name === "kamon-end")), { timeout: 15000 }).toBe(true);
  expect(await page.evaluate(() => window.heard.filter((one) => one.name === "kamon-play").length)).toBe(2);
});

test("step(n) holds the drawing with steps 0 to n done, from the empty page to the finished crest", async ({ page }) => {
  await host(page, '<kamon-crest id="a" crest="mitsu-icho" animate speed="8" loading="eager"></kamon-crest>');
  const crest = page.locator("#a");
  await expect(crest.locator("svg")).toBeVisible();
  await events(crest);
  const steps = await page.evaluate(async () => (await import("./dist/steps/mitsu-icho.js")).default.steps);
  const guides = steps.filter((step) => step.op === "guide").length;
  expect(await crest.evaluate((e) => e.step(-1))).toBe(-1);
  expect(await shown(crest)).toBe(0);
  // The first step marks a centre; the second strikes its circle.
  expect(await crest.evaluate((e) => e.step(0))).toBe(0);
  expect(await crest.locator("svg > circle").count()).toBeGreaterThan(0);
  expect(await crest.evaluate((e) => e.step(1))).toBe(1);
  expect(await shown(crest)).toBe(1);
  expect(await crest.locator("svg style").count()).toBe(0);
  // Every guide struck, nothing drawn; then the unit; then the unit turned to its other places.
  const traced = steps.findIndex((step) => step.op === "trace");
  expect(await crest.evaluate((e, n) => e.step(n), traced - 1)).toBe(traced - 1);
  expect(await shown(crest)).toBe(steps.slice(0, traced).filter((step) => step.op === "guide").length);
  const turn = steps.findIndex((step) => step.op === "turn");
  await crest.evaluate((e, n) => e.step(n), turn - 1);
  const unit = await shown(crest);
  await crest.evaluate((e, n) => e.step(n), turn);
  expect(await crest.locator("svg > path").count()).toBe(unit + steps[turn].shapes.length);
  // The turn strikes the leaf's circles and lines again at the first of the two other places; the next turn does the second.
  expect(await crest.locator("svg > g[transform]").count()).toBe(1);
  expect(await crest.locator("svg > g[transform] > path").count()).toBeGreaterThan(guides / 2);
  // Past the end is the finished crest: the guides rubbed out.
  expect(await crest.evaluate((e) => e.step(999))).toBe(steps.length - 1);
  expect(await crest.evaluate((e) => [e.at, e.paused])).toEqual([steps.length - 1, true]);
  const finished = await page.evaluate(async () => (await import("./dist/crests/mitsu-icho.js")).default);
  expect(await shown(crest)).toBe((finished.match(/<path/g) ?? []).length);
  const heard = await page.evaluate(() => window.heard.filter((one) => one.name === "kamon-step"));
  expect(heard.every((one) => one.steps === steps.length)).toBe(true);
  expect(heard.map((one) => one.step)).toEqual([-1, 0, 1, traced - 1, turn - 1, turn, steps.length - 1]);
  // play() from a held step goes on with the next one.
  await crest.evaluate((e, n) => e.step(n), turn - 1);
  await crest.evaluate((e) => {
    void e.play();
  });
  await expect(crest.locator("svg style")).toHaveCount(1);
  expect(await crest.evaluate((e) => e.at)).toBeGreaterThanOrEqual(turn - 1);
  expect(await crest.locator("svg").getAttribute("style")).toMatch(/--kamon-at:\s*-[\d.]+s/);
});

test("controls: play and pause, step back and forward, a scrubber, and the caption while held", async ({ page }) => {
  await host(page, '<kamon-crest id="a" crest="maru-ni-juji" size="240" animate controls loop speed="0.5" loading="eager"></kamon-crest>');
  const crest = page.locator("#a");
  const bar = crest.locator(".kamon-controls");
  await waitForPlayer(crest, { paused: false });
  await expect(bar).toBeVisible();
  expect(await crest.getAttribute("role")).toBe("group");
  const toggle = bar.locator('button[data-do="toggle"]');
  const range = bar.locator("input[type=range]");
  const caption = bar.locator("span");
  await expect(toggle).toHaveAttribute("aria-label", "Pause");
  await expect(caption).toHaveText("");
  const total = Number(await range.getAttribute("max"));
  expect(total).toBeGreaterThan(5);
  // Safari drops a press when the text under it is replaced, so the button keeps its text while the drawing plays.
  expect(await toggle.evaluate(async (button) => {
    const text = button.firstChild;
    await new Promise((done) => setTimeout(done, 500));
    return button.firstChild === text;
  })).toBe(true);
  await toggle.click();
  await waitForPlayer(crest, { paused: true });
  await expect(toggle).toHaveAttribute("aria-label", "Play");
  // A click on the controls never replays the drawing.
  await expect(crest.locator("svg style")).toHaveCount(1);
  await holdStep(crest, 1);
  await expect(range).toHaveValue("2");
  await bar.getByRole("button", { name: "Step forward" }).click();
  await waitForPlayer(crest, { at: 2, paused: true });
  await expect(caption).toHaveText(new RegExp(`^3/${total} · \\S`));
  await expect(range).toHaveValue("3");
  await bar.getByRole("button", { name: "Step back" }).click();
  await waitForPlayer(crest, { at: 1, paused: true });
  await expect(range).toHaveValue("2");
  // The scrubber goes to any step: 0 is the empty page, the last is the finished crest.
  await scrub(range, 0);
  await waitForPlayer(crest, { at: -1, paused: true });
  await expect.poll(() => shown(crest)).toBe(0);
  await expect(caption).toHaveText("");
  await scrub(range, total);
  await waitForPlayer(crest, { at: total - 1, paused: true });
  await expect(caption).toHaveText(new RegExp(`^${total}/${total} · Finished: erase the guide lines$`));
  // Play from the last step starts again.
  await toggle.click();
  await waitForPlayer(crest, { paused: false });
  await expect(toggle).toHaveAttribute("aria-label", "Pause");
  await expect(crest.locator("svg style")).toHaveCount(1);
  await expect.poll(() => crest.evaluate((e) => e.at)).toBeLessThan(total - 1);
  // In Japanese on a Japanese page.
  await host(page, '<kamon-crest id="j" crest="janome" size="240" lang="ja" animate controls loop loading="eager"></kamon-crest>');
  const japanese = page.locator("#j");
  await waitForPlayer(japanese, { paused: false });
  await expect(page.locator("#j .kamon-controls button").first()).toHaveAttribute("aria-label", "前の手順");
  await page.locator('#j .kamon-controls button[data-do="toggle"]').click();
  await waitForPlayer(japanese, { paused: true });
  await holdStep(japanese, 0);
  await page.locator("#j .kamon-controls button").nth(2).click();
  await waitForPlayer(japanese, { at: 1, paused: true });
  await expect(page.locator("#j .kamon-controls span")).toHaveText(/(下書き：|必要な部分だけなぞる：|線を太くする|色を塗る：|反対側にも|ほかの位置にも|仕上げ：)/);
});

test("keys: space holds it and lets it go on, the arrows step, and Enter draws it again", async ({ page }) => {
  await host(page, '<kamon-crest id="a" crest="maru-ni-juji" animate loop speed="0.5" loading="eager"></kamon-crest>');
  const crest = page.locator("#a");
  await waitForPlayer(crest, { paused: false });
  await events(crest);
  await crest.focus();
  // The first key loads the controls' code, so each key is waited for.
  await page.keyboard.press("Space");
  await waitForPlayer(crest, { paused: true });
  // Hold at a known step so both arrow directions have room even if Space was pressed on the first step.
  await holdStep(crest, 1);
  const lastStep = () => page.evaluate(() => window.heard.findLast((one) => one.name === "kamon-step")?.step);
  await page.keyboard.press("ArrowRight");
  await expect.poll(lastStep).toBe(2);
  await waitForPlayer(crest, { at: 2, paused: true });
  for (const at of [1, 0]) {
    await page.keyboard.press("ArrowLeft");
    await expect.poll(lastStep).toBe(at);
    await waitForPlayer(crest, { at, paused: true });
  }
  await expect(crest.locator("svg style")).toHaveCount(0);
  await page.keyboard.press("Space");
  await waitForPlayer(crest, { paused: false });
  await expect(crest.locator("svg style")).toHaveCount(1);
  await page.keyboard.press("Space");
  await waitForPlayer(crest, { paused: true });
  const style = await crest.locator("svg style").textContent();
  await page.keyboard.press("Enter");
  await waitForPlayer(crest, { paused: false });
  await expect.poll(() => crest.locator("svg style").textContent()).not.toBe(style);
});

test("isolate(part) shows one part alone, held still, and clear() shows the whole crest again", async ({ page }) => {
  await host(page, '<kamon-crest id="a" crest="maru-ni-mitsuba-aoi" loading="eager"></kamon-crest>');
  const crest = page.locator("#a");
  await expect(crest.locator("svg")).toHaveCount(1);
  const look = () => crest.locator("svg > path").evaluateAll((paths) => ({ full: paths.filter((p) => !p.hasAttribute("opacity")).length, faint: paths.filter((p) => p.getAttribute("opacity") === ".12").length, guides: paths.filter((p) => p.getAttribute("opacity") === ".32").length }));
  const whole = await look();
  expect(whole).toMatchObject({ faint: 0, guides: 0 });
  // The frame: the ring and its two circles, the leaves faint.
  const at = await crest.evaluate((e) => e.isolate("frame"));
  expect(await look()).toEqual({ full: 1, faint: whole.full - 1, guides: 2 });
  expect(await crest.evaluate((e) => [e.at, e.paused])).toEqual([at, true]);
  // One leaf of the three, then the turn as the next step.
  await crest.evaluate((e) => e.isolate("hollyhock", "count"));
  expect(await look()).toMatchObject({ full: (whole.full - 1) / 3, faint: 1 });
  // Each other leaf is built in its own steps: its outline turned in, its white lines ruled, then its fill.
  for (let n = 0; n < 40 && (await look()).full < whole.full - 1; n += 1) await crest.evaluate((e) => e.step(e.at + 1));
  expect(await look()).toMatchObject({ full: whole.full - 1, faint: 1 });
  // The lines of the arrangement after the leaf's own guides: three full lines, each a place's line and a mirror line, more than the count shows.
  await crest.evaluate((e) => e.isolate("hollyhock", "count"));
  await crest.evaluate((e) => e.step(e.at + 1));
  const counted = (await look()).guides;
  await crest.evaluate((e) => e.isolate("hollyhock", "arrangement"));
  expect(await look()).toEqual({ full: whole.full - 1, faint: 1, guides: counted + 3 });
  // Playing draws only that part, and ends with the rest still faint.
  await crest.evaluate((e) => e.step(-1).then(() => void e.play()));
  await expect(crest.locator("svg style")).toHaveCount(1);
  expect(await crest.locator("svg > path[opacity]").count()).toBe(1);
  expect(await crest.evaluate((e) => e.clear())).toBeGreaterThan(at);
  expect(await look()).toEqual(whole);
  // A new crest lets the part go.
  await crest.evaluate((e) => e.isolate("frame"));
  await crest.evaluate((e) => {
    e.crest = "janome";
    return e.ready;
  });
  await expect(crest.locator("svg > path")).toHaveCount(1);
  expect(await crest.locator("svg > path[opacity]").count()).toBe(0);
});

test("steps through a still drawing for a reader who asks for less motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await host(page, '<kamon-crest id="a" crest="janome" animate loading="eager"></kamon-crest>');
  const crest = page.locator("#a");
  await expect(crest.locator("svg")).toBeVisible();
  // The first step marks a centre; the second strikes its circle.
  expect(await crest.evaluate((e) => e.step(0))).toBe(0);
  expect(await crest.locator("svg > circle").count()).toBe(1);
  expect(await crest.evaluate((e) => e.step(1))).toBe(1);
  expect(await shown(crest)).toBe(1);
  expect(await crest.locator("svg style").count()).toBe(0);
});

test("rubs the guides out over rub-out-seconds: 0.7 left out, and a change draws it again", async ({ page }) => {
  await host(page, '<kamon-crest id="a" crest="janome" size="120" animate speed="0.2" loading="eager"></kamon-crest><kamon-crest id="b" crest="janome" size="120" animate speed="0.2" rub-out-seconds="3.7" loading="eager"></kamon-crest>');
  const seconds = (id) => page.locator(`#${id} svg style`).evaluate((s) => Number(/animation:[\w-]+ ([\d.]+)s/.exec(s.textContent)[1]));
  await expect(page.locator("#a svg style")).toHaveCount(1);
  await expect(page.locator("#b svg style")).toHaveCount(1);
  // Speed 0.2 stretches every second five times, so three more seconds of rubbing out is fifteen on screen.
  expect((await seconds("b")) - (await seconds("a"))).toBeCloseTo(15, 1);
  await page.locator("#b").evaluate((e) => e.setAttribute("rub-out-seconds", "0.7"));
  await expect.poll(() => seconds("b")).toBeCloseTo(await seconds("a"), 1);
});

test("has no widths key and quick ink unless asked: widths-key and ink-draw are opt-in, and the crest keeps its size with the key", async ({ page }) => {
  await host(page, '<kamon-crest id="a" crest="izutsu" size="120" animate speed="0.2" loading="eager"></kamon-crest><kamon-crest id="b" crest="izutsu" size="120" animate speed="0.2" widths-key="on" ink-draw="on" loading="eager"></kamon-crest><kamon-crest id="c" crest="izutsu" size="120" animate speed="0.2" widths-key="below" loading="eager"></kamon-crest>');
  for (const id of ["a", "b", "c"]) await expect(page.locator(`#${id} svg style`)).toHaveCount(1);
  expect(await page.locator("#a svg").getAttribute("viewBox")).toBe("0 0 200 200");
  expect(await page.locator("#a").evaluate((e) => getComputedStyle(e).width)).toBe("120px");
  await expect(page.locator("#a svg [font-size]")).toHaveCount(0);
  // On: the box is wider (right) or taller (below) and the crest is still 120 px.
  const [a, b, c] = await Promise.all(["a", "b", "c"].map((id) => page.locator(`#${id}`).boundingBox()));
  expect(a.width).toBe(120);
  // Beside the crest the ruler stands upright, in a narrow margin.
  expect(b.width).toBeGreaterThan(125);
  expect(b.width).toBeLessThan(150);
  expect(b.height).toBeCloseTo(120, 0);
  expect(c.width).toBe(120);
  expect(c.height).toBeGreaterThan(130);
  expect(await page.locator("#b svg path[class*='-h']").count()).toBeGreaterThan(0);
  expect(await page.locator("#a svg path[class*='-h']").count()).toBe(0);
});
