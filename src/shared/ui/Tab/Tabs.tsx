import { useState } from "react"
import Tab from "./Tab"
import type { TabsProps } from "./types"

const Tabs =({tabs,defaultValue}:TabsProps)=>{
    const initialTab = defaultValue ?? tabs[0]?.value
    const [activeTab,setActiveTab] = useState(initialTab)

    const activeContent = tabs.find(tab=>tab.value===activeTab)?.content
    console.log(activeContent)

    return (
        <div>
            <div>
            {tabs.map(tab=>(
                <Tab 
                key={tab.label}
                label={tab.label}
                isActive = {activeTab === tab.value}
                onClick={()=>setActiveTab(tab.value)}
                />
            ))}
            </div>
            <div>{activeContent}</div>
        </div>
    )
}
export default Tabs