import React from 'react'
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import ChangeProposalWriting from "@/markdown/change-proposal-writing-for-tinos3.mdx"

const page = () => {
  return (
    <div className="prose prose-invert max-w-none">
        <Header />
        <main className="pt-16">
            <ChangeProposalWriting />
        </main>
        <Footer />
    </div>
  )
}

export default page