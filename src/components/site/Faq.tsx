import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { copy, getVariant, track } from "@/lib/ab"
import { DOCS, asset, doc } from "@/lib/links"

const QA: [string, React.ReactNode][] = [
  ["Насколько клиент нагружает компьютер?",
    "Клиент работает фоном. На экране только значок в области уведомлений, окно «Ясность» сотрудник открывает сам. Точную нагрузку на вашем парке покажет пилот на нескольких компьютерах: интервал снимков и состав данных вы меняете в настройках отдела."],
  ["Что будет, если ноутбук неделю без сети?",
    "Клиент продолжит работать и сложит данные в очередь на диске. Когда связь вернётся, он отправит накопленное на сервер. Очередь ограничена (по умолчанию 1 ГБ): если она переполнится, самые старые данные вытесняются."],
  ["Считает ли система «процент продуктивности»?",
    "Нет. Единого балла и рейтингов людей нет. Время показано как есть: активно, простой, не размечено. Сравнить можно сотрудника с ним самим в прошлом и отдел с отделом."],
  ["А macOS и Linux?",
    "Клиент ставится на Windows (MSI и установщик с окном) и на Linux (пакеты .deb и .rpm). macOS и телефоны пока не поддерживаются."],
  ["Может ли сотрудник остановить или удалить клиент?",
    "Службу останавливают и программу удаляют с правами администратора компьютера. Отдельной защиты паролем и отдельного события об остановке пока нет: если компьютер пропал со связи, это видно в «Компьютерах»."],
  ["Можно ли удалённо управлять компьютером сотрудника?",
    "Да, но только в узких пределах. На Windows администратор может удалённо перезагрузить, выключить или перевести в сон компьютер, заблокировать экран и открыть проводник. Запускать другие программы и произвольные команды нельзя."],
  ["Можно ли смотреть экран сотрудника вживую?",
    "Да, если у вас есть право на живой просмотр. Пока вы смотрите, сотрудник видит уведомление «Ваш экран сейчас смотрят», а начало просмотра записывается в журнал аудита."],
  ["С какими системами связана «Ясность»?",
    "Active Directory даёт отделы и руководителей. В SIEM уходят события и копия журнала аудита. Табель выгружается в Excel. Других интеграций пока нет."],
  ["Что будет, если много раз ввести неверный пароль?",
    "После пяти неудач вход с этого логина и адреса временно блокируется, пауза растёт. После 30 неудач с одного адреса за 15 минут вход с него закрывается для всех логинов. Сообщение не говорит, есть ли такой логин."],
  ["Как понять, что консоль или клиент устарели?",
    "В «Учётной записи» консоль показывает свою версию и версию сервера и предлагает обновить страницу, если они разошлись. В «Компьютерах» устаревший клиент помечен «Устарел» или «Нужно обновить». Он продолжает работать, данные не пропадают. Пакеты из интернета система сама не скачивает."],
]

const DOC_PAGES = [
  { href: doc("roles.html"), t: "Роли и права" },
  { href: doc("can.html"), t: "Что можно и чего нельзя" },
  { href: doc("policies.html"), t: "Настройки учёта" },
  { href: doc("privacy.html"), t: "Что собирается" },
  { href: doc("install.html"), t: "Установка сервера" },
  { href: asset("license.html"), t: "Лицензионное соглашение" },
]

/** Документация и FAQ — один блок. */
export function DocsFaq() {
  const c = copy[getVariant()]
  return (
    <section id="faq" className="border-t border-border">
      <div className="bg-[var(--band)] py-20 text-[var(--neutral-0)] md:py-24">
        <div className="wrap grid gap-10 sm:grid-cols-[1fr_auto] sm:items-end sm:gap-12">
          <div className="reveal max-w-[40rem]">
            <h2 className="h-sec mt-3 text-balance">Передайте ИБ, юристу и руководителям</h2>
            <p className="mt-5 text-[18px] leading-relaxed text-[var(--neutral-0)]/85">
              Роли и права, что система умеет и чего не умеет, что собирается, сроки хранения и порядок установки.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-8 h-12 bg-[var(--neutral-0)] px-6 text-[16px] text-[var(--brand-700)] hover:bg-[var(--brand-50)]"
            >
              <a href={DOCS} onClick={() => track("cta", { where: "final", offer: c.offer })}>
                Открыть документацию
                <ArrowRight data-icon="inline-end" />
              </a>
            </Button>
          </div>
          <ul className="reveal min-w-0 sm:min-w-[240px]">
            {DOC_PAGES.map((p) => (
              <li key={p.href} className="border-t border-[var(--neutral-0)]/20 last:border-b">
                <a
                  href={p.href}
                  className="group flex items-center justify-between gap-3 py-3.5 text-[16px] transition-[color] duration-150 hover:text-[var(--brand-100)]"
                >
                  {p.t}
                  <ArrowUpRight
                    className="size-4 shrink-0 opacity-70 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="py-20 md:py-28">
        <div className="wrap max-w-[820px]">
          <div className="reveal mb-10 text-center md:mb-12">
            <h2 className="h-sec text-balance">Частые вопросы</h2>
            <p className="mx-auto mt-4 max-w-[48ch] text-[17px] leading-relaxed text-muted-foreground">
              Нагрузка, работа без сети, вход, версии сборок и границы текущей версии. Полный список в{" "}
              <a className="link-grow text-[var(--primary-ink)]" href={doc("faq.html")}>
                «Вопросах и ответах»
              </a>
              .
            </p>
          </div>
          <Accordion type="single" collapsible defaultValue="q0" className="reveal">
            {QA.map(([q, a], i) => (
              <AccordionItem key={q} value={`q${i}`} className="border-border">
                <AccordionTrigger className="py-5 text-left text-[18px] font-medium tracking-[-0.01em] md:text-[20px]">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-[16px] leading-relaxed text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
