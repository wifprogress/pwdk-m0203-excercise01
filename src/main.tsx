import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import HomePage from "./pages/HomePage/HomePage";

const router = createBrowserRouter([{ path: "/", element: <HomePage /> }]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
