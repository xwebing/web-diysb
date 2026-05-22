export default defineNuxtConfig({
  compatibilityDate: '2026-05-22',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  vue: {
    compilerOptions: {
      isCustomElement: (tag) => {
        // 忽略RDF/XML命名空间标签
        return tag.startsWith('rdf:') || 
               tag.startsWith('dc:') || 
               tag.startsWith('dcterms:') ||
               tag.startsWith('cc:') ||
               tag.startsWith('svg:');
      },
    },
  },
})
