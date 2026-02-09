import type { Product } from '../../data/appleProducts'
import { uiText } from './i18n'
import { useStore } from './store'

const price = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export function ProductCard({ product }: { product: Product }) {
  const { cart, addToCart, increaseQty, decreaseQty, removeFromCart, language } = useStore()
  const t = uiText[language]
  const item = cart[product.id]

  return (
    <article className="card-anim overflow-hidden rounded-3xl border border-black/10 bg-white shadow-lg shadow-black/5 dark:border-white/10 dark:bg-zinc-900/80">
      <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100 dark:bg-zinc-950">
        {product.discountPercent ? (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white">
            -{product.discountPercent}%
          </span>
        ) : null}
        <img
          src={product.image}
          alt={`${product.name} ${product.color}`}
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
          loading="lazy"
          onError={(event) => {
            const target = event.currentTarget
            if (product.fallbackImage && target.src !== product.fallbackImage) {
              target.src = product.fallbackImage
              return
            }
            target.src = 'https://placehold.co/1200x1400/111111/F5F5F5?text=Apple+Product'
          }}
        />
      </div>
      <div className="space-y-2 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">{product.category}</p>
        <h3 className="text-lg font-black text-black dark:text-white">{product.name}</h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">{product.color}</p>
        <div className="flex items-center gap-2">
          <p className="text-xl font-black text-black dark:text-white">{price.format(product.price)}</p>
          {product.oldPrice ? (
            <p className="text-sm font-semibold text-zinc-400 line-through">{price.format(product.oldPrice)}</p>
          ) : null}
        </div>

        {!item ? (
          <button
            onClick={() => addToCart(product)}
            className="btn-anim mt-2 w-full rounded-full bg-black px-3 py-2 text-sm font-bold text-white hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            {t.add}
          </button>
        ) : (
          <div className="mt-2 space-y-2">
            <div className="flex items-center justify-between rounded-xl border border-black/10 px-2 py-1 dark:border-white/10">
              <button
                onClick={() => decreaseQty(product.id)}
                className="btn-anim rounded-lg px-2 py-1 text-sm font-bold text-zinc-700 hover:bg-zinc-200 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                -
              </button>
              <span className="text-sm font-bold">{item.quantity}</span>
              <button
                onClick={() => increaseQty(product.id)}
                className="btn-anim rounded-lg px-2 py-1 text-sm font-bold text-zinc-700 hover:bg-zinc-200 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                +
              </button>
            </div>
            <button
              onClick={() => removeFromCart(product.id)}
              className="btn-anim w-full rounded-full border border-black/15 px-3 py-2 text-xs font-semibold text-zinc-600 hover:bg-zinc-100 dark:border-white/15 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {t.remove}
            </button>
          </div>
        )}
      </div>
    </article>
  )
}
