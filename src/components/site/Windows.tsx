import { useEffect, useRef, useState, type ReactNode } from "react"
import { RotateCcw, Lock, ShieldCheck, Search, Usb, Download, Bell, Eye, EyeOff, CalendarDays, BarChart3, Clock3, FileSpreadsheet } from "lucide-react"
import { Mark } from "./Logo"
import { Snapshot } from "./Snapshot"
import { Mk, Zone } from "./marks"
import { cn } from "@/lib/utils"

export function AppWindow({ title, address, children, className }: { title: string; address?: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("window text-[13px] text-foreground", className)} aria-hidden="true">
      <div className="flex h-10 items-center gap-2.5 border-b border-border bg-window-2 px-3.5">
        <Mark className="size-[18px]" />
        <span className="font-medium">{title}</span>
        {address && (
          <span className="ml-auto hidden h-6 items-center rounded-full bg-muted px-3 text-[12px] text-muted-foreground sm:inline-flex">{address}</span>
        )}
      </div>
      {children}
    </div>
  )
}

/* ---------- Hero: консоль руководителя, живой момент ---------- */
const TOTAL = 190
const SEG = [
  [0, 28, "bg-chart-4"], [28, 44, "bg-chart-2"], [44, 61, "bg-chart-1"], [61, 72, "bg-chart-3"],
  [72, 100, "bg-chart-1"], [100, 125, "bg-chart-2"], [125, 140, "bg-chart-4"], [140, 190, "bg-chart-1"],
] as const
const TICKS = [[0, "08:30"], [60, "09:30"], [120, "10:30"], [180, "11:30"]] as const
const ROWS = [
  ["08:58", "Бюджет 2027.xlsx — Excel", "EXCEL.EXE, снимков: 4"],
  ["09:14", "Задачи — Jira", "chrome.exe, снимков: 6"],
  ["09:31", "Нет ввода 600 с", "Простой"],
  ["09:42", "Задачи — Jira", "chrome.exe, снимков: 3"],
  ["10:50", "1С:Предприятие", "1cv8.exe, снимков: 9"],
] as const
const REASON = "Проверка табеля за 26 ноября"

export function HeroConsole({ marks = false }: { marks?: boolean }) {
  const reduced = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches
  const [run, setRun] = useState(reduced ? 1 : 0)
  const [phase, setPhase] = useState(reduced ? 4 : 0)
  const [typed, setTyped] = useState(reduced ? REASON.length : 0)
  const ref = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])

  const play = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setRun((r) => r + 1)
    setPhase(0)
    setTyped(0)
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms))
    at(400, () => setPhase(1))
    for (let i = 1; i <= REASON.length; i++) at(400 + i * 26, () => setTyped(i))
    const end = 400 + REASON.length * 26
    at(end + 220, () => setPhase(2))
    at(end + 420, () => setPhase(3))
    at(end + 1300, () => setPhase(4))
  }

  useEffect(() => {
    if (reduced) return
    let started = false
    const start = () => {
      if (!started) {
        started = true
        play()
      }
    }
    const io = new IntersectionObserver((e) => {
      if (e[0]?.isIntersecting) {
        const w = window as unknown as { __preloaderDone?: boolean }
        if (w.__preloaderDone) start()
        else window.addEventListener("preloader:done", start, { once: true })
        io.disconnect()
      }
    })
    if (ref.current) io.observe(ref.current)
    return () => {
      io.disconnect()
      timers.current.forEach(clearTimeout)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const sharp = phase >= 3
  return (
    <div ref={ref} className="window text-[13px] text-foreground">
      <div className="flex h-10 items-center gap-2.5 border-b border-border bg-window-2 px-3.5">
        <Mark className="size-[18px]" />
        <span className="font-medium">Ясность</span>
        <span className="ml-auto hidden h-6 items-center rounded-full bg-muted px-3 text-[12px] text-muted-foreground sm:inline-flex">yasnost.corp.local/feed</span>
      </div>
      <div className="grid md:grid-cols-[188px_minmax(0,1fr)]">
        <nav className="hidden flex-col gap-0.5 border-r border-border bg-window-2 p-2.5 md:flex" aria-hidden="true">
          {[
            [CalendarDays, "Лента дня", true],
            [BarChart3, "Приложения", false],
            [Clock3, "Табель", false],
          ].map(([Icon, l, a]) => {
            const I = Icon as typeof CalendarDays
            return (
              <span key={l as string} className={cn("flex h-8 items-center gap-2 rounded-md px-2.5", a ? "bg-muted font-medium" : "text-muted-foreground")}>
                <I className="size-4" strokeWidth={1.8} />
                {l as string}
              </span>
            )
          })}
          <span className="mt-4 px-2.5 text-[12px] text-muted-foreground">Отдел продаж</span>
          {["Ковалёва И.", "Лапин Д.", "Мухина О.", "Сафин Р."].map((n, i) => (
            <span key={n} className={cn("flex h-8 items-center gap-2 rounded-md px-2.5", i === 0 ? "bg-[var(--primary-soft)] text-[var(--primary-ink)]" : "text-muted-foreground")}>
              <span className="flex size-5 items-center justify-center rounded-full bg-muted text-[10px] font-medium text-foreground">{n[0]}</span>
              {n}
            </span>
          ))}
        </nav>
        <div className="min-w-0">
          <Zone n={1}>
          <div className="flex items-baseline gap-3 px-4 pt-3.5">
            <span className="shrink-0 text-[15px] font-medium whitespace-nowrap">Ковалёва Ирина</span>
            <span className="min-w-0 flex-1 truncate text-muted-foreground">WKS-1042, четверг, 26 ноября</span>
            <Mk n={1} on={marks} side="top" className="self-center" />
          </div>
          <div className="px-4 pt-3 pb-3">
            <div className="flex h-6 overflow-hidden rounded-[5px] bg-muted" aria-hidden="true">
              <div key={run} className={cn("flex h-full w-full", run > 0 && !reduced && "grow-x")}>
              {SEG.map(([a, b, c], i) => (
                  <span key={i} className={cn("h-full border-r-2 border-window last:border-r-0", c)} style={{ width: `${((b - a) / TOTAL) * 100}%` }} />
                ))}
              </div>
            </div>
            <div className="relative mt-1.5 h-4 text-[11px] text-muted-foreground tabular-nums">
              {TICKS.map(([m, l], i) => (
                <span key={l} className="absolute" style={{ left: `${(m / TOTAL) * 100}%`, transform: i ? "translateX(-50%)" : "none" }}>
                  {l}
                </span>
              ))}
            </div>
          </div>
          </Zone>
          <div className="grid border-t border-border sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)]">
            <Zone n={2} className="relative border-b border-border pb-9 sm:border-r sm:border-b-0">
            <Mk n={2} on={marks} side="right" className="absolute right-2 bottom-2 z-10" />
            <ul>
              {ROWS.map((r, i) => (
                <li key={`${run}-${r[0]}`} style={{ animationDelay: `${120 + i * 90}ms` }} className={cn("grid grid-cols-[42px_1fr] gap-x-2 border-b border-border px-4 py-2.5 last:border-b-0", run > 0 && !reduced && "row-in", i === 1 && "bg-[var(--primary-soft)]", i > 2 && "hidden sm:grid")}>
                  <span className="text-muted-foreground tabular-nums">{r[0]}</span>
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{r[1]}</span>
                    <span className="block truncate text-[12px] text-muted-foreground">{r[2]}</span>
                  </span>
                </li>
              ))}
            </ul>
            </Zone>
            <Zone n={3} className="p-3.5">
              <div className="relative">
                <Mk n={3} on={marks} side="right" className="absolute -top-2 -right-2 z-10" />
                <div className="snap-blur" style={{ ["--snap-blur" as string]: sharp ? "0px" : "12px" }}>
                  <Snapshot />
                </div>
                <div className={cn("absolute inset-0 flex items-center justify-center p-3 transition-opacity duration-300", sharp ? "pointer-events-none opacity-0" : "opacity-100")}>
                  <div className="w-full max-w-[290px] rounded-[10px] border border-border bg-popover p-3 shadow-[var(--shadow-window)]">
                    <div className="flex items-center gap-1.5 font-medium">
                      <Lock className="size-3.5 text-muted-foreground" aria-hidden="true" />
                      Снимок 09:14
                    </div>
                    <div className="mt-2 text-[12px] text-muted-foreground">Причина просмотра</div>
                    <div className={cn("mt-1 flex h-8 items-center rounded-[8px] border bg-background px-2.5", phase >= 1 ? "border-ring" : "border-input")}>
                      <span className="truncate">{REASON.slice(0, typed)}</span>
                      {phase === 1 && <span className="ml-px h-4 w-px bg-foreground" />}
                    </div>
                    <div className={cn("mt-2.5 flex h-8 items-center justify-center rounded-full bg-primary font-medium text-primary-foreground transition-transform duration-150", phase === 2 && "translate-y-px scale-[.97]")}>
                      Открыть снимок
                    </div>
                  </div>
                </div>
              </div>
              <div className={cn("mt-3 flex items-center gap-2 rounded-[8px] bg-muted px-3 py-2 transition-[opacity,transform] duration-500", phase >= 4 ? "opacity-100" : "translate-y-1 opacity-0")}>
                <ShieldCheck className="size-4 shrink-0 text-ok" aria-hidden="true" />
                <span className="min-w-0 leading-snug">
                  <span className="block font-medium">Записано в журнал аудита</span>
                  <span className="block text-[12px] text-muted-foreground">Причина: {REASON.toLowerCase()}</span>
                </span>
                {!reduced && (
                  <button type="button" onClick={play} aria-label="Показать ещё раз" title="Показать ещё раз"
                    className="ml-auto flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-[background-color,color] duration-150 hover:bg-secondary hover:text-foreground">
                    <RotateCcw className="size-4" />
                  </button>
                )}
              </div>
            </Zone>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- Экран специалиста ИБ: поиск по тексту на снимках (метка 4) ---------- */
const HITS = [
  ["26.11, 09:14", "Бюджет 2027.xlsx — Excel", "WKS-1042, Ковалёва И."],
  ["26.11, 08:58", "Бюджет 2027.xlsx — Excel", "WKS-1042, Ковалёва И."],
  ["25.11, 18:40", "Входящие — Outlook", "WKS-0977, Лапин Д."],
] as const

function Masked({ children }: { children: ReactNode }) {
  return <span className="rounded-[4px] bg-muted px-1 font-mono whitespace-nowrap text-[11.5px] tracking-tight text-muted-foreground">{children}</span>
}

export function IbSearchPanel({ marks = false }: { marks?: boolean }) {
  return (
    <div className="window text-[13px] text-foreground" aria-hidden="true">
      <div className="flex h-10 items-center gap-2.5 border-b border-border bg-window-2 px-3.5">
        <Mark className="size-[18px]" />
        <span className="font-medium">Поиск по тексту на снимках</span>
        <span className="hidden h-6 items-center rounded-full bg-[var(--primary-soft)] px-2.5 text-[12px] font-medium text-[var(--primary-ink)] sm:inline-flex">Специалист ИБ</span>
        <span className="ml-auto hidden h-6 items-center rounded-full bg-muted px-3 text-[12px] text-muted-foreground md:inline-flex">yasnost.corp.local/search</span>
      </div>
      <div className="p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center gap-2">
          <Mk n={4} on={marks} />
          <div className="flex h-9 min-w-[12rem] flex-1 items-center gap-2 rounded-full border border-ring bg-background px-3.5">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <span className="truncate">Бюджет 2027</span>
          </div>
          <span className="inline-flex h-9 items-center gap-1.5 rounded-full bg-muted px-3.5 text-muted-foreground">
            <CalendarDays className="size-4" strokeWidth={1.8} />
            20–26 ноября
          </span>
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <div className="relative">
              <Snapshot compact />
              <span className="pointer-events-none absolute top-[4%] left-[4%] h-[8%] w-[40%] rounded-[3px] bg-brand/15 ring-2 ring-brand" />
            </div>
            <p className="mt-2.5 rounded-[8px] border border-border bg-background px-3 py-2 text-[12.5px] leading-relaxed text-muted-foreground">
              …прошу согласовать <mark className="rounded-[3px] bg-[var(--brand-100)] px-0.5 text-foreground dark:bg-[var(--brand-800)]">Бюджет 2027</mark> до пятницы. Оплата с карты <Masked>2202 •••• •••• 4471</Masked>, СНИЛС <Masked>•••-•••-••• ••</Masked>
            </p>
          </div>
          <ul className="flex min-w-0 flex-col gap-2">
            <li className="text-[12px] text-muted-foreground">Найдено на 3 снимках</li>
            {HITS.map((r, i) => (
              <li key={r[0]} className={cn("rounded-[8px] border px-3 py-2", i === 0 ? "border-ring bg-[var(--primary-soft)]" : "border-border")}>
                <span className="block truncate font-medium">{r[1]}</span>
                <span className="block truncate text-[12px] text-muted-foreground tabular-nums">{r[2]}, {r[0]}</span>
              </li>
            ))}
            <li className="mt-auto flex items-center gap-2 rounded-[8px] bg-muted px-3 py-2">
              <ShieldCheck className="size-4 shrink-0 text-brand" aria-hidden="true" />
              <span className="min-w-0 leading-snug">Поиск записан в журнал аудита</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

/* ---------- Главы ---------- */
const TIMESHEET = [
  ["Ковалёва И.", "08:58", "17:46", "7 ч 12 мин"],
  ["Лапин Д.", "08:41", "17:30", "7 ч 35 мин"],
  ["Мухина О.", "09:05", "18:02", "6 ч 58 мин"],
  ["Сафин Р.", "08:33", "17:15", "7 ч 21 мин"],
  ["Титова Е.", "08:50", "17:52", "7 ч 04 мин"],
]

export function TimesheetWindow() {
  return (
    <AppWindow title="Табель, отдел продаж" address="yasnost.corp.local/timesheet">
      <table className="w-full text-left">
        <thead className="text-muted-foreground">
          <tr className="border-b border-border">
            <th className="px-4 py-2.5 font-normal">Сотрудник</th>
            <th className="hidden px-2 py-2.5 font-normal sm:table-cell">Начало</th>
            <th className="hidden px-2 py-2.5 font-normal sm:table-cell">Конец</th>
            <th className="px-4 py-2.5 text-right font-normal">Активное время</th>
          </tr>
        </thead>
        <tbody>
          {TIMESHEET.map((r) => (
            <tr key={r[0]} className="border-b border-border last:border-b-0">
              <td className="px-4 py-2.5 font-medium">{r[0]}</td>
              <td className="hidden px-2 py-2.5 tabular-nums sm:table-cell">{r[1]}</td>
              <td className="hidden px-2 py-2.5 tabular-nums sm:table-cell">{r[2]}</td>
              <td className="px-4 py-2.5 text-right tabular-nums">{r[3]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex flex-wrap items-center gap-2 border-t border-border bg-window-2 px-4 py-3">
        <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-primary px-3.5 font-medium text-primary-foreground">
          <FileSpreadsheet className="size-4" /> XLSX
        </span>
        <span className="inline-flex h-8 items-center rounded-full bg-secondary px-3.5 font-medium">Для 1С:ЗУП</span>
      </div>
    </AppWindow>
  )
}

export function SearchWindow() {
  return (
    <AppWindow title="Поиск по тексту на снимках" address="yasnost.corp.local/search">
      <div className="p-4">
        <div className="flex h-9 items-center gap-2 rounded-full border border-ring bg-background px-3.5">
          <Search className="size-4 text-muted-foreground" />
          Бюджет 2027
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <div className="relative">
            <Snapshot compact />
            <span className="pointer-events-none absolute top-[5%] left-[4%] h-[9%] w-[36%] rounded-sm ring-2 ring-brand" />
          </div>
          <ul className="flex flex-col gap-2">
            {[["09:14", "Бюджет 2027.xlsx — Excel", "WKS-1042"], ["08:58", "Бюджет 2027.xlsx — Excel", "WKS-1042"], ["11:03", "Входящие — Outlook", "WKS-0977"]].map((r, i) => (
              <li key={i} className={cn("rounded-[8px] border px-3 py-2", i === 0 ? "border-ring bg-[var(--primary-soft)]" : "border-border")}>
                <span className="block truncate font-medium">{r[1]}</span>
                <span className="block text-[12px] text-muted-foreground tabular-nums">{r[2]}, {r[0]}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-3 flex items-start gap-2.5 rounded-[8px] bg-muted px-3 py-2.5">
          <Usb className="mt-0.5 size-4 shrink-0 text-brand" />
          <span className="min-w-0">
            <span className="block font-medium">Правило «USB в нерабочее время»</span>
            <span className="block text-muted-foreground">WKS-1042, 19:12, сотруднику показано предупреждение</span>
          </span>
        </div>
      </div>
    </AppWindow>
  )
}

export function AgentWindow() {
  return (
    <AppWindow title="Что обо мне собирается">
      <div className="grid gap-4 p-4 sm:grid-cols-2">
        <div>
          <p className="flex items-center gap-1.5 font-medium"><Eye className="size-4 text-brand" /> Собирается</p>
          <ul className="mt-2 flex flex-col gap-1.5 text-muted-foreground">
            <li>Снимки экрана раз в 5 минут и при смене окна</li>
            <li>Активное окно и простой дольше 10 минут</li>
            <li>Запущенные процессы</li>
            <li>Подключения USB</li>
          </ul>
          <p className="mt-4 flex items-center gap-1.5 font-medium"><EyeOff className="size-4 text-muted-foreground" /> Не собирается</p>
          <p className="mt-2 text-muted-foreground">Нажатия клавиш, буфер обмена, переписка, камера и микрофон</p>
        </div>
        <div className="min-w-0">
          <p className="font-medium">Последние снимки</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Snapshot tiny />
            <Snapshot tiny className="saturate-50" />
          </div>
          <div className="mt-3 flex items-start gap-2 rounded-[8px] bg-[var(--primary-soft)] px-3 py-2">
            <Bell className="mt-0.5 size-4 shrink-0 text-[var(--primary-ink)]" />
            <span>Руководитель открыл снимок 09:14. Причина: проверка табеля.</span>
          </div>
          <span className="mt-3 inline-flex h-8 items-center gap-1.5 rounded-full bg-secondary px-3.5 font-medium">
            <Download className="size-4" /> Запросить выгрузку моих данных
          </span>
        </div>
      </div>
    </AppWindow>
  )
}

const AUDIT = [
  ["10:02", "Руководитель отдела продаж", "Открыл снимок WKS-1042, 09:14", "Проверка табеля", true],
  ["10:07", "Руководитель отдела закупок", "Запросил снимок WKS-0977", "Чужое подразделение — отказ", false],
  ["10:15", "Специалист ИБ", "Поиск по тексту «Бюджет 2027»", "Инцидент от 25.11", true],
  ["10:40", "Аудитор", "Выгрузил журнал за ноябрь", "Плановая проверка", true],
] as const

export function AuditWindow() {
  return (
    <AppWindow title="Журнал аудита" address="yasnost.corp.local/audit">
      <ul className="divide-y divide-border">
        {AUDIT.map((r) => (
          <li key={r[0]} className="grid grid-cols-[44px_1fr] gap-x-3 px-4 py-3">
            <span className="text-muted-foreground tabular-nums">{r[0]}</span>
            <span className="min-w-0">
              <span className="block font-medium">{r[1]}</span>
              <span className="block">{r[2]}</span>
              <span className={cn("block text-[12px]", r[4] ? "text-muted-foreground" : "text-destructive")}>{r[3]}</span>
            </span>
          </li>
        ))}
      </ul>
    </AppWindow>
  )
}

const ACK = [
  ["Ковалёва Ирина", "Отдел продаж", true, "12 ноября"],
  ["Лапин Денис", "Отдел продаж", true, "12 ноября"],
  ["Мухина Ольга", "Бухгалтерия", false, ""],
  ["Сафин Руслан", "Закупки", true, "14 ноября"],
] as const

export function HrWindow() {
  return (
    <AppWindow title="Ознакомление с положением" address="yasnost.corp.local/consent">
      <ul className="divide-y divide-border">
        {ACK.map((r) => (
          <li key={r[0]} className="flex items-center gap-3 px-4 py-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-[12px] font-medium">{r[0][0]}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">{r[0]}</span>
              <span className="block truncate text-[12px] text-muted-foreground">{r[1]}</span>
            </span>
            {r[2] ? (
              <span className="text-right text-[12px] text-muted-foreground">Подписано<br />{r[3]}</span>
            ) : (
              <span className="inline-flex h-8 items-center rounded-full bg-primary px-3.5 font-medium text-primary-foreground">Отметить</span>
            )}
          </li>
        ))}
      </ul>
      <p className="border-t border-border bg-window-2 px-4 py-3 text-muted-foreground">Пока отметки нет, данные Мухиной О. не собираются.</p>
    </AppWindow>
  )
}

const PURPOSES = [
  ["Учёт времени и приложений", "Приказ № 41 от 03.11.2026", "снимки до 90 дней"],
  ["Инвентаризация", "Приказ № 41 от 03.11.2026", "без снимков, без привязки к людям"],
  ["Расследование инцидентов", "Приказ № 44 от 10.11.2026", "снимки до 90 дней, продление удержанием"],
] as const

export function OwnerWindow() {
  return (
    <AppWindow title="Реестр целей" address="yasnost.corp.local/purposes">
      <ul className="divide-y divide-border">
        {PURPOSES.map((r) => (
          <li key={r[0]} className="px-4 py-3">
            <span className="block font-medium">{r[0]}</span>
            <span className="block text-[12px] text-muted-foreground">{r[1]}</span>
            <span className="mt-1 inline-flex h-6 items-center rounded-full bg-muted px-2.5 text-[12px]">{r[2]}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-2 border-t border-border bg-window-2 px-4 py-3">
        <span className="inline-flex h-8 items-center rounded-full bg-primary px-3.5 font-medium text-primary-foreground">Опубликовать политику</span>
        <span className="text-[12px] text-muted-foreground">нужен комментарий к изменению</span>
      </div>
    </AppWindow>
  )
}
