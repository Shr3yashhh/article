import React from "react";
import {
  createBrowserRouter,
  Link,
  Outlet,
  RouterProvider,
  useRouteError,
} from "react-router-dom";
import HomePage from "@/pages/home";
import ArticleDetail from "@/pages/article-detail";
import Register from "@/pages/register";
import Header from "./header";
import Login from "@/pages/login";
import ArticleCreatePage from "@/pages/article-create";
import ArticleEditPage from "@/pages/article-edit";
import DashboardPage from "@/pages/dashboard";

const ErrorPage = () => {
  const error = useRouteError();
  console.error(error);

  return (
    <div
      id="error-page"
      className="flex flex-col items-center justify-center min-h-screen bg-red-50 text-gray-800 p-6"
    >
      <img
        src="/error-illustration.jpg"
        alt="Error"
        className="w-100 h-100 mb-4"
      />
      <h1 className="text-6xl font-extrabold text-red-600 mb-4">Oops!</h1>
      <p className="text-xl mb-8">Sorry, an unexpected error has occurred.</p>
      <Link
        to="/"
        className="bg-accent text-white px-6 py-3 rounded-full hover:bg-accent/90 transition"
      >
        Go Home
      </Link>
    </div>
  );
};

const RootLayout = () => {
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "error",
        element: <ErrorPage />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "create/article",
        element: <ArticleCreatePage />,
      },
      {
        path: "edit/article/:id",
        element: <ArticleEditPage />,
      },
      {
        path: "articles/:id",
        element: <ArticleDetail />,
      },
      {
        path: "dashboard",
        element: <DashboardPage />,
      },
    ],
  },
]);

const Router: React.FC = () => {
  return <RouterProvider router={router} />;
};

export default Router;
