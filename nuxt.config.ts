// https://nuxt.com/docs/api/configuration/nuxt-config
import {dirname, join} from "path";
import {fileURLToPath} from "url";

const currentDir = dirname(fileURLToPath(import.meta.url))

export default defineNuxtConfig({
  devtools: { enabled: true },
  ssr: false,
  runtimeConfig: {
    FDC_API_KEY: process.env.FDC_API_KEY,

    public: {
      FOODS_LIST_URL: "https://raw.githubusercontent.com/MrMohebi/diet-calculator/master/___default-contents/foods.json",
      PLANS_LIST_URL: "https://raw.githubusercontent.com/MrMohebi/diet-calculator/master/___default-contents/plans.json",
      SUPABASE_URL: process.env.SUPABASE_URL,
      SUPABASE_KEY: process.env.SUPABASE_KEY,
      SUPABASE_DB: 'plans',
    }
  },
  app: {
    head: {
      title: "Diet Calculator",
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
      meta: [
        { name: "theme-color", content: "#2B211C" },
        { name: "description", content: "Turn your body data into daily calorie and protein targets, then build a day of meals from real food data." },
      ],
      link: [
        {
          rel: "icon",
          type: "image/png",
          href: "/favicon.png",
        },
        {
          rel: "apple-touch-icon",
          type: "image/png",
          href: "/favicon.png",
        },
      ],
    },
  },
  modules: [
    '@nuxtjs/i18n',
    '@pinia/nuxt',
  ],
  i18n: {
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'dc-lang',
      redirectOn: 'root',
      fallbackLocale: 'fa'
    },
  },
  css: [
    join(currentDir, './assets/css/main.scss'),
  ],
  // @ts-ignore
  storage: {
    db: {
      driver: 'fs',
      base: './.data/db'
    }
  },
  nitro: {
    prerender: {
      autoSubfolderIndex: false
    }
  }
})
