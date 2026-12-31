import { PageFrame, PageHeading } from "@/components/PageFrame"

export const metadata = {
  title: "Feedback | Tinos3",
  description: "Share feedback and ideas to help improve Tinos3.",
}

export default function FeedbackPage() {
  return (
    <PageFrame>
        <PageHeading eyebrow="Community" title="Help us improve Tinos3" description="Your feedback helps us improve both the Tinos3 operating system and its development. Share your experiences, suggestions, and ideas with us." />
        <section className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50">
          <div className="border-b border-zinc-800 px-5 py-4 sm:px-6">
            <h2 className="text-sm font-bold text-white">Feedback form</h2>
            <p className="mt-1 text-sm text-zinc-500">The form is provided by Microsoft Forms.</p>
          </div>
          <div>
          <iframe
            title="Tinos3 feedback form"
            src="https://forms.cloud.microsoft/e/baFFrd8wwh?embed=true"
            loading="lazy"
            className="block h-[760px] w-full border-0 bg-white"
          />
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold tracking-tight text-white">Other ways to contribute</h2>
          <p className="mt-2 text-zinc-400">
            Prefer another way to get involved? You can report issues or join the
            community conversation.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <a
              href="https://github.com/Tin-Systems-Platform/Tinos3"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition-colors hover:border-cyan-300/50 hover:bg-zinc-900"
            >
              <h3 className="font-bold text-cyan-200">
                Tinos3 on GitHub
              </h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">
                Report bugs and technical issues in the project repository.
              </p>
            </a>
            <a
              href="https://matrix.to/#/#tinos3:matrix.org"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition-colors hover:border-cyan-300/50 hover:bg-zinc-900"
            >
              <h3 className="font-bold text-cyan-200">
                Tinos3 community on Matrix
              </h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">
                Join discussions, ask questions, and connect with the community.
              </p>
            </a>
          </div>
        </section>
    </PageFrame>
  )
}
