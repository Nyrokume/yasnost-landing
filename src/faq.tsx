import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { ArrowLeft } from "lucide-react"

import "./index.css"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Logo } from "@/components/site/Logo"
import { Footer } from "@/components/site/Footer"
import { QA } from "@/components/site/Faq"
import { asset, doc } from "@/lib/links"

const HOME = asset("")

// Отдельная страница лендинга: частые вопросы (вынесены с главной)
export function FaqPage() {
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
      <main id="main" className="py-14 md:py-20">
        <div className="wrap max-w-[820px]">
          <div className="mb-10 text-center md:mb-12">
            <h1 className="h-sec text-balance">Частые вопросы</h1>
            <p className="mx-auto mt-4 max-w-[48ch] text-[17px] leading-relaxed text-muted-foreground">
              Нагрузка, работа без сети, вход, версии сборок и границы текущей версии. Полный список в{" "}
              <a className="link-grow text-[var(--primary-ink)]" href={doc("faq.html")}>
                «Вопросах и ответах»
              </a>
              .
            </p>
          </div>
          <Accordion type="single" collapsible defaultValue="q0">
            {QA.map(([q, a], i) => (
              <AccordionItem key={q} value={"q" + i} className="border-border">
                <AccordionTrigger className="py-5 text-left text-[18px] font-medium tracking-[-0.01em] md:text-[20px]">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-[16px] leading-relaxed text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </main>
      <Footer home={HOME} />
    </>
  )
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider storageKey="yasnost-theme">
      <FaqPage />
    </ThemeProvider>
  </StrictMode>,
)

const w = window as unknown as { __appReady?: () => void }
requestAnimationFrame(() => w.__appReady?.())
