import Header from "@/components/Header"
import Footer from "@/components/Footer"

export const metadata = {
  title: "Feedback | Tinos3",
  description: "Share feedback and ideas to help improve Tinos3.",
}

export default function FeedbackPage() {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-900 dark:bg-black dark:text-white">
      <Header />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-12 pt-24 sm:px-6">
        <section className="mb-8 text-center">
          <h1 className="text-3xl font-bold sm:text-4xl">Help us improve Tinos3!</h1>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
            Your feedback helps us improve both the Tinos3 operating system and its
            development. Share your experiences, suggestions, and ideas with us.
          </p>
        </section>

        <section
          aria-labelledby="feedback-form-heading"
          className="overflow-hidden rounded-xl border border-zinc-300 bg-white shadow-sm dark:border-zinc-700"
        >
          <h2 id="feedback-form-heading" className="sr-only">
            Tinos3 feedback form
          </h2>
          <iframe
            title="Tinos3 feedback form"
            src="https://forms.cloud.microsoft/e/baFFrd8wwh?embed=true"
            loading="lazy"
            className="block h-[760px] w-full border-0"
          />
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold">Other ways to contribute</h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Prefer another way to get involved? You can report issues or join the
            community conversation.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <a
              href="https://github.com/Tin-Systems-Platform/Tinos3"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-zinc-300 p-5 transition-colors hover:border-blue-500 dark:border-zinc-700"
            >
              <h3 className="font-bold text-blue-600 dark:text-blue-400">
                Tinos3 on GitHub
              </h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Report bugs and technical issues in the project repository.
              </p>
            </a>
            <a
              href="https://matrix.to/#/#tinos3:matrix.org"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-zinc-300 p-5 transition-colors hover:border-blue-500 dark:border-zinc-700"
            >
              <h3 className="font-bold text-blue-600 dark:text-blue-400">
                Tinos3 community on Matrix
              </h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Join discussions, ask questions, and connect with the community.
              </p>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
