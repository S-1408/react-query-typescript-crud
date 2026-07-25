import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "../shared/styles/globals.css";
import { RouterProvider } from "react-router-dom"; // Data Router API
import router from './app/router/router.tsx';
import { AppProvider } from './app/providers/AppProviders.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProvider>
      {/* <App /> */}
      {/* RouterProvider is our application entry */}
      <RouterProvider router={router} />
</AppProvider>
  </StrictMode>,
)


// Data Router API 
// Import RouterProvider.
// Import your router from app/router.
// Replace <App /> with <RouterProvider router={router} />.

// In applications using the Data Router API, App.tsx is often:

// deleted,
// or left empty,
// or used only if you have application-level providers that aren't already in main.tsx.

// Many production projects don't render <App /> at all because the router becomes the application's entry point.