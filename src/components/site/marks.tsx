import { createContext, useContext, type CSSProperties, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { useFloating, autoUpdate, offset, flip, shift } from "@floating-ui/react-dom"
import { cn } from "@/lib/utils"

/* Метки 1–4 на макете консоли: общий стейт между макетом и подписями под ним. */
export type MarkInfo = { t: string; d: string }
export type MarksState = {
  active: number | null
  pinned: number | null
  info: MarkInfo[]
  hover: (n: number | null) => void
  toggle: (n: number) => void
}
export const MarksCtx = createContext<MarksState | null>(null)
export const useMarks = () => useContext(MarksCtx)

const fine = () => typeof window !== "undefined" && matchMedia("(hover: hover) and (pointer: fine)").matches

/** Номер на макете. Кликабелен мышью и тапом; с клавиатуры управляют подписи под макетом (там же текст). */
export function Mk({ n, on, className, style, side = "left" }: { n: number; on: boolean; className?: string; style?: CSSProperties; side?: "left" | "right" | "top" }) {
  const m = useMarks()
  const act = on && m?.active === n
  const { refs: fl, floatingStyles, placement } = useFloating({
    open: act,
    placement: side === "left" ? "bottom-start" : side === "top" ? "top-end" : "bottom-end",
    middleware: [offset(10), flip({ padding: 12 }), shift({ padding: 12 })],
    whileElementsMounted: autoUpdate,
  })
  const { setReference, setFloating } = fl
  if (!on) return null
  const info = m?.info[n - 1]
  return (
    <span className={cn("relative inline-flex shrink-0", className)} style={style}>
      <button
        ref={setReference}
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        data-mark={n}
        onClick={(e) => { e.stopPropagation(); m?.toggle(n) }}
        onMouseEnter={() => fine() && m?.hover(n)}
        onMouseLeave={() => fine() && m?.hover(null)}
        className={cn("mk relative inline-flex size-6 items-center justify-center rounded-full bg-primary text-[12px] font-semibold text-primary-foreground ring-4 ring-window", act && "mk-on")}
      >
        {n}
      </button>
      {act && info && createPortal(
        <div ref={setFloating} style={floatingStyles} data-mk-pop="" className="pointer-events-none z-40" aria-hidden="true">
          <div data-placement={placement} className="mk-pop w-[min(300px,calc(100vw-48px))] rounded-[12px] border border-border bg-popover p-3.5 text-left text-[13px] leading-relaxed text-popover-foreground shadow-[var(--shadow-window)]">
            <div className="text-[14px] font-semibold">{n}. {info.t}</div>
            <div className="mt-1 text-muted-foreground">{info.d}</div>
          </div>
        </div>,
        document.body,
      )}
    </span>
  )
}

/** Область макета, к которой относятся метки: подсвечивается, остальные приглушаются.
 *  n — номер метки или список; ring={false} — только приглушать (для снимка, где подсветка своя). */
export function Zone({ n, children, className, ring = true }: { n: number | number[]; children: ReactNode; className?: string; ring?: boolean }) {
  const m = useMarks()
  const ns = Array.isArray(n) ? n : [n]
  const state = !m || m.active === null ? "idle" : ns.includes(m.active) ? "on" : "dim"
  return <div data-zone={state} data-ring={ring ? undefined : "off"} className={cn("zone", className)}>{children}</div>
}
