// Instead of a flat object:

// export const API_ENDPOINTS = {
//   USERS: "/users",
//   LOGIN: "/login",
//   LOGOUT: "/logout",
// };

// I prefer grouping by domain.
// This is scalable and keeps related endpoints together.

export const endpoints  ={
    auth:{
        login:'/auth/login',
        logout:'/auth/logout',
        refresh:'/auth/refresh',
        me:'/auth/me'
    },

    users:{
        list:'/users',
        details:(id:string)=>`/users/${id}`,  // instaed of `users/${id}` everywhere we can now simply write API_ENDPOINTS.USERS.DETAILS("123")
        update:(id:string)=>`/users/${id}`,
        delete:(id:string)=>`/users/${id}`,
    }
} as const 

// "I use as const so TypeScript preserves the exact string values and makes the object readonly.
// This gives better type safety, prevents accidental modification, and improves autocomplete when using the endpoints throughout the application."