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
  "inline-flex items-center justify-center rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700"

const Header = () => {
  return (
    <header className="absolute inset-x-0 top-0 z-10 flex h-16 items-center bg-zinc-800 px-4">
      <Link href="/" className="text-2xl font-bold text-white">
        Tinos3
      </Link>

      <nav
        id="header-buttons"
        aria-label="Main navigation"
        className="ml-auto hidden items-center gap-3 xl:flex"
      >
        {navigation.map(({ label, href }) => (
          <Link key={href} href={href} className={linkClassName}>
            {label}
          </Link>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-2 xl:hidden">
        <Link href="/feedback" className={linkClassName}>
          Feedback
        </Link>
        <details className="relative">
          <summary className={`${linkClassName} cursor-pointer list-none`}>
            Menu
          </summary>
          <nav
            aria-label="Main navigation"
            className="absolute right-0 top-full mt-2 grid min-w-56 gap-2 rounded-lg bg-zinc-800 p-3 shadow-lg"
          >
            {navigation.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="rounded px-3 py-2 text-white hover:bg-zinc-700"
              >
                {label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  )
}

export default Header
