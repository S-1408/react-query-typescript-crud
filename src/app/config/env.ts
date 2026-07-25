const apiBaseUrl = import.meta.env.VITE_API_BASE_URL
if(!apiBaseUrl){
throw new Error("Missing VITE_API_BASE_URL")
}
export const env ={
    APP_NAME:import.meta.env.VITE_APP_NAME,
    API_BASE_URL:import.meta.env.VITE_API_BASE_URL,
    PAGE_SIZE:import.meta.env.VITE_PAGE_SIZE
   }as const
