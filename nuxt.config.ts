export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  components: true,
  devtools: { enabled: false },
  css: ["~/assets/css/main.css"],
  modules: ["@nuxtjs/tailwindcss"],
  tailwindcss: {
    config: "~/tailwind.config.ts",
  },
});
