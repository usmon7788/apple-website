const products = [
  {
    name: 'iPhone 16 Pro',
    color: 'Black Titanium',
    price: '$1099',
    image:
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'iPhone 16',
    color: 'White',
    price: '$899',
    image:
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'iPhone 15 Pro Max',
    color: 'Graphite',
    price: '$1199',
    image:
      'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'iPhone SE',
    color: 'White',
    price: '$499',
    image:
      'https://images.unsplash.com/photo-1533227268428-f9ed0900fb3b?auto=format&fit=crop&w=1000&q=80',
  },
]

type ProductsSectionProps = {
  isOpen: boolean
  selectedProduct: string
  copy: {
    kicker: string
    title: string
    description: string
    showProducts: string
    hideProducts: string
    view: string
    add: string
    selected: string
  }
  onToggleOpen: () => void
  onViewProduct: (name: string) => void
  onAddToCart: () => void
}

export function ProductsSection({
  isOpen,
  selectedProduct,
  copy,
  onToggleOpen,
  onViewProduct,
  onAddToCart,
}: ProductsSectionProps) {
  return (
    <section id="products" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">{copy.kicker}</p>
          <h2 className="mt-2 text-3xl font-black text-black sm:text-4xl dark:text-white">{copy.title}</h2>
          <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-300">{copy.description}</p>
        </div>
        <button
          onClick={onToggleOpen}
          className="rounded-full border border-black/20 px-5 py-2 text-sm font-bold text-zinc-700 transition hover:bg-black hover:text-white dark:border-white/20 dark:text-zinc-200 dark:hover:bg-white dark:hover:text-black"
        >
          {isOpen ? copy.hideProducts : copy.showProducts}
        </button>
      </div>

      {isOpen ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <article
                key={product.name}
                className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-lg shadow-black/5 dark:border-white/10 dark:bg-zinc-900/70"
              >
                <div className="aspect-[4/5] overflow-hidden bg-zinc-100 dark:bg-zinc-950">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="space-y-2 p-4">
                  <h3 className="text-lg font-extrabold text-black dark:text-white">{product.name}</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300">{product.color}</p>
                  <p className="text-xl font-black text-black dark:text-white">{product.price}</p>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => onViewProduct(product.name)}
                      className="rounded-full border border-black/20 px-3 py-2 text-xs font-bold text-zinc-700 transition hover:bg-black hover:text-white dark:border-white/20 dark:text-zinc-200 dark:hover:bg-white dark:hover:text-black"
                    >
                      {copy.view}
                    </button>
                    <button
                      onClick={onAddToCart}
                      className="rounded-full bg-black px-3 py-2 text-xs font-bold text-white transition hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                    >
                      {copy.add}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-black/10 bg-zinc-50 p-4 text-sm font-semibold text-zinc-700 dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-200">
            {copy.selected}: {selectedProduct}
          </div>
        </>
      ) : null}
    </section>
  )
}
