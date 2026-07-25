// "I keep interfaces in a separate types folder because the same type is usually used by multiple components, hooks, and API files. 
// This avoids duplication, improves reusability, and keeps the project organized."
// n TypeScript we follow PascalCase for types.means start with a capital letter and capitalize the first letter of each word in the name.
export interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    image: string;
}

export interface UsersResponse {
    users: User[];
    total: number;
    skip: number;
    limit: number;
}

export type CreateUserRequest = Omit<User, "id">; // Omit the id property from the User type for creating a new user.

export type UpdateUserRequest = Pick<User,"id"> & Partial<Omit<User,"id">>  //means id required and everything else optional

// instaed of this 
// type Mode = "add" | "edit";

// export interface UserFormProps {
//   mode: Mode;
//   user?: User | null; // user? means User | undefined will through error - so put |null means nothing selected
// }
// we write discriminated union version."
export type UserFormProps = | { mode:"add",user?:never } |{mode:"edit",user:User}


// Question :Why interface instead of type?
// usually use interface for API response objects because they describe the shape of an object
//  and can be extended later if needed. For object models like User, Product, or Order, I generally prefer interface."

// why create UserResponse ?
// Ans- I create UsersResponse interface to define the structure of the API response for fetching users.
