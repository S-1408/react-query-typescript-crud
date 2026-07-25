import { useMutation, useQueryClient } from "@tanstack/react-query"
import { deleteUser } from "../api/usersApi"

export const useDeleteUser =()=>{
    const queryClient = useQueryClient() // existing queryClient instance
    return useMutation({
     mutationFn:deleteUser, // function refrene for api call
     onSuccess:()=>{ // Delete changes the user list, so the "users" query must be refreshed.
        queryClient.invalidateQueries({
            queryKey:["users"]
        })
     }
    })
}

// "Should delete use invalidateQueries() or setQueryData()?"
// "Both are valid. 
// I use invalidateQueries() when I want to ensure the frontend matches the server's latest state.
// If I already know exactly how the cache should change—for example, removing one deleted user—
// I can use setQueryData() to update the cache immediately and avoid an extra network request."
// queryClient.setQueryData(["users"], (oldData) => ({
//   ...oldData,
//   users: oldData.users.filter(user => user.id !== deletedId),
// }));