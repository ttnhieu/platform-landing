// https://nuxt.com/docs/api/configuration/nuxt-config
import { fileURLToPath } from "node:url";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxtjs/tailwindcss"],
  build: {
    transpile: ["@landing/ui"],
  },
  alias: {
    "@landing/ui": fileURLToPath(
      new URL("../../packages/ui/src", import.meta.url)
    ),
  },
});
