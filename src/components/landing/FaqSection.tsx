type FaqSectionProps = {
  copy: {
    kicker: string
    title: string
    items: Array<{ q: string; a: string }>
  }
}

export function FaqSection({ copy }: FaqSectionProps) {
  return (
    <section id="faq" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">{copy.kicker}</p>
        <h2 className="mt-2 text-3xl font-black text-black sm:text-4xl dark:text-white">{copy.title}</h2>
      </div>
      <div className="space-y-4">
        {copy.items.map((item) => (
          <article
            key={item.q}
            className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900/60"
          >
            <h3 className="text-lg font-extrabold text-black dark:text-white">{item.q}</h3>
            <p className="mt-2 text-zinc-600 dark:text-zinc-300">{item.a}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
