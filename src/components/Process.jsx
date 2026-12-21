const steps = [
  {
    n: '01',
    title: 'Диагностика',
    time: '1 день',
    text: 'Осматриваем механизм под лупой, проверяем ход, амплитуду и износ. Находим все неисправности, а не только видимую.',
  },
  {
    n: '02',
    title: 'Смета',
    time: 'в тот же день',
    text: 'Фиксированная стоимость работ и деталей. Начинаем только после вашего согласования.',
  },
  {
    n: '03',
    title: 'Работа',
    time: '3–14 дней',
    text: 'Зависит от сложности и наличия деталей. Держим вас в курсе: пишем на каждом этапе.',
  },
  {
    n: '04',
    title: 'Контроль качества',
    time: '1 день',
    text: 'Контроль хода на таймграфере, тест герметичности, повторная проверка через сутки. Гарантия 12 месяцев.',
  },
]

export default function Process() {
  return (
    <section id="process" className="border-b border-line">
      <div className="wrap py-16 menu:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-brass">Как проходит ремонт</p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl menu:text-4xl text-ivory">
          Четыре шага от заявки до гарантии
        </h2>

        <ol className="mt-10 menu:mt-14 grid grid-cols-1 menu:grid-cols-4 gap-8 menu:gap-6">
          {steps.map((s, i) => (
            <li
              key={s.n}
              className={`relative border-t border-line pt-5 ${i > 0 ? 'menu:border-l menu:pl-6 menu:-ml-6 menu:border-t-0 menu:pt-0' : ''}`}
            >
              <span className="font-mono text-sm text-brass">{s.n}</span>
              <h3 className="mt-3 font-display text-xl text-ivory">{s.title}</h3>
              <p className="mt-1 font-mono text-xs text-mute">{s.time}</p>
              <p className="mt-3 text-sm leading-relaxed text-mute">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}