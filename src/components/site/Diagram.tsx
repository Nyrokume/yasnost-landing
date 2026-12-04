import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type Tone = "plain" | "brand" | "ok" | "bad" | "zone"

const TONE: Record<Tone, { box: string; title: string }> = {
  plain: { box: "fill-window stroke-[var(--input)]", title: "fill-foreground" },
  brand: { box: "fill-[var(--primary-soft)] stroke-brand", title: "fill-foreground" },
  ok: { box: "fill-[color-mix(in_oklab,var(--ok)_12%,var(--window))] stroke-ok", title: "fill-foreground" },
  bad: { box: "fill-[color-mix(in_oklab,var(--destructive)_10%,var(--window))] stroke-destructive", title: "fill-foreground" },
  zone: { box: "fill-card stroke-[var(--border)]", title: "fill-foreground" },
}

export function Box({
  x, y, w, h, title, sub, tone = "plain", size = 18, r = 10, align = "left", dashed,
}: {
  x: number; y: number; w: number; h: number; title: string; sub?: string; tone?: Tone; size?: number; r?: number; align?: "left" | "center" | "top"; dashed?: boolean
}) {
  const t = TONE[tone]
  const sw = tone === "zone" ? 1.5 : 2
  const cx = align === "center" ? x + w / 2 : x + 16
  const anchor = align === "center" ? "middle" : "start"
  const subSize = Math.max(16, Math.round(size * 0.9))
  const ty = align === "top" ? y + 30 : sub ? y + h / 2 - 2 : y + h / 2 + size * 0.35
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={r} className={t.box} strokeWidth={sw} strokeDasharray={dashed ? "7 6" : undefined} />
      <text x={cx} y={ty} textAnchor={anchor} fontSize={size} fontWeight={tone === "zone" ? 500 : 500} className={t.title}>
        {title}
      </text>
      {sub && (
        <text x={cx} y={ty + subSize + 6} textAnchor={anchor} fontSize={subSize} className="fill-muted-foreground">
          {sub}
        </text>
      )}
    </g>
  )
}

export function Arrow({
  d, label, lx, ly, tone = "plain", dashed, both, size = 16, anchor = "middle", cross,
}: {
  d: string; label?: string; lx?: number; ly?: number; tone?: "plain" | "brand" | "bad" | "ok"; dashed?: boolean; both?: boolean; size?: number; anchor?: "start" | "middle" | "end"; cross?: [number, number]
}) {
  const stroke = tone === "brand" ? "stroke-brand" : tone === "bad" ? "stroke-destructive" : tone === "ok" ? "stroke-ok" : "stroke-foreground/70"
  const mk = tone === "brand" ? "url(#ah-brand)" : tone === "bad" ? "url(#ah-bad)" : tone === "ok" ? "url(#ah-ok)" : "url(#ah)"
  return (
    <g>
      <path d={d} fill="none" className={stroke} strokeWidth={tone === "brand" ? 3 : 2.5} strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray={dashed ? "8 7" : undefined} markerEnd={mk} markerStart={both ? mk : undefined} />
      {cross && (
        <g className="stroke-destructive" strokeWidth={3} strokeLinecap="round">
          <circle cx={cross[0]} cy={cross[1]} r={12} className="fill-background stroke-destructive" strokeWidth={2.5} />
          <path d={`M${cross[0] - 5} ${cross[1] - 5} L${cross[0] + 5} ${cross[1] + 5} M${cross[0] + 5} ${cross[1] - 5} L${cross[0] - 5} ${cross[1] + 5}`} />
        </g>
      )}
      {label && lx !== undefined && ly !== undefined && (
        <text x={lx} y={ly} textAnchor={anchor} fontSize={size} fontWeight={500}
          className={tone === "brand" ? "fill-[var(--primary-ink)]" : tone === "bad" ? "fill-destructive" : tone === "ok" ? "fill-ok" : "fill-foreground"}
          paintOrder="stroke" stroke="var(--background)" strokeWidth={6} strokeLinejoin="round">
          {label}
        </text>
      )}
    </g>
  )
}

export function DiagramDefs() {
  const m = (id: string, cls: string) => (
    <marker id={id} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" className={cls} />
    </marker>
  )
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
      <defs>
        {m("ah", "fill-foreground/70")}
        {m("ah-brand", "fill-brand")}
        {m("ah-bad", "fill-destructive")}
        {m("ah-ok", "fill-ok")}
      </defs>
    </svg>
  )
}

/** Две версии схемы: горизонтальная ≥1024px, вертикальная — на узких экранах (не уменьшенная копия). */
export function Diagram({
  label, wide, tall, wideBox, tallBox, className,
}: { label: string; wide: ReactNode; tall: ReactNode; wideBox: [number, number]; tallBox: [number, number]; className?: string }) {
  return (
    <figure className={cn("m-0", className)} role="img" aria-label={label}>
      <svg viewBox={`0 0 ${wideBox[0]} ${wideBox[1]}`} className="hidden h-auto w-full xl:block" style={{ fontFamily: "var(--font-sans)" }} aria-hidden="true">
        {wide}
      </svg>
      <svg viewBox={`0 0 ${tallBox[0]} ${tallBox[1]}`} className="mx-auto block h-auto w-full max-w-[480px] xl:hidden" style={{ fontFamily: "var(--font-sans)" }} aria-hidden="true">
        {tall}
      </svg>
    </figure>
  )
}
