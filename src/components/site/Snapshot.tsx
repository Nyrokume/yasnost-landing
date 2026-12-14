import { cn } from "@/lib/utils"

/** Макет снимка экрана в нейтральной гамме: таблица + окно мессенджера, размытое на ПК. */
export function Snapshot({ className, compact = false, tiny = false }: { className?: string; compact?: boolean; tiny?: boolean }) {
  const rows = [
    ["Статья", "Янв", "Фев", "Мар"],
    ["Аренда", "412", "412", "412"],
    ["Связь", "38", "41", "39"],
    ["ПО", "126", "126", "133"],
    ["Обучение", "60", "—", "45"],
    ["Итого", "636", "579", "629"],
  ]
  return (
    <div className={cn("relative isolate flex aspect-[16/10] w-full flex-col overflow-hidden rounded-lg border border-border bg-muted text-foreground", className)} aria-hidden="true">
      <div className="relative m-[4%] mr-[30%] flex flex-1 flex-col overflow-hidden rounded-md border border-border bg-window">
        <div className="flex h-[12%] items-center gap-1.5 border-b border-border bg-window-2 px-2 text-[9px] font-medium">
          {tiny ? "" : "Бюджет 2027.xlsx — Excel"}
        </div>
        <div className="grid flex-1 grid-cols-4 text-[9px] leading-none">
          {rows.flatMap((r, i) =>
            r.map((c, j) => (
              <div key={`${i}-${j}`}
                className={cn("flex items-center border-r border-b border-border px-1.5",
                  i === 0 && "bg-window-2 font-semibold", i === rows.length - 1 && "font-semibold",
                  j > 0 && "justify-end tabular-nums", i === 3 && j === 3 && "bg-[var(--primary-soft)]")}>
                {tiny ? <span className="h-[3px] w-3/5 rounded-full bg-border" /> : c}
              </div>
            ))
          )}
        </div>
      </div>
      <div className="absolute top-[14%] right-[4%] bottom-[22%] w-[30%] overflow-hidden rounded-md border border-border bg-window">
        <div className="flex h-[16%] items-center border-b border-border bg-window-2 px-2 text-[9px] font-medium">{tiny ? "" : "Мессенджер"}</div>
        <div className="flex flex-col gap-1.5 p-2 blur-[5px]">
          <div className="h-2.5 w-3/4 rounded bg-foreground/25" />
          <div className="ml-auto h-2.5 w-2/3 rounded bg-brand/45" />
          <div className="h-2.5 w-4/5 rounded bg-foreground/25" />
          <div className="ml-auto h-2.5 w-1/2 rounded bg-brand/45" />
          <div className="h-2.5 w-3/5 rounded bg-foreground/25" />
        </div>
        {!compact && !tiny && (
          <div className="absolute inset-x-1.5 bottom-1.5 rounded bg-foreground/85 px-1.5 py-1 text-[9px] leading-tight text-background">
            Размыто на компьютере
          </div>
        )}
      </div>
      <div className="flex h-[9%] items-center gap-1 border-t border-border bg-window-2 px-2">
        {[0, 1, 2, 3].map((k) => <span key={k} className={cn("size-2.5 rounded-sm", k === 0 ? "bg-brand" : "bg-foreground/20")} />)}
        {!tiny && <span className="ml-auto text-[8px] text-muted-foreground tabular-nums">09:14</span>}
      </div>
    </div>
  )
}
