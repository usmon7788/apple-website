type AboutSectionProps = {
  copy: {
    kicker: string
    title: string
    cards: Array<{ title: string; desc: string }>
  }
}

export function AboutSection({ copy }: AboutSectionProps) {
  return (
    <section id="about" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">{copy.kicker}</p>
        <h2 className="mt-2 text-3xl font-black text-black sm:text-4xl dark:text-white">{copy.title}</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {copy.cards.map((card) => (
          <article
            key={card.title}
            className="rounded-3xl border border-black/10 bg-white p-6 shadow-lg shadow-black/5 dark:border-white/10 dark:bg-zinc-900/60"
          >
            <h3 className="text-xl font-extrabold text-black dark:text-white">{card.title}</h3>
            <p className="mt-3 text-zinc-600 dark:text-zinc-300">{card.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
