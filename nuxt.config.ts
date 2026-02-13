// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	srcDir: '.',
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },
	css: ['~/assets/styles/main.scss'],
	modules: ['@pinia/nuxt'],
});
