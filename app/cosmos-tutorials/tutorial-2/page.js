import React from 'react'
import { PageFrame, proseClassName } from "@/components/PageFrame"
import CosmosInnerWorkings from "@/markdown/tutorials-for-cosmos/cosmosinnerworkings.mdx"

const page = () => {
  return (
    <PageFrame><article className={proseClassName}><CosmosInnerWorkings /></article></PageFrame>
  )
}

export default page
