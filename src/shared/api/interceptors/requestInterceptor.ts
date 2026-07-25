// Request interceptor

import type { InternalAxiosRequestConfig } from "axios";

// Attach authentication token.
// Add request ID or trace ID.
// Log requests in development.
// Set custom headers.

// Why do Interceptors exist?

// Imagine your application has 100 APIs.

// GET /users
// GET /products
// GET /orders
// POST /login
// POST /logout
// PUT /profile
// DELETE /cart

// Every request needs

// Authorization Token
// Content-Type
// Logging
// Error Handling
// Refresh Token

// instaed of writing all of this with each api axios say let me modify it 
// Before the request leaves your application, Axios gives you a chance to modify it.

export function requestInterceptor(config:InternalAxiosRequestConfig){
    return config
}

// what is config 
// suppose somewhere you write
// apiClient.get("/users") 
// before sending, Axios creats an object like this
// {
//     url:"/users",
//     method:"GET",
//     header:{},
//     timeout:10000,
//     baseURL:"https://dummyjson.com"
// }
// this object called config



// Flow 
// Component

// ↓

// apiClient.get("/users")

// ↓

// Request Interceptor

// ↓

// Adds Authorization Header

// ↓

// Server