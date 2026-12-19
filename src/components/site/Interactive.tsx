import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react"
import { Ban } from "lucide-react"
import { Screen } from "./Screen"
import type { ScreenId } from "@/lib/screens"
import { HeroConsole } from "./Windows"
import { MarksCtx, type MarkInfo } from "./marks"
import { cn } from "@/lib/utils"

/* ─── Общие вкладки: role=tablist, стрелки, Home/End, пружинящее нажатие ─── */

type Tab = { id: string; label: string }

export function TabList({
  tabs, value, onChange, label, idBase, className, tone = "plain",
}: { tabs: Tab[]; value: string; onChange: (id: string) => void; label: string; idBase: string; className?: string; tone?: "plain" | "soft" }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = tabs.length
    let j = -1
    if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (i + 1) % n
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (i - 1 + n) % n
    else if (e.key === "Home") j = 0
    else if (e.key === "End") j = n - 1
    if (j < 0) return
    e.preventDefault()
    onChange(tabs[j].id)
    refs.current[j]?.focus()
  }
  return (
    <div role="tablist" aria-label={label} className={cn("seg inline-flex max-w-full flex-wrap gap-1 rounded-[14px] border border-border p-1", tone === "soft" ? "bg-background" : "bg-card", className)}>
      {tabs.map((t, i) => {
        const on = t.id === value
        return (
          <button
            key={t.id}
            ref={(el) => { refs.current[i] = el }}
            type="button"
            role="tab"
            id={`${idBase}-tab-${t.id}`}
            aria-selected={on}
            aria-controls={`${idBase}-pane-${t.id}`}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={cn(
              "seg-btn press-spring inline-flex min-h-11 items-center justify-center rounded-[10px] px-4 text-[15px] font-medium whitespace-nowrap",
              on ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-[var(--primary-soft)] hover:text-[var(--primary-ink)]",
            )}
          >
            {t.label}
          </button>
        )
      })}
    </div>
  )
}

/* ─── Главный момент: макет консоли оживает, на нём кликабельные точки 1–3 ─── */

const HERO_MARKS: MarkInfo[] = [
  { t: "Полоса дня", d: "Активное время, простой и паузы по минутам" },
  { t: "Лента активности", d: "Окна, программы и простой по времени" },
  { t: "Снимок экрана", d: "Открывается только с указанием причины, просмотр записывается в журнал" },
]

export function HeroStage() {
  const [pinned, setPinned] = useState<number | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)
  const active = hovered ?? pinned
  const toggle = useCallback((n: number) => setPinned((p) => (p === n ? null : n)), [])
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      const t = e.target as Element | null
      if (t?.closest?.("[data-mark], [data-mk-pop], [data-mark-legend]")) return
      setPinned(null)
    }
    const onKey = (e: globalThis.KeyboardEvent) => { if (e.key === "Escape") { setPinned(null); setHovered(null) } }
    document.addEventListener("pointerdown", onDown)
    document.addEventListener("keydown", onKey)
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey) }
  }, [])
  return (
    <MarksCtx.Provider value={{ active, pinned, info: HERO_MARKS, hover: setHovered, toggle }}>
      <figure ref={ref} className="m-0 min-w-0">
        <div className="stage tilt p-3 sm:p-5 lg:p-6">
          <HeroConsole marks />
        </div>
        <figcaption className="mt-4">
          <ol data-mark-legend="" className="grid gap-2 sm:grid-cols-3">
            {HERO_MARKS.map((m, i) => {
              const n = i + 1
              const on = active === n
              return (
                <li key={m.t}>
                  <button
                    type="button"
                    aria-pressed={pinned === n}
                    onClick={() => toggle(n)}
                    onMouseEnter={() => matchMedia("(hover: hover) and (pointer: fine)").matches && setHovered(n)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(n)}
                    onBlur={() => setHovered(null)}
                    className={cn(
                      "legend-btn press-spring flex w-full items-start gap-2.5 rounded-[12px] border px-3 py-2.5 text-left",
                      on ? "border-[var(--soft-line)] bg-[var(--primary-soft)]" : "border-border bg-card hover:border-[var(--soft-line)]",
                    )}
                  >
                    <span className={cn("mt-px inline-flex size-6 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold", on ? "bg-primary text-primary-foreground" : "bg-muted text-foreground")}>{n}</span>
                    <span className="min-w-0">
                      <span className="block text-[14px] font-medium">{m.t}</span>
                      <span className="block text-[13px] leading-snug text-muted-foreground">{m.d}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
          <p className="mt-2 text-[13px] text-muted-foreground">Пример: имена и данные вымышлены</p>
        </figcaption>
      </figure>
    </MarksCtx.Provider>
  )
}

/* ─── Кто что видит: переключатель ролей ─── */

type Role = { id: string; label: string; who: string; t: string; d: string[]; screen: ScreenId }

const ROLE_VIEWS: Role[] = [
  {
    id: "manager", label: "Руководитель", who: "Руководитель", t: "День без расспросов",
    d: ["Лента дня: активное время, программы и паузы. Ту же запись открывает сотрудник.", "Плитки компьютеров и статус клиента. Руководитель видит свой отдел и вложенные."],
    screen: "manager-feed",
  },
  {
    id: "ib", label: "ИБ", who: "ИБ", t: "Инцидент по фактам",
    d: ["Специалист ИБ видит все отделы: USB, запуски программ и снимки со временем. Кто смотрел данные — в журнале аудита."],
    screen: "ib-search",
  },
  {
    id: "hr", label: "HR и табель", who: "Табель", t: "Часы без споров",
    d: ["Начало, конец и активное время по дням. Выгрузка в Excel, причину сотрудник потом видит у себя.", "Ознакомление фиксирует HR: кто, какой документ, какая версия, каким способом."],
    screen: "role-hr",
  },
  {
    id: "employee", label: "Сотрудник", who: "Сотрудник", t: "Сотрудник в курсе",
    d: ["Значок в области уведомлений открывает окно «Ясность», а из него страницу «Что обо мне собирается».", "Сотрудник видит её тоже, в «Мои данные»."],
    screen: "role-employee",
  },
]

export function RoleSwitcher() {
  const [cur, setCur] = useState(ROLE_VIEWS[0].id)
  const idBase = useId()
  return (
    <div>
      <TabList tabs={ROLE_VIEWS} value={cur} onChange={setCur} label="Кто смотрит" idBase={idBase} />
      <div className="mt-5 grid overflow-hidden rounded-[20px] border border-border bg-card lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="grid border-b border-border lg:border-r lg:border-b-0">
          {ROLE_VIEWS.map((r) => {
            const on = r.id === cur
            return (
              <div
                key={r.id}
                role="tabpanel"
                id={`${idBase}-pane-${r.id}`}
                aria-labelledby={`${idBase}-tab-${r.id}`}
                hidden={!on}
                className="flex flex-col p-6 sm:p-8"
              >
                <p className="text-[14px] font-medium text-[var(--primary-ink)]">{r.who}</p>
                <h3 className="mt-3 text-[clamp(24px,2.6vw,34px)] leading-[1.1] font-medium tracking-[-0.03em]">{r.t}</h3>
                {r.d.map((p) => (
                  <p key={p} className="mt-4 max-w-[44ch] text-[16px] leading-relaxed text-muted-foreground">{p}</p>
                ))}
              </div>
            )
          })}
        </div>
        <div className="stage grid p-4 sm:p-6">
          {ROLE_VIEWS.map((r) => {
            const on = r.id === cur
            return (
              <div key={r.id} hidden={!on} className="pane-in flex items-center justify-center">
                <Screen id={r.screen} className="!max-w-none"><span /></Screen>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* ─── Что делает клиент / чего нет в клиенте ─── */

const NEVER = [
  "нажатия клавиш и вводимый текст, включая пароли",
  "буфер обмена",
  "звук с микрофона и видео с камеры",
  "переписку через перехват",
  "файлы с диска и геолокацию",
]

const AGENT_TABS = [
  { id: "does", label: "Что делает клиент" },
  { id: "never", label: "Чего нет в клиенте" },
]

function Pane({ children, on, id, labelledBy }: { children: ReactNode; on: boolean; id: string; labelledBy: string }) {
  return (
    <div role="tabpanel" id={id} aria-labelledby={labelledBy} hidden={!on} className="pane-in px-2 pt-5 pb-2">
      {children}
    </div>
  )
}

export function AgentTabs() {
  const [cur, setCur] = useState("does")
  const idBase = useId()
  return (
    <div className="rounded-[20px] border border-border bg-background p-4 sm:p-6">
      <TabList tabs={AGENT_TABS} value={cur} onChange={setCur} label="Клиент на компьютере" idBase={idBase} tone="soft" />
      <div className="mt-2 grid">
        <Pane on={cur === "does"} id={`${idBase}-pane-does`} labelledBy={`${idBase}-tab-does`}>
          <p className="max-w-[80ch] text-[16px] leading-relaxed text-muted-foreground">
            Снимки по интервалу из настроек отдела, учёт времени в окнах, запуски программ и подключения USB. Окна из списка мессенджеров размываются на компьютере до сохранения снимка.
          </p>
          <p className="mt-4 border-t border-border pt-4 text-[16px] leading-relaxed">
            Администратор может удалённо перезагрузить, выключить или перевести в сон компьютер, заблокировать экран и открыть проводник.{" "}
            <span className="text-muted-foreground">Другие программы и произвольные команды — нельзя.</span>
          </p>
        </Pane>
        <Pane on={cur === "never"} id={`${idBase}-pane-never`} labelledBy={`${idBase}-tab-never`}>
          <ul className="grid gap-3 sm:grid-cols-2">
            {NEVER.map((n) => (
              <li key={n} className="flex items-start gap-3 text-[16px] leading-snug">
                <Ban className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                {n}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[14px] text-muted-foreground">Этого нет в коде клиента, политикой не включить.</p>
        </Pane>
      </div>
    </div>
  )
}
