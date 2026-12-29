import type { Say } from "../scripts/demo-words.js";
import { byId } from "./dom.js";
import { type CrestExportOptions, crestWorksheet, exportCrestPng, exportCrestSvg } from "../src/export.js";

export const saveFile = (name: string, blob: Blob) => {
  const href = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement("a"), { href, download: name });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(href), 30000);
};

export const copyText = (text: string) => navigator.clipboard.writeText(text);

const copySvg = (svg: Promise<string>) => {
  // Start the write in the click handler so browsers can keep the user's activation while the SVG loads.
  if (typeof ClipboardItem === "function" && typeof navigator.clipboard?.write === "function") {
    const text = svg.then((data) => new Blob([data], { type: "text/plain" }));
    // A browser can reject the write before it reads the artwork promise.
    void text.catch(() => undefined);
    return navigator.clipboard.write([new ClipboardItem({ "text/plain": text })]);
  }

  return svg.then(copyText);
};

type ExportPanelOptions = {
  prefix: string;
  say: Say;
  selection: () => { id: string; options: CrestExportOptions };
  onChange?: () => void;
};

export function mountExportPanel({ prefix, say, selection, onChange }: ExportPanelOptions) {
  const field = (name: string) => byId(prefix + name);
  const input = (name: string) => byId<HTMLInputElement>(prefix + name);
  const panel = field("export-panel");
  const status = field("export-status");
  let message = 0;
  const actions = [...panel.querySelectorAll<HTMLButtonElement>("button[data-export]")];
  const ring = field("export-ring");
  const crops = [...field("export-crop").querySelectorAll("button")];
  const crop = () => crops.find((button) => button.getAttribute("aria-pressed") === "true")!.dataset.value as CrestExportOptions["crop"];
  const update = (available: boolean, hasRing = false) => {
    for (const button of actions) button.disabled = !available;
    ring.hidden = !hasRing;
  };
  const settings = (): CrestExportOptions => {
    const print = input("export-mm").value;
    return { crop: crop(), padding: crop() === "ink" ? Number(input("export-padding").value) : undefined, millimeters: print === "" ? undefined : Number(print), ring: ring.getAttribute("aria-pressed") === "true" };
  };
  const clear = () => {
    message += 1;
    status.textContent = "";
  };
  const run = async (action: () => Promise<void>, failure: string, success?: string, where = status) => {
    const request = ++message;
    try {
      where.textContent = say("export_working");
      await action();
      if (request === message) where.textContent = success === undefined ? "" : say(success);
    } catch {
      if (request === message) where.textContent = say(failure);
    }
  };
  const changed = () => {
    input("export-padding").disabled = crop() !== "ink";
    clear();
    onChange?.();
  };
  for (const button of crops) {
    button.addEventListener("click", () => {
      for (const one of crops) one.setAttribute("aria-pressed", String(one === button));
      changed();
    });
  }
  ring.addEventListener("click", () => {
    ring.setAttribute("aria-pressed", String(ring.getAttribute("aria-pressed") !== "true"));
    changed();
  });
  for (const button of actions) {
    button.addEventListener("click", () => {
      const format = button.dataset.export;
      void run(async () => {
        const { id, options } = selection();
        if (format === "pdf") {
          const paper = byId<HTMLSelectElement>("worksheet-paper").value === "letter" ? "letter" : "a4";
          const result = await crestWorksheet(id, { paper, lang: options.language });
          if (result === null) throw new Error();
          saveFile(result.filename, new Blob([result.data], { type: "application/pdf" }));
          return;
        }
        const artwork = { ...settings(), ...options };
        if (format === "png") {
          const result = await exportCrestPng(id, Number(input("png-size").value), artwork);
          if (result === null) throw new Error();
          saveFile(result.filename, result.data);
          return;
        }
        const load = exportCrestSvg(id, artwork).then((result) => {
          if (result === null) throw new Error();
          return result;
        });
        if (format === "copy") {
          await copySvg(load.then((result) => result.data));
          return;
        }
        const result = await load;
        saveFile(result.filename, new Blob([result.data], { type: "image/svg+xml" }));
      }, format === "copy" ? "copy_failed" : "export_failed", format === "copy" ? "copied" : undefined);
    });
  }
  panel.addEventListener("change", changed);
  update(false);

  return { settings, update, run, clear };
}
