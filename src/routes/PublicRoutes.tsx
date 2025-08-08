import type { RouteObject } from "react-router";
import HomePage from "../pages/Home";

const PublicRoutes: RouteObject[] = [
  {
    path: "/",
    element: <HomePage />,
  },
];

export default PublicRoutes;
