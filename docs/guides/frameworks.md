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

export const Crest = ({ id }: { id: string }) => <kamon-crest crest={id} size="96" animate />;
```

The second import is types only and is yours to add: it declares `<kamon-crest>` in React's JSX types (React 18.3 or 19 types), with `animate`, `loop` and `controls` as booleans, so a misspelt attribute is an error. Without it nothing is declared, so it cannot clash with a declaration your app already has. Import the package's `/element/define` as well and `document.querySelector("kamon-crest")` is typed as `KamonCrestElement`. `animate={false}` and the other switches set to `false` are off: React 18 writes them as the text "false", and the element reads that as off. A `ref` gives the element, and its events (`kamon-end`, `kamon-error` and the others) are listened for with `addEventListener`, as React 18 has no `on` prop for them; React 19 also takes them as props (`onkamon-end`).

## Vue

```vue
<script setup>
import "@johnmorrisdotca/kamon-crests/element/define";
</script>

<template>
  <kamon-crest crest="maru-ni-kikyo" size="96" animate></kamon-crest>
</template>
```

## Svelte

```svelte
<script>
  import "@johnmorrisdotca/kamon-crests/element/define";
  export let id = "kuyo";
</script>

<kamon-crest crest={id} size="96"></kamon-crest>
```
