import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "jurimetrics",
    compatibilityDate: "2026-11-30",
  },
});
