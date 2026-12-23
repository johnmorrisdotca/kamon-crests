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

export const Crest = ({ id }: { id: string }) => <kamon-crest crest={id} size="96" animate />;
```

2番目のインポートは型だけを読み込みます。自分のコードに追加すると、React の JSX 型（React 18.3 または 19 の型）に `<kamon-crest>` が宣言され、`animate`、`loop`、`controls` が真偽値になるので、属性名の入力間違いはエラーになります。追加しなければ何も宣言されず、アプリに既存の宣言があっても衝突しません。このパッケージの `/element/define` もインポートすると、`document.querySelector("kamon-crest")` の型は `KamonCrestElement` になります。`animate={false}` など、切り替えを `false` にするとオフになります。React 18 は文字列の「false」を書き出し、要素はそれをオフと読み取ります。`ref` で要素を取得できます。React 18 には `kamon-end` や `kamon-error` などに対応する `on` プロパティがないので、`addEventListener` でイベントを受け取ります。React 19 では `onkamon-end` のようにプロパティでも渡せます。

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
