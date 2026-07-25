import { createBrowserRouter } from "react-router-dom";
import DashboardLayout from "../../shared/ui/layouts/DashboardLayout/DashboardLayout";
import Dashboard from "../../features/Dashboard/pages/Dashboard";
import Product from "../../features/Product/pages/Product";
import User from '../../features/User/pages/User';
const router = createBrowserRouter([
  {
    path:"/",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "users",
        element: <User />,
      },
      {
        path: "products",
        element: <Product />,
      },
    ],
  },
]);

export default router;



// Its job is to answer:

// Which URL is active?
// Which page should be displayed?
// Which layout should wrap that page