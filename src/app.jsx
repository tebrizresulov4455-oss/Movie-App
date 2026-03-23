import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";

import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import MainLayout from "./layouts/MainLayout";
import SearchResults from "./pages/SearchResults";
import Popular from "./pages/Popular"; // ✅ Popular səhifəsini əlavə etdik
import About from "./pages/About";
import Login from "./pages/LoginState"; // ✅ Login səhifəsini əlavə etdik
import Register from "./pages/Register";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "movies",
        element: <Movies />,
      },
      {
        path: "movies/:id",
        element: <MovieDetails />,
      },
      {
        path: "search",
        element: <SearchResults />, // search ?q=father
      },
      {
        path: "popular", // ✅ yeni route
        element: <Popular />, // Popular.jsx render olunacaq
      },
      {
        path: "about", // ✅ yeni route
        element: <About />, // About.jsx render olunacaq
      },
      {
        path: "login", // ✅ yeni route
        element: <Login />, // Login.jsx render olunacaq
      },
      {
        path: "register", // ✅ yeni route
        element: <Register />, // Register.jsx render olunacaq
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={routes} />;
}

export default App;
