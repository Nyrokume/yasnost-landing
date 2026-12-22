import type { ReactNode } from "react"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Header } from "./Header"
import { Footer } from "./Footer"
import { DiagramDefs } from "./Diagram"
import { useReveal } from "@/hooks/use-reveal"
import type { PageId } from "@/lib/links"

/** Общая оболочка подстраниц: шапка с разделами, заголовок страницы, подвал. */
export function SubPage({ current, title, children }: { current: PageId; title: string; children: ReactNode }) {
  useReveal()
  return (
    <TooltipProvider>
      <DiagramDefs />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2">
        К содержанию
      </a>
      <Header current={current} />
      <main id="main">
        <div className="border-b border-border pt-12 pb-10 md:pt-16 md:pb-14">
          <div className="wrap">
            <h1 className="display text-balance">{title}</h1>
          </div>
        </div>
        {children}
      </main>
      <Footer />
    </TooltipProvider>
  )
}
