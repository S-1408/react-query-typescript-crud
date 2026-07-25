import { AxiosError } from "axios";
import type { ApiError } from "../types";

export function normalizeError(error:unknown):ApiError{
    if(error instanceof AxiosError){
        return {
            status:error.response?.status ?? 500,
            message:error.response?.data?.message  ?? error.message,
            code:error.code
        }
    }

    return {
        status:500,
        message:"Something went wrong"
    }

}

// why normalizeError
// I normalize errors so my UI always work with consistance error format bcz 
// Reason 1 -different api endspoint can return errors in different format like
// login api return as { message:"invalid email "} or validation APi
// {
//   "validationErrors": {
//     "email": "Invalid Email"
//   }
// }
// or internal server error 
// {
//   "error": "Internal Server Error"
// }
// Reasone 2-Network errors 
// Reason 3- Axios errors vs JavaScript errors 
// sometimes ou have throw new Error("Something failed"); sometimes  throw axiosError;
// without normalization 
// if(error instanceof AxiosError){

// }
// else if(error instanceof Error){

// }
// else{

// }
// instaed everything become APIError
// export interface ApiError {
//     status:number;
//     message:string;
//     code?:string;
// }

// ?. - optional chanaing - its purpose to saflly access a property without throwing an error
// error?.response - here response may be undefined and can crash the app
// ?? - nullish coalescing - its purpose to provide default value only when the value is null or undefined 
// || - Logic OR-  why we are not using || - its look similar to nullish coalescing but work differently as return the right hand value if the left hand side is any falsy value (false,0,",null,undefined ,NaN")
//
// why unknown insated of any type
// bcz any disable the type safty checking . this let you complies, but crash at runtime
// where unknown tell ts that i dont the type yet so check the type first 
// for error:unknown - i dont know the error type weather error is Error , string or object so i treat a unknow the check the type using (instanceof AxiosError)
// why instanceof AxiosError not typeof AxiosError - bcz AxiosError is class as new AxiosError(...) 
// typeof- use only for prmitive types such as "string","number","boolean","undefined","symbol",function."object"
// use instanceof for class/built-in objects instance such as Date,Error,AxiosError,File,Map,Set

// for plain Object(User,Product,Apiresponse) - use in operator or custom type 

// function print(data: unknown) {
//   if (
//     typeof data === "object" &&
//     data !== null &&
//     "name" in data
//   ) {
//     console.log(data.name);
//   }
// }