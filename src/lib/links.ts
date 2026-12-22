export const DOCS = "https://nyrokume.github.io/yasnost-docs/"
export const doc = (page: string) => DOCS + page
export const asset = (p: string) => import.meta.env.BASE_URL + p

export type PageId = "home" | "features" | "security" | "install" | "faq" | "license"

/** Разделы сайта: один источник для шапки и подвала. */
export const PAGES: { id: PageId; file: string; label: string }[] = [
  { id: "features", file: "features.html", label: "Возможности" },
  { id: "security", file: "security.html", label: "Безопасность и данные" },
  { id: "install", file: "install.html", label: "Установка" },
  { id: "faq", file: "faq.html", label: "Частые вопросы" },
]

export const page = (file: string) => asset(file)

/** Старые якоря главной → новые страницы. */
export const OLD_ANCHORS: Record<string, string> = {
  simple: "features.html",
  solution: "features.html",
  product: "features.html",
  data: "features.html#data",
  open: "security.html",
  deploy: "install.html",
  faq: "faq.html",
}
