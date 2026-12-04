import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { copy, getVariant, track } from "@/lib/ab"
import { DOCS, asset, doc } from "@/lib/links"
import { Mark } from "./Logo"

const PAGES = [
  { href: doc("roles.html"), t: "Роли и матрица прав" },
  { href: doc("functions.html"), t: "Функции по требованиям" },
  { href: doc("examples.html"), t: "Примеры политики и отчётов" },
  { href: doc("privacy.html"), t: "Приватность и аудит" },
  { href: doc("deploy.html"), t: "Развёртывание" },
  { href: asset("license.html"), t: "Лицензионное соглашение" },
]

export function FinalCta() {
  const c = copy[getVariant()]
  return (
    <section className="relative overflow-hidden bg-[var(--band)] py-20 text-[var(--neutral-0)] md:py-28">
      <Mark className="pointer-events-none absolute -right-24 -bottom-28 size-[420px] text-[var(--neutral-0)]/10 md:size-[520px]" />
      <div className="wrap relative grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
        <div className="reveal">
          <h2 className="h-sec text-balance">Подробное описание системы в документации</h2>
          <p className="mt-5 max-w-[56ch] text-[18px] leading-relaxed text-[var(--neutral-0)]/90">
            Документацию можно передать специалисту ИБ, юристу и руководителям. В ней роли и матрица прав, функции с примерами, политика сбора, сроки хранения и порядок развёртывания.
          </p>
          <Button asChild size="lg" className="mt-8 h-12 bg-[var(--neutral-0)] px-6 text-[16px] text-[var(--brand-700)] hover:bg-[var(--brand-50)]">
            <a href={DOCS} onClick={() => track("cta", { where: "final", offer: c.offer })}>
              Открыть документацию
              <ArrowRight data-icon="inline-end" />
            </a>
          </Button>
        </div>
        <ul className="reveal border-t border-[var(--neutral-0)]/25">
          {PAGES.map((p) => (
            <li key={p.href} className="border-b border-[var(--neutral-0)]/25">
              <a href={p.href} className="group flex items-center justify-between gap-3 py-4 text-[17px] transition-[color] duration-150 hover:text-[var(--brand-100)]">
                {p.t}
                <ArrowUpRight className="size-4 shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
