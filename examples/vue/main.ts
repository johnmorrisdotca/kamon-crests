import { createApp } from "vue";
import FamilyCrest from "./FamilyCrest.vue";

const app = createApp(FamilyCrest);
app.config.compilerOptions.isCustomElement = (tag) => tag === "kamon-crest";
app.mount("#app");
