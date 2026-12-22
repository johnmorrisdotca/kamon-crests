export function byId<T extends HTMLElement = HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (node === null) throw new Error(`Missing element #${id}`);
  return node as T;
}

type HtmlTag = keyof HTMLElementTagNameMap;
type ElementProps<K extends HtmlTag> = Omit<Partial<HTMLElementTagNameMap[K]>, "textContent"> & { textContent?: string | null };

export function make<K extends HtmlTag>(tag: K, props: ElementProps<K> = {}, ...children: (Node | string)[]): HTMLElementTagNameMap[K] {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}
