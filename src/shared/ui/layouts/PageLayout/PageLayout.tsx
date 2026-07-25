 import type {ReactNode} from 'react'

type PageLayoutProps = {
    title:string,
    children:ReactNode
}
// "ReactNode represents anything React can render, including JSX elements, strings, numbers, fragments, arrays, and null
// importing it as a type-only import lets TypeScript remove it from the emitted JavaScript, keeping the output a little cleaner. It's a small optimization,
const PageLayout =({title,children}:PageLayoutProps)=>{
    return (
        // page header
        // page content
        // space-y-6 → 24px gap between children.
        <section className="space-y-6">
            <h1 className='text-2xl font-bold'>{title}</h1>
            {children}
        </section>
    )
}
export default PageLayout












// PageLayout - Because PageLayout is shared by every feature.

// Responsible for
// Page spacing
// Page title
// Breadcrumb
// Action buttons
// Max width


// Production hie'rarchy
// App

// ↓

// DashboardLayout

// ↓

// PageLayout

// ↓

// Feature