// "lib contains configured instances of third-party libraries, such as Axios, React Query, or i18next.

import { QueryClient } from "@tanstack/react-query";

// Instead of configuring React Query inside main.tsx, move the configuration here.
// why - suppose tomorrow you want to change staleTime and retry you only chnage in one file

export const queryClient= new QueryClient({ // global QueryClient instance.
    defaultOptions:{
        queries:{ // These settings apply to every useQuery()unless you override them.
            staleTime:60*1000, // satle time determine how long cached data is considered as fresh 
            gcTime:5*60*1000, // Garbage Collection Time. suppose userPgae is close now nobody is using users query - should cache staty forever - No (Memory leak) after 5 minutes delete unused cache
            retry:2, // supoose server return 500 after inital request , will React Query stop - No it tries attempt 1- faile , attempt 2- faile, attempt 3- give error
            retryDelay:(attempt)=>attempt*1000,
            refetchOnWindowFocus:false // every time you switch app and comes after some time b default react quesy does window focus nad get Api agian 
        },
        mutations:{
            retry:0
        }
    }
})

//🧐🧐🧐  QueryClient is the central manager for React Query.
// It manages:

// Cache
// API state
// Retry logic
// Background refetching
// Query invalidation
// Garbage collection

// Without it, React Query cannot work.
