// A/B модуль: локальный бакетинг, ?ab=a|b|reset, события в localStorage (без внешней аналитики).
export type Variant = "a" | "b"
const KEY = "yasnost-ab"
const LOG = "yasnost-ab-log"

export function getVariant(): Variant {
  const pre = document.documentElement.dataset.ab
  if (pre === "a" || pre === "b") return pre
  return "a"
}

export function track(event: string, data: Record<string, unknown> = {}) {
  try {
    const entry = { t: new Date().toISOString(), v: getVariant(), event, ...data }
    const log = JSON.parse(localStorage.getItem(LOG) || "[]") as unknown[]
    log.push(entry)
    localStorage.setItem(LOG, JSON.stringify(log.slice(-200)))
    window.dispatchEvent(new CustomEvent("ab:event", { detail: entry }))
    if (new URLSearchParams(location.search).has("debug")) console.info("[ab]", entry)
  } catch {
    /* хранилище недоступно — событие пропускаем */
  }
}

export const KEY_NAME = KEY

// Варианты оффера в hero: «открытость» против «задачи». Кнопки общие: «Как выглядит панель» и «Как внедрить».
export const copy = {
  a: {
    offer: "openness",
    h1: "«Ясность» ведёт учёт рабочего времени на\u00a0компьютерах компании",
    cta: "Как выглядит панель",
  },
  b: {
    offer: "tasks",
    h1: "«Ясность» собирает день для табеля и\u00a0разбора инцидента",
    cta: "Как выглядит панель",
  },
} as const
