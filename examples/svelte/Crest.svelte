<script lang="ts">
  import { onMount } from "svelte";

  let { id = "kuyo" }: { id?: string } = $props();

  // The element needs a browser: onMount never runs on the server.
  onMount(() => {
    void import("@johnmorrisdotca/kamon-crests/element/define");
  });
</script>

<kamon-crest crest={id} size="192" animate></kamon-crest>
