import { useEffect } from "react"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Header } from "@/components/site/Header"
import { Hero, Problem, Solution, Simple, Product, Data, Safety, Rollout } from "@/components/site/Page"
import { DiagramDefs } from "@/components/site/Diagram"
import { Faq } from "@/components/site/Faq"
import { FinalCta } from "@/components/site/FinalCta"
import { Footer } from "@/components/site/Footer"
import { useReveal } from "@/hooks/use-reveal"
import { usePointerFx } from "@/hooks/use-pointer-fx"
import { copy, getVariant, track } from "@/lib/ab"

export default function App() {
  useReveal()
  usePointerFx()
  useEffect(() => {
    track("exposure", { offer: copy[getVariant()].offer })
  }, [])
  return (
    <TooltipProvider>
      <DiagramDefs />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2">
        К содержанию
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Problem />
        <Solution />
        <Simple />
        <Product />
        <Data />
        <Safety />
        <Rollout />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </TooltipProvider>
  )
}
