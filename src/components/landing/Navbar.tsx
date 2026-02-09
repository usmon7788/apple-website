import type { LanguageCode, ThemeMode } from './content'

type NavbarProps = {
  copy: {
    about: string
    gallery: string
    features: string
    faq: string
    products: string
    buyNow: string
    language: string
    theme: string
    themeLight: string
    themeDark: string
    cart: string
  }
  theme: ThemeMode
  language: LanguageCode
  cartCount: number
  onToggleTheme: () => void
  onLanguageChange: (value: LanguageCode) => void
  onBuyNow: () => void
}

const languageOptions: Array<{ code: LanguageCode; label: string }> = [
  { code: 'uz', label: "O'zbek" },
  { code: 'en', label: 'English' },
  { code: 'tr', label: 'Turkce' },
  { code: 'ru', label: 'Russkiy' },
  { code: 'es', label: 'Espanol' },
]

export function Navbar({
  copy,
  theme,
  language,
  cartCount,
  onToggleTheme,
  onLanguageChange,
  onBuyNow,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-black/70">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#top" className="text-xl font-black tracking-tight text-black dark:text-white">
          APPL<span className="text-zinc-500 dark:text-zinc-300">AURA</span>
        </a>
        <nav className="hidden items-center gap-5 text-sm font-semibold text-zinc-700 md:flex dark:text-zinc-300">
          <a href="#about" className="transition hover:text-black dark:hover:text-white">
            {copy.about}
          </a>
          <a href="#gallery" className="transition hover:text-black dark:hover:text-white">
            {copy.gallery}
          </a>
          <a href="#features" className="transition hover:text-black dark:hover:text-white">
            {copy.features}
          </a>
          <a href="#products" className="transition hover:text-black dark:hover:text-white">
            {copy.products}
          </a>
          <a href="#faq" className="transition hover:text-black dark:hover:text-white">
            {copy.faq}
          </a>
        </nav>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-black/20 px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-white/20 dark:text-zinc-300">
            {copy.cart}: {cartCount}
          </span>
          <label className="flex items-center gap-2 rounded-full border border-black/20 px-3 py-2 text-xs dark:border-white/20">
            <span className="text-zinc-600 dark:text-zinc-300">{copy.language}</span>
            <select
              value={language}
              onChange={(event) => onLanguageChange(event.target.value as LanguageCode)}
              className="bg-transparent text-zinc-900 outline-none dark:text-zinc-100"
            >
              {languageOptions.map((option) => (
                <option key={option.code} value={option.code} className="text-black">
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <button
            onClick={onToggleTheme}
            className="rounded-full border border-black/20 px-3 py-2 text-xs font-semibold text-zinc-700 transition hover:bg-black hover:text-white dark:border-white/20 dark:text-zinc-200 dark:hover:bg-white dark:hover:text-black"
          >
            {copy.theme}: {theme === 'dark' ? copy.themeDark : copy.themeLight}
          </button>
          <button
            onClick={onBuyNow}
            className="rounded-full bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            {copy.buyNow}
          </button>
        </div>
      </div>
    </header>
  )
}
