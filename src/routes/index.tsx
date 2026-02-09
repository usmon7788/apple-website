import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { ProductCard } from '../components/shop/ProductCard'
import { uiText } from '../components/shop/i18n'
import { useStore } from '../components/shop/store'
import { featuredProducts } from '../data/appleProducts'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const { language } = useStore()
  const t = uiText[language]
  const [showSplash, setShowSplash] = useState(true)
  const [wordIndex, setWordIndex] = useState(0)
  const words = ['Hello', 'Salom', 'Merhaba', 'Hola', 'Privet']

  useEffect(() => {
    const rotate = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length)
    }, 450)

    const done = setTimeout(() => {
      setShowSplash(false)
    }, 2300)

    return () => {
      clearInterval(rotate)
      clearTimeout(done)
    }
  }, [])

  return (
    <>
      {showSplash ? <Splash word={words[wordIndex]} /> : null}

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_20%,#e0f2fe_0,#ffffff_38%),radial-gradient(circle_at_90%_0%,#dcfce7_0,#ffffff_35%),linear-gradient(140deg,#f8fafc_0,#ffffff_45%,#eef2ff_100%)] dark:bg-[radial-gradient(circle_at_20%_20%,#1f2937_0,#000_45%),linear-gradient(140deg,#09090b_0,#18181b_45%,#000_100%)]" />
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:py-24">
            <div className="max-w-2xl">
              <p className="mb-3 inline-block rounded-full border border-black/20 bg-white/70 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-zinc-700 dark:border-white/20 dark:bg-black/30 dark:text-zinc-300">
                Apple Premium Multi-Page
              </p>
              <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">{t.heroTitle}</h1>
              <p className="mt-4 text-base text-zinc-600 sm:text-lg dark:text-zinc-300">{t.heroDesc}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/products"
                  className="btn-anim inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-bold text-white hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                >
                  {t.shopNow} <ArrowRight size={16} />
                </Link>
                <Link
                  to="/products"
                  className="btn-anim rounded-full border border-black/20 px-6 py-3 text-sm font-bold text-zinc-700 hover:bg-black hover:text-white dark:border-white/20 dark:text-zinc-200 dark:hover:bg-white dark:hover:text-black"
                >
                  {t.viewAll}
                </Link>
              </div>
            </div>
            <div className="grid w-full grid-cols-2 gap-3 lg:max-w-xl">
              <img
                src="https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=900&q=80"
                alt="Apple phone"
                className="col-span-2 aspect-[16/8] w-full rounded-3xl object-cover"
                onError={(event) => {
                  event.currentTarget.src = 'https://placehold.co/1200x700/f3f4f6/111111?text=Apple+iPhone'
                }}
              />
              <img
                src="https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=900&q=80"
                alt="Apple phone close"
                className="aspect-[4/5] w-full rounded-3xl object-cover"
                onError={(event) => {
                  event.currentTarget.src = 'https://placehold.co/900x1100/e0f2fe/111111?text=iPhone'
                }}
              />
              <img
                src="https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=900&q=80"
                alt="Apple phone camera"
                className="aspect-[4/5] w-full rounded-3xl object-cover"
                onError={(event) => {
                  event.currentTarget.src = 'https://placehold.co/900x1100/dcfce7/111111?text=iPhone+Pro'
                }}
              />
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="text-3xl font-black sm:text-4xl">{t.home}</h2>
            <Link
              to="/products"
              className="text-sm font-bold text-zinc-600 underline decoration-zinc-400 underline-offset-4 hover:text-black dark:text-zinc-300 dark:hover:text-white"
            >
              {t.viewAll}
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="bg-black py-14">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h3 className="text-2xl font-black text-white sm:text-3xl">{t.promos}</h3>
              <Link
                to="/products"
                className="btn-anim rounded-full border border-white/30 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-white hover:text-black"
              >
                {t.discover}
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <PhonePromoCard
                title={t.promoOneTitle}
                desc={t.promoOneDesc}
                image="https://images.unsplash.com/photo-1592286927505-1def25115558?auto=format&fit=crop&w=1000&q=80"
              />
              <PhonePromoCard
                title={t.promoTwoTitle}
                desc={t.promoTwoDesc}
                image="https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1000&q=80"
              />
              <PhonePromoCard
                title={t.promoThreeTitle}
                desc={t.promoThreeDesc}
                image="https://images.unsplash.com/photo-1574672280600-4f63a727cce3?auto=format&fit=crop&w=1000&q=80"
              />
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
          <div className="rounded-[2rem] border border-black/10 bg-gradient-to-r from-zinc-100 via-white to-zinc-100 p-8 dark:border-white/10 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-900">
            <h3 className="text-2xl font-black sm:text-3xl">{t.homeExtraTitle}</h3>
            <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-300">{t.homeExtraDesc}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <FeaturePill icon={<Truck size={18} />} label="Fast Delivery" />
              <FeaturePill icon={<ShieldCheck size={18} />} label="Secure Payment" />
              <FeaturePill icon={<Sparkles size={18} />} label="Premium Support" />
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

function Splash({ word }: { word: string }) {
  return (
    <div className="hello-splash fixed inset-0 z-[120] flex items-center justify-center bg-black text-white">
      <p className="hello-word text-5xl font-black tracking-tight sm:text-7xl">{word}</p>
    </div>
  )
}

function PhonePromoCard({ title, desc, image }: { title: string; desc: string; image: string }) {
  return (
    <article className="card-anim overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 p-4">
      <div className="aspect-[5/4] overflow-hidden rounded-2xl bg-black">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
          onError={(event) => {
            event.currentTarget.src = 'https://placehold.co/900x700/111111/F5F5F5?text=iPhone'
          }}
        />
      </div>
      <h4 className="mt-4 text-lg font-black text-white">{title}</h4>
      <p className="mt-1 text-sm text-zinc-300">{desc}</p>
    </article>
  )
}

function FeaturePill({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm font-semibold text-zinc-700 dark:border-white/10 dark:bg-zinc-900/80 dark:text-zinc-200">
      {icon}
      <span>{label}</span>
    </div>
  )
}

