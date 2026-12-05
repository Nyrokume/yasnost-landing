import { useEffect, useRef, useState, type ReactNode } from "react"
import { ArrowRight, ArrowUpRight, Ban, Monitor, LayoutDashboard, UserRound, ShieldCheck, Server } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Mark } from "./Logo"
import { Screen } from "./Screen"
import type { ScreenId } from "@/lib/screens"
import { ValueDiagram } from "./ValueDiagram"
import { copy, getVariant, track } from "@/lib/ab"
import { DEMO, asset, doc } from "@/lib/links"
import { cn } from "@/lib/utils"

function DocLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={cn("group inline-flex items-center gap-1.5 text-[16px] font-medium text-[var(--primary-ink)]", className)}>
      <span className="link-grow">{children}</span>
      <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
    </a>
  )
}

/** Заголовок блока: вопрос посетителя → ответ; лид продолжает мысль и ведёт к содержимому. */
function Head({ title, lead, className }: { title: ReactNode; lead?: ReactNode; className?: string }) {
  return (
    <div className={cn("reveal mb-10 max-w-[860px] md:mb-14", className)}>
      <h2 className="h-sec text-balance">{title}</h2>
      {lead && <p className="mt-5 max-w-[64ch] text-[18px] leading-relaxed text-muted-foreground">{lead}</p>}
    </div>
  )
}

/* 1. Что это и для кого */
const FACTS = [
  ["Для кого", "Руководители подразделений, специалисты ИБ и HR в компаниях, где сотрудники работают за Windows."],
  ["Где работает", "Сервер стоит в вашей сети: на Windows ставится одним установщиком, на Linux — пакетом .deb или архивом. Агент ставится на Windows (MSI или установщик с окном) и на Linux (.deb, .rpm). Облачной версии нет."],
  ["С чем связан", "Отделы и руководителей можно подтянуть из Active Directory, события и журнал аудита отправляются в SIEM, табель выгружается в Excel."],
]

export function Hero() {
  const c = copy[getVariant()]
  return (
    <section id="top" className="border-b border-border pt-16 pb-16 md:pt-24 md:pb-24">
      <div className="wrap relative">
        <Mark className="pointer-events-none absolute top-0 right-0 hidden size-[300px] xl:block 2xl:size-[340px]" />
        <div className="max-w-[40rem] xl:min-h-[300px] 2xl:min-h-[340px]">
          <h1 className="text-balance text-[clamp(34px,4.2vw,56px)] leading-[1.06] font-medium tracking-[-0.035em]" data-ab-slot="h1">{c.h1}</h1>
          <div className="mt-8 flex flex-wrap items-center justify-start gap-x-6 gap-y-3">
            <Button asChild size="lg" className="h-12 px-6 text-[16px]">
              <a href={DEMO} onClick={() => track("cta", { where: "hero", offer: c.offer })}>
                {c.cta}
                <ArrowRight data-icon="inline-end" />
              </a>
            </Button>
            <a href="#deploy" onClick={() => track("cta", { where: "hero-deploy", offer: c.offer })} className="group inline-flex items-center gap-1.5 text-[16px] font-medium">
              <span className="link-grow">Как внедрить</span>
              <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>
        <dl className="mt-14 grid gap-6 border-t border-border pt-8 sm:grid-cols-3 md:mt-20">
          {FACTS.map(([t, d]) => (
            <div key={t}>
              <dt className="text-[15px] font-medium">{t}</dt>
              <dd className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* 2. Зачем запись дня: проблема → что вы получаете → чем подтверждено */
const PROBLEMS = [
  { t: "Руководитель видит день сотрудника без расспросов",
    p: "На удалёнке «готовил отчёт» не с чем сверить: задача стоит, подтвердить работу нечем.",
    g: "Лента дня по каждому сотруднику: активное время, простой, паузы, программы.",
    a: "Минута считается активной, если в ней был ввод. Простой начинается после 5 минут без ввода, порог меняется от 1 до 60. Сотрудник открывает ту же ленту в «Моих данных»." },
  { t: "ИБ разбирает инцидент по записи, а не по переписке",
    p: "Документ с бюджетом оказался снаружи. Когда его открывали и была ли флешка, в переписке не найти.",
    g: "Подключения USB, запуски программ и снимки экрана по времени.",
    a: "Снимок выдаётся только после записи в журнал аудита с причиной. Журнал связан цепочкой хешей, его копия уходит в SIEM." },
  { t: "Часы для табеля берутся из записи",
    p: "Часы собирают по памяти и спорят о них на совещании.",
    g: "Начало, конец и активное время по дням за любой период. Файл в Excel.",
    a: "Часы считаются из ввода, а не со слов. Выгрузка просит причину, её видит сотрудник, а запись остаётся в журнале." },
]

export function Problem() {
  return (
    <section id="problem" className="py-20 md:py-28">
      <div className="wrap">
        <Head title="Спорные вопросы о рабочем дне закрывает запись, а не память" lead="Руководитель, специалист ИБ и расчёт часов опираются на один и тот же день сотрудника. Его видит и сам сотрудник." />
        <ul className="grid border-t border-border md:grid-cols-3">
          {PROBLEMS.map((c, i) => (
            <li key={c.t} className={cn("reveal flex flex-col border-b border-border py-7 md:border-b-0 md:py-8", i > 0 && "md:border-l md:pl-8", i < 2 && "md:pr-8")}>
              <h3 className="text-[22px] leading-tight font-medium tracking-[-0.02em] text-balance">{c.t}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">{c.p}</p>
              <p className="mt-4 text-[16px] leading-relaxed font-medium">{c.g}</p>
              <p className="mt-5 border-t border-border pt-4 text-[16px] leading-relaxed text-muted-foreground">{c.a}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* 3. Что делает «Ясность» */
const CAPS = [
  { icon: Monitor, t: "Собирает данные на рабочем ПК", d: "Агент делает снимки экрана с интервалом из настроек отдела, считает время в программах и простои, записывает запуски программ и подключения USB. Окна мессенджеров из списка размываются на ПК до сохранения снимка." },
  { icon: LayoutDashboard, t: "Раскладывает компьютеры по отделам", d: "Каждому отделу можно задать свои настройки учёта: интервал снимков, срок хранения, перерывы. Руководитель видит ленту дня и табель только своих подчинённых, специалист ИБ работает с правилами и оповещениями." },
  { icon: UserRound, t: "Показывает сотруднику, что о нём собрано", d: "Значок в трее открывает окно «Что обо мне собирается»: перечень данных и сегодняшние снимки в том виде, в каком они ушли на сервер. Выгрузку своих данных сотрудник может запросить у владельца системы." },
]

export function Solution() {
  return (
    <section id="solution" className="border-t border-border py-20 md:py-28">
      <div className="wrap">
        <Head title="Что делает «Ясность»" lead="Агент работает на ПК сотрудника, сервер стоит в вашей сети, данные смотрят в веб-консоли." />
        <ol className="grid gap-4 md:grid-cols-3">
          {CAPS.map((c) => (
            <li key={c.t} className="reveal press rounded-[16px] border border-[var(--soft-line)] bg-[var(--primary-soft)] p-7">
              <span className="tile"><c.icon className="size-[22px]" strokeWidth={1.8} aria-hidden="true" /></span>
              <h3 className="mt-6 text-[22px] leading-tight font-medium tracking-[-0.02em]">{c.t}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">{c.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* 3а. Первый день: что вы получаете, у каждой функции названа выгода */
const SIMPLE: { t: string; d: string; note: string }[] = [
  { t: "Картина дня собирается сама", d: "Подключили компьютер, и агент снимает экран по таймеру: по умолчанию раз в 10 минут, для отдела от 1 до 120.", note: "Из того же потока считаются активное время, простой и время «не по работе». Отдельно настраивать ничего не нужно." },
  { t: "Весь парк на одном экране", d: "«Экраны» показывают плитки компьютеров с последним снимком. Клик открывает снимок крупно.", note: "Снимок выдаётся после записи в журнал аудита, и вы называете причину. Веб-камеру система не использует." },
  { t: "Проверка сейчас, без ожидания таймера", d: "В живом просмотре кадры идут каждые 2, 5, 10 или 30 секунд. Закрыли просмотр, и через полминуты агент вернулся к таймеру.", note: "Сотрудник видит «Ваш экран сейчас смотрят» с первого кадра. Отключить это нельзя." },
  { t: "Разбор задним числом без уборки диска", d: "«Архив» показывает снимки компьютера по дням с ползунком времени. Они хранятся до 90 дней, но не больше 3 ГБ на компьютер: новые вытесняют самые старые.", note: "Чистить вручную не нужно. Срок и лимит меняются в настройках." },
]

export function Simple() {
  return (
    <section id="simple" className="border-t border-border py-20 md:py-28">
      <div className="wrap">
        <Head title="Что вы получаете в первый день"
          lead="Подключили отдел, и в меню «Наблюдение» сразу четыре раздела. Остальное свёрнуто в «Расширенное» и до первого вопроса не мешает." />
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
          <ol className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
            {SIMPLE.map((s) => (
              <li key={s.t} className="reveal flex flex-col border-t border-border pt-5">
                <h3 className="text-[22px] leading-tight font-medium tracking-[-0.02em] text-balance">{s.t}</h3>
                <p className="mt-3 text-[16px] leading-relaxed">{s.d}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{s.note}</p>
              </li>
            ))}
          </ol>
          <div className="reveal flex flex-col gap-6">
            <figure className="rounded-[16px] border border-border bg-card p-6" aria-label="Пример уведомления сотруднику">
              <figcaption className="text-[14px] font-medium text-muted-foreground">Что увидит сотрудник, когда вы откроете его экран</figcaption>
              <div className="mt-4 rounded-[12px] border border-[var(--soft-line)] bg-[var(--primary-soft)] p-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Monitor className="size-[18px]" aria-hidden="true" /></span>
                  <div>
                    <p className="text-[16px] font-medium">Ваш экран сейчас смотрят</p>
                    <p className="text-[14px] text-muted-foreground">Записано в журнале. Подробности — в «Мои данные».</p>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">Просмотр без уведомления невозможен: оно строится из журнала просмотров. Нет записи, нет и просмотра.</p>
            </figure>
            <figure className="rounded-[16px] border border-border bg-card p-6" aria-label="Схема кольцевого архива">
              <figcaption className="text-[14px] font-medium text-muted-foreground">Кольцевой архив: лимит места на компьютер</figcaption>
              <div className="mt-4 flex h-10 items-stretch gap-1" aria-hidden="true">
                {Array.from({ length: 16 }).map((_, k) => (
                  <span key={k} className="flex-1 rounded-[3px] bg-primary" style={{ opacity: k < 3 ? 0.18 : 0.35 + (k / 16) * 0.65 }} />
                ))}
              </div>
              <div className="mt-2 flex justify-between text-[13px] text-muted-foreground"><span>старые уходят первыми</span><span>новые</span></div>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">Пример: занято 2,4 из 3 ГБ. Когда место кончится, самые старые кадры уступят его новым.</p>
            </figure>
          </div>
        </div>
        <DocLink href={doc("install-client.html")} className="reveal mt-10">Как подключить первый отдел</DocLink>
      </div>
    </section>
  )
}

/* 4. Панель такой, какая она сейчас: снимки реальной консоли на тестовом сервере */
const PANEL: [ScreenId, string, string][] = [
  ["panel-departments", "Отделы", "Дерево отделов, руководитель, компьютеры и коды подключения в одном окне."],
  ["panel-design", "Четыре стиля", "Стандарт, Плотный, Мягкий и Пульт. Стиль выбирает каждый пользователь для себя."],
  ["panel-install", "Установка", "Пакеты для компьютеров и проверка сервера: база, диск, часовой пояс, сертификат."],
  ["panel-login", "Вход", "Логин и пароль, при включённой двухфакторной проверке ещё код из приложения."],
]

export function Product() {
  return (
    <section id="product" className="py-20 md:py-28">
      <div className="wrap">
        <Head title="Панель управления" lead="Снимки сделаны на тестовом сервере. Сотрудники и отделы на них вымышлены." />
        <div className="stage reveal grid gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:p-12">
          <div>
            <p className="max-w-[16ch] text-[clamp(30px,3.2vw,44px)] leading-[1.08] font-medium tracking-[-0.03em]">Свои настройки для каждого отдела.</p>
            <p className="mt-4 max-w-[44ch] text-[16px] leading-relaxed text-muted-foreground">Черновик, версии и кнопка «Применить». Компьютеры отдела получают новую версию сами, прежнюю можно вернуть.</p>
            <Button asChild size="lg" className="mt-8 h-12 px-6 text-[16px]">
              <a href={DEMO} onClick={() => track("cta", { where: "product-demo" })}>
                Подробнее о панели
                <ArrowRight data-icon="inline-end" />
              </a>
            </Button>
          </div>
          <Screen id="panel-policies"><span /></Screen>
        </div>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {PANEL.map(([id, t, d]) => (
            <li key={id} className="reveal">
              <Screen id={id}><span /></Screen>
              <p className="mt-3 text-[17px] font-medium">{t}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* 5. Данные и то, что из них считается: у каждой цифры есть исходная запись */
const METRICS = [
  ["Сколько реально работали", "Активное время: минуты, в которых был ввод. Нажатия клавиш не записываются, только факт «ввод был». Простой, паузы и перерывы показаны отдельно."],
  ["Когда начался и закончился день", "Границы дня: первый и последний ввод. Из них собирается табель. Вне рабочего времени из настроек агент ничего не собирает."],
  ["На что уходит время", "Программы: каждое окно относится к рабочему, нейтральному или непрофильному времени, для браузера смотрят домен. Правила меняет специалист ИБ, цифры пересчитываются."],
  ["Что было на экране", "Снимки: раз в 10 минут по умолчанию, для отдела от 1 до 120. Хранятся 90 дней, пока срок не изменён. Окна из списка, по умолчанию Telegram, размываются на компьютере до отправки."],
  ["Откуда мог уйти файл", "Устройства: подключения и отключения USB, запуски программ. Система ничего не блокирует, она записывает, чтобы разбор шёл по фактам."],
  ["Отчёт там, где его ждут", "Выгрузка: табель в Excel с указанием причины. События и копия журнала аудита уходят в SIEM, отделы и руководители подтягиваются из Active Directory."],
]

export function Data() {
  return (
    <section id="data" className="border-t border-border bg-card py-20 md:py-28">
      <div className="wrap">
        <Head title="Цифры, у которых есть исходная запись" lead="Время показано как есть: рабочее, нейтральное, непрофильное и простой. Единого балла по людям нет, а у каждой цифры есть события, из которых её посчитали." />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {METRICS.map(([t, d]) => (
            <li key={t} className="reveal rounded-[16px] border border-border bg-background p-6">
              <h3 className="text-[20px] leading-tight font-medium tracking-[-0.02em] text-balance">{t}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">{d}</p>
            </li>
          ))}
        </ul>
        <DocLink href={doc("data-flow.html")} className="reveal mt-8">Что входит в запись дня</DocLink>
      </div>
    </section>
  )
}

/* 6. Безопасно и честно */
const NEVER = [
  "нажатия клавиш и вводимый текст, включая пароли",
  "буфер обмена",
  "звук с микрофона и видео с камеры",
  "переписку через перехват",
  "файлы с диска и геолокацию",
]

function useTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      el.style.setProperty("--ry", `${(x * 5).toFixed(2)}deg`)
      el.style.setProperty("--rx", `${(-y * 5).toFixed(2)}deg`)
    }
    const leave = () => { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg") }
    el.addEventListener("pointermove", move)
    el.addEventListener("pointerleave", leave)
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave) }
  }, [])
  return ref
}

function SafeCard({ icon: Icon, title, children }: { icon: typeof Server; title: string; children: ReactNode }) {
  const ref = useTilt<HTMLDivElement>()
  return (
    <div className="reveal">
      <div ref={ref} className="tilt-card h-full rounded-[16px] border border-border bg-card p-7">
        <span className="tile"><Icon className="size-[22px]" strokeWidth={1.8} aria-hidden="true" /></span>
        <h3 className="mt-5 text-[22px] font-medium tracking-[-0.02em]">{title}</h3>
        {children}
      </div>
    </div>
  )
}

export function Safety() {
  return (
    <section id="open" className="border-t border-border py-20 md:py-28">
      <div className="wrap">
        <Head title="Почему это безопасно для компании и честно по отношению к сотрудникам"
          lead="Эти ограничения заложены в код и устройство системы. Политика их не отключает." />
        <div className="grid gap-4 md:grid-cols-2">
          <SafeCard icon={UserRound} title="Сотрудник знает о мониторинге">
            <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">
              Пока HR не отметил ознакомление с положением о мониторинге, агент собирает только технические данные ПК. Значок в трее виден всегда, политикой его не скрыть. Скрытого режима нет, и антивирус агент не обходит.
            </p>
          </SafeCard>
          <SafeCard icon={Server} title="Данные остаются в вашей сети">
            <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">
              Сервер, база и снимки стоят в контуре компании, облачной версии нет. Наружу система обращается только к вашим Active Directory и SIEM. Соединение открывает агент: сервер сам к компьютеру не подключается.
            </p>
          </SafeCard>
          <SafeCard icon={Ban} title="Чего агент не собирает">
            <ul className="mt-3 flex flex-col gap-2 text-[16px]">
              {NEVER.map((n) => (
                <li key={n} className="flex items-start gap-2.5"><Ban className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />{n}</li>
              ))}
            </ul>
            <p className="mt-3 text-[15px] text-muted-foreground">Этого нет в коде агента, политикой не включить.</p>
          </SafeCard>
          <SafeCard icon={ShieldCheck} title="Каждый просмотр записан">
            <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">
              Журнал аудита пишется только на добавление, каждая запись хранит хэш предыдущей. Копия уходит в SIEM, где у администраторов «Ясности» нет прав на запись.
            </p>
          </SafeCard>
        </div>
        <p className="reveal mt-8 max-w-[72ch] text-[16px] leading-relaxed">
          Администратор может удалённо перезагрузить, выключить или перевести в сон компьютер, заблокировать экран и открыть проводник. Запускать другие программы и произвольные команды нельзя.
        </p>
        <div className="reveal mt-4 rounded-[16px] border border-border p-5 sm:p-8">
          <ValueDiagram />
        </div>
        <p className="reveal mt-8 max-w-[90ch] text-[16px] leading-relaxed text-muted-foreground">
          Для законного мониторинга нужны положение о мониторинге, ознакомление под подпись, цели и сроки хранения. В «Ясности» для этого есть реестр целей, удаление данных по сроку и выгрузка данных сотрудника по ст.&nbsp;14 152-ФЗ. Это не юридическая консультация: порядок внедрения согласуйте со своим юристом.
        </p>
      </div>
    </section>
  )
}

/* 7. Как внедрить */
const STEPS = [
  { v: "Поставьте сервер", d: "На Windows это один файл yasnost-server-setup.exe. На Linux — пакет .deb или архив с install.sh. База PostgreSQL встроена, можно указать свою. Установщик показывает лицензионное соглашение.",
    ui: <code className="block rounded-[10px] border border-border bg-muted px-4 py-3 text-[13px]">sudo ./install.sh --accept-license</code> },
  { v: "Заведите отделы", d: "Войдите в панель владельцем, создайте отделы и выберите настройки учёта. Отделы и руководителей можно подтянуть из Active Directory.",
    ui: <div className="rounded-[10px] border border-border bg-muted p-3 text-[13px]"><div>Бухгалтерия</div><div>Отдел продаж</div><div className="pl-4 text-muted-foreground">Розница</div></div> },
  { v: "Выпустите код подключения", d: "В отделе нажмите «Создать код». Панель покажет команду для установки на компьютер. У кода есть срок и лимит компьютеров, отозвать его можно в любой момент.",
    ui: <div className="rounded-[10px] border border-border bg-muted p-3 text-[13px]">Код создан<span className="block text-muted-foreground">Бухгалтерия, 1 компьютер</span></div> },
  { v: "Поставьте клиент", d: "Установщик клиента открывает окно, куда вставляют код. Для массовой раскатки есть MSI с ключом /quiet, на Linux — .deb и .rpm. Пакеты выдаёт раздел «Установка» вашей панели.",
    ui: <div className="rounded-[10px] border border-border bg-muted p-3 text-[13px]">Установка программ<span className="block text-muted-foreground">Пакет для Windows, x64</span></div> },
]

function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const reduced = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches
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
    const on = () => { if (!raf) raf = requestAnimationFrame(calc) }
    on()
    addEventListener("scroll", on, { passive: true })
    addEventListener("resize", on)
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf) }
  }, [reduced])
  return [ref, p] as const
}

export function Rollout() {
  const [ref, p] = useScrollProgress<HTMLOListElement>()
  return (
    <section id="deploy" className="border-t border-border bg-card py-20 md:py-28">
      <div className="wrap">
        <Head title="Как внедрить" lead="Сервер ставится один раз, компьютеры подключаются кодом отдела. Подходить к каждому компьютеру с флешкой не нужно." />
        <ol ref={ref} className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, k) => {
            const f = Math.max(0, Math.min(1, p * STEPS.length - k))
            return (
            <li key={s.v} className="reveal relative flex flex-col overflow-hidden rounded-[16px] border border-border bg-background p-6">
              <span className="absolute inset-x-0 top-0 h-[3px] bg-[var(--soft-line)]" aria-hidden="true">
                <span className="block h-full origin-left bg-primary" style={{ transform: `scaleX(${f})` }} />
              </span>
              <span className={cn("inline-flex size-8 items-center justify-center rounded-full text-[15px] font-semibold tabular-nums transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(.34,1.56,.64,1)]",
                f >= 0.98 ? "scale-105 bg-primary text-primary-foreground" : "bg-[var(--primary-soft)] text-[var(--primary-ink)]")}>{k + 1}</span>
              <h3 className="mt-4 text-[21px] leading-tight font-medium tracking-[-0.02em]">{s.v}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">{s.d}</p>
              {s.ui && <div className="mt-auto pt-6" aria-hidden="true">{s.ui}</div>}
            </li>
            )
          })}
        </ol>
        <div className="reveal mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
          <p className="max-w-[80ch] text-[15px] leading-relaxed text-muted-foreground">
            Требования к серверу и сети описаны в документации.
            {" "}Установщики сервера и клиента показывают{" "}
            <a href={asset("license.html")} className="text-foreground underline underline-offset-4 hover:text-[var(--primary-ink)]">лицензионное соглашение</a>
            {" "}и ставят программу только после отметки «Принимаю».
          </p>
          <DocLink href={doc("install.html")}>Установка по шагам</DocLink>
        </div>
      </div>
    </section>
  )
}
