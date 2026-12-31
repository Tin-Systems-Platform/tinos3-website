import React from 'react'
import Link from "next/link"
import { PageFrame, PageHeading } from "@/components/PageFrame"

const page = () => {
  return (
    <PageFrame>
      <PageHeading eyebrow="Documentation / Tutorials" title="Cosmos gen3 tutorials" description="Explore these community tutorials for setting up and understanding Cosmos gen3. They are unofficial and based on personal experience." />
      <div className="grid max-w-5xl gap-3 md:grid-cols-2">
        <Link href="/cosmos-tutorials/tutorial-1" className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-zinc-600 hover:bg-zinc-900">
          <p className="mb-6 font-mono text-sm text-lime-200">TUTORIAL / 01</p>
          <h2 className="text-xl font-bold text-white group-hover:text-cyan-200">Setting up Cosmos gen3</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-400">Get started with a Cosmos gen3 project setup.</p>
        </Link>
        <Link href="/cosmos-tutorials/tutorial-2" className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-zinc-600 hover:bg-zinc-900">
          <p className="mb-6 font-mono text-sm text-cyan-200">TUTORIAL / 02</p>
          <h2 className="text-xl font-bold text-white group-hover:text-cyan-200">How Cosmos gen3 works</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-400">Learn how Cosmos gen3 hands tasks over to .NET.</p>
        </Link>
      </div>
    </PageFrame>
  )
}

export default page
