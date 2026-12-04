import { useEffect } from "react"

/** Свет за курсором (.spot) и лёгкий наклон (.tilt). Только мышь, без reduced-motion. */
export function usePointerFx() {
  useEffect(() => {
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!fine) return
    let raf = 0
    let last: PointerEvent | null = null
    const apply = () => {
      raf = 0
      const e = last
      if (!e) return
      const t = e.target as Element | null
      const spot = t?.closest?.(".spot") as HTMLElement | null
      if (spot) {
        const r = spot.getBoundingClientRect()
        spot.style.setProperty("--mx", `${e.clientX - r.left}px`)
        spot.style.setProperty("--my", `${e.clientY - r.top}px`)
      }
      if (reduced) return
      document.querySelectorAll<HTMLElement>(".tilt").forEach((el) => {
        const r = el.getBoundingClientRect()
        const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
        if (!inside) {
          el.style.setProperty("--rx", "0deg")
          el.style.setProperty("--ry", "0deg")
          return
        }
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        el.style.setProperty("--ry", `${(x * 4).toFixed(2)}deg`)
        el.style.setProperty("--rx", `${(-y * 3).toFixed(2)}deg`)
      })
    }
    const onMove = (e: PointerEvent) => {
      last = e
      if (!raf) raf = requestAnimationFrame(apply)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      window.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(raf)
    }
  }, [])
}
