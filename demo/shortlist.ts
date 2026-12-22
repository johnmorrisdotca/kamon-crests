import { byId as $, make } from "./dom.js";
import type { BookLinks } from "./site-data.js";
import type { DemoLanguage, Say } from "../scripts/demo-words.js";
import { type CrestExportOptions, exportCrestSvg } from "../src/export.js";
import { type CrestRecord, manifest } from "../src/manifest.js";
import { mountColours } from "./colours.js";
import { copyText, mountExportPanel, saveFile } from "./export-panel.js";
import { zip } from "./zip.js";

const LIMIT = 12;

type ShortlistOptions = {
  asked: URLSearchParams;
  say: Say;
  lang: () => DemoLanguage;
  show: (tab: "catalogue") => void;
  onChange: () => void;
  bookLinks: BookLinks;
};

type Drawing = NonNullable<CrestExportOptions["drawing"]>;

export function mountShortlist({ asked, say, lang, show, onChange, bookLinks }: ShortlistOptions) {
  const pins = new Map<string, number>();
  for (const pin of (asked.get("shortlist") ?? "").split(",", LIMIT)) {
    const match = /^([a-z0-9-]+)~([1-9]\d{0,7})$/.exec(pin);
    if (match === null) continue;
    const record = manifest(match[1]);
    if (record !== null && !pins.has(record.id)) pins.set(record.id, Number(match[2]));
  }
  const archived: Record<string, Record<number, { version: string; local: boolean }>> = JSON.parse($("archived-revisions").textContent!);
  const drawings = new Map<string, Drawing | null>();
  const keyOf = (id: string, revision: number | undefined) => `${id}-r${revision}`;
  const pending = (id: string, revision: number | undefined) => revision !== undefined && archived[id]?.[revision]?.local === true && !drawings.has(keyOf(id, revision));
  let selected = pins.keys().next().value;
  let previewVersion = 0;
  const grid = $("shortlist-grid");
  const reverse = $("shortlist-reverse");
  const hasRing = (record: CrestRecord) => record.frame.startsWith("ring-") && record.motifs.length > 0;
  const reversed = () => reverse.getAttribute("aria-pressed") === "true";
  const options = () => ({
    ...panel.settings(),
    color: reversed() ? "#000000" : colours.ink || "#000000",
    background: reversed() ? "#ffffff" : colours.paper || undefined,
    reversed: reversed(),
    language: lang(),
  });
  const artwork = (id: string, revision = pins.get(id)) => drawings.get(keyOf(id, revision)) ?? undefined;
  const url = () => {
    const address = new URL(location.pathname, location.origin);
    address.searchParams.set("tab", "shortlist");
    address.searchParams.set("lang", lang());
    writeUrl(address.searchParams);

    // The pins read as id~revision, comma-separated, in the link a person copies.
    return address.href.replace(/%7E/gi, "~").replace(/%2C/gi, ",");
  };
  const writeUrl = (params: URLSearchParams) => {
    if (pins.size === 0) params.delete("shortlist");
    else params.set("shortlist", [...pins].map(([id, revision]) => `${id}~${revision}`).join(","));
  };
  const previews = () => {
    if ($("shortlist-panel").hidden) return;
    const version = ++previewVersion;
    const appearance = { ...options(), millimeters: undefined };
    for (const image of grid.querySelectorAll("img")) {
      const id = image.dataset.id!;
      if (pending(id, pins.get(id))) continue;
      void exportCrestSvg(id, { ...appearance, drawing: artwork(id) }).then((file) => {
        if (version === previewVersion && file !== null) {
          image.src = `data:image/svg+xml,${encodeURIComponent(file.data)}`;
          image.hidden = false;
        }
      }).catch(() => {
        if (version === previewVersion) $("shortlist-export-status").textContent = say("export_failed");
      });
    }
  };
  const colours = mountColours({ container: $("shortlist-colours"), idPrefix: "shortlist-", say, onChange: previews });
  const panel = mountExportPanel({
    prefix: "shortlist-", say, onChange: previews,
    selection: () => ({ id: selected!, options: { ...options(), drawing: artwork(selected!) } }),
  });
  reverse.addEventListener("click", () => {
    reverse.setAttribute("aria-pressed", String(!reversed()));
    $<HTMLFieldSetElement>("shortlist-palette").disabled = reversed();
    panel.clear();
    previews();
  });
  const zipStatus = $("shortlist-zip-status");
  const updateExport = () => {
    const record = selected === undefined ? null : manifest(selected);
    $("shortlist-export-selection").textContent = record === null ? "" : say("shortlist_export_selection", { name: record.name[lang()] });
    panel.update(record !== null && !pending(selected!, pins.get(selected!)), [...pins.keys()].some((id) => hasRing(manifest(id)!)));
    $<HTMLButtonElement>("shortlist-download-all").disabled = pins.size === 0 || [...pins].some(([id, revision]) => pending(id, revision));
  };
  const stale = (record: CrestRecord, pinned: number) => !pending(record.id, pinned) && pinned !== record.revision && artwork(record.id, pinned) === undefined;
  const revisionText = (record: CrestRecord, pinned: number) => {
    if (pending(record.id, pinned)) return say("shortlist_loading_revision", { revision: pinned });
    if (pinned === record.revision || artwork(record.id, pinned) !== undefined) return say("shortlist_revision", { revision: pinned });

    return say(record.revision > pinned ? "shortlist_newer" : "shortlist_unavailable", { pinned, revision: record.revision });
  };
  const shareStatus = $("shortlist-share-status");
  const render = () => {
    const empty = pins.size === 0;
    $("shortlist-empty").hidden = !empty;
    $("shortlist-share").hidden = empty;
    $("shortlist-export-panel").hidden = empty;
    $<HTMLInputElement>("shortlist-url").value = url();
    shareStatus.textContent = "";
    zipStatus.textContent = "";
    panel.clear();
    colours.refresh();
    grid.replaceChildren(...Array.from(pins, ([id, pinned]) => {
      const record = manifest(id)!;
      const name = record.name[lang()];
      const image = make("img", { alt: "", hidden: true });
      image.dataset.id = id;
      const pick = make("button", { type: "button", className: "shortlist-pick" }, make("span", { className: "shortlist-thumb" }, image), make("span", { textContent: name }));
      pick.setAttribute("aria-pressed", String(id === selected));
      pick.addEventListener("click", () => {
        selected = id;
        for (const button of grid.querySelectorAll(".shortlist-pick")) button.setAttribute("aria-pressed", String(button === pick));
        panel.clear();
        updateExport();
      });
      const remove = make("button", { type: "button", className: "fam-button", textContent: say("shortlist_remove") });
      remove.setAttribute("aria-label", say("shortlist_remove_name", { name }));
      remove.addEventListener("click", () => {
        const index = [...pins.keys()].indexOf(id);
        toggle(id);
        if (pins.size === 0) $("shortlist-browse").focus();
        else grid.querySelectorAll<HTMLButtonElement>(".shortlist-card > button:last-child")[Math.min(index, pins.size - 1)].focus();
      });
      const release = archived[id]?.[pinned];
      const archiveLink = release === undefined ? "" : make("a", {
        href: `https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kamon-crests@${release.version}/dist/svg/${id}.svg`,
        textContent: say("shortlist_archived", { revision: pinned }),
        hidden: release.local && drawings.get(keyOf(id, pinned)) !== null,
      });

      const note = make("p", { className: "fam-fine", textContent: revisionText(record, pinned) });
      note.setAttribute("aria-live", "polite");
      note.dataset.stale = String(stale(record, pinned));
      const card = make("li", { className: "shortlist-card" }, pick, note, archiveLink, remove);
      card.dataset.id = id;
      return card;
    }));
    updateExport();
    previews();
  };
  const toggle = (id: string) => {
    if (pins.has(id)) {
      pins.delete(id);
      if (id === selected) selected = pins.keys().next().value;
    } else {
      if (pins.size >= LIMIT) return false;
      pins.set(id, manifest(id)!.revision);
      selected ??= id;
    }
    onChange();
    render();

    return true;
  };
  for (const [id, revision] of pins) {
    if (!pending(id, revision)) continue;
    const key = keyOf(id, revision);
    void fetch(`archive/${key}.json`).then((response) => response.ok ? response.json() : null).catch(() => null).then((data) => {
      const drawing = data?.revision === revision && Array.isArray(data.shapes) && data.shapes.length > 0 ? data : null;
      drawings.set(key, drawing);
      const card = grid.querySelector(`[data-id="${id}"]`);
      if (card === null || pins.get(id) !== revision) return;
      card.querySelector("p")!.textContent = revisionText(manifest(id)!, revision);
      card.querySelector("p")!.dataset.stale = String(stale(manifest(id)!, revision));
      card.querySelector("a")!.hidden = drawing !== null;
      updateExport();
      previews();
    });
  }

  $("shortlist-browse").addEventListener("click", (event) => {
    event.preventDefault();
    show("catalogue");
  });
  $<HTMLInputElement>("shortlist-url").addEventListener("focus", () => $<HTMLInputElement>("shortlist-url").select());
  $("shortlist-copy").addEventListener("click", async () => {
    try {
      await copyText(url());
      shareStatus.textContent = say("copied");
    } catch {
      shareStatus.textContent = say("shortlist_copy_failed");
      $<HTMLInputElement>("shortlist-url").focus();
    }
  });
  $<HTMLButtonElement>("shortlist-download-all").addEventListener("click", () => {
    const snapshot = [...pins];
    const appearance = options();
    void panel.run(async () => {
      const files = await Promise.all(snapshot.map(async ([id, pinned]) => {
        const record = manifest(id)!;
        const drawing = artwork(id, pinned);
        const file = await exportCrestSvg(id, { ...appearance, drawing });
        if (file === null) throw new Error();
        const frames = bookLinks[id] ?? [];
        const sources = frames.map(({ frame }) => `https://dl.ndl.go.jp/pid/780550/1/${frame}`);

        return {
          file,
          entry: {
            id, name: { en: record.name.en, ja: record.name.ja }, revision: file.revision, revisedIn: drawing === undefined ? record.revisedIn : archived[id][pinned].version,
            ...(pinned === file.revision ? {} : { requestedRevision: pinned }),
            filename: file.filename,
            sources: drawing !== undefined ? [`https://github.com/johnmorrisdotca/kamon-crests/blob/v${archived[id][pinned].version}/docs/provenance.md`]
              : sources.length > 0 ? [...new Set(sources)] : ["https://github.com/johnmorrisdotca/kamon-crests/blob/main/docs/provenance.md"],
          },
        };
      }));
      const { version } = files[0].file;
      const data = JSON.stringify({ version, crests: files.map(({ entry }) => entry) }, null, 2);
      saveFile(`kamon-shortlist-v${version}.zip`, zip([...files.map(({ file }) => file), { filename: "manifest.json", data: `${data}\n` }]));
    }, "export_failed", undefined, zipStatus);
  });

  return { has: (id: string) => pins.has(id), size: () => pins.size, toggle, render, writeUrl };
}
