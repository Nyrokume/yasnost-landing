import agreement from "../../legal/LICENSE-AGREEMENT.ru.md?raw"

export type LicenseBlock = { kind: "h" | "li" | "p"; text: string }

// Текст соглашения — один источник, legal/LICENSE-AGREEMENT.ru.md; его же показывают установщики, консоль и клиент.
export const LICENSE_TEXT: string = agreement

export function licenseMeta(md: string = LICENSE_TEXT) {
  const pick = (k: string) => md.match(new RegExp(`^${k}:\\s*(.+)$`, "m"))?.[1].trim() ?? ""
  const title = md.match(/^# (.+)$/m)?.[1].trim() ?? "Лицензионное соглашение"
  return { title, version: pick("Версия"), date: pick("Дата") }
}

// Markdown → заголовки разделов, пункты, абзацы. Строки «Версия:» и «Дата:» показываются отдельно.
export function licenseBlocks(md: string = LICENSE_TEXT): LicenseBlock[] {
  const out: LicenseBlock[] = []
  for (const raw of md.split("\n")) {
    const l = raw.trim()
    if (!l || l.startsWith("# ") || /^(Версия|Дата):/.test(l)) continue
    if (l.startsWith("## ")) out.push({ kind: "h", text: l.slice(3) })
    else if (l.startsWith("- ")) out.push({ kind: "li", text: l.slice(2) })
    else out.push({ kind: "p", text: l })
  }
  return out
}
