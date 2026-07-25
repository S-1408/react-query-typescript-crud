import axios from "axios";
import {env,constants} from '@/app/config'
import { errorInterceptor, requestInterceptor, responseInterceptor } from "./interceptors";


export const apiClient = axios.create({
    baseURL:env.API_BASE_URL,
    timeout:constants.REQUEST_TIMEOUT,
    headers:{
        "Content-Type":"application/json"
    }
})

// register request interceptor

apiClient.interceptors.request.use(requestInterceptor)

// register response
apiClient.interceptors.response.use(responseInterceptor,errorInterceptor)




// "axios.create() lets us create a reusable Axios instance with shared configuration like the base URL, headers, timeout, and interceptors.

// Question: without an axios instance, 
// Reason 1:Imagine you have 200 API files and tomorrow Backend changes the base URL,Now you have to change 200 files to update the base URL.
// Reason 2 :Imagin user logs in and Backend return JWT token , every request should send Authorization header with the token again and again.like axios.get(url,{headers:{Authorization:token}}),
// but if you have an axios instance you can set the token in the header once and it will be used for all requests using interceptors or default headers. 

// Question : What usually goes inside axios.ts?
// Ans- 1- baseURL: The base URL for all API requests.
// 2- Default Headers: Common headers that should be included in every request, such as Content-Type or Authorization.
// 3- timeout: The maximum time to wait for a response before aborting the request.
// 4- Request interceptors: Logic to modify requests before they are sent, such as adding authentication tokens or logging.
// 5- Response interceptors: Logic to handle responses, such as error handling, logging, or transforming response data.
// 6- Authentication Token Management: Logic to automatically refresh tokens or handle token expiration.
// 7- error handling: Centralized error handling logic for API requests.

// Question: Why not write axios.get() directly inside the React component?
// function Users() {
//   useEffect(() => {
//     axios.get("/users");
//   }, []);

//   return <UserList />;
// }
// Ans- this component is doing two jobs, one is rendering the UI and second is making API call.that is not a good practice to mix UI and API logic in the same component. 
// "I prefer to keep API calls in a separate file userAPI.ts because I follow the Separation of Concerns principle.
// The component should focus on rendering the UI, and the API file should handle communication with the backend.
//  export const fetchUsers = () => api.get("/users"); 
// and import it into the component. Now your component becomes
// const { data } = useUsers(); - Component has only one resposibilty to Display the UI.


// Question: What is Seperation of Concerns principle?
// ANS- the separation of concerns principle is a design principle means one file should have one resposibility.
// like UserPage.ts - should only Display the UI
// userAPI.ts - should only handle API calls with backend
// useUsers.ts - should only manage data fetching logic with react-query
// types/user.ts - should only define the types and interfaces for user data
// Each file has a one job to do.

// | Concept                           | Keyword                                   |
// | --------------------------------- | ----------------------------------------- |
// | One file, one job                 | **Separation of Concerns (SoC)**          |
// | Reusing code                      | **Reusability**                           |
// | Easy to change                    | **Maintainability**                       |
// | Easy to test                      | **Testability**                           |
// | Prevent repeated code             | **DRY (Don't Repeat Yourself)**           |
// | One component, one responsibility | **Single Responsibility Principle (SRP)** |
