// Response interceptor

import type { AxiosResponse } from "axios";

// Handle 401 Unauthorized (refresh token or logout).
// Handle 403 Forbidden.
// Handle 500 Internal Server Error.
// Normalize API errors.
// Show global toast notifications.
// Log API failures.


export function responseInterceptor(response:AxiosResponse){
    return response
}



// Flow 

//💥1- //On sucess
// Server

// ↓

// 200 OK

// ↓

// Response Interceptor

// ↓

// Component
