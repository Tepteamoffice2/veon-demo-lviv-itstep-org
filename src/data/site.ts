// Client facts — only from veon/client.json (company.contacts, products_services, business_lines).

export const phones = {
  main: { label: "(073) 797-88-32", href: "tel:+380737978832", role: "Приймальна комісія, обидві локації" },
  zamarstynivska: { label: "(050) 441-76-00", href: "tel:+380504417600", role: "Приймальна комісія" },
  naukova: { label: "(032) 240-38-51", href: "tel:+380322403851", role: "Приймальна комісія" },
  study: [
    { label: "(073) 797-89-01", href: "tel:+380737978901" },
    { label: "+380 96 175 47 05", href: "tel:+380961754705" },
  ],
  accounting: { label: "(073) 797-89-05", href: "tel:+380737978905" },
} as const;

export const channels = {
  bot: "https://t.me/ITStep_Lviv_2026_bot",
  viber: "viber://chat?number=%2B380637586965",
  telegramNaukova: "https://t.me/+380637586965",
  messengerLabel: "+380 63 758 69 65",
  email: "lviv@itstep.org",
  facebook: "https://www.facebook.com/itstep.lviv/",
  youtube: "https://www.youtube.com/c/ITStepAcademyLviv",
} as const;

const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const locations = [
  {
    id: "zamarstynivska",
    street: "Замарстинівська, 83а",
    full: "м. Львів, вул. Замарстинівська, 83а",
    note: "Тут же ITSTEP SCHOOL",
    hours: ["Пн–Пт 09:00–19:00", "Сб 09:00–15:00", "Нд вихідний"],
    phone: phones.zamarstynivska,
    map: maps("Львів, вул. Замарстинівська, 83а"),
  },
  {
    id: "naukova",
    street: "Наукова, 2б",
    full: "м. Львів, вул. Наукова, 2б",
    note: "",
    hours: ["Години роботи уточнюйте за телефоном"],
    phone: phones.naukova,
    map: maps("Львів, вул. Наукова, 2б"),
  },
] as const;

export type Route = { age: string; label: string; href: string };
// Hero staircase: ordered by age, the anchors lead to blocks ordered by demand.
export const routes: Route[] = [
  { age: "6–17", label: "Табір на канікули", href: "#camps" },
  { age: "7–14", label: "Дитині", href: "#kids" },
  { age: "14–18", label: "Підлітку", href: "#teens" },
  { age: "5 клас", label: "Школа та університет", href: "#formal" },
  { age: "18+", label: "Для себе", href: "#adults" },
];

export const professions = [
  { name: "AI-Native Developer", terms: "4 семестри", years: "2 роки" },
  { name: "Cybersecurity + AI", terms: "3 семестри", years: "1,5 року" },
  { name: "Full-Stack Designer + AI", terms: "4 семестри", years: "2 роки" },
];

export const courses: { name: string; time: string; note?: string }[] = [
  { name: "Full Stack", time: "7 міс." },
  { name: "Програмування на Python", time: "6 міс." },
  { name: "Тестування ПЗ (QA)", time: "6 міс." },
  { name: "Front-end", time: "1 рік" },
  { name: "UI/UX дизайн", time: "6 міс." },
  { name: "Graphic Design", time: "9 міс." },
  { name: "Figma + AI", time: "4 міс." },
  { name: "Вайб кодинг", time: "4 міс." },
  { name: "Штучний інтелект з нуля до профі", time: "4 міс." },
  { name: "Штучний інтелект + Python", time: "9 міс.", note: "лише онлайн" },
  { name: "Інтернет-маркетинг", time: "6 міс." },
  { name: "Autodesk Maya", time: "6 міс." },
  { name: "Autodesk 3ds Max", time: "6 міс." },
  { name: "Дизайн інтер'єру", time: "6 міс." },
];

// Age scale 6 → 18: positions are grid lines (age - 5).
export type Band = { from: number; to: number; open?: boolean };
export const camps: { place: string; season: string; band: Band; age: string }[] = [
  { place: "Львів", season: "Літній, денний", band: { from: 6, to: 14 }, age: "6–14 років" },
  { place: "Львів", season: "Зимовий", band: { from: 6, to: 12 }, age: "6–12 років" },
  { place: "Барселона", season: "За кордоном", band: { from: 9, to: 16 }, age: "9–16 років" },
  { place: "Сіетл, Корея, Китай", season: "За кордоном", band: { from: 12, to: 17 }, age: "12–17 років" },
];
