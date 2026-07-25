/**
 * Lightweight API wrapper around Axios.
 *
 * Responsibilities:
 * - Returns only response.data
 * - Preserves type safety
 * - Hides Axios from feature modules
 */
// instaed of doing apiClient.get(...) across the application during the api call, let make our api generic

import type { AxiosRequestConfig, AxiosResponse } from "axios";
import { apiClient } from "./apiClient";

export const api = {
  async get<TResponse>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<TResponse> {
    const response = await apiClient.get<TResponse>(url, config);

    return response.data;
  },
  // get has one generic T - simple a placegoder for Type which this get will return
  // get<TResponse> - the type of response.data
  // supoose api.get<User[]>("/users") // T = User[] , R=  AxiosResponse<User[]>
  // api.get<Product[]>("/products") // T- Product[]  , R =  AxiosResponse<Product[]>
  // api.get<LoginResponse>("/logic") // T- LoginResponse
  // get<T, AxiosResponse<T>> where T is response body (data) and AxiosResponse is entire response object {data,status,totalpage,totalitem} returned by Axios

  async post<TResponse, TRequest=unknown>(   // <TResponse, TRequest> these are generic type parameter 
    url: string,
    body?: TRequest,
    config?: AxiosRequestConfig,
  ): Promise<TResponse> {
    const response = await apiClient.post<TResponse>(url, body, config);

    return response.data;
  },

  // Post request has 2 generic
  // - TRequest - What we're sending to the API.- LoginREqurest and TRequest=unknown means give Trequest defalt value
  // - TResponse - What the API returns.-LoginResponse 
  // and those type are not same post<LoginResponse,LoginRequest>("/login",body)
  // Why not just use <T> for both? If T were LoginResponse, then TypeScript would incorrectly expect your request body to also be a LoginResponse.thst wrong bcz request and res are diffeent

  async put<TResponse, TRequest=unknown>(
    url: string,
    body: TRequest,
    config?: AxiosRequestConfig,
  ): Promise<TResponse> {
    const response = await apiClient.put<TResponse>(url, body, config);
    return response.data;
  },
  // PUT replaces the entire resource. The server replaces the existing user with this new representation.
  // Old User - Replace Everthing - New User

  async patch<TResponse, TRequest=unknown>(
    url: string,
    body: TRequest,
    config?: AxiosRequestConfig,
  ): Promise<TResponse> {
    const response = await apiClient.patch<TResponse>(url, body, config);
    return response.data;
  },
  // use PATCH for partial updates, where only the changed fields are sent. such as editing a user's profile with bio, changing a password, updating a product's price, or toggling a setting.
  // Old User -Update only Given Field - Update User


  async delete<TResponse>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<TResponse> {
    const response = await apiClient.delete<TResponse>(url, config);
    return response.data;
  },
};

// Why another layer? api.ts bcz every feature repeats return responseInterceptor.data again again
// Instaed of
// const response = await apiClient.get<User[]>(API_ENDPOINTS.USERS.LIST);

// return response.data;

// we simple can write
// return api.get<User[]>(API_ENDPOINTS.USERS.LIST);



// one more improvemnt 
// You're repeating

// const response = await apiClient.get(...)

// return response.data

// five times.

// Whenever I see repeated code I ask:

// Can I extract it?

// const unwrap = async <T>(
//     request: Promise<AxiosResponse<T>>
// ): Promise<T> => {

//     const response = await request;

//     return response.data;
// }

// get<TResponse>(
//     url:string,
//     config?:AxiosRequestConfig
// ){

//    return unwrap(

//       apiClient.get<TResponse>(
//           url,
//           config
//       )

//    );
// }