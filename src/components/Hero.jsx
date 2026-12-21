import hero from '../assets/hero.jpg'

export default function Hero() {
  return (
    <section id="top" className="border-b border-line">
      <div className="wrap grid grid-cols-1 menu:grid-cols-12 menu:gap-10 menu:pt-14 menu:pb-10 pt-6 pb-8">
        <div className="order-2 menu:order-1 menu:col-span-5 flex flex-col justify-center">
          <p className="rise font-mono text-xs uppercase tracking-[0.22em] text-brass">
            Часовая мастерская · Москва
          </p>
          <h1 className="rise rise-1 mt-5 font-display text-4xl leading-[1.08] menu:text-5xl menu:leading-[1.05] text-ivory">
            Механика,
            <br />
            которая снова идёт
          </h1>
          <p className="rise rise-2 mt-5 max-w-md text-base leading-relaxed text-mute">
            Полное ТО, ремонт и реставрация механических и кварцевых часов.
            Бесплатная диагностика и смета, согласованная до начала работ.
          </p>
          <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contacts"
              className="bg-brass px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-ivory"
            >
              Оставить заявку
            </a>
            <a
              href="#services"
              className="border border-line px-6 py-3 text-sm text-ivory transition-colors hover:border-brass hover:text-brass"
            >
              Услуги и цены
            </a>
          </div>
          <p className="rise rise-3 mt-8 font-mono text-xs leading-relaxed text-mute">
            Диагностика — бесплатно · Смета — до начала работ · Гарантия — 12 месяцев
          </p>
        </div>

        <figure className="order-1 menu:order-2 menu:col-span-7 menu:flex menu:flex-col">
          <div className="relative overflow-hidden bg-coal aspect-[4/3] menu:aspect-auto menu:flex-1">
            <img
              src={hero}
              alt="Мастер пинцетом устанавливает платину механического механизма в мастерской"
              width="1600"
              height="1066"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 flex flex-col items-baseline gap-1 menu:flex-row menu:justify-between menu:gap-4 font-mono text-[11px] text-mute">
            <span>Сборка хода, мастерская «Механика»</span>
            <span className="shrink-0">фото: Bruno Söhnle GmbH, CC BY-SA 4.0</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}