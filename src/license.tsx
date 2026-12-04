import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { ArrowLeft } from "lucide-react"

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
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2">
        К содержанию
      </a>
      <header className="border-b border-border bg-card">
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
      <main id="main" className="py-12 md:py-16">
        <article className="wrap max-w-[78ch]">
          <h1 className="text-balance text-[32px] leading-tight font-semibold tracking-[-0.02em] md:text-[40px]">{m.title}</h1>
          <p className="mt-3 text-[15px] text-muted-foreground">
            Версия {m.version} от {m.date}. Это же соглашение показывают установщики сервера и клиента, консоль при первой
            настройке и пункт «О программе» в меню значка на рабочих ПК.
          </p>
          <div className="mt-8 rounded-[16px] border border-border bg-card p-6 md:p-8">
            {licenseBlocks().map((b, i) =>
              b.kind === "h" ? (
                <h2 key={i} className="mt-8 mb-3 text-[19px] leading-snug font-semibold first:mt-0">{b.text}</h2>
              ) : b.kind === "li" ? (
                <p key={i} className="mb-2 flex gap-2 pl-1 text-[16px] leading-relaxed">
                  <span aria-hidden="true" className="text-muted-foreground">•</span>
                  <span>{b.text}</span>
                </p>
              ) : (
                <p key={i} className="mb-3 text-[16px] leading-relaxed">{b.text}</p>
              ),
            )}
          </div>
        </article>
      </main>
      <Footer home={HOME} />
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
