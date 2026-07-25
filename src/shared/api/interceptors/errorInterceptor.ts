import type { AxiosError } from "axios";

export function errorInterceptor(error:AxiosError){
    console.log(error)
    return Promise.reject(error)

}



// Eventually Error interceptor will handle:
// 400 - validation error
// 401- Refresh token
// 403 - forbidden
// 404 - not Found
// 429 - Rate limit
// 500 - internal server error
// network error -offline 
// timeout - server too slow




// why reject - bcz React query needs to know the request failed
// if you dont reject react query think everything succeded

// Error Flows
// 💥1 - when server respond with 401
// Server

// ↓

// 401

// ↓

// Response Interceptor

// ↓

// Login Page

//💥 1- when server respond with 500

// server

// // ↓
// 500

// ↓

// Response Interceptor

// ↓

// Global Error Toast