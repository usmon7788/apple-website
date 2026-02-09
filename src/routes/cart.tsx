import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { uiText } from '../components/shop/i18n'
import { useStore } from '../components/shop/store'

const price = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

type PaymentType = 'card' | 'cash'

const couriers = [
  'Usmon Nurmuhamedov',
  'Umar Nurmuhamedov',
  'Komila Nurmuhamedova',
  'Soliha Nurmuhamedova',
]

export const Route = createFileRoute('/cart')({
  component: CartPage,
})

function CartPage() {
  const { cart, language, increaseQty, decreaseQty, removeFromCart, clearCart, subtotal } = useStore()
  const t = uiText[language]
  const items = Object.values(cart)
  const navigate = useNavigate()

  const [showPayment, setShowPayment] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [method, setMethod] = useState<PaymentType | null>(null)
  const [selectedCourier, setSelectedCourier] = useState(couriers[0])

  const startCheckout = () => {
    if (items.length === 0) return
    setShowPayment(true)
  }

  const choosePayment = (value: PaymentType) => {
    setMethod(value)
    setSelectedCourier(couriers[Math.floor(Math.random() * couriers.length)])
    setShowPayment(false)
    setShowSuccess(true)
  }

  const finishOrder = async () => {
    setShowSuccess(false)
    clearCart()
    await navigate({ to: '/' })
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h1 className="text-3xl font-black sm:text-4xl">{t.cartTitle}</h1>
        {items.length > 0 ? (
          <button
            onClick={clearCart}
            className="btn-anim rounded-full border border-black/15 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-black hover:text-white dark:border-white/15 dark:text-zinc-200 dark:hover:bg-white dark:hover:text-black"
          >
            {t.clearCart}
          </button>
        ) : null}
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-black/20 p-10 text-center text-zinc-500 dark:border-white/20 dark:text-zinc-400">
          <p>{t.emptyCart}</p>
          <Link
            to="/products"
            className="btn-anim mt-5 inline-flex rounded-full bg-black px-5 py-2.5 text-sm font-bold text-white hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            {t.goShopping}
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {items.map((item) => (
            <article
              key={item.product.id}
              className="flex flex-col gap-4 rounded-3xl border border-black/10 bg-white p-4 sm:flex-row sm:items-center dark:border-white/10 dark:bg-zinc-900/70"
            >
              <img
                src={item.product.image}
                alt={item.product.name}
                className="h-24 w-full rounded-2xl object-cover sm:w-36"
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.src =
                    item.product.fallbackImage ?? 'https://placehold.co/600x420/111111/F5F5F5?text=Apple+Cart'
                }}
              />
              <div className="min-w-0 flex-1">
                <h2 className="truncate text-lg font-black">{item.product.name}</h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">{item.product.color}</p>
                <p className="mt-1 font-bold">{price.format(item.product.price)}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => decreaseQty(item.product.id)}
                  className="btn-anim rounded-lg border border-black/15 px-3 py-1 text-sm font-bold dark:border-white/15"
                >
                  -
                </button>
                <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                <button
                  onClick={() => increaseQty(item.product.id)}
                  className="btn-anim rounded-lg border border-black/15 px-3 py-1 text-sm font-bold dark:border-white/15"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => removeFromCart(item.product.id)}
                className="btn-anim rounded-full border border-black/15 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-black hover:text-white dark:border-white/15 dark:text-zinc-200 dark:hover:bg-white dark:hover:text-black"
              >
                {t.remove}
              </button>
            </article>
          ))}

          <div className="mt-2 rounded-3xl border border-black/10 bg-zinc-100 p-5 text-right dark:border-white/10 dark:bg-zinc-900/60">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{t.subtotal}</p>
            <p className="text-3xl font-black">{price.format(subtotal)}</p>
            <div className="mt-4 flex justify-end gap-2">
              <Link
                to="/products"
                className="btn-anim rounded-full border border-black/20 px-5 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-black hover:text-white dark:border-white/20 dark:text-zinc-200 dark:hover:bg-white dark:hover:text-black"
              >
                {t.goShopping}
              </Link>
              <button
                onClick={startCheckout}
                className="btn-anim rounded-full bg-black px-5 py-2.5 text-sm font-bold text-white hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
              >
                {t.checkout}
              </button>
            </div>
          </div>
        </div>
      )}

      {showPayment ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-3xl border border-white/20 bg-zinc-950 p-6 text-white">
            <h2 className="text-2xl font-black">{t.paymentTitle}</h2>
            <p className="mt-2 text-sm text-zinc-300">{t.paymentDesc}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button
                onClick={() => choosePayment('card')}
                className="btn-anim rounded-2xl bg-white px-4 py-3 text-sm font-bold text-black hover:bg-zinc-200"
              >
                {t.payByCard}
              </button>
              <button
                onClick={() => choosePayment('cash')}
                className="btn-anim rounded-2xl border border-white/25 px-4 py-3 text-sm font-bold text-white hover:bg-white hover:text-black"
              >
                {t.payByCash}
              </button>
            </div>
            <button
              onClick={() => setShowPayment(false)}
              className="btn-anim mt-4 w-full rounded-full border border-white/25 px-4 py-2 text-sm font-semibold hover:bg-white hover:text-black"
            >
              {t.close}
            </button>
          </div>
        </div>
      ) : null}

      {showSuccess ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-3xl border border-white/20 bg-zinc-950 p-6 text-white">
            <h2 className="text-2xl font-black">{t.checkoutSuccess}</h2>
            <p className="mt-2 text-sm text-zinc-300">{method === 'card' ? t.payByCard : t.payByCash}</p>
            <p className="mt-3 text-sm text-zinc-300">{t.pickupNote}</p>
            <p className="mt-2 text-sm font-semibold text-zinc-100">Dastavkachi: {selectedCourier}</p>
            <button
              onClick={finishOrder}
              className="btn-anim mt-5 w-full rounded-full bg-white px-4 py-2.5 text-sm font-bold text-black hover:bg-zinc-200"
            >
              {t.done}
            </button>
          </div>
        </div>
      ) : null}
    </main>
  )
}
