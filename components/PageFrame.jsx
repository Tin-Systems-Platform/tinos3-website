import Header from "@/components/Header"
import Footer from "@/components/Footer"

export function PageFrame({ children, className = "" }) {
  return (
    <div className={`flex min-h-screen flex-col bg-zinc-950 text-zinc-100 ${className}`}>
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
        {children}
      </main>
      <footer className="border-t border-zinc-800 px-5 py-6 text-zinc-500 sm:px-8">
        <div className="mx-auto max-w-6xl"><Footer /></div>
      </footer>
    </div>
  )
}

export function PageHeading({ eyebrow, title, description, children }) {
  return (
    <header className="mb-10 max-w-3xl">
      {eyebrow && <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">{eyebrow}</p>}
      <h1 className="text-4xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-5xl">{title}</h1>
      {description && <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">{description}</p>}
      {children}
    </header>
  )
}

export const proseClassName = "prose prose-invert prose-zinc max-w-3xl text-zinc-300 prose-headings:tracking-tight prose-headings:text-white prose-h1:text-4xl prose-h2:mt-12 prose-h2:border-b prose-h2:border-zinc-800 prose-h2:pb-3 prose-a:text-cyan-300 prose-a:underline-offset-4 prose-strong:text-zinc-100 prose-code:text-lime-200 prose-pre:border prose-pre:border-zinc-800 prose-pre:bg-zinc-900"
