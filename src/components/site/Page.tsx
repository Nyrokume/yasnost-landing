import { useEffect, useRef, useState, type ReactNode } from "react"
import {
  ArrowRight,
  ArrowUpRight,
  Ban,
  Check,
  LayoutDashboard,
  Monitor,
  ShieldCheck,
  UserRound,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Screen } from "./Screen"
import type { ScreenId } from "@/lib/screens"
import { ValueDiagram } from "./ValueDiagram"
import { copy, getVariant, track } from "@/lib/ab"
import { asset, doc } from "@/lib/links"
import { cn } from "@/lib/utils"

function DocLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={cn("group inline-flex items-center gap-1.5 text-[16px] font-medium text-[var(--primary-ink)]", className)}>
      <span className="link-grow">{children}</span>
      <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
    </a>
  )
}

/* ─── 1. Hero: один блок с призывом ─── */

export function Hero() {
  const c = copy[getVariant()]
  return (
    <section id="top" className="border-b border-border pt-16 pb-16 md:pt-24 md:pb-28">
      <div className="wrap">
        <div className="reveal max-w-[40rem]">
          <h1 className="display mt-5 text-balance" data-ab-slot="h1">
            {c.h1}
          </h1>
          <p className="mt-6 max-w-[36ch] text-[18px] leading-relaxed text-muted-foreground md:text-[19px]">
            Сервер в вашей сети. Агент на рабочих компьютерах. День собирается сам: для табеля, руководителя и разбора инцидента.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button asChild size="lg" className="h-12 px-7 text-[16px]">
              <a href="#product" onClick={() => track("cta", { where: "hero", offer: c.offer })}>
                {c.cta}
                <ArrowRight data-icon="inline-end" />
              </a>
            </Button>
            <a
              href="#deploy"
              onClick={() => track("cta", { where: "hero-deploy", offer: c.offer })}
              className="group inline-flex items-center gap-1.5 text-[16px] font-medium"
            >
              <span className="link-grow">Как внедрить</span>
              <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── 2. ЦА: компактная полоса ─── */

const ROLES = ["Руководитель", "ИБ", "HR"]
const FACTS = [
  ["Контур", "Сервер только в вашей сети, облака нет"],
  ["Платформы", "Сервер и агент для Windows и Linux"],
  ["Связки", "Active Directory, SIEM, Excel"],
]

export function Audience() {
  return (
    <section id="audience" className="border-b border-border bg-card">
      <div className="wrap flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between md:gap-12 md:py-12">
        <div className="reveal shrink-0">
          <p className="text-[14px] font-medium text-muted-foreground">Для кого</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {ROLES.map((r) => (
              <li
                key={r}
                className="rounded-md bg-[var(--primary-soft)] px-3.5 py-1.5 text-[15px] font-medium text-[var(--primary-ink)]"
              >
                {r}
              </li>
            ))}
          </ul>
          <p className="mt-3 max-w-[36ch] text-[15px] leading-relaxed text-muted-foreground">
            Компании, где сотрудники работают за Windows. Агент для Linux тоже есть.
          </p>
        </div>
        <dl className="reveal grid flex-1 gap-6 sm:grid-cols-3 sm:gap-8">
          {FACTS.map(([t, d]) => (
            <div key={t} className="border-l border-border pl-4">
              <dt className="text-[14px] font-medium text-muted-foreground">{t}</dt>
              <dd className="mt-1.5 text-[16px] leading-snug font-medium">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ─── 3. Преимущества: bento ─── */

export function Advantages() {
  return (
    <section id="simple" className="py-20 md:py-28">
      <div className="wrap">
        <div className="reveal mb-10 max-w-[40rem] md:mb-14">
          <h2 className="h-sec mt-3 text-balance">Одна запись — для руководителя, ИБ и табеля</h2>
          <p className="mt-5 text-[18px] leading-relaxed text-muted-foreground">
            Сотрудник видит её тоже, в «Мои данные». День собирается на компьютере и лежит на вашем сервере.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-12 sm:grid-rows-2">
          <article className="reveal stage flex flex-col justify-between p-7 sm:col-span-7 sm:row-span-2 sm:p-8">
            <div>
              <p className="text-[14px] font-medium text-[var(--primary-ink)]">Руководитель</p>
              <h3 className="mt-3 max-w-[18ch] text-[clamp(26px,2.8vw,36px)] leading-[1.1] font-medium tracking-[-0.03em]">
                День без расспросов
              </h3>
              <p className="mt-4 max-w-[42ch] text-[16px] leading-relaxed text-muted-foreground">
                Лента дня: активное время, программы и паузы. Ту же запись открывает сотрудник.
              </p>
            </div>
            <div className="mt-8 overflow-hidden rounded-[12px] border border-border bg-window shadow-[var(--shadow-window)]">
              <Screen id="manager-feed" className="!max-w-none">
                <span />
              </Screen>
            </div>
          </article>

          <article className="reveal rounded-[16px] border border-border bg-card p-7 sm:col-span-5">
            <p className="text-[14px] font-medium text-[var(--primary-ink)]">ИБ</p>
            <h3 className="mt-2 text-[22px] leading-tight font-medium tracking-[-0.02em]">Инцидент по фактам</h3>
            <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">
              Специалист ИБ видит все отделы: USB, запуски программ и снимки со временем. Кто смотрел данные — в журнале аудита.
            </p>
          </article>

          <article className="reveal rounded-[16px] border border-border bg-card p-7 sm:col-span-5">
            <p className="text-[14px] font-medium text-[var(--primary-ink)]">Табель</p>
            <h3 className="mt-2 text-[22px] leading-tight font-medium tracking-[-0.02em]">Часы без споров</h3>
            <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">
              Начало, конец и активное время по дням. Выгрузка в Excel, причину сотрудник потом видит у себя.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

/* ─── 4. Первый день: горизонтальный процесс ─── */

const DAY_ONE = [
  { icon: Monitor, t: "Картина дня сама", d: "Снимки по настройкам отдела, из них день: активность, программы, паузы." },
  { icon: LayoutDashboard, t: "Парк на одном экране", d: "Плитки компьютеров и статус агента. Руководитель видит свой отдел и вложенные." },
  { icon: UserRound, t: "Сотрудник в курсе", d: "Значок в области уведомлений открывает окно «Ясность», а из него страницу «Что обо мне собирается»." },
]

export function DayOne() {
  return (
    <section id="solution" className="border-t border-border bg-[var(--primary-soft)] py-20 md:py-28">
      <div className="wrap">
        <div className="reveal mb-12 max-w-[40rem] md:mb-16">
          <h2 className="h-sec mt-3 text-balance">Подключили отдел — разделы уже работают</h2>
          <p className="mt-5 text-[18px] leading-relaxed text-muted-foreground">
            День, компьютеры, настройки учёта и выгрузки работают сразу, без настройки с нуля.
          </p>
        </div>
        <ol className="reveal relative grid gap-10 sm:grid-cols-3 sm:gap-6">
          <span
            className="pointer-events-none absolute top-7 right-[16%] left-[16%] hidden h-px bg-[var(--soft-line)] sm:block"
            aria-hidden="true"
          />
          {DAY_ONE.map((c, i) => (
            <li key={c.t} className="relative">
              <span className="relative z-[1] inline-flex size-14 items-center justify-center rounded-full border border-[var(--soft-line)] bg-background text-[var(--primary-ink)] shadow-sm">
                <c.icon className="size-6" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <p className="mt-5 text-[13px] font-semibold tabular-nums text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 text-[22px] leading-tight font-medium tracking-[-0.02em]">{c.t}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">{c.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ─── 5. Панель / кастомизация ─── */

const PANEL: [ScreenId, string, string][] = [
  ["panel-departments", "Отделы", "Дерево отделов, руководитель, компьютеры и кнопка «Установщик» в одном окне."],
  ["panel-now", "Сейчас", "Плитки компьютеров с последним снимком. У компьютера без сотрудника кнопка «Привязать»."],
  ["panel-install", "Установка", "Установщик для компьютеров выбранного отдела, политика по умолчанию и пакеты. Проверка сервера — в разделе «Диагностика»."],
  ["panel-login", "Вход", "Логин и пароль, при включённой двухфакторной проверке ещё код из приложения."],
]

export function Product() {
  return (
    <section id="product" className="border-t border-border py-20 md:py-28">
      <div className="wrap">
        <div className="reveal mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[36rem]">
            <h2 className="h-sec mt-3 text-balance">Свои настройки для каждого отдела</h2>
          </div>
          <p className="max-w-[40ch] text-[16px] leading-relaxed text-muted-foreground md:pb-1">
            Черновик, версии и кнопка «Применить». Компьютеры отдела получают новую версию сами, прежнюю можно вернуть. Снимки сделаны на тестовом сервере, люди на них вымышлены.
          </p>
        </div>

        <div className="reveal overflow-hidden rounded-[20px] border border-border bg-card">
          <div className="grid sm:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
            <div className="flex flex-col justify-center border-b border-border p-7 sm:border-r sm:border-b-0 sm:p-8">
              <h3 className="text-[clamp(24px,2.4vw,32px)] leading-tight font-medium tracking-[-0.03em]">
                Настройки учёта для каждого отдела
              </h3>
              <ul className="mt-6 space-y-3 text-[16px] leading-relaxed text-muted-foreground">
                {["Интервал снимков и срок хранения", "Перерывы и уведомления", "Черновик, версии и откат"].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <Check className="mt-1 size-4 shrink-0 text-[var(--primary-ink)]" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[var(--primary-soft)] p-4 sm:p-6">
              <Screen id="panel-policies" className="!max-w-none">
                <span />
              </Screen>
            </div>
          </div>
        </div>

        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PANEL.map(([id, t, d]) => (
            <li key={id} className="reveal group">
              <div className="overflow-hidden rounded-[14px] border border-border bg-card transition-[border-color] duration-200 group-hover:border-[var(--soft-line)]">
                <Screen id={id} className="!max-w-none">
                  <span />
                </Screen>
              </div>
              <p className="mt-3 text-[16px] font-medium">{t}</p>
              <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ─── 6. Метрики: таблица-лист, не карточки ─── */

const METRICS = [
  ["Сколько работали", "Активное время, простой и паузы. Балла продуктивности нет."],
  ["Куда уходит время", "Программы и сайты: рабочее, нейтральное, не по работе и не размечено."],
  ["Границы дня", "Первый и последний ввод → табель: начало, конец, активность."],
  ["Снимки", "Интервал и срок задаются для каждого отдела. Мессенджеры размываются на компьютере, до отправки."],
  ["Устройства", "USB и запуски программ — когда файл мог оказаться снаружи."],
  ["Выгрузка", "Табель в Excel. События и копия аудита — в SIEM."],
]

export function Data() {
  return (
    <section id="data" className="border-t border-border py-20 md:py-28">
      <div className="wrap grid gap-12 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-12">
        <div className="reveal sm:sticky sm:top-28 sm:self-start">
          <h2 className="h-sec mt-3 text-balance">Цифры можно сверить</h2>
          <p className="mt-5 max-w-[36ch] text-[18px] leading-relaxed text-muted-foreground">
            Время показано как есть, единого балла по людям нет. Можно сравнить сотрудника с ним самим в прошлом и отдел с отделом.
          </p>
          <DocLink href={doc("data-flow.html")} className="mt-8">
            Как считается день
          </DocLink>
        </div>
        <dl className="reveal divide-y divide-border border-y border-border">
          {METRICS.map(([t, d]) => (
            <div key={t} className="grid gap-2 py-6 sm:grid-cols-[minmax(0,0.4fr)_minmax(0,0.6fr)] sm:gap-8">
              <dt className="text-[18px] font-medium tracking-[-0.01em]">{t}</dt>
              <dd className="text-[16px] leading-relaxed text-muted-foreground">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ─── 7. Безопасность: агент + контур ─── */

const NEVER = [
  "нажатия клавиш и вводимый текст, включая пароли",
  "буфер обмена",
  "звук с микрофона и видео с камеры",
  "переписку через перехват",
  "файлы с диска и геолокацию",
]

const TRUST = [
  {
    icon: UserRound,
    t: "Сотрудник знает",
    d: "Ознакомление фиксирует HR: кто, какой документ, какая версия, каким способом. Значок в области уведомлений политикой не скрыть. Скрытого режима нет, и антивирус агент не обходит.",
  },
  {
    icon: ShieldCheck,
    t: "Каждый просмотр записан",
    d: "Журнал аудита пишется только на добавление, каждая запись хранит хэш предыдущей. Копия уходит в SIEM, где у администраторов «Ясности» нет прав на запись.",
  },
]

export function Safety() {
  return (
    <section id="open" className="border-t border-border bg-card py-20 md:py-28">
      <div className="wrap">
        <div className="reveal mb-12 max-w-[40rem] md:mb-16">
          <h2 className="h-sec mt-3 text-balance">Данные остаются в вашей сети</h2>
          <p className="mt-5 text-[18px] leading-relaxed text-muted-foreground">
            Часть ограничений заложена в код, и политика их не отключает. Остальное закрывает организация.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="reveal rounded-[20px] border border-border bg-background p-7">
            <div className="flex items-center gap-3">
              <span className="tile">
                <Monitor className="size-[22px]" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="text-[22px] font-medium tracking-[-0.02em]">Что делает агент</h3>
            </div>
            <p className="mt-5 text-[16px] leading-relaxed text-muted-foreground">
              Снимки по интервалу из настроек отдела, учёт времени в окнах, запуски программ и подключения USB. Окна из списка мессенджеров размываются на компьютере до сохранения снимка.
            </p>
            <p className="mt-4 border-t border-border pt-4 text-[16px] leading-relaxed">
              Администратор может удалённо перезагрузить, выключить или перевести в сон компьютер, заблокировать экран и открыть проводник.{" "}
              <span className="text-muted-foreground">Другие программы и произвольные команды — нельзя.</span>
            </p>
          </div>

          <div className="reveal rounded-[20px] border border-border bg-background p-7">
            <div className="flex items-center gap-3">
              <span className="tile">
                <Ban className="size-[22px]" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="text-[22px] font-medium tracking-[-0.02em]">Чего нет в агенте</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {NEVER.map((n) => (
                <li key={n} className="flex items-start gap-3 text-[16px] leading-snug">
                  <Ban className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  {n}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[14px] text-muted-foreground">Этого нет в коде агента, политикой не включить.</p>
          </div>
        </div>

        <div className="reveal mt-4 grid gap-4 sm:grid-cols-2">
          {TRUST.map(({ icon: Icon, t, d }) => (
            <div key={t} className="flex gap-4 rounded-[16px] border border-border bg-background p-6">
              <Icon className="mt-0.5 size-5 shrink-0 text-[var(--primary-ink)]" strokeWidth={1.8} aria-hidden="true" />
              <div>
                <h3 className="text-[18px] font-medium">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{d}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-4 overflow-hidden rounded-[20px] border border-border bg-background p-5 sm:p-8">
          <ValueDiagram />
        </div>

        <aside className="reveal mt-4 rounded-[16px] border border-dashed border-border bg-[var(--primary-soft)]/60 px-7 py-6">
          <h3 className="text-[17px] font-medium">Что остаётся на вашей стороне</h3>
          <ul className="mt-3 grid gap-2 text-[15px] leading-relaxed text-muted-foreground sm:grid-cols-3">
            <li>Консоль по умолчанию открывается по HTTP. HTTPS ставит организация: обратный прокси или VPN.</li>
            <li>Снимки и резервные копии на диске не шифруются. Права на каталог и шифрование диска — за вами.</li>
            <li>Счётчик неудачных входов хранится в памяти сервера и обнуляется при его перезапуске.</li>
          </ul>
          <DocLink href={doc("security.html")} className="mt-4">Как защищена система</DocLink>
        </aside>
        <p className="reveal mt-6 max-w-[90ch] text-[16px] leading-relaxed text-muted-foreground">
          Для законного мониторинга нужны положение о мониторинге, ознакомление под подпись, цели и сроки хранения. Это не юридическая консультация: порядок внедрения согласуйте со своим юристом.
        </p>
      </div>
    </section>
  )
}

/* ─── 8. Внедрение: вертикальный таймлайн ─── */

const STEPS = [
  {
    v: "Поставьте сервер",
    d: "На Windows это один файл установщика сервера. На Linux — пакет .deb или архив с install.sh. База PostgreSQL встроена, можно указать свою.",
    tip: "sudo ./install.sh --accept-license",
  },
  {
    v: "Заведите отделы",
    d: "Войдите в панель владельцем, создайте отделы и выберите настройки учёта. Отделы и руководителей можно подтянуть из Active Directory.",
    tip: "Бухгалтерия · Продажи · …",
  },
  {
    v: "Скачайте установщик отдела",
    d: "В «Установке» выберите отдел и нажмите «Скачать». Файл уже привязан к отделу, отдельный код вводить не нужно.",
    tip: "Скачать · Бухгалтерия",
  },
  {
    v: "Поставьте на компьютеры",
    d: "Установщик клиента открывает окно с соглашением, адрес сервера и отдел уже внутри. Для массовой раскатки есть MSI, на Linux — .deb и .rpm. Windows может предупредить, что издатель неизвестен: установщик пока без цифровой подписи. Нажмите «Подробнее», затем «Выполнить в любом случае».",
    tip: "Компьютер появится в «Компьютерах»",
  },
]

function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
  const [p, setP] = useState(reduced ? 1 : 0)
  useEffect(() => {
    if (reduced) return
    let raf = 0
    const calc = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const v = (innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.25)
      setP(Math.max(0, Math.min(1, v)))
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(calc)
    }
    on()
    addEventListener("scroll", on, { passive: true })
    addEventListener("resize", on)
    return () => {
      removeEventListener("scroll", on)
      removeEventListener("resize", on)
      cancelAnimationFrame(raf)
    }
  }, [reduced])
  return [ref, p] as const
}

export function Rollout() {
  const [ref, p] = useScrollProgress<HTMLOListElement>()
  return (
    <section id="deploy" className="border-t border-border py-20 md:py-28">
      <div className="wrap grid gap-12 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] sm:gap-12">
        <div className="reveal sm:sticky sm:top-28 sm:self-start">
          <h2 className="h-sec mt-3 text-balance">Сервер один раз. Дальше — установщик отдела</h2>
          <p className="mt-5 max-w-[36ch] text-[18px] leading-relaxed text-muted-foreground">
            Сервер ставится один раз, компьютеры подключаются установщиком отдела. Подходить к каждому компьютеру с флешкой не нужно.
          </p>
          <DocLink href={doc("install.html")} className="mt-8">
            Установка по шагам
          </DocLink>
        </div>

        <ol ref={ref} className="relative space-y-0">
          <span
            className="absolute top-4 bottom-4 left-[15px] w-px bg-border md:left-[19px]"
            aria-hidden="true"
          />
          {STEPS.map((s, k) => {
            const f = Math.max(0, Math.min(1, p * STEPS.length - k))
            return (
              <li key={s.v} className="reveal relative grid grid-cols-[32px_1fr] gap-5 py-6 md:grid-cols-[40px_1fr] md:gap-7">
                <span
                  className={cn(
                    "relative z-[1] mt-0.5 inline-flex size-8 items-center justify-center rounded-full text-[13px] font-semibold tabular-nums transition-[background-color,color,box-shadow] duration-300 md:size-10 md:text-[15px]",
                    f >= 0.98
                      ? "bg-primary text-primary-foreground shadow-[0_0_0_4px_var(--primary-soft)]"
                      : "border border-border bg-background text-muted-foreground",
                  )}
                >
                  {k + 1}
                </span>
                <div>
                  <h3 className="text-[21px] leading-tight font-medium tracking-[-0.02em]">{s.v}</h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-muted-foreground">{s.d}</p>
                  <code className="mt-4 inline-block rounded-md border border-border bg-muted px-3 py-2 text-[13px]">{s.tip}</code>
                </div>
              </li>
            )
          })}
        </ol>

        <p className="reveal text-[14px] leading-relaxed text-muted-foreground sm:col-span-2">
          Установщики сервера и клиента показывают{" "}
          <a href={asset("license.html")} className="text-foreground underline underline-offset-4 hover:text-[var(--primary-ink)]">
            лицензионное соглашение
          </a>{" "}
          и ставят программу только после отметки «Принимаю».
        </p>
      </div>
    </section>
  )
}
