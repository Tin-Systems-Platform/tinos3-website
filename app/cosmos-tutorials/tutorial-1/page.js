import React from 'react'
import { PageFrame, proseClassName } from "@/components/PageFrame"
import SettingUp from "@/markdown/tutorials-for-cosmos/settingup.mdx"

const page = () => {
  return (
    <PageFrame><article className={proseClassName}><SettingUp /></article></PageFrame>
  )
}

export default page
