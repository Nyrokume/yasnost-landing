import agreement from "../../legal/LICENSE-AGREEMENT.ru.md?raw"

export type LicenseBlock = { kind: "h" | "li" | "p" | "note"; text: string; id?: string; num?: string }

// Текст соглашения — один источник, legal/LICENSE-AGREEMENT.ru.md; его же показывают установщики, консоль и клиент.
export const LICENSE_TEXT: string = agreement

export function licenseMeta(md: string = LICENSE_TEXT) {
  const pick = (k: string) => md.match(new RegExp(`^${k}:\\s*(.+)$`, "m"))?.[1].trim() ?? ""
  const title = md.match(/^# (.+)$/m)?.[1].trim() ?? "Лицензионное соглашение"
  return { title, version: pick("Версия"), date: pick("Дата") }
}

// Markdown → заголовки разделов (с якорями s1…), пункты, абзацы. Строки «Версия:» и «Дата:» показываются отдельно.
// Абзац, начинающийся с «Редакция» или «Реквизиты», — заметка вверху; номер пункта «1.1.» отделяется от текста.
export function licenseBlocks(md: string = LICENSE_TEXT): LicenseBlock[] {
  const out: LicenseBlock[] = []
  for (const raw of md.split("\n")) {
    const l = raw.trim()
    if (!l || l.startsWith("# ") || /^(Версия|Дата):/.test(l)) continue
    if (l.startsWith("## ")) {
      const text = l.slice(3)
      const n = text.match(/^(\d+)\./)?.[1]
      out.push({ kind: "h", text, id: n ? `s${n}` : undefined })
    } else if (l.startsWith("- ")) out.push({ kind: "li", text: l.slice(2) })
    else if (/^(Редакция|Реквизиты)\s/.test(l)) out.push({ kind: "note", text: l })
    else {
      const m = l.match(/^(\d+\.\d+)\.\s+(.*)$/)
      out.push(m ? { kind: "p", num: m[1], text: m[2] } : { kind: "p", text: l })
    }
  }
  return out
}
