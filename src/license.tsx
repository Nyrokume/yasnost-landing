import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { ArrowLeft, Printer } from "lucide-react"

import "./index.css"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { Logo } from "@/components/site/Logo"
import { Footer } from "@/components/site/Footer"
import { asset } from "@/lib/links"
import { licenseBlocks, licenseMeta } from "@/lib/license"

const HOME = asset("")

// Отдельная страница лендинга: текст лицензионного соглашения из legal/ (тот же, что в установщиках и консоли)
export function LicensePage() {
  const m = licenseMeta()
  const blocks = licenseBlocks()
  const toc = blocks.filter((b) => b.kind === "h" && b.id)
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2 print:hidden">
        К содержанию
      </a>
      <header className="border-b border-border bg-card print:hidden">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <a href={HOME} className="rounded-md" aria-label="Ясность — на главную">
            <Logo />
          </a>
          <a href={HOME} className="inline-flex items-center gap-1.5 text-[15px] text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" aria-hidden="true" />
            На главную
          </a>
        </div>
      </header>
      <main id="main" className="py-10 md:py-14 print:py-0">
        <div className="wrap grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14 print:block">
          <aside className="lg:sticky lg:top-6 lg:self-start print:hidden">
            <details className="rounded-[12px] border border-border bg-card px-4 py-3 lg:hidden">
              <summary className="cursor-pointer text-[16px] font-medium">Разделы соглашения</summary>
              <ol className="mt-3 flex flex-col">
                {toc.map((b) => (
                  <li key={b.id}>
                    <a href={`#${b.id}`} className="block py-2 text-[16px] leading-snug text-muted-foreground hover:text-foreground">{b.text}</a>
                  </li>
                ))}
              </ol>
            </details>
            <nav aria-label="Разделы соглашения" className="hidden lg:block">
              <p className="mb-3 text-[13px] font-medium tracking-wide text-muted-foreground uppercase">Разделы</p>
              <ol className="flex flex-col gap-0.5 border-l border-border">
                {toc.map((b) => (
                  <li key={b.id}>
                    <a href={`#${b.id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-[15px] leading-snug text-muted-foreground hover:border-primary hover:text-foreground">
                      {b.text.replace(/^\d+\.\s*/, "")}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
          <article className="min-w-0 max-w-[74ch] lic">
            <h1 className="text-balance text-[32px] leading-tight font-semibold tracking-[-0.02em] md:text-[40px]">{m.title}</h1>
            <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-muted-foreground">
              <span>Версия {m.version} от {m.date}</span>
              <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 text-[var(--primary-ink)] hover:underline print:hidden">
                <Printer className="size-4" aria-hidden="true" />
                Распечатать
              </button>
            </p>
            {blocks.map((b, i) =>
              b.kind === "note" ? (
                <p key={i} className="mt-6 mb-6 rounded-[12px] border border-[var(--soft-line)] bg-[var(--primary-soft)] px-5 py-4 text-[16px] leading-relaxed">{b.text}</p>
              ) : b.kind === "h" ? (
                <h2 key={i} id={b.id} className="mt-12 mb-4 scroll-mt-6 border-t border-border pt-8 text-[22px] leading-snug font-semibold tracking-[-0.01em] print:mt-8 print:break-after-avoid">{b.text}</h2>
              ) : b.kind === "li" ? (
                <p key={i} className="mb-2 flex gap-3 pl-4 text-[17px] leading-[1.65] print:text-[12pt]">
                  <span aria-hidden="true" className="text-muted-foreground">—</span>
                  <span>{b.text}</span>
                </p>
              ) : (
                <p key={i} className="mb-4 text-[17px] leading-[1.65] print:text-[12pt]">
                  {b.num && <span className="mr-2 font-medium tabular-nums text-muted-foreground">{b.num}.</span>}
                  {b.text}
                </p>
              ),
            )}
            <p className="mt-12 text-[14px] leading-relaxed text-muted-foreground">
              Текст соглашения не является юридической консультацией. Юрист его не проверял.
            </p>
          </article>
        </div>
      </main>
      <div className="print:hidden">
        <Footer home={HOME} />
      </div>
    </>
  )
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider storageKey="yasnost-theme">
      <LicensePage />
    </ThemeProvider>
  </StrictMode>,
)

const w = window as unknown as { __appReady?: () => void }
requestAnimationFrame(() => w.__appReady?.())
