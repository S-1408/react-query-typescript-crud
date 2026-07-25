// Anything that appears on every page belongs in the layout.Like Header,Sidebar,Footer,Main Container

import { Outlet } from "react-router-dom"
import Footer from "../Footer/Footer"
import Header from "../Header/Header"
import MainContent from "../MainContent/MainContent"
import { useState } from "react"
import Sidebar from "../Sidebar/Sidebar"

const DashboardLayout =()=>{
      const [isSidebarOpen,setIsSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen lg:grid lg:grid-cols-[280px_1fr]">
        <Sidebar
         isOpen={isSidebarOpen}
         onClose={()=>setIsSidebarOpen(false)}
        />
        <div className="flex min-h-sceen flex-col">
        <Header onMenuClick={()=>setIsSidebarOpen(true)}/>
        <MainContent>
            <Outlet/>
        </MainContent>
        <Footer/>
        </div>

        </div>
    )
}

export default DashboardLayout


// DashboardLayout

// Responsible for

// Sidebar
// Header
// Footer
// Overall application shell

// DashboardLayout

// Its responsibility is:

// Decide where components are placed.
// Handle responsiveness.
// Define the page structure.

// It does not care what the sidebar contains.'


// // Sidebar

// Its responsibility is:

// Render navigation items.
// Handle active links.
// Handle collapse/expand state (later).


// Header

// Its responsibility is:

// Search
// Notifications
// User profile
// Hamburger button (on mobile)

// It should not decide its own position.