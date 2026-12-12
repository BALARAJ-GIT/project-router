import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";

import AuthLayout from "../Layout/AuthLayout";
import LoginPages from "../Pages/LoginPages";
import Registerpage from "../Pages/Registerpage";

import MainLayout from "../Layout/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <AuthLayout />,
      children: [
        {
          path: "",
          element: <LoginPages />,
        },
        {
          path: "register",
          element: <Registerpage />,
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
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;