import { useEffect } from "react"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Header } from "@/components/site/Header"
import { Hero, Audience, Advantages, DayOne, Product, Data, Safety, Rollout } from "@/components/site/Page"
import { DiagramDefs } from "@/components/site/Diagram"
import { DocsFaq } from "@/components/site/Faq"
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
        <Audience />
        <Advantages />
        <DayOne />
        <Product />
        <Data />
        <Safety />
        <Rollout />
        <DocsFaq />
      </main>
      <Footer />
    </TooltipProvider>
  )
}
