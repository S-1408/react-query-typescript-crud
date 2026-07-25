import { queryClient } from "@/shared/lib/reactQuery";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import type { ReactNode } from "react";

type QueryProviderProps ={
    children:ReactNode,
}
export function QueryProvider({children}:QueryProviderProps){
    return (
        <QueryClientProvider client={queryClient}>
        {children}
        // Add ReactQuery Devtool
        <ReactQueryDevtools initialIsOpen={false}/>
        </QueryClientProvider>
    )
}


// Application-level configuration. all goes inside App folder
// // Interview question 
// 1- why we are passing client={queryClient} instead of store ={queryClient}?
// Ans- React query does not have a store , it has queryClient so provider expects a client props instead of store props.

// 2- why is it called QueryClient and not QueryStore?
// ANS - React Query is designed to manage server state. it actively manages cache, API requests,Retries,background Refreshring Mutations and Garbage collection. so it is doing much more than storing data.thats why called a QueryClient instead of QueryStore.

// 3- what is ! (non null assertion operator) in document.getElementById('root')!?
// ANS- getElementById() can return null if the element doesn't exist.In our React app, we know the root element is always present, so we use ! to tell TypeScript that this value won't be null."

