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
