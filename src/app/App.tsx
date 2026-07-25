import { Route, Routes } from 'react-router-dom';
import DashboardLayout from '../shared/ui/layouts/DashboardLayout/DashboardLayout';
import './App.css'

function App() {
 
  return (
    <Routes>
     <Route  
     element=<DashboardLayout/> 
     />
    </Routes>
  )
}

export default App


// "Why do developers prefer React Query over useEffect for data fetching?"
// Ans -"With useEffect, I have to manually manage loading state, error state, caching, retries, and refetching.
//  where React Query provides all of these features out of the box, so my code becomes much simpler and easier to maintain."

// Question Why does useQuery return data, isLoading, and error instead of just data?
// Ans- "Think about an API call

// When we fetch data from the backend, do we only need the data?

// ❌ No.

// We also need to know:

// Is the request still loading?
// Did it fail?
// Did it succeed?
// Can we refetch?
// Is it fetching again in the background?

// That's why React Query returns an object.
// "React Query doesn't only return the data. It also returns the query state, such as isLoading, error, isFetching, and refetch. 
// These values help us manage the complete lifecycle of an API request without writing additional state management code."