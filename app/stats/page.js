import React from 'react'

// Importing components
import { PageFrame, PageHeading } from "@/components/PageFrame"
import { getRepo, getPullRequests } from "@/lib/fetch_stats";

export const dynamic = "force-dynamic";

export default async function Page() {
    const repo = await getRepo("Tin-Systems-Platform", "Tinos3");

    const pullRequests = await getPullRequests("Tin-Systems-Platform", "Tinos3");

    return (
        <PageFrame>
          <PageHeading eyebrow="Project activity" title="Tinos3 stats" description="A live snapshot of activity in the Tinos3 GitHub repository." />
          <dl className="grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[["Stars", repo.stargazers_count, "Community support"], ["Forks", repo.forks_count, "Repository copies"], ["Open issues", repo.open_issues_count, "Work and reports"], ["Watchers", repo.subscribers_count, "Repository followers"], ["Open pull requests", pullRequests, "Changes under review"]].map(([label, value, note]) => (
              <div key={label} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
                <dt className="text-sm font-medium text-zinc-400">{label}</dt>
                <dd className="mt-3 text-4xl font-bold tracking-tight text-white">{value}</dd>
                <p className="mt-2 text-xs text-zinc-500">{note}</p>
              </div>
            ))}
          </dl>
        </PageFrame>
    );
}
