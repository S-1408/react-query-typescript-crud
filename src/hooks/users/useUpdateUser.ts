import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUser } from "../../api/usersApi";

export const useUpdateUser = () => {
    const queryClient = useQueryClient(); // Hooks must always be called at the top level of a component or custom hook, never inside callbacks, loops, or conditions.
  return useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });
};

// Architecture

// Component

// ↓

// useUsers()

// ↓

// fetchUsers()

// ↓

// Axios instance

// ↓

// Backend

// useMutation features are
//  useMutation({
//   mutationFn,
//   onMutate,
//   onSuccess,
//   onError,
//   onSettled,
// });
