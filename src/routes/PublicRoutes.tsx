import type { RouteObject } from "react-router";
import ManageStudents from "../pages/ManageStudents/ManageStudents";
import CreateStudents from "../pages/ManageStudents/CreateStudents";

const PublicRoutes: RouteObject[] = [
  {
    path: "/",
    element: <ManageStudents />,
  },
  {
    path: '/create',
    element: <CreateStudents/>
  },
    {
    path: '/update/:id',
    element: <CreateStudents/>
  }
];

export default PublicRoutes;
