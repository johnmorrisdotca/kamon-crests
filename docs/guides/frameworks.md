---
title: React, Vue, Svelte and Angular
section: how-to
order: 12
description: Use the element in React, Vue, Svelte and Angular.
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

The `/jsx` import is optional and contains only types: it declares `<kamon-crest>` in React's JSX types (React 18.3 or 19 types), with `animate`, `loop` and `controls` as booleans, so a misspelt attribute is a type error. Without it, nothing is declared, so it cannot clash with your app's own declarations. If you also import `/element/define`, `document.querySelector("kamon-crest")` is typed as `KamonCrestElement`. `animate={false}` and the other switches set to `false` are off: React 18 writes them as the text "false", which the element treats as off. Use a `ref` to get the element and `addEventListener` to listen for its events (`kamon-end`, `kamon-error` and the others), because React 18 has no `on` props for them. React 19 also accepts them as props (`onkamon-end`).

## Vue

Tell Vue that `kamon-crest` is a custom element.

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

Add `CUSTOM_ELEMENTS_SCHEMA` to the component, and bind the crest with `[attr.crest]`.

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

Each example uses an `index.html` with one empty element for the component and a script tag for `main`.
