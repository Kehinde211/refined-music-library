import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import AlbumFormPage from "./pages/AlbumFormPage";
import AlbumListPage from "./pages/AlbumListPage";
import LoginPage from "./pages/LoginPage";
import MyLibraryPage from "./pages/MyLibraryPage";
import RegisterPage from "./pages/RegisterPage";
import StatsPage from "./pages/StatsPage";
import UserProfilePage from "./pages/UserProfilePage";
import { Layout } from "./components/layout/Layout";
import NotFoundPage from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFoundPage />,
    children: [
      // Renders App when landing on exactly '/'
      { index: true, element: <App /> },

      // Auth & Core Routes
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      { path: 'library', element: <MyLibraryPage /> },
      { path: 'stats', element: <StatsPage /> },
      { path: 'users/:id', element: <UserProfilePage /> },

      // Nested Album Routes
      {
        path: "albums",
        children: [
          { index: true, element: <AlbumListPage /> },   // Route: /albums (List of all albums)
          { path: "new", element: <AlbumFormPage /> },    // Route: /albums/new (Create album form)
          { path: ":id", element: <AlbumFormPage /> }     // Route: /albums/:id (View/Edit album by ID)
        ]
      }
    ]
  }
]);