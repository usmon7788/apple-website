const heroImages = [
  'https://images.unsplash.com/photo-1592286665065-7dbd5b88588b?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1603899122634-f086ca5f5ddd?auto=format&fit=crop&w=1200&q=80',
]

type HeroSectionProps = {
  copy: {
    badge: string
    title: string
    subtitle: string
    description: string
    primaryAction: string
    secondaryAction: string
  }
  onPrimaryAction: () => void
  onSecondaryAction: () => void
}

export function HeroSection({ copy, onPrimaryAction, onSecondaryAction }: HeroSectionProps) {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,#ffffff_0,#f4f4f5_40%),linear-gradient(140deg,#fafafa_0,#e4e4e7_50%,#f5f5f5_100%)] dark:bg-[radial-gradient(circle_at_20%_20%,#27272a_0,#000_40%),linear-gradient(140deg,#09090b_0,#18181b_50%,#000_100%)]" />
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-20">
        <div>
          <p className="mb-3 inline-block rounded-full border border-black/20 bg-white px-3 py-1 text-xs font-bold tracking-wide text-zinc-700 dark:border-white/20 dark:bg-black/20 dark:text-zinc-200">
            {copy.badge}
          </p>
          <h1 className="text-4xl font-black leading-tight text-black sm:text-5xl lg:text-6xl dark:text-white">
            {copy.title}
            <span className="block text-zinc-500 dark:text-zinc-300">{copy.subtitle}</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-700 sm:text-lg dark:text-zinc-300">
            {copy.description}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={onPrimaryAction}
              className="rounded-full bg-black px-6 py-3 text-sm font-bold text-white transition hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            >
              {copy.primaryAction}
            </button>
            <button
              onClick={onSecondaryAction}
              className="rounded-full border border-black/20 bg-white px-6 py-3 text-sm font-bold text-zinc-700 transition hover:bg-black hover:text-white dark:border-white/20 dark:bg-black/20 dark:text-zinc-200 dark:hover:bg-white dark:hover:text-black"
            >
              {copy.secondaryAction}
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {heroImages.map((src, index) => (
            <div
              key={src}
              className={`overflow-hidden rounded-3xl shadow-xl shadow-slate-900/10 ${
                index === 0 ? 'col-span-2 aspect-[16/8]' : 'aspect-[4/5]'
              }`}
            >
              <img
                src={src}
                alt={`Apple showcase ${index + 1}`}
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
