import { useState } from 'react'

export default function Contacts() {
  const [form, setForm] = useState({ name: '', phone: '', note: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((er) => {
      const next = { ...er }
      delete next[k]
      return next
    })
    setSent(false)
  }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (form.name.trim().length < 2) er.name = 'Укажите имя — минимум 2 символа.'
    if (!/^[+()?\d\s-]{10,20}$/.test(form.phone.trim())) er.phone = 'Укажите телефон в формате +7 …'
    setErrors(er)
    if (Object.keys(er).length === 0) setSent(true)
  }

  return (
    <section id="contacts" className="border-b border-line bg-coal">
      <div className="wrap grid grid-cols-1 menu:grid-cols-12 gap-10 menu:gap-12 py-16 menu:py-24">
        <div className="menu:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-brass">Контакты</p>
          <h2 className="mt-4 font-display text-3xl menu:text-4xl text-ivory">Оставить заявку</h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-mute">
            Опишите часы и проблему — мастер перезвонит и скажет, что можно сделать и сколько это стоит.
          </p>

          <dl className="mt-10 space-y-5 text-sm">
            <div>
              <dt className="font-mono text-xs uppercase tracking-widest text-mute">Адрес</dt>
              <dd className="mt-1 text-ivory">Москва, Малая Дмитровка, 7, стр. 1</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-widest text-mute">Часы</dt>
              <dd className="mt-1 text-ivory">Пн–Сб, 10:00–20:00</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-widest text-mute">Телефон</dt>
              <dd className="mt-1">
                <a href="tel:+74951204567" className="text-ivory transition-colors hover:text-brass">
                  +7 495 120-45-67
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <form className="menu:col-span-7" onSubmit={submit} noValidate>
          <div className="grid grid-cols-1 menu:grid-cols-2 gap-5">
            <div>
              <label htmlFor="f-name" className="block font-mono text-xs uppercase tracking-widest text-mute">
                Имя
              </label>
              <input
                id="f-name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={set('name')}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'e-name' : undefined}
                className="mt-2 w-full border border-line bg-ink px-4 py-3 text-sm text-ivory placeholder:text-mute/60"
                placeholder="Как к вам обращаться"
              />
              {errors.name && (
                <p id="e-name" className="mt-2 text-xs text-brass">
                  {errors.name}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="f-phone" className="block font-mono text-xs uppercase tracking-widest text-mute">
                Телефон
              </label>
              <input
                id="f-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                value={form.phone}
                onChange={set('phone')}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'e-phone' : undefined}
                className="mt-2 w-full border border-line bg-ink px-4 py-3 text-sm text-ivory placeholder:text-mute/60"
                placeholder="+7 900 000-00-00"
              />
              {errors.phone && (
                <p id="e-phone" className="mt-2 text-xs text-brass">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="f-note" className="block font-mono text-xs uppercase tracking-widest text-mute">
              Что с часами
            </label>
            <textarea
              id="f-note"
              name="note"
              rows={4}
              value={form.note}
              onChange={set('note')}
              className="mt-2 w-full border border-line bg-ink px-4 py-3 text-sm text-ivory placeholder:text-mute/60"
              placeholder="Модель, что не так: не ходит, раз в день отстаёт, нужно ТО…"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="bg-brass px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-ivory"
            >
              Отправить заявку
            </button>
            {sent && (
              <p role="status" className="text-sm text-brass">
                Заявка принята — мастер перезвонит в рабочее время.
                <span className="block mt-1 text-xs text-mute">
                  Демо-версия сайта: данные формы не отправлены на сервер и сохранены в вводе.
                </span>
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}