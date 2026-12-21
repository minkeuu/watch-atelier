import { useEffect, useState } from 'react'

const links = [
  { href: '#services', label: 'Услуги' },
  { href: '#process', label: 'Ремонт' },
  { href: '#atelier', label: 'Мастерская' },
  { href: '#contacts', label: 'Контакты' },
]

function GearMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="6.2" stroke="#c9a253" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="1.6" fill="#c9a253" />
      <path
        d="M12 2.6v3M12 18.4v3M2.6 12h3M18.4 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"
        stroke="#c9a253"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const time = now.toLocaleTimeString('ru-RU', { hour12: false })

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/85 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <GearMark />
          <span className="font-display text-lg tracking-wide text-ivory">Механика</span>
        </a>

        <nav className="hidden menu:flex items-center gap-7" aria-label="Основная навигация">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-mute transition-colors hover:text-ivory">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <span className="hidden menu:block font-mono text-sm tabular-nums text-brass" title="Время в мастерской">
            {time}
          </span>
          <a
            href="#contacts"
            className="hidden menu:inline-block bg-brass px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-ivory"
          >
            Оставить заявку
          </a>
          <button
            type="button"
            className="menu:hidden flex h-10 w-10 flex-col items-center justify-center gap-1.5 border border-line"
            aria-expanded={open}
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`h-px w-5 bg-ivory transition-transform ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
            <span className={`h-px w-5 bg-ivory transition-transform ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {open && (
        <nav className="menu:hidden border-t border-line bg-coal" aria-label="Мобильная навигация">
          <div className="wrap flex flex-col py-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="border-b border-line py-3 text-sm text-ivory last:border-b-0"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a href="#contacts" className="py-3 text-sm font-medium text-brass" onClick={() => setOpen(false)}>
              Оставить заявку →
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}