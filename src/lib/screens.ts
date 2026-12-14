// Слоты экранов продукта: id экрана → снимок реальной консоли (console-demo, светлая и тёмная тема).
// Файлы лежат в public/screens/<id>-light|dark.(avif|webp|png): avif/webp в 2x, png — запасной 1x.
// Пересъёмка — с чистого тестового сервера с вымышленными данными (testdata/demo-seed.py); вьюпорт 1440×900, вход 1280×800.
// null = показать макет-заглушку из Windows.tsx.
export type ScreenId =
  | "manager-feed"     // снимок во весь экран (композиция A): кадр, плёнка, лента дня (метки 1–3)
  | "ib-search"        // специалист ИБ: поиск по тексту на снимках (метка 4)
  | "role-manager"     // вкладка «Руководитель»: табель отдела
  | "role-ib"          // вкладка «Специалист ИБ»: правила и оповещения
  | "role-hr"          // вкладка «HR»: ознакомление с положением
  | "panel-policies" | "panel-departments" | "panel-now" | "panel-install" | "panel-login"
  | "role-employee"    // вкладка «Сотрудник»: «Что обо мне собирается»

/** Область метки на снимке: [x, y, ширина, высота] в долях от размеров снимка. */
export type ZoneRect = [number, number, number, number]
export type ScreenAsset = {
  base: string
  width: number
  height: number
  alt: string
  dark?: boolean
  zones?: Record<number, ZoneRect>
} | null

export const SCREENS: Record<ScreenId, ScreenAsset> = {
  "manager-feed": { base: "screens/manager-feed", width: 1280, height: 760, alt: "Консоль «Ясность»: снимок экрана Анны Ковалёвой открыт на весь экран — договор поставки в Word, плёнка дня, лента активности и панель событий за 26 ноября", zones: { 1: [0.0156, 0.8017, 0.7031, 0.127], 2: [0.7344, 0.0737, 0.2656, 0.9263], 3: [0.0156, 0.1, 0.7031, 0.6201] } },
  "ib-search": { base: "screens/ib-search", width: 1280, height: 799, alt: "Консоль «Ясность», экран специалиста ИБ: поиск «бюджет 2027» по тексту на снимках, четыре совпадения и превью", zones: { 4: [0.2188, 0.3946, 0.7625, 0.5752] } },
  "role-manager": { base: "screens/role-manager", width: 1008, height: 762, alt: "Табель отдела продаж за неделю 23–27 ноября: начало, конец и активное время" },
  "role-ib": { base: "screens/role-ib", width: 1008, height: 424, alt: "Правила и оповещения специалиста ИБ: USB вне белого списка, запуск ПО из списка, активность вне графика" },
  "role-hr": { base: "screens/role-hr", width: 1008, height: 762, alt: "Ознакомление с положением о мониторинге: кто ознакомлен и когда, кнопка «Отметить»" },
  "panel-policies": { base: "screens/panel-policies", width: 1440, height: 900, alt: "Консоль «Ясность», «Установка» → «Политика по умолчанию» → «Настроить»: окно настроек учёта с профилем «По умолчанию», разделами настроек и сбором данных" },
  "panel-departments": { base: "screens/panel-departments", width: 1440, height: 900, alt: "Консоль «Ясность», «Отделы»: дерево отделов, руководитель и кнопка «Установщик»" },
  "panel-now": { base: "screens/panel-now", width: 1440, height: 900, alt: "Консоль «Ясность», «Сейчас»: плитки компьютеров с последним снимком, новое меню слева, плитка «Без сотрудника» с кнопкой «Привязать»" },
  "panel-install": { base: "screens/panel-install", width: 1440, height: 900, alt: "Консоль «Ясность», «Установка»: установщик для компьютера выбранного отдела, политика по умолчанию и пакеты" },
  "panel-login": { base: "screens/panel-login", width: 1280, height: 800, alt: "Окно входа в панель «Ясность»: слева свет сквозь стеклянные пластины и строка «Открытый учёт рабочего времени», справа логин, пароль и кнопка «Войти»" },
  "role-employee": { base: "screens/role-employee", width: 1008, height: 862, alt: "Экран сотрудника «Что обо мне собирается»: что собирается, что не собирается никогда, мой день и мои снимки" },
}
