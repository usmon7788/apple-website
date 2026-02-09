const gallery = [
  'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1512054502232-10a0a035d672?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1603899122634-f086ca5f5ddd?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1200&q=80',
]

type GallerySectionProps = {
  copy: {
    kicker: string
    title: string
  }
}

export function GallerySection({ copy }: GallerySectionProps) {
  return (
    <section id="gallery" className="bg-black py-16 text-white">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-400">{copy.kicker}</p>
          <h2 className="mt-2 text-3xl font-black sm:text-4xl">{copy.title}</h2>
        </div>
        <div className="grid auto-rows-[200px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map((src, index) => (
            <div
              key={src}
              className={`overflow-hidden rounded-2xl border border-white/10 ${
                index % 3 === 0 ? 'sm:col-span-2' : ''
              }`}
            >
              <img
                src={src}
                alt={`Apple gallery ${index + 1}`}
                className="h-full w-full object-cover transition duration-500 hover:scale-110"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
