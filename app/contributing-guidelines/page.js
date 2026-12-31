import React from 'react'
import ContributingGuidelines from "@/markdown/contributing-guidelines.mdx"
import { PageFrame, proseClassName } from "@/components/PageFrame"

const page = () => {
  return (
    <PageFrame><article className={proseClassName}><ContributingGuidelines /></article></PageFrame>
  )
}

export default page
