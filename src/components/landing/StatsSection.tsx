type StatsSectionProps = {
  items: Array<{ value: string; label: string }>
}

export function StatsSection({ items }: StatsSectionProps) {
  return (
    <section className="bg-gradient-to-r from-black via-zinc-900 to-black py-14 text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="rounded-2xl border border-white/20 bg-white/5 p-6 text-center">
            <p className="text-4xl font-black">{item.value}</p>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-white/90">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
