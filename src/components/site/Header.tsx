import { Menu, Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet"
import { useTheme } from "@/components/theme-provider"
import { Logo } from "./Logo"
import { DOCS, DEMO } from "@/lib/links"
import { track } from "@/lib/ab"

export const NAV = [
  { href: "#solution", label: "Что делает" },
  { href: "#simple", label: "Первый день" },
  { href: "#product", label: "Как выглядит" },
  { href: "#data", label: "Данные" },
  { href: "#open", label: "Безопасность" },
  { href: "#deploy", label: "Внедрение" },
]

function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const isDark =
    theme === "dark" || (theme === "system" && typeof window !== "undefined" && matchMedia("(prefers-color-scheme: dark)").matches)
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={isDark ? "Светлая тема" : "Тёмная тема"}
      title={isDark ? "Светлая тема" : "Тёмная тема"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {isDark ? <Sun /> : <Moon />}
    </Button>
  )
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="wrap flex h-16 items-center gap-6">
        <a href="#top" className="rounded-md" aria-label="Ясность — наверх">
          <Logo />
        </a>
        <nav aria-label="Разделы" className="hidden flex-1 items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-full px-3 py-2 text-[15px] text-muted-foreground transition-[color] duration-150 hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
          <ThemeToggle />
          <Button asChild variant="outline" className="hidden sm:inline-flex">
            <a href={DEMO} onClick={() => track("cta", { where: "header-demo" })}>
              Описание консоли
            </a>
          </Button>
          <Button asChild className="hidden sm:inline-flex">
            <a href={DOCS} onClick={() => track("cta", { where: "header" })}>
                            Документация
            </a>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Меню">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <SheetHeader>
                <SheetTitle className="text-left">
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Разделы" className="flex flex-col gap-1 px-4">
                {NAV.map((n) => (
                  <SheetClose asChild key={n.href}>
                    <a href={n.href} className="rounded-md px-3 py-3 text-base hover:bg-muted">
                      {n.label}
                    </a>
                  </SheetClose>
                ))}
                <Button asChild size="lg" variant="outline" className="mt-4">
                  <a href={DEMO} onClick={() => track("cta", { where: "sheet-demo" })}>
                    Описание консоли
                  </a>
                </Button>
                <Button asChild size="lg" className="mt-4">
                  <a href={DOCS} onClick={() => track("cta", { where: "sheet" })}>
                    Документация
                  </a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
