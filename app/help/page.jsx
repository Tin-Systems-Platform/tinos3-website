import React from 'react'
import Link from "next/link"
import { PageFrame, PageHeading } from "@/components/PageFrame"

const page = () => {
  return (
    <PageFrame>
      <PageHeading eyebrow="Documentation" title="Help" description="Find information and resources to help you explore Tinos3." />
      <div className="grid max-w-4xl gap-3 sm:grid-cols-2">
        <Link href="/help/writing-change-proposals-for-tinos3" className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-zinc-600 hover:bg-zinc-900">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.18em] text-lime-200">Guide / 01</p>
          <h2 className="text-lg font-bold text-white group-hover:text-cyan-200">Writing Change Proposals for Tinos3</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-400">Learn how to prepare and submit a project change proposal.</p>
        </Link>
        <a href="https://matrix.to/#/#tinos3:matrix.org" className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-zinc-600 hover:bg-zinc-900">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">Community / Matrix</p>
          <h2 className="text-lg font-bold text-white group-hover:text-cyan-200">Ask the community</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-400">Bring questions to the Tinos3 community space.</p>
        </a>
      </div>
    </PageFrame>
  )
}

export default page
