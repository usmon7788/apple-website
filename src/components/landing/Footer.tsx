type FooterProps = {
  copy: {
    rights: string
    tagline: string
  }
}

export function Footer({ copy }: FooterProps) {
  return (
    <footer id="contact" className="border-t border-black/10 bg-white py-8 dark:border-white/10 dark:bg-black">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-zinc-500 sm:flex-row sm:px-6 dark:text-zinc-400">
        <p>{copy.rights}</p>
        <p>{copy.tagline}</p>
      </div>
    </footer>
  )
}
