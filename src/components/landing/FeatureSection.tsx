type FeatureSectionProps = {
  copy: {
    kicker: string
    title: string
    description: string
    items: Array<{ title: string; desc: string }>
  }
}

export function FeatureSection({ copy }: FeatureSectionProps) {
  return (
    <section id="features" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">{copy.kicker}</p>
          <h2 className="mt-2 text-3xl font-black text-black sm:text-4xl dark:text-white">{copy.title}</h2>
        </div>
        <p className="max-w-md text-zinc-600 dark:text-zinc-300">{copy.description}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {copy.items.map((item, index) => (
          <article
            key={item.title}
            className="rounded-3xl border border-black/10 bg-zinc-100 p-6 shadow-lg shadow-black/5 dark:border-white/10 dark:bg-zinc-900/70"
          >
            <p className="text-xs font-extrabold tracking-[0.2em] text-zinc-500 dark:text-zinc-400">0{index + 1}</p>
            <h3 className="mt-2 text-2xl font-extrabold text-black dark:text-white">{item.title}</h3>
            <p className="mt-3 text-zinc-700 dark:text-zinc-300">{item.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
