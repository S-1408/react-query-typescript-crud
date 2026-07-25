import type { ReactNode } from "react"

type MainContentProps ={
    children:ReactNode // reactNode represent anythink that react render such as JSX string,array..
}

const MainContent=({children}:MainContentProps)=>{
    return <main flex-1 p-6>{children}</main>
}

export default MainContent

// MainContent is a reusable layout wrapper. by accepting children, it follows the composition pattern in React, making it reusable for any page or content, not just React Router's Outlet."
// what responsibilities MainContent should have in our dashboard.
// 