import { createBrowserRouter } from "react-router-dom";
import { lazy } from "react";
import { Suspense } from "react";
import PageLoading from "../components/PageLoading";
import ErrorBoundary from "../components/ErrorBoundary";
import Wrapper from "../layout/Wrapper";
import { patch } from "@mui/material";
// import Products from "../pages/admin/Products";
import AddProduct from "../pages/admin/AddProduct";
import ProtectedRoutes from "../components/ProtectedRoutes";

const Login = lazy(() => import("../pages/Login"));
const Signup = lazy(() => import("../pages/SignUp"));
const Products = lazy(() => import("../pages/admin/Products"));
const Route = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
    // element: (
    //   <Suspense fallback={<PageLoading />}>
    //     <Login />
    //   </Suspense>
    // ),
    errorElement: <ErrorBoundary />,
  },
  {
    path: "/login",
    // element: <Login />,
    element: (
      <Suspense fallback={<PageLoading />}>
        <Login />
      </Suspense>
    ),
    errorElement: <ErrorBoundary />,
  },
  {
    path: "/signUp",
    // element: <Signup />,
    element: (
      <Suspense fallback={<PageLoading />}>
        <Signup />
      </Suspense>
    ),
    errorElement: <ErrorBoundary />,
  },
  {
    path: "admin",
    element: <ProtectedRoutes />,
    children: [
      {
        path: "",
        element: <Wrapper />,
        children: [
          {
            path: "products",
            element: (
              <Suspense fallback={<PageLoading />}>
                <Products />
              </Suspense>
            ),
            errorElement: <ErrorBoundary />,
          },
          {
            path: "products/add",
            element: (
              <Suspense fallback={<PageLoading />}>
                <AddProduct />
              </Suspense>
            ),
            errorElement: <ErrorBoundary />,
          },
           {
            path: "products/edit/:id",
            element: (
              <Suspense fallback={<PageLoading />}>
                <AddProduct />
              </Suspense>
            ),
            errorElement: <ErrorBoundary />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <Suspense fallback={<PageLoading />}></Suspense>,
    errorElement: <ErrorBoundary />,
  },
]);
export default Route;
