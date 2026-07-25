import type { ReactNode } from "react"

export type TabItem ={
    label:string,
    value:string,
    content?:ReactNode

}
export type TabsProps = {
    tabs:TabItem[],
    defaultValue?:string
  }

  export type TabProps= Pick<TabItem,"label"> & {
    isActive:boolean,
    onClick:()=>void
  }