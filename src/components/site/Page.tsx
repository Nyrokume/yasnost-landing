import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeroStage } from "./Interactive"
import { copy, getVariant, track } from "@/lib/ab"
import { DOCS, page } from "@/lib/links"

/* ─── 1. Hero: заголовок из A/B, макет консоли справа ─── */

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
            Рабочий день виден по фактам — для руководителя, табеля и ИБ. Сотрудник знает, что о нём собирается
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button asChild size="lg" className="h-12 px-7 text-[16px]">
              <a href={page("features.html")} onClick={() => track("cta", { where: "hero", offer: c.offer })}>
                {c.cta}
                <ArrowRight data-icon="inline-end" />
              </a>
            </Button>
            <a
              href={page("install.html")}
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

/* ─── 2. Одна запись: четыре карточки, каждая целиком ведёт на подстраницу ─── */

const CARDS = [
  { t: "День без расспросов", d: "Руководитель видит активное время и паузы своего отдела", to: "features.html", aria: "День без расспросов — Возможности" },
  { t: "Часы без споров", d: "Табель собирается сам, выгрузка в Excel", to: "features.html#data", aria: "Часы без споров — Возможности" },
  { t: "Инцидент по фактам", d: "ИБ видит, что произошло и когда", to: "security.html", aria: "Инцидент по фактам — Безопасность и данные" },
  { t: "Сотрудник в курсе", d: "Он видит, что о нём собирается, и кто смотрел его снимки", to: "features.html", aria: "Сотрудник в курсе — Возможности" },
]

export function Records() {
  return (
    <section id="records" className="py-20 md:py-28">
      <div className="wrap">
        <h2 className="h-sec reveal max-w-[40rem] text-balance">Одна запись — для руководителя, ИБ и табеля</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c) => (
            <li key={c.t} className="reveal">
              <a
                href={page(c.to)}
                aria-label={c.aria}
                className="group flex h-full flex-col rounded-[16px] border border-border bg-card p-6 transition-[border-color] duration-200 hover:border-[var(--soft-line)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary-ink)]"
              >
                <h3 className="text-[21px] leading-tight font-medium tracking-[-0.02em] group-hover:text-[var(--primary-ink)]">{c.t}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">{c.d}</p>
                <ArrowRight className="mt-6 size-5 text-[var(--primary-ink)] transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ─── 3–4. Доверие и внедрение: два коротких блока ─── */

const SHORT = [
  {
    id: "open",
    t: "Данные остаются в вашей сети",
    d: "Сервер стоит у вас, облака нет. Каждый просмотр снимка записывается в журнал.",
    to: "security.html",
    link: "Безопасность и данные",
  },
  {
    id: "deploy",
    t: "Сервер ставится один раз",
    d: "Дальше компьютеры подключаются установщиком отдела.",
    to: "install.html",
    link: "Установка",
  },
]

export function ShortBlocks() {
  return (
    <section className="border-t border-border bg-card py-20 md:py-28">
      <div className="wrap grid gap-4 md:grid-cols-2">
        {SHORT.map((b) => (
          <div key={b.id} id={b.id} className="reveal flex flex-col rounded-[20px] border border-border bg-background p-7 sm:p-9">
            <h2 className="h-sec text-balance !text-[clamp(26px,2.6vw,36px)]">{b.t}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">{b.d}</p>
            <a href={page(b.to)} className="group mt-6 inline-flex items-center gap-1.5 self-start text-[16px] font-medium text-[var(--primary-ink)]">
              <span className="link-grow">{b.link}</span>
              <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─── 5. Финальный призыв ─── */

export function FinalCta() {
  const c = copy[getVariant()]
  return (
    <section className="border-t border-border py-16 md:py-24">
      <div className="wrap">
        <div className="reveal rounded-[24px] bg-[var(--band)] px-7 py-12 text-[var(--neutral-0)] sm:px-12 md:py-16">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <h2 className="h-sec max-w-[24ch] text-balance">Передайте ИБ, юристу и руководителям</h2>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="h-12 bg-[var(--neutral-0)] px-6 text-[16px] text-[var(--brand-700)] hover:bg-[var(--brand-50)]">
                <a href={DOCS} onClick={() => track("cta", { where: "final", offer: c.offer })}>
                  Открыть документацию
                  <ArrowRight data-icon="inline-end" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 border-[var(--neutral-0)]/40 bg-transparent px-6 text-[16px] text-[var(--neutral-0)] hover:bg-[var(--neutral-0)]/10 hover:text-[var(--neutral-0)]">
                <a href={page("faq.html")} onClick={() => track("cta", { where: "final-faq", offer: c.offer })}>
                  Частые вопросы
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
