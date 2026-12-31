import React from 'react'
import Link from "next/link"

const navigation = [
  { label: "Download", href: "/download" },
  { label: "Contributing Guidelines", href: "/contributing-guidelines" },
  { label: "News", href: "/news" },
  { label: "Stats", href: "/stats" },
  { label: "Issues", href: "/issues" },
  { label: "Tutorials", href: "/cosmos-tutorials" },
  { label: "Help", href: "/help" },
  { label: "Proposals", href: "/proposals" },
  { label: "Feedback", href: "/feedback" },
]

const linkClassName =
  "inline-flex items-center justify-center rounded-md px-2.5 py-2 text-xs font-semibold text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"

const Header = () => {
  return (
    <header className="absolute inset-x-0 top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/90 px-5 backdrop-blur-xl sm:px-8">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center gap-5">
      <Link href="/" className="shrink-0 text-xl font-bold tracking-tight text-white">
        Tinos<span className="text-cyan-300">3</span>
      </Link>

      <nav
        id="header-buttons"
        aria-label="Main navigation"
        className="ml-auto hidden items-center gap-0.5 xl:flex"
      >
        {navigation.map(({ label, href }) => (
          <Link key={href} href={href} className={linkClassName}>
            {label}
          </Link>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-2 xl:hidden">
        <details className="relative">
            <summary className="inline-flex cursor-pointer list-none items-center rounded-md border border-zinc-700 px-3 py-2 text-sm font-semibold text-zinc-200 hover:border-zinc-500 hover:bg-zinc-900">
            Menu
          </summary>
          <nav
            aria-label="Main navigation"
            className="absolute right-5 top-full mt-2 grid max-h-[calc(100vh-5rem)] min-w-56 gap-1 overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-900 p-2 shadow-2xl sm:right-8"
          >
            {navigation.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="rounded-lg px-3 py-2.5 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white"
              >
                {label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
      </div>
    </header>
  )
}

export default Header
