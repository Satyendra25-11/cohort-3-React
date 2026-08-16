import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ProtectedRoute from "./ProtectedRoute";
import MainLayout from "../layouts/MainLayout";
import PublicRoute from "./PublicRoute";
import Homepage from "../pages/Homepage";
import UsersPage from "../pages/UsersPage";
import ProductsPage from "../pages/ProductsPage";

const AppRoutes = () => {
  let router = createBrowserRouter([
    {
      path: "/",
      element: <PublicRoute />,

      children: [
        {
          path: "",
          element: <AuthLayout />,

          children: [
            {
              path: "",
              element: <Login />,
            },
            {
              path: "register",
              element: <Register />,
            },
          ],
        },
      ],
    },
    {
      path: "/main",
      element: <ProtectedRoute />,

      children: [
        {
          path: "",
          element: <MainLayout />,

          children:[
            {
                path:'',
                element:<Homepage />
            },
             {
                path:'/main/users',
                element:<UsersPage />
            },
             {
                path:'/main/products',
                element:<ProductsPage />
            }
          ]
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
