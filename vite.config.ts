import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"

// Шрифт Onest подгружается заранее, а не после CSS: страница не «прыгает» при смене шрифта (CLS).
function preloadFonts(): Plugin {
  return {
    name: "preload-onest",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        const files = Object.keys(ctx.bundle ?? {}).filter((f) => /onest-(cyrillic|latin)-wght-normal.*\.woff2$/.test(f))
        const tags = files.map((f) => ({ tag: "link", attrs: { rel: "preload", as: "font", type: "font/woff2", crossorigin: "", href: "/yasnost-landing/" + f }, injectTo: "head" as const }))
        return { html, tags }
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: "/yasnost-landing/",
  plugins: [react(), tailwindcss(), preloadFonts()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        license: resolve(import.meta.dirname, "license.html"),
        faq: resolve(import.meta.dirname, "faq.html"),
        features: resolve(import.meta.dirname, "features.html"),
        security: resolve(import.meta.dirname, "security.html"),
        install: resolve(import.meta.dirname, "install.html"),
      },
    },
  },
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "./src"),
    },
  },
})
