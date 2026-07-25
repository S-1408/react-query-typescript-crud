// Now create one wrapper.

import type { ReactNode } from "react"
import { QueryProvider } from "./QueryProvider"

type AppProvidersProps={
    children:ReactNode  // ReactNode is only used to describe what type children should be.
}
// why Type instead of interface
// We mostly use interface  for API models and object contracts that may need to be extended 
// "For component props, I generally use type because it works well with utility types like Pick, Omit, and intersections.

// I use ReactNode because it represents everything React can render—elements, strings, numbers, fragments, arrays, null, and more—making the component more flexible than using JSX.Element."
export function AppProvider({children}:AppProvidersProps){
 return (
    <QueryProvider>{children}</QueryProvider>
 )
}















//Why Providers?

// Look at your current main.tsx.

// Right now it probably looks something like:

// ReactDOM.createRoot(document.getElementById("root")!).render(
//   <QueryClientProvider client={queryClient}>
//     <RouterProvider router={router} />
//   </QueryClientProvider>
// );

// As the app grows, you'll add:

// React Query
// Theme Provider
// Error Boundary
// Authentication Provider
// Toast Provider
// Possibly an internationalization provider

// Soon it becomes:

// <AuthProvider>
//   <ThemeProvider>
//     <QueryClientProvider>
//       <ErrorBoundary>
//         <ToastProvider>
//           <RouterProvider />
//         </ToastProvider>
//       </ErrorBoundary>
//     </QueryClientProvider>
//   </ThemeProvider>
// </AuthProvider>

// main.tsx gets cluttered.


// Production Solution

// Instead, create one component:

// AppProviders
// <AppProviders>
//     <App />
// </AppProviders>

// Inside AppProviders:

// <AuthProvider>
//   <ThemeProvider>
//     <QueryClientProvider>
//       <ErrorBoundary>
//         <RouterProvider />
//       </ErrorBoundary>
//     </QueryClientProvider>
//   </ThemeProvider>
// </AuthProvider>

// Now main.tsx stays clean no matter how many providers you add.