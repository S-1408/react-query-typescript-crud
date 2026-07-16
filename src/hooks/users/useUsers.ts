import { useQuery  } from "@tanstack/react-query";
import { fetchUsers  } from "../../api/usersApi";
export const useUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers, // here you are passing a function reference to fetchUsers, not calling it. React Query decides when to execute it fetchUser() and Make the API Call.if you call it here like fetchUsers(),it will execute immediatly and return a promise instaed of a function reference, but React Query expects:"Give me the function. I'll decide when to call it."
    staleTime: 60000, // staletime is time
  });
};




// I create a custom hook to separate the React Query logic from the UI.
// The component should focus on rendering the UI, while the custom hook is responsible for fetching and managing server data.
// It also makes the query reusable because multiple components can use the same hook without duplicating the query logic."

// withou a custom hook,if the another component needs to fetch users, we would have to duplicate the useQuery logic in that component.you end up reapting the same configuration everywhere,
//  which is not DRY (Don't Repeat Yourself).

// with custom hook, we can simply import and use the useUsers hook in any component that needs to fetch users, without duplicating the query logic. This improves code reusability and maintainability.
// it also use staleTime to cache the data for 60 seconds, so if the user navigates away and comes back within that time, it will use the cached data instead of making a new API call.
//  This improves performance and reduces unnecessary network requests.

