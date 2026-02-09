import { Link } from '@tanstack/react-router'

export function AppFooter() {
  return (
    <footer className="border-t border-black/10 bg-white py-10 dark:border-white/10 dark:bg-black">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-black text-black dark:text-white">APPLESTORE UZ</p>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Apple mahsulotlarini qulay, tez va ishonchli xarid qiling.
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              to="/products"
              className="btn-anim rounded-full bg-black px-5 py-2.5 text-sm font-bold text-white hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            >
              Mahsulotlarni ko`rish
            </Link>
            <Link
              to="/about"
              className="btn-anim rounded-full border border-black/20 px-5 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-black hover:text-white dark:border-white/20 dark:text-zinc-200 dark:hover:bg-white dark:hover:text-black"
            >
              Biz haqimizda
            </Link>
          </div>
        </div>

        <div className="mt-7 border-t border-black/10 pt-4 text-xs text-zinc-500 dark:border-white/10 dark:text-zinc-400">
          2026 AppleStore Showcase. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
