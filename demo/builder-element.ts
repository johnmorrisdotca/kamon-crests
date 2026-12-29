// Each builder has its own player, controls and styles, even on a page with several builders.
export const builderUrl = import.meta.url;

class KamonBuilder extends HTMLElement {
  static observedAttributes = ["query", "lang"];
  #page = document.createElement("iframe");

  constructor() {
    super();
    this.#page.loading = "lazy";
    this.#page.style.cssText = "display:block;width:100%;height:var(--kamon-builder-height, 52rem);border:0";
    this.attachShadow({ mode: "open" }).append(this.#page);
  }

  connectedCallback() {
    this.#load();
  }

  attributeChangedCallback() {
    if (this.isConnected) this.#load();
  }

  #load() {
    const url = new URL("./build/", import.meta.url);
    url.search = this.getAttribute("query") ?? "";
    url.searchParams.set("embed", "1");
    if (this.lang) url.searchParams.set("lang", this.lang);
    this.#page.title = url.searchParams.get("lang") === "ja" ? "自分だけの家紋をつくる" : "Build your own crest";
    if (this.#page.src !== url.href) this.#page.src = url.href;
  }
}

if (!customElements.get("kamon-builder")) customElements.define("kamon-builder", KamonBuilder);
