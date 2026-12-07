import { exportCrestPng, exportCrestSvg } from "./dist/export.js";

export const saveFile = (name, blob) => {
  const href = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement("a"), { href, download: name });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(href), 30000);
};

export const copyText = (text) => navigator.clipboard.writeText(text);

const copySvg = (svg) => {
  // Start the write in the click handler so browsers can keep the user's activation while the SVG loads.
  if (typeof ClipboardItem === "function" && typeof navigator.clipboard?.write === "function") {
    const text = svg.then((data) => new Blob([data], { type: "text/plain" }));
    // A browser can reject the write before it reads the artwork promise.
    void text.catch(() => {});
    return navigator.clipboard.write([new ClipboardItem({ "text/plain": text })]);
  }

  return svg.then(copyText);
};

export function mountExportPanel({ prefix, say, selection, onChange }) {
  const field = (name) => document.getElementById(prefix + name);
  const panel = field("export-panel");
  const status = field("export-status");
  let message = 0;
  const actions = [...panel.querySelectorAll("button[data-export]")];
  const ring = field("export-ring");
  const update = (available, hasRing = false) => {
    for (const button of actions) button.disabled = !available;
    ring.closest("label").hidden = !hasRing;
  };
  const settings = () => {
    const crop = field("export-crop").value;
    const print = field("export-mm").value;
    return { crop, padding: crop === "ink" ? Number(field("export-padding").value) : undefined, millimeters: print === "" ? undefined : Number(print), ring: ring.checked };
  };
  const clear = () => {
    message += 1;
    status.textContent = "";
  };
  const run = async (action, failure, success) => {
    const request = ++message;
    try {
      status.textContent = say("export_working");
      await action();
      if (request === message) status.textContent = success === undefined ? "" : say(success);
    } catch {
      if (request === message) status.textContent = say(failure);
    }
  };
  const file = (id, options, format) => format === "png" ? exportCrestPng(id, Number(field("png-size").value), options) : exportCrestSvg(id, options);
  for (const button of actions) {
    button.addEventListener("click", () => {
      const format = button.dataset.export;
      void run(async () => {
        const { id, options } = selection();
        const load = file(id, { ...settings(), ...options }, format).then((result) => {
          if (result === null) throw new Error();
          return result;
        });
        if (format === "copy") {
          await copySvg(load.then((result) => result.data));
          return;
        }
        const result = await load;
        saveFile(result.filename, format === "png" ? result.data : new Blob([result.data], { type: "image/svg+xml" }));
      }, format === "copy" ? "copy_failed" : "export_failed", format === "copy" ? "copied" : undefined);
    });
  }
  panel.addEventListener("change", () => {
    field("export-padding").disabled = field("export-crop").value !== "ink";
    clear();
    onChange?.();
  });
  update(false);

  return { settings, update, run, clear };
}
