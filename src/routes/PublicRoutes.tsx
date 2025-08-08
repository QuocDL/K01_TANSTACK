import type { RouteObject } from "react-router";
import ManageStudents from "../pages/ManageStudents/ManageStudents";

const PublicRoutes: RouteObject[] = [
  {
    path: "/",
    element: <ManageStudents />,
  },
];

export default PublicRoutes;
