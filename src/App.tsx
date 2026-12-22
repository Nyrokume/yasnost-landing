import { useEffect } from "react"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Header } from "@/components/site/Header"
import { Hero, Records, ShortBlocks, FinalCta } from "@/components/site/Page"
import { DiagramDefs } from "@/components/site/Diagram"
import { Footer } from "@/components/site/Footer"
import { useReveal } from "@/hooks/use-reveal"
import { usePointerFx } from "@/hooks/use-pointer-fx"
import { copy, getVariant, track } from "@/lib/ab"
import { OLD_ANCHORS, page } from "@/lib/links"

export default function App() {
  useReveal()
  usePointerFx()
  useEffect(() => {
    track("exposure", { offer: copy[getVariant()].offer })
  }, [])
  useEffect(() => {
    const go = () => {
      const key = decodeURIComponent(location.hash.slice(1))
      const to = OLD_ANCHORS[key]
      if (to) location.replace(page(to))
    }
    go()
    addEventListener("hashchange", go)
    return () => removeEventListener("hashchange", go)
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
        <Records />
        <ShortBlocks />
        <FinalCta />
      </main>
      <Footer />
    </TooltipProvider>
  )
}
