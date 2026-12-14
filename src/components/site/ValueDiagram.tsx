import { Diagram, Arrow } from "./Diagram"

type Node = { t: string; s: [string, string]; brand?: boolean }
const NODES: Node[] = [
  { t: "Компьютер сотрудника", s: ["личные окна размыты", "ещё до отправки"] },
  { t: "Ваш сервер", s: ["в вашей сети,", "облачной версии нет"], brand: true },
  { t: "Консоль", s: ["каждый видит только", "свой отдел и свои права"] },
  { t: "Журнал аудита", s: ["каждый просмотр записан,", "копия уходит в SIEM"] },
]

function N({ n, x, y, w, h, ts, ss }: { n: Node; x: number; y: number; w: number; h: number; ts: number; ss: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={16} strokeWidth={n.brand ? 3 : 2}
        className={n.brand ? "fill-[var(--primary-soft)] stroke-brand" : "fill-[var(--window)] stroke-foreground/25"} />
      <text x={x + 24} y={y + 44} fontSize={ts} fontWeight={600} className="fill-foreground">{n.t}</text>
      <text x={x + 24} y={y + 44 + ss + 14} fontSize={ss} className="fill-muted-foreground">{n.s[0]}</text>
      <text x={x + 24} y={y + 44 + 2 * ss + 20} fontSize={ss} className="fill-muted-foreground">{n.s[1]}</text>
    </g>
  )
}

export function ValueDiagram() {
  const wide = (
    <>
      <rect x={4} y={14} width={1232} height={232} rx={22} className="fill-none stroke-foreground/35" strokeWidth={2} strokeDasharray="10 8" />
      <text x={32} y={20} fontSize={18} fontWeight={600} className="fill-foreground" paintOrder="stroke" stroke="var(--background)" strokeWidth={10}>Всё внутри вашей сети</text>
      {NODES.map((n, i) => <N key={n.t} n={n} x={28 + i * 302} y={56} w={262} h={150} ts={24} ss={17} />)}
      {[0, 1, 2].map((i) => <Arrow key={i} d={`M${292 + i * 302} 131 H${326 + i * 302}`} tone={i === 0 ? "brand" : "plain"} />)}
    </>
  )
  const tall = (
    <>
      <rect x={4} y={14} width={352} height={676} rx={20} className="fill-none stroke-foreground/35" strokeWidth={2} strokeDasharray="10 8" />
      <text x={26} y={20} fontSize={17} fontWeight={600} className="fill-foreground" paintOrder="stroke" stroke="var(--background)" strokeWidth={10}>Всё внутри вашей сети</text>
      {NODES.map((n, i) => <N key={n.t} n={n} x={20} y={44 + i * 162} w={320} h={124} ts={21} ss={17} />)}
      {[0, 1, 2].map((i) => <Arrow key={i} d={`M180 ${170 + i * 162} V${204 + i * 162}`} tone={i === 0 ? "brand" : "plain"} />)}
    </>
  )
  return (
    <Diagram
      label="Путь данных: Компьютер сотрудника размывает личные окна до отправки, данные идут только на ваш сервер, консоль показывает каждому только его права, каждый просмотр записывается в журнал аудита с копией в SIEM. Всё внутри сети компании."
      wide={wide} tall={tall} wideBox={[1240, 252]} tallBox={[360, 696]}
    />
  )
}
