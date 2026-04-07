import { createBrowserRouter } from "react-router-dom";
import AppLayout from "./AppLayout";
import { lazy } from "react";

const Landing = lazy(() => import("../pages/Landing"));
const Account = lazy(() => import("../pages/Account"));
const Login = lazy(() => import("../pages/Login"));
const Register = lazy(() => import("../pages/Register"));
const Movie = lazy(() => import("../pages/Movie"));
const NotFound = lazy(() => import("../pages/NotFound"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Landing /> },
      { path: "account", element: <Account /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "movie/:id", element: <Movie /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
