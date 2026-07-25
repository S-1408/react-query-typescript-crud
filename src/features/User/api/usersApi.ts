import {apiClient} from "@/shared/api";
import type {CreateUserRequest, UpdateUserRequest, User, UsersResponse } from "../types/user";

export const fetchUsers = async (): Promise<UsersResponse> =>{
  const response = await apiClient.get<UsersResponse>("/users");
  return response.data;
};

export const addUser = async (  user: CreateUserRequest) : Promise<User> => {
    const res = await apiClient.post<User>("/users/add",user); // why <User>her? - we are telling ts the response will be User type, so it can infer the return type of res.data as User. This helps with type safety and autocompletion in the IDE. 
    return res.data
}

export const updateUser = async (user:UpdateUserRequest):Promise<User>=>{
    const {id,...data} = user
    const res = await apiClient.put<User>(`/users/${id}`,data)
    return res.data
}

export const deleteUser = async(id:number):Promise<User>=>{
    const res =await apiClient.delete<User>(`/users/${id}`)
    return res.data
}

// Question why  export const fetchUsers insteaed of export default fetchUsers?
// I prefer named exports because an API file usually contains multiple API functions like fetchUsers, addUser, updateUser, and deleteUser.
//  Named exports make it easy to import only the functions I need and improve code readability."

// Question why import type { UsersResponse }  insated of type { UsersResponse } 
// TypeScript exists only during development.When we build the project, TypeScript types and interfaces are removed from the final JavaScript code.
//  So importing types using "import type" ensures that these imports are only used for type checking so Don't include it in the JavaScript output.". 
//  This can help reduce the size of the final JavaScript bundle and improve performance.

//Question
// Does Axios validate the response? 
// Suppose the backend accidentally returns

// {
//   "name": "Sonam"
// }
// Will Axios throw an error because it doesn't match UsersResponse?

// No - Axios doesn't validate the response shape.
// If you need runtime validation, you'd use libraries like Zod or Yup, not Axios.


// For exported API functions I recommend writing the return type explicitly.
// export const fetchUsers = async (): Promise<UsersResponse> => {
//   ...
// }

// "TypeScript can infer the return type, so it's not required. 
// However, I prefer adding an explicit return type for exported API functions because
//  it makes the function contract clear and helps catch accidental return type changes during development."
// For small helper functions - Let TypeScript infer the return type.

// Question What is the type of response?
// AxiosResponse<UsersResponse>

// │

// ├── data          ✅ UsersResponse

// ├── status        ✅ 200

// ├── headers       ✅ {}

// ├── config        ✅ {}

// └── statusText    ✅ OK