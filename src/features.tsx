import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "./index.css"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { SubPage } from "@/components/site/SubPage"
import { Advantages, Product, Data } from "@/components/site/Sections"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider storageKey="yasnost-theme">
      <SubPage current="features" title="Возможности">
        <Advantages />
        <Product />
        <Data />
      </SubPage>
    </ThemeProvider>
  </StrictMode>,
)

const w = window as unknown as { __appReady?: () => void }
requestAnimationFrame(() => w.__appReady?.())
