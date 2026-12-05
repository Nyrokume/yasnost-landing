import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { doc } from "@/lib/links"

const QA: [string, React.ReactNode][] = [
  ["Насколько агент нагружает компьютер?",
    "Агент работает фоном и не показывает окон, кроме значка в трее. Точную нагрузку на вашем парке покажет пилот на нескольких компьютерах: интервал снимков и состав данных вы меняете в настройках отдела."],
  ["Что будет, если ноутбук неделю без сети?",
    "Агент продолжит работать и сложит данные в очередь на диске. Когда связь вернётся, он отправит накопленное на сервер."],
  ["Считает ли система «процент продуктивности»?",
    "Нет. Единого балла и рейтингов людей нет. Время показано как есть: активно, простой, не классифицировано. Сравнить можно сотрудника с ним самим в прошлом и подразделение с подразделением."],
  ["А macOS и Linux?",
    "Агент ставится на Windows (MSI и установщик с окном) и на Linux (пакеты .deb и .rpm). macOS и телефоны в версию 1.0 не входят."],
  ["Может ли сотрудник удалить агент?",
    "Обычный пользователь не может: для остановки и удаления нужны права администратора или пароль, а событие об этом уходит на сервер."],
  ["Можно ли удалённо управлять компьютером сотрудника?",
    "Да, но только в узких пределах. Администратор может удалённо перезагрузить, выключить или перевести в сон компьютер, заблокировать экран и открыть проводник. Запускать другие программы и произвольные команды нельзя."],
  ["Можно ли смотреть экран сотрудника вживую?",
    "Можно, но только открыто. Пока просмотр включён, агент присылает кадры каждые 2, 5, 10 или 30 секунд, а сотрудник видит уведомление «Ваш экран сейчас смотрят». Это не видео и не звук, а частые снимки. Каждый просмотр записывается в журнал, сотрудник видит его в «Мои данные»."],
  ["С какими системами связана «Ясность»?",
    "Active Directory даёт отделы и руководителей. В SIEM уходят события и копия журнала аудита. Табель выгружается в Excel. Других интеграций в версии 1.0 нет."],
]

export function Faq() {
  return (
    <section id="faq" className="border-t border-border py-20 md:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="reveal lg:sticky lg:top-24 lg:self-start">
          <h2 className="h-sec text-balance">Частые вопросы</h2>
          <p className="mt-5 max-w-[42ch] text-[18px] leading-relaxed text-muted-foreground">
            Нагрузка, работа без сети и границы версии 1.0. Полный список в{" "}
            <a className="link-grow text-[var(--primary-ink)]" href={doc("faq.html")}>«Вопросах заказчика»</a>.
          </p>
        </div>
        <Accordion type="single" collapsible defaultValue="q0" className="reveal">
          {QA.map(([q, a], i) => (
            <AccordionItem key={q} value={`q${i}`} className="border-border">
              <AccordionTrigger className="py-5 text-left text-[19px] font-medium tracking-[-0.01em] md:text-[21px]">{q}</AccordionTrigger>
              <AccordionContent className="pb-6 text-[16px] leading-relaxed text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
