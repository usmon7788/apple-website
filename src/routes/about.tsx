import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6">
      <section className="rounded-[2rem] border border-black/10 bg-white p-8 shadow-xl shadow-black/5 dark:border-white/10 dark:bg-zinc-900/70 sm:p-12">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">Biz haqimizda</p>
        <h1 className="mt-3 text-4xl font-black sm:text-5xl">Apple mahsulotlarini ishonch bilan xarid qiling</h1>
        <p className="mt-5 max-w-3xl text-zinc-600 dark:text-zinc-300">
          Bizning maqsadimiz oddiy: siz qidirayotgan Apple qurilmasini eng tez va eng qulay yo`l bilan topdirish.
          Har bir mahsulot tekshirilgan, narxlar muntazam yangilanadi, chegirmalar esa real va foydali.
          Savat tizimi orqali buyurtmani 1-2 qadamda yakunlaysiz.
        </p>
        <p className="mt-3 max-w-3xl text-zinc-600 dark:text-zinc-300">
          Agar sifat, tezlik va ishonch siz uchun muhim bo`lsa, bu store aynan siz uchun qurilgan.
          Hozir katalogga o`ting va o`zingizga mos iPhone yoki boshqa Apple mahsulotini tanlang.
        </p>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        <article className="rounded-3xl border border-black/10 bg-zinc-100 p-6 dark:border-white/10 dark:bg-zinc-900/70">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">Ishonch</p>
          <h2 className="mt-2 text-xl font-black">Faqat tekshirilgan mahsulot</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            Har bir model sifat nazoratidan o`tadi. Siz oladigan mahsulot tasodifiy emas, kafolatlangan tanlov.
          </p>
        </article>
        <article className="rounded-3xl border border-black/10 bg-zinc-100 p-6 dark:border-white/10 dark:bg-zinc-900/70">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">Narx</p>
          <h2 className="mt-2 text-xl font-black">Chegirmalar doim faol</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            Asosiy modellarda maxsus foizli chegirmalar qo`shilgan. Yangi narx va eski narx birga ko`rinadi.
          </p>
        </article>
        <article className="rounded-3xl border border-black/10 bg-zinc-100 p-6 dark:border-white/10 dark:bg-zinc-900/70">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">Qulaylik</p>
          <h2 className="mt-2 text-xl font-black">Tez buyurtma, tez natija</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            Qidiruv, filter va savat boshqaruvi yengil. Kerakli mahsulotni topish uchun ortiqcha vaqt ketmaydi.
          </p>
        </article>
      </section>
    </main>
  )
}
