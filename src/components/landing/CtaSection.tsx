type CtaSectionProps = {
  copy: {
    kicker: string
    title: string
    description: string
    primaryAction: string
    secondaryAction: string
  }
  onPrimaryAction: () => void
  onSecondaryAction: () => void
}

export function CtaSection({ copy, onPrimaryAction, onSecondaryAction }: CtaSectionProps) {
  return (
    <section className="px-4 py-16 sm:px-6">
      <div className="mx-auto w-full max-w-6xl rounded-[2rem] bg-black p-8 text-white sm:p-12">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-400">{copy.kicker}</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-black sm:text-4xl">{copy.title}</h2>
        <p className="mt-4 max-w-2xl text-zinc-300">{copy.description}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button
            onClick={onPrimaryAction}
            className="rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition hover:bg-zinc-200"
          >
            {copy.primaryAction}
          </button>
          <button
            onClick={onSecondaryAction}
            className="rounded-full border border-white/30 px-6 py-3 text-sm font-bold transition hover:bg-white/10"
          >
            {copy.secondaryAction}
          </button>
        </div>
      </div>
    </section>
  )
}
