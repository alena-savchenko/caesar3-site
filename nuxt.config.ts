export default defineNuxtConfig({
  srcDir: 'app/',
  compatibilityDate: '2026-03-12',
  dir: {
    public: '../public'
  },
  modules: ['@nuxt/content'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Ave Caesar III',
      meta: [
        {
          name: 'description',
          content:
            'Фан-сайт об игре Caesar III: прохождения, моды, полезные материалы и ностальгия по классическим градостроительным стратегиям.'
        }
      ]
    }
  }
})
