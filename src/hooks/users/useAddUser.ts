import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addUser } from "../../api/usersApi";

export const useAddUser = () => {
const queryClient = useQueryClient(); // why do we use useQueryClient() isntaed of new QueryClient() ? - Because we want to use the same instance of QueryClient that is provided by the QueryClientProvider in our app. If we create a new instance, it won't have the same cache and state as the one used by the rest of the app.
  return useMutation({   
    mutationFn: addUser, // here you are passing a function reference to addUser, not calling it. React Query decides when to execute it addUser() and Make the API Call.if you call it here like addUser(),it will execute immediatly and return a promise instaed of a function reference, but React Query expects:"Give me the function. I'll decide when to call it."
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({
        queryKey: ["users"],
        //queryKey:["product"]
      });
    }, // queryKey:["product"]// what happen if we pass wrong queryKey here? -
    // "React Query doesn't know which API changed. It only knows query keys."
    // if I invalidate the wrong query key, Reactquery refetch the product query but Get/user never happens, so UI still show the old
  });
};

// why invalidateQueries instead of refetchQueries?
// lets understand - current cache - users - 10 users , now if we add a new user,how React query know the server changed so we tell React Query onSuccess to invalidate the users query, so it will refetch the users query and get the updated data from the server.
//if we use refetchQueries, it will refetch the users query but it will not invalidate the cache, so if we add a new user and then refetch the users query, it will return the old cache data instead of the updated data from the server. so we use invalidateQueries to tell React Query that the cache is invalid and it should refetch the data from the server.
// so we use invalidateQueries to tell React Query that the cache is now stale and it should fetch the data from server again and update the cache with new data
// Flow - invalidateQueries() - Cache Invalidated -> GET /users Again(refetch) -> New Data Fetched -> Cache Updated



// Optimistic Delay?
// An optimistic update means the UI is updated immediately while the API request is sent in the background. example insta post like

// React Query Lifecycle
// User Click

// ↓

// onMutate()    --- ✅ It's mainly used for optimistic updates, where we update the UI immediately before the API request completes.

// │
// ├── Save old cache
// ├── Update cache
// └── Return previous cache

// ↓

// Success?

// │

// ├── Yes

// │     onSuccess()

// │

// └── No

//       onError()

//       Restore previous cache

// ↓

// onSettled() - it always runs, whether the mutation succeeds or fails. for example - Stop a custom loading spinner ,Close a modal , cleanup

// Invalidate Queries - queryClient.invalidateQueries

// "How do optimistic updates roll back the UI?"
// "In onMutate, I first save the current cache using getQueryData(). Then I optimistically update the cache.
// If the mutation fails, React Query passes the saved cache to onError, where I restore it using setQueryData()."
// onMutate() returns return { previousUsers };
// React Query automatically passes this object to onError(error, variables, context)
// Now context.previousUsers
// We store it
// queryClient.setQueryData(
//    ["users"],
//    context.previousUsers
// )
// Rollback complted