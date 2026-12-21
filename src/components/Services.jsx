const services = [
  {
    name: 'Полное ТО механического хода',
    desc: 'Разборка, чистка, смазка, регулировка и контроль хода на таймграфере.',
    price: 'от 6 900 ₽',
  },
  {
    name: 'Обслуживание кварцевых часов',
    desc: 'Проверка схемы, замена прокладок, тест герметичности корпуса.',
    price: 'от 2 400 ₽',
  },
  {
    name: 'Замена батарейки и проверка герметичности',
    desc: 'С заменой прокладок при необходимости, тест под давлением.',
    price: 'от 900 ₽',
  },
  {
    name: 'Замена и подгонка ремешка',
    desc: 'Кожа, сталь, резина; подгонка по запястью без следов и задиров.',
    price: 'от 1 200 ₽',
  },
  {
    name: 'Реставрация винтажных часов',
    desc: 'Циферблат, стрелки, корпус и механизм; подбор деталей.',
    price: 'по расчёту',
  },
  {
    name: 'Оценка и атрибутика',
    desc: 'Определение подлинности и стоимости, письменное заключение.',
    price: 'от 1 500 ₽',
  },
]

export default function Services() {
  return (
    <section id="services" className="border-b border-line bg-coal">
      <div className="wrap py-16 menu:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-brass">Услуги и цены</p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl menu:text-4xl text-ivory">
          Что мы делаем в мастерской
        </h2>

        <ul className="mt-10 menu:mt-14">
          {services.map((s) => (
            <li
              key={s.name}
              className="group grid grid-cols-1 menu:grid-cols-12 gap-2 menu:gap-6 border-t border-line py-6 transition-colors hover:bg-panel menu:items-baseline"
            >
              <div className="menu:col-span-7">
                <h3 className="font-display text-xl text-ivory group-hover:text-brass">{s.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-mute">{s.desc}</p>
              </div>
              <div className="menu:col-span-5 menu:text-right font-mono text-sm text-brass whitespace-nowrap">
                {s.price}
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-xl text-sm leading-relaxed text-mute">
          Точную стоимость называем после бесплатной диагностики: она зависит от состояния хода
          и доступности деталей. Смета фиксируется до начала работ.
        </p>
      </div>
    </section>
  )
}