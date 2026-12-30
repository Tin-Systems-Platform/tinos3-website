import Header from "@/components/Header"
import Footer from "@/components/Footer"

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
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-black text-zinc-900 dark:text-white ">
      <Header />

      <main className="flex-1 flex flex-col items-center px-6 py-12 pt-24">
        <h1 className="text-3xl font-bold mb-3">
          Download Tinos3
        </h1>

        <p className="text-zinc-500 mb-10">
          Select your system architecture.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
          {downloads.map((download) => (
            <div
              key={download.architecture}
              className="border border-zinc-300 dark:border-zinc-700 rounded-xl p-6 shadow hover:shadow-lg transition-shadow"
            >
              <h2 className="text-xl font-bold mb-2">
                Tinos3 {download.architecture}
              </h2>

              <p className="text-zinc-500 mb-6">
                {download.description}
              </p>

              <a
                href={download.url}
                className="block text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
              >
                Download {download.architecture} ISO
              </a>
            </div>
          ))}
        </div>

        <p className="mt-12">
          Looking for older releases?{" "}
          <a
            href="https://github.com/Tin-Systems-Platform/Tinos3/releases"
            className="text-blue-600 dark:text-blue-400 underline hover:text-blue-800"
          >
            Check our older releases
          </a>
        </p>
      </main>

      <Footer />
    </div>
  )
}