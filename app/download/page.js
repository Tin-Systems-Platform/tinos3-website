import { PageFrame, PageHeading } from "@/components/PageFrame"

const downloads = [
  {
    architecture: "x64",
    description: "For standard x86-64 computers.",
    url: "https://github.com/Tin-Systems-Platform/Tinos3/releases/latest/download/Tinos3-x64.iso",
  },
  {
    architecture: "ARM64",
    description: "For supported ARM64 devices.",
    url: "https://github.com/Tin-Systems-Platform/Tinos3/releases/latest/download/Tinos3-ARM64.iso",
  },
]

export default function Page() {
  return (
    <PageFrame>
      <PageHeading eyebrow="Get started" title="Download Tinos3" description="Choose the image that matches your system architecture." />
        <div className="grid w-full max-w-4xl grid-cols-1 gap-4 md:grid-cols-2">
          {downloads.map((download) => (
            <div
              key={download.architecture}
              className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition duration-300 hover:-translate-y-1 hover:border-zinc-600 hover:bg-zinc-900 sm:p-8"
            >
              <h2 className="text-xl font-bold mb-2">
                Tinos3 {download.architecture}
              </h2>

              <p className="mb-6 leading-6 text-zinc-400">
                {download.description}
              </p>

              <a
                href={download.url}
                className="block rounded-lg bg-lime-300 px-4 py-3 text-center font-bold text-zinc-950 transition-colors hover:bg-lime-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-200"
              >
                Download {download.architecture} ISO
              </a>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm text-zinc-400">
          Looking for older releases?{" "}
          <a
            href="https://github.com/Tin-Systems-Platform/Tinos3/releases"
            className="font-semibold text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
          >
            Check our older releases
          </a>
        </p>
    </PageFrame>
  )
}
