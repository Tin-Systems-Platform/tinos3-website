import Link from "next/link"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

const features = [
  {
    number: "01",
    title: "Graphical desktop",
    description: "A graphical desktop environment at the heart of the experience.",
    accent: "text-cyan-300",
  },
  {
    number: "02",
    title: "Lua-powered shell",
    description: "A shell powered by Lua for working directly with the system.",
    accent: "text-lime-300",
  },
  {
    number: "03",
    title: "Networking",
    description: "Networking support built into the operating system.",
    accent: "text-violet-300",
  },
  {
    number: "04",
    title: "Audio support",
    description: "Audio support as part of the Tinos3 platform.",
    accent: "text-orange-300",
  },
  {
    number: "05",
    title: "Developer APIs and tooling",
    description: "APIs and tools for exploring and developing with Tinos3.",
    accent: "text-sky-300",
  },
]

const technologies = [
  {
    name: "C#",
    description: "A core language in the Tinos3 stack.",
    accent: "border-cyan-300/40",
  },
  {
    name: "Lua 5.5",
    description: "The language behind the Tinos3 shell.",
    accent: "border-lime-300/40",
  },
  {
    name: "Cosmos",
    description: "The operating-system development framework.",
    accent: "border-violet-300/40",
  },
]

const destinations = [
  {
    number: "01",
    title: "Downloads",
    description: "Get the latest Tinos3 images.",
    href: "/download",
    accent: "text-cyan-300",
  },
  {
    number: "02",
    title: "Documentation",
    description: "Browse help and project guides.",
    href: "/help",
    accent: "text-lime-300",
  },
  {
    number: "03",
    title: "Proposals",
    description: "Explore the project’s proposals.",
    href: "/proposals",
    accent: "text-violet-300",
  },
  {
    number: "04",
    title: "Feedback",
    description: "Share ideas and help improve Tinos3.",
    href: "/feedback",
    accent: "text-orange-300",
  },
]

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 leading-7 text-zinc-400">{description}</p>
      )}
    </div>
  )
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
    >
      <path
        d="M4.167 10h11.666m0 0-5-5m5 5-5 5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Header />

      <main>
        <section className="relative isolate overflow-hidden border-b border-zinc-800/80 px-5 pb-20 pt-32 sm:px-8 sm:pb-28 sm:pt-36 lg:pb-32">
          <div
            aria-hidden="true"
            className="absolute -right-40 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-cyan-400/[0.08] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-48 left-1/4 -z-10 h-96 w-96 rounded-full bg-lime-300/[0.05] blur-3xl"
          />

          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <p className="mb-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-zinc-400">
                <span className="h-px w-8 bg-lime-300" />
                Tinos3 / Operating system
              </p>
              <h1 className="max-w-4xl text-5xl font-bold leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl xl:text-8xl">
                An OS powered by{" "}
                <span className="text-cyan-300">Lua, C#</span> and{" "}
                <span className="text-lime-300">determination.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
                Tinos3 brings a graphical desktop, a Lua-powered shell, and
                developer tools together in an operating-system project built
                with C#, Lua 5.5, and Cosmos.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/download"
                  className="group inline-flex items-center gap-3 rounded-lg bg-lime-300 px-5 py-3 font-bold text-zinc-950 transition-colors hover:bg-lime-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-200 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 motion-reduce:transition-none"
                >
                  Download Tinos3
                  <ArrowIcon />
                </Link>
                <a
                  href="https://github.com/Tin-Systems-Platform/Tinos3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-lg border border-zinc-700 px-5 py-3 font-bold text-white transition-colors hover:border-zinc-500 hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 motion-reduce:transition-none"
                >
                  GitHub
                  <ArrowIcon />
                </a>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="relative mx-auto flex aspect-square w-full max-w-[420px] items-center justify-center"
            >
              <div className="absolute inset-[7%] rounded-full border border-cyan-300/20" />
              <div className="absolute inset-[17%] rotate-45 rounded-[2.5rem] border border-lime-300/20" />
              <div className="absolute inset-[27%] -rotate-12 rounded-[2rem] border border-zinc-700/80 bg-zinc-900/70 shadow-2xl shadow-cyan-950/40" />
              <div className="absolute left-[12%] top-[25%] h-3 w-3 rounded-full bg-lime-300 shadow-[0_0_24px_rgba(190,242,100,0.8)]" />
              <div className="absolute bottom-[19%] right-[15%] h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_20px_rgba(103,232,249,0.8)]" />
              <div className="relative text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/40 bg-cyan-300/10 text-2xl font-black tracking-tighter text-cyan-200">
                  T3
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-zinc-500">
                  Tinos3
                </p>
                <p className="mt-2 text-sm text-zinc-300">
                  Made to be explored.
                </p>
              </div>
              <div className="absolute left-0 top-[58%] rounded-md border border-zinc-700 bg-zinc-900/90 px-3 py-2 font-mono text-[10px] tracking-wide text-lime-200 shadow-xl">
                LUA_SHELL
              </div>
              <div className="absolute right-0 top-[34%] rounded-md border border-zinc-700 bg-zinc-900/90 px-3 py-2 font-mono text-[10px] tracking-wide text-cyan-200 shadow-xl">
                DESKTOP
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Built into Tinos3"
              title="A system with room to explore."
              description="A graphical environment, system capabilities, and developer-facing tools form the foundation of Tinos3."
            />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <article
                  key={feature.number}
                  className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition duration-300 hover:-translate-y-1 hover:border-zinc-600 hover:bg-zinc-900 motion-reduce:transition-none"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <span className={`font-mono text-sm ${feature.accent}`}>
                      {feature.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full bg-current ${feature.accent} opacity-80`}
                    />
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-zinc-800/80 bg-zinc-900/30 px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Under the hood"
              title="Three parts of the stack."
              description="Tinos3 brings together familiar tools and a purpose-built operating-system framework."
            />
            <div className="grid gap-3 md:grid-cols-3">
              {technologies.map((technology, index) => (
                <article
                  key={technology.name}
                  className={`rounded-xl border-l-2 ${technology.accent} bg-zinc-950/70 p-6 sm:p-8`}
                >
                  <p className="font-mono text-xs text-zinc-500">
                    STACK / 0{index + 1}
                  </p>
                  <h3 className="mt-5 text-3xl font-bold tracking-tight text-white">
                    {technology.name}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">
                    {technology.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Development"
              title="See where Tinos3 is headed."
              description="Follow releases, planned work, and the proposals shaping the project."
            />
            <div className="grid gap-3 lg:grid-cols-[1.1fr_0.95fr_0.95fr]">
              <a
                href="https://github.com/Tin-Systems-Platform/Tinos3/releases/tag/v0.2"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-cyan-300/30 bg-cyan-300/[0.06] p-6 transition duration-300 hover:border-cyan-300/60 hover:bg-cyan-300/[0.09] motion-reduce:transition-none sm:p-7"
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">
                  Current release
                </p>
                <h3 className="mt-5 text-3xl font-bold text-white">
                  Tinos3 v0.2
                </h3>
                <p className="mt-2 text-sm text-zinc-400">
                  Published December 27, 2026
                </p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-cyan-200">
                  View release <ArrowIcon />
                </span>
              </a>

              <a
                href="https://github.com/Tin-Systems-Platform/Tinos3/milestones"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition duration-300 hover:border-zinc-600 hover:bg-zinc-900 motion-reduce:transition-none sm:p-7"
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-lime-200">
                  Roadmap
                </p>
                <h3 className="mt-5 text-2xl font-bold text-white">
                  Open milestones
                </h3>
                <p className="mt-2 text-sm text-zinc-400">
                  Tinos3 0.3 and 0.4
                </p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-lime-200">
                  Explore milestones <ArrowIcon />
                </span>
              </a>

              <Link
                href="/proposals"
                className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition duration-300 hover:border-zinc-600 hover:bg-zinc-900 motion-reduce:transition-none sm:p-7"
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-200">
                  Project direction
                </p>
                <h3 className="mt-5 text-2xl font-bold text-white">
                  Approved proposals
                </h3>
                <p className="mt-2 text-sm text-zinc-400">
                  Review approved and in-progress proposals.
                </p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-violet-200">
                  Browse proposals <ArrowIcon />
                </span>
              </Link>
            </div>
          </div>
        </section>

        <section className="border-y border-zinc-800/80 bg-zinc-900/30 px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Find your way"
              title="Keep exploring."
              description="Jump into the parts of the Tinos3 project you’re looking for."
            />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {destinations.map((destination) => (
                <Link
                  key={destination.href}
                  href={destination.href}
                  className="group rounded-xl border border-zinc-800 bg-zinc-950/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-zinc-600 motion-reduce:transition-none"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <span className={`font-mono text-xs ${destination.accent}`}>
                      {destination.number}
                    </span>
                    <ArrowIcon />
                  </div>
                  <h3 className="font-bold text-white">{destination.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    {destination.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-lime-300">
                Community
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Built in the open.
              </h2>
              <p className="mt-4 leading-7 text-zinc-400">
                Follow development on GitHub or join the Tinos3 community on
                Matrix to talk with other people around the project.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/Tin-Systems-Platform/Tinos3"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-lg border border-zinc-700 px-5 py-3 font-bold text-white transition-colors hover:border-zinc-500 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 motion-reduce:transition-none"
              >
                GitHub <ArrowIcon />
              </a>
              <a
                href="https://matrix.to/#/#tinos3:matrix.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-lg bg-cyan-300 px-5 py-3 font-bold text-zinc-950 transition-colors hover:bg-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 motion-reduce:transition-none"
              >
                Join Matrix <ArrowIcon />
              </a>
            </div>
          </div>
        </section>
      </main>

      <div className="border-t border-zinc-800 px-5 py-6 text-zinc-500 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Footer />
        </div>
      </div>
    </div>
  )
}
