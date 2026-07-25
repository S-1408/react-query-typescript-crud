import { api } from "@/shared/api/api";
import type {  LoginRequest, LoginResponse } from "../types";
import { endpoints } from "@/shared/api/endpoints";

// export async function login(data:LoginRequest){
//     return api.post<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN,data)
// }

// Why return, not await?
// So the common practice is:

// ✅ return promise when simply forwarding the result.
// ✅ return await promise only when you need to handle the result or errors before returning.

// I prefer an object because later we'll add:logout,refrsh,me, so Everything related to authentication stays together.

export const authApi ={
    login(data:LoginRequest){
        return api.post<LoginResponse>(endpoints.auth.login,data)
    }
}