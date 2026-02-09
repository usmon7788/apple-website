import { createFileRoute } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { Headphones, Laptop, Smartphone } from 'lucide-react'
import type { ReactNode } from 'react'
import { ProductCard } from '../components/shop/ProductCard'
import { uiText } from '../components/shop/i18n'
import { useStore } from '../components/shop/store'
import { appleProducts } from '../data/appleProducts'

const categories = ['All', 'iPhone', 'Mac', 'iPad', 'Watch', 'Audio'] as const
type Category = (typeof categories)[number]
type DeviceMap = 'all' | 'phone' | 'notebook' | 'headphones'

export const Route = createFileRoute('/products')({
  component: ProductsPage,
})

function ProductsPage() {
  const { language } = useStore()
  const t = uiText[language]
  const [category, setCategory] = useState<Category>('All')
  const [deviceMap, setDeviceMap] = useState<DeviceMap>('all')
  const [query, setQuery] = useState('')

  const categoryLabel: Record<Category, string> = {
    All: t.categoryAll,
    iPhone: t.categoryPhone,
    Mac: t.categoryMac,
    iPad: t.categoryTablet,
    Watch: t.categoryWatch,
    Audio: t.categoryAudio,
  }

  const products = useMemo(() => {
    const byCategory =
      category === 'All' ? appleProducts : appleProducts.filter((item) => item.category === category)

    const byDevice =
      deviceMap === 'all'
        ? byCategory
        : byCategory.filter((item) => {
            if (deviceMap === 'phone') return item.category === 'iPhone'
            if (deviceMap === 'notebook') return item.category === 'Mac'
            return item.category === 'Audio'
          })

    const q = query.trim().toLowerCase()
    if (!q) return byDevice
    return byDevice.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.color.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q),
    )
  }, [category, deviceMap, query])

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="text-3xl font-black sm:text-4xl">{t.allProductsTitle}</h1>
        <div className="w-full max-w-md">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.search}
            className="w-full rounded-full border border-black/15 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 outline-none ring-0 transition focus:border-black dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-white"
          />
        </div>
      </div>

      <div className="mb-2 flex flex-wrap items-center gap-2">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => {
              setCategory(item)
              setDeviceMap('all')
            }}
            className={`btn-anim rounded-full px-4 py-2 text-sm font-semibold ${
              item === category
                ? 'bg-white text-black dark:bg-white dark:text-black'
                : 'border border-black/15 text-zinc-700 hover:bg-black hover:text-white dark:border-white/15 dark:text-zinc-200 dark:hover:bg-white dark:hover:text-black'
            }`}
          >
            {categoryLabel[item]}
          </button>
        ))}
      </div>
      <p className="mb-5 text-sm text-zinc-500 dark:text-zinc-400">Topildi: {products.length} ta</p>

      <section className="mb-8 rounded-3xl border border-black/10 bg-gradient-to-r from-zinc-100 to-white p-4 dark:border-white/10 dark:from-zinc-900 dark:to-zinc-950">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">{t.quickFilter}</p>
        <div className="grid gap-3 sm:grid-cols-3">
          <MapCard
            active={deviceMap === 'phone'}
            label={t.mapPhone}
            icon={<Smartphone size={18} />}
            onClick={() => setDeviceMap((prev) => (prev === 'phone' ? 'all' : 'phone'))}
          />
          <MapCard
            active={deviceMap === 'notebook'}
            label={t.mapNotebook}
            icon={<Laptop size={18} />}
            onClick={() => setDeviceMap((prev) => (prev === 'notebook' ? 'all' : 'notebook'))}
          />
          <MapCard
            active={deviceMap === 'headphones'}
            label={t.mapHeadphones}
            icon={<Headphones size={18} />}
            onClick={() => setDeviceMap((prev) => (prev === 'headphones' ? 'all' : 'headphones'))}
          />
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  )
}

function MapCard({
  active,
  label,
  icon,
  onClick,
}: {
  active: boolean
  label: string
  icon: ReactNode
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`btn-anim flex items-center justify-between rounded-2xl border px-4 py-3 text-left ${
        active
          ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black'
          : 'border-black/15 bg-white text-zinc-700 hover:bg-black hover:text-white dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-white dark:hover:text-black'
      }`}
    >
      <span className="text-sm font-semibold">{label}</span>
      <span>{icon}</span>
    </button>
  )
}
