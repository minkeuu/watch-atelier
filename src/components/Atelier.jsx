import perlage from '../assets/perlage.jpg'
import polish from '../assets/polish.jpg'

export default function Atelier() {
  return (
    <section id="atelier" className="border-b border-line">
      <div className="wrap py-16 menu:py-24">
        <div className="grid grid-cols-1 menu:grid-cols-12 gap-8 menu:gap-6 menu:items-center">
          <div className="menu:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-brass">Мастерская</p>
            <h2 className="mt-4 font-display text-3xl menu:text-4xl text-ivory">
              Верстак, лупа, таймграфер
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-mute">
              Каждый час проходит через руки одного мастера: от разборки до последнего контроля хода.
              Никакого конвейера — только верстак, инструменты и время.
            </p>
          </div>
          <figure className="menu:col-span-5">
            <div className="relative overflow-hidden bg-coal aspect-square">
              <img
                src={perlage}
                alt="Макросъёмка: круговая отделка «перель» на мостах механизма, инструмент у отверстия"
                width="744"
                height="783"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 font-mono text-[11px] text-mute">
              Отделка мостов · фото: Watchexpert, public domain
            </figcaption>
          </figure>
          <figure className="menu:col-span-3">
            <div className="relative overflow-hidden bg-coal aspect-[4/3]">
              <img
                src={polish}
                alt="Крупный план: полировка детали механизма кругом"
                width="480"
                height="360"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 font-mono text-[11px] text-mute">
              Полировка · фото: Sevesteen, public domain
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}