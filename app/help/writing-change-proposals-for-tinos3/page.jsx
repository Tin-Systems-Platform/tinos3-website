import React from 'react'
import { PageFrame, proseClassName } from "@/components/PageFrame"
import ChangeProposalWriting from "@/markdown/change-proposal-writing-for-tinos3.mdx"

const page = () => {
  return (
    <PageFrame><article className={proseClassName}><ChangeProposalWriting /></article></PageFrame>
  )
}

export default page
