import type { ReactNode } from "react"
import { SCREENS, type ScreenId } from "@/lib/screens"
import { Mk, useMarks } from "./marks"
import { cn } from "@/lib/utils"

const SAMPLE = "Пример: имена и данные вымышлены"

const url = (p: string) => import.meta.env.BASE_URL + p

function Pic({ base, theme, width, height, alt, className }: { base: string; theme: "light" | "dark"; width: number; height: number; alt: string; className?: string }) {
  const b = `${base}-${theme}`
  return (
    <picture className={className}>
      <source srcSet={url(`${b}.avif`)} type="image/avif" />
      <source srcSet={url(`${b}.webp`)} type="image/webp" />
      <img src={url(`${b}.png`)} width={width} height={height} alt={alt} loading="lazy" decoding="async" style={{ aspectRatio: `${width} / ${height}` }} className="block h-auto w-full" />
    </picture>
  )
}

/** Слот экрана: снимок реальной консоли из SCREENS (светлый/тёмный под тему страницы), иначе макет-заглушка.
 *  marks — показать номера меток и подсветку областей, заданных в SCREENS[id].zones. */
export function Screen({ id, children, className, marks = false }: { id: ScreenId; children: ReactNode; className?: string; marks?: boolean }) {
  const a = SCREENS[id]
  const m = useMarks()
  if (!a) return <div data-screen={id} className={className}>{children}</div>
  // Снимки сняты на тестовом сервере: люди, отделы и документы на них вымышлены — так и подписываем, и в alt тоже.
  const alt = `${SAMPLE}. ${a.alt}`
  const zones = marks && a.zones ? Object.entries(a.zones).map(([n, r]) => [Number(n), r] as const) : []
  return (
    // Снимок целиком помещается в экран: ширина ограничена так, чтобы высота ≤ 100svh − шапка и поля.
    // Пропорции из width/height, метки в долях — остаются на своих местах при любом масштабе.
    <div data-screen={id} className={cn("relative mx-auto w-full", className)}
      style={{ maxWidth: `calc((100svh - 10rem) * ${(a.width / a.height).toFixed(4)})` }}>
      <div className="relative overflow-hidden rounded-[10px] bg-window shadow-[var(--shadow-window)]">
        <Pic base={a.base} theme="light" width={a.width} height={a.height} alt={alt} className="block dark:hidden" />
        {a.dark !== false && <Pic base={a.base} theme="dark" width={a.width} height={a.height} alt={alt} className="hidden dark:block" />}
        {zones.map(([n, [x, y, w, h]]) => (
          <span key={n} aria-hidden="true" data-spot={m?.active === n ? "on" : "off"} className="spot"
            style={{ left: `${x * 100}%`, top: `${y * 100}%`, width: `${w * 100}%`, height: `${h * 100}%` }} />
        ))}
      </div>
      {zones.map(([n, [x, y]]) => {
        // Метка с кольцом (ring-4) не должна сливаться с краем кадра — держим центр с отступом от рамки.
        const cx = Math.min(0.955, Math.max(0.045, x))
        const cy = Math.min(0.955, Math.max(0.045, y))
        return (
        <Mk key={n} n={n} on side={x > 0.5 ? "right" : "left"} className="absolute z-10 -translate-x-1/3 -translate-y-1/3"
          style={{ left: `${cx * 100}%`, top: `${cy * 100}%` }} />
        )
      })}
      <p className="mt-2 text-[13px] text-muted-foreground">{SAMPLE}</p>
    </div>
  )
}
