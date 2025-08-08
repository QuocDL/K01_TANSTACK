import { createBrowserRouter, RouterProvider, type RouteObject } from "react-router";
import PublicRoutes from "./PublicRoutes";

const route: RouteObject[] = [...PublicRoutes];

const router = createBrowserRouter(route)

export const AppRoutes = () => {
  return <RouterProvider router={router} />;
};
