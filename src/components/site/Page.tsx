import { useEffect, useRef, useState, type ReactNode } from "react"
import { ArrowRight, ArrowUpRight, Check, ShieldCheck, UserRound } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Screen } from "./Screen"
import type { ScreenId } from "@/lib/screens"
import { ValueDiagram } from "./ValueDiagram"
import { AgentTabs, HeroStage, RoleSwitcher } from "./Interactive"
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

/* ─── 1. Hero: текст слева, оживает макет консоли с точками справа ─── */

export function Hero() {
  const c = copy[getVariant()]
  return (
    <section id="top" className="border-b border-border pt-12 pb-14 md:pt-16 md:pb-20">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
        <div className="reveal max-w-[40rem]">
          <h1 className="display text-balance lg:text-[clamp(40px,4.2vw,60px)]" data-ab-slot="h1">
            {c.h1}
          </h1>
          <p className="mt-6 max-w-[36ch] text-[18px] leading-relaxed text-muted-foreground md:text-[19px]">
            Сервер в вашей сети. Клиент на рабочих компьютерах. День собирается сам: для табеля, руководителя и разбора инцидента.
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
        <div className="reveal min-w-0">
          <HeroStage />
        </div>
      </div>
    </section>
  )
}

/* ─── 2. Факты: контур, платформы, связки ─── */

const FACTS = [
  ["Контур", "Сервер только в вашей сети, облака нет"],
  ["Платформы", "Сервер и клиент для Windows и Linux"],
  ["Связки", "Active Directory, SIEM, Excel"],
]

export function Audience() {
  return (
    <section id="audience" className="border-b border-border bg-card">
      <div className="wrap flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between md:gap-12 md:py-10">
        <p className="reveal shrink-0 text-[15px] leading-relaxed text-muted-foreground md:max-w-[26ch]">
          Компании, где сотрудники работают за Windows. Клиент для Linux тоже есть.
        </p>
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

/* ─── 3. Что делает + первый день: переключатель ролей «кто что видит» ─── */

export function Advantages() {
  return (
    <section id="simple" className="py-20 md:py-28">
      <span id="solution" className="block scroll-mt-20" aria-hidden="true" />
      <div className="wrap">
        <div className="reveal mb-10 grid gap-6 md:mb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-12">
          <div className="max-w-[40rem]">
            <h2 className="h-sec text-balance">Одна запись — для руководителя, ИБ и табеля</h2>
            <p className="mt-5 text-[18px] leading-relaxed text-muted-foreground">
              Сотрудник видит её тоже, в «Мои данные». День собирается на компьютере и лежит на вашем сервере.
            </p>
          </div>
          <div className="max-w-[40rem] lg:justify-self-end">
            <p className="text-[20px] leading-snug font-medium tracking-[-0.02em]">Подключили отдел — разделы уже работают</p>
            <p className="mt-2 text-[16px] leading-relaxed text-muted-foreground">
              День, компьютеры, настройки учёта и выгрузки работают сразу, без настройки с нуля. Картина дня собирается сама: по настройкам отдела делаются снимки, а из событий складываются активность, программы и паузы.
            </p>
          </div>
        </div>

        <div className="reveal">
          <RoleSwitcher />
        </div>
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
              <ul className="space-y-4 text-[18px] leading-relaxed text-[16px] leading-relaxed text-muted-foreground">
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
      <div className="wrap">
        <div className="reveal mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[36rem]">
            <h2 className="h-sec text-balance">Цифры можно сверить</h2>
            <p className="mt-5 max-w-[44ch] text-[18px] leading-relaxed text-muted-foreground">
              Время показано как есть, единого балла по людям нет. Можно сравнить сотрудника с ним самим в прошлом и отдел с отделом.
            </p>
          </div>
          <DocLink href={doc("data-flow.html")} className="md:pb-1">
            Как считается день
          </DocLink>
        </div>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {METRICS.map(([t, d]) => (
            <div key={t} className="reveal rounded-[16px] border border-border bg-card p-6">
              <dt className="text-[19px] font-medium tracking-[-0.01em]">{t}</dt>
              <dd className="mt-2 text-[16px] leading-relaxed text-muted-foreground">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ─── 7. Безопасность: клиент + контур ─── */


const TRUST = [
  {
    icon: UserRound,
    t: "Сотрудник знает",
    d: "Ознакомление фиксирует HR: кто, какой документ, какая версия, каким способом. Значок в области уведомлений политикой не скрыть. Скрытого режима нет, и клиент не обходит антивирус.",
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

        <div className="reveal">
          <AgentTabs />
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
