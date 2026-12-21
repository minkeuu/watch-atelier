export default function Footer() {
  return (
    <footer className="bg-ink">
      <div className="wrap flex flex-col gap-6 menu:flex-row menu:items-end menu:justify-between py-10">
        <div>
          <p className="font-display text-lg text-ivory">Механика</p>
          <p className="mt-2 max-w-md font-mono text-[11px] leading-relaxed text-mute">
            Часовая мастерская · Москва · Пн–Сб 10:00–20:00
          </p>
        </div>
        <div className="max-w-xl font-mono text-[11px] leading-relaxed text-mute">
          <p>
            Демо-сайт: вымышленное ателье, форма заявки не отправляет данные.
          </p>
          <p className="mt-1">
            Фотографии: Bruno Söhnle GmbH, Morten Lauveng, Leif Jørgensen (CC BY-SA 4.0), Watchexpert,
            Sevesteen (public domain) — Wikimedia Commons.
          </p>
          <p className="mt-1">© 2026</p>
        </div>
      </div>
    </footer>
  )
}