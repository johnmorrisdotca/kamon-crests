---
title: React、Vue、Svelte、Angular で使う
section: how-to
order: 12
description: React、Vue、Svelte、Angular で要素を使います。
---

## React

```tsx
import "@johnmorrisdotca/kamon-crests/element/define";
import "@johnmorrisdotca/kamon-crests/jsx";

export function Crest({ id }: { id: string }) {
  return <kamon-crest crest={id} size="192" animate />;
}
```

```tsx
import { createRoot } from "react-dom/client";
import { Crest } from "./Crest";

createRoot(document.getElementById("root")!).render(<Crest id="mitsuba-aoi" />);
```

`/jsx` のインポートは型だけを読み込みます。自分のコードに追加すると、React の JSX 型（React 18.3 または 19 の型）に `<kamon-crest>` が宣言され、`animate`、`loop`、`controls` が真偽値になるので、属性名の入力間違いはエラーになります。追加しなければ何も宣言されず、アプリに既存の宣言があっても衝突しません。このパッケージの `/element/define` もインポートすると、`document.querySelector("kamon-crest")` の型は `KamonCrestElement` になります。`animate={false}` など、切り替えを `false` にするとオフになります。React 18 は文字列の「false」を書き出し、要素はそれをオフと読み取ります。`ref` で要素を取得できます。React 18 には `kamon-end` や `kamon-error` などに対応する `on` プロパティがないので、`addEventListener` でイベントを受け取ります。React 19 では `onkamon-end` のようにプロパティでも渡せます。

## Vue

`kamon-crest` は独自の要素だと Vue に伝えます。

```vue
<script setup lang="ts">
import { onMounted } from "vue";

withDefaults(defineProps<{ id?: string }>(), { id: "maru-ni-kikyo" });

// The element needs a browser: import it once the component is on the page, never while a server renders it.
onMounted(() => {
  void import("@johnmorrisdotca/kamon-crests/element/define");
});
</script>

<template>
  <kamon-crest :crest="id" size="192" animate></kamon-crest>
</template>
```

```ts no-check
import { createApp } from "vue";
import FamilyCrest from "./FamilyCrest.vue";

const app = createApp(FamilyCrest);
app.config.compilerOptions.isCustomElement = (tag) => tag === "kamon-crest";
app.mount("#app");
```

## Svelte

```svelte
<script lang="ts">
  import { onMount } from "svelte";

  let { id = "kuyo" }: { id?: string } = $props();

  // The element needs a browser: onMount never runs on the server.
  onMount(() => {
    void import("@johnmorrisdotca/kamon-crests/element/define");
  });
</script>

<kamon-crest crest={id} size="192" animate></kamon-crest>
```

```ts no-check
import { mount } from "svelte";
import Crest from "./Crest.svelte";

mount(Crest, { target: document.getElementById("app")! });
```

## Angular

コンポーネントに `CUSTOM_ELEMENTS_SCHEMA` を加え、家紋は `attr.` で指定します。

```ts no-check
import { Component, CUSTOM_ELEMENTS_SCHEMA, Input, OnInit } from "@angular/core";

@Component({
  selector: "app-crest",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<kamon-crest [attr.crest]="id" size="192" animate></kamon-crest>`,
})
export class CrestComponent implements OnInit {
  @Input() id = "mitsuba-aoi";

  ngOnInit(): void {
    // The element needs a browser: ngOnInit also runs when a server renders, so the import waits for one.
    if (typeof window !== "undefined") void import("@johnmorrisdotca/kamon-crests/element/define");
  }
}
```

```ts no-check
import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { CrestComponent } from "./crest.component";

void bootstrapApplication(CrestComponent, { providers: [provideZonelessChangeDetection()] });
```

どの例も、`index.html` にはコンポーネントを入れる空の要素と、`main` を読み込むスクリプトタグがあるだけです。
