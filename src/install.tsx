import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "./index.css"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { SubPage } from "@/components/site/SubPage"
import { Platforms, Rollout } from "@/components/site/Sections"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider storageKey="yasnost-theme">
      <SubPage current="install" title="Установка">
        <Platforms />
        <Rollout />
      </SubPage>
    </ThemeProvider>
  </StrictMode>,
)

const w = window as unknown as { __appReady?: () => void }
requestAnimationFrame(() => w.__appReady?.())
