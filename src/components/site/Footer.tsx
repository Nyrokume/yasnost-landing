import { Logo } from "./Logo"
import { NAV } from "./Header"
import { DOCS, asset, doc } from "@/lib/links"

const DOC_LINKS = [
  { href: DOCS, label: "Что это" },
  { href: doc("roles.html"), label: "Роли и права" },
  { href: doc("can.html"), label: "Что можно и чего нельзя" },
  { href: doc("architecture.html"), label: "Из чего состоит" },
  { href: doc("policies.html"), label: "Настройки учёта" },
  { href: doc("install.html"), label: "Установка сервера" },
  { href: doc("privacy.html"), label: "Что собирается" },
  { href: doc("requirements.html"), label: "Требования" },
]

function Col({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div className="min-w-0">
      <h2 className="mb-3 text-sm font-semibold">{title}</h2>
      <ul className="flex flex-col gap-2">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="link-grow text-[15px] text-muted-foreground hover:text-foreground">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

// home — адрес главной для ссылок «На странице», когда подвал стоит на другой странице (соглашение)
export function Footer({ home = "" }: { home?: string }) {
  return (
    <footer className="border-t border-border bg-card pt-12 pb-[max(clamp(24px,5vw,64px),env(safe-area-inset-bottom))]">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              Открытый учёт рабочего времени. Сервер, база и снимки остаются в контуре вашей компании.
            </p>
          </div>
          <Col title={home ? "На главной" : "На странице"} links={NAV.map((n) => ({ ...n, href: home + n.href }))} />
          <Col title="Документация" links={DOC_LINKS} />
          <Col
            title="Справка"
            links={[
              { href: doc("law.html"), label: "Положение, лицензия и закон" },
              { href: asset("faq.html"), label: "Частые вопросы" },
              { href: doc("faq.html"), label: "Все вопросы в документации" },
              { href: asset("license.html"), label: "Лицензионное соглашение" },
              { href: "https://github.com/Nyrokume/yasnost-docs", label: "Исходники документации" },
            ]}
          />
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-sm leading-snug text-muted-foreground sm:flex-row sm:justify-between">
          <p>© 2026 Nyrokume Studio</p>
          <p>Правовые пояснения на странице не являются юридической консультацией.</p>
        </div>
      </div>
    </footer>
  )
}
