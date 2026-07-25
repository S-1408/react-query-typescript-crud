import { cn } from "../../utils/cn"
import type { TabProps } from "./types"


const Tab=({label, isActive,onClick}:TabProps)=>{
    return (
        <button onClick={onClick} className={cn(
            "rounded-md px-4 py-2", 
             isActive?"bg-blue-500 text-white":"hover:bg-gray-100")}>
            {label}
        </button>
    )
}
export default Tab