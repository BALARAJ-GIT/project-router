import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";

import AuthLayout from "../Layout/AuthLayout";
import LoginPages from "../Pages/LoginPages";
import Registerpage from "../Pages/Registerpage";

import MainLayout from "../Layout/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

import HomePage from "../Pages/Homepage";
import UserPage from "../Pages/UserPage";
import ProductPage from "../Pages/ProductPage";

const AppRoutes = () => {

  const router = createBrowserRouter([

    // Public Routes
    {
      path: "/",
      element: <PublicRoute />,
      children: [
        {
          element: <AuthLayout />,
          children: [
            {
              index: true,
              element: <LoginPages />,
            },
            {
              path: "register",
              element: <Registerpage />,
            },
          ],
        },
      ],
    },

    // Protected Routes
    {
      path: "/main",
      element: <ProtectedRoute />,
      children: [
        {
          element: <MainLayout />,
          children: [
            {
              index: true,
              element: <HomePage />,
            },
            {
              path: "users",
              element: <UserPage />,
            },
            {
              path: "product",
              element: <ProductPage />,
            },
          ],
        },
      ],
    },

  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;