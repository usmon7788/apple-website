import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { Product } from '../../data/appleProducts'
import type { Language } from './i18n'

type Theme = 'light' | 'dark'

type CartItem = {
  product: Product
  quantity: number
}

type StoreValue = {
  theme: Theme
  language: Language
  cart: Record<string, CartItem>
  cartCount: number
  subtotal: number
  setLanguage: (value: Language) => void
  toggleTheme: () => void
  addToCart: (product: Product) => void
  increaseQty: (productId: string) => void
  decreaseQty: (productId: string) => void
  removeFromCart: (productId: string) => void
  clearCart: () => void
}

const StoreContext = createContext<StoreValue | null>(null)

const THEME_KEY = 'apple-store-theme'
const LANG_KEY = 'apple-store-language'
const CART_KEY = 'apple-store-cart'

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light')
  const [language, setLanguage] = useState<Language>('uz')
  const [cart, setCart] = useState<Record<string, CartItem>>({})
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_KEY) as Theme | null
    const savedLanguage = localStorage.getItem(LANG_KEY) as Language | null
    const savedCart = localStorage.getItem(CART_KEY)

    if (savedTheme === 'light' || savedTheme === 'dark') setTheme(savedTheme)
    if (savedLanguage) setLanguage(savedLanguage)
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart) as Record<string, CartItem>)
      } catch {
        setCart({})
      }
    }

    setHydrated(true)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    if (!hydrated) return
    localStorage.setItem(THEME_KEY, theme)
    localStorage.setItem(LANG_KEY, language)
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart, theme, language, hydrated])

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const current = prev[product.id]
      return {
        ...prev,
        [product.id]: {
          product,
          quantity: current ? current.quantity + 1 : 1,
        },
      }
    })
  }

  const increaseQty = (productId: string) => {
    setCart((prev) => {
      const current = prev[productId]
      if (!current) return prev
      return {
        ...prev,
        [productId]: { ...current, quantity: current.quantity + 1 },
      }
    })
  }

  const decreaseQty = (productId: string) => {
    setCart((prev) => {
      const current = prev[productId]
      if (!current) return prev
      if (current.quantity <= 1) {
        const clone = { ...prev }
        delete clone[productId]
        return clone
      }
      return {
        ...prev,
        [productId]: { ...current, quantity: current.quantity - 1 },
      }
    })
  }

  const removeFromCart = (productId: string) => {
    setCart((prev) => {
      const clone = { ...prev }
      delete clone[productId]
      return clone
    })
  }

  const clearCart = () => setCart({})

  const cartCount = useMemo(
    () => Object.values(cart).reduce((acc, item) => acc + item.quantity, 0),
    [cart],
  )
  const subtotal = useMemo(
    () => Object.values(cart).reduce((acc, item) => acc + item.product.price * item.quantity, 0),
    [cart],
  )

  const value: StoreValue = {
    theme,
    language,
    cart,
    cartCount,
    subtotal,
    setLanguage,
    toggleTheme: () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light')),
    addToCart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore must be used within StoreProvider')
  return context
}
