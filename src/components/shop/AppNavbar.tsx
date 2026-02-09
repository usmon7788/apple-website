import { Link } from '@tanstack/react-router'
import { Moon, ShoppingBag, Sun } from 'lucide-react'
import { uiText } from './i18n'
import { useStore } from './store'

export function AppNavbar() {
  const { theme, language, setLanguage, toggleTheme, cartCount } = useStore()
  const t = uiText[language]

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-black/70">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link to="/" className="text-xl font-black tracking-tight text-black dark:text-white">
          APPLE<span className="text-zinc-500">STORE</span>
        </Link>
        <nav className="flex items-center gap-2 rounded-full border border-black/10 bg-zinc-100 p-1 dark:border-white/10 dark:bg-zinc-900">
          <NavItem to="/" label={t.home} />
          <NavItem to="/products" label={t.products} />
          <NavItem to="/about" label={t.about} />
          <NavItem to="/cart" label={t.cart} />
        </nav>
        <div className="flex items-center gap-2">
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value as typeof language)}
            className="rounded-full border border-black/15 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-200"
            aria-label={t.language}
          >
            <option value="uz">UZ</option>
            <option value="en">EN</option>
            <option value="tr">TR</option>
            <option value="ru">RU</option>
            <option value="es">ES</option>
          </select>
          <button
            onClick={toggleTheme}
            className="btn-anim rounded-full border border-black/15 bg-white p-2 text-zinc-700 hover:bg-black hover:text-white dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-white dark:hover:text-black"
            aria-label={t.theme}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <Link
            to="/cart"
            className="btn-anim relative rounded-full bg-black p-2 text-white hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            aria-label={t.cart}
          >
            <ShoppingBag size={16} />
            <span className="absolute -right-1 -top-1 rounded-full bg-zinc-300 px-1.5 text-[10px] font-bold text-black dark:bg-zinc-700 dark:text-white">
              {cartCount}
            </span>
          </Link>
        </div>
      </div>
    </header>
  )
}

function NavItem({ to, label }: { to: '/' | '/products' | '/about' | '/cart'; label: string }) {
  return (
    <Link
      to={to}
      activeProps={{ className: 'bg-black text-white dark:bg-white dark:text-black' }}
      className="btn-anim rounded-full px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-black hover:text-white dark:text-zinc-200 dark:hover:bg-white dark:hover:text-black"
    >
      {label}
    </Link>
  )
}
