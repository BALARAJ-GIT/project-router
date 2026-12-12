import { createRoot } from "react-dom/client";
import "./index.css";

import AppRouter from "./routes/AppRouter.jsx";
import { AuthProvider } from "./Context/AuthContext.jsx";
import { ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <AppRouter />
    <ToastContainer />
  </AuthProvider>
);