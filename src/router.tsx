import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { RouteError } from "./pages/RouteError";

const Home = lazy(() => import("./pages/Home"));
const People = lazy(() => import("./pages/People"));
const Services = lazy(() => import("./pages/Services"));
const Works = lazy(() => import("./pages/Works"));
const WorkDetail = lazy(() => import("./pages/WorkDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Insights = lazy(() => import("./pages/Insights"));
const BlogBrandConsistency = lazy(() => import("./pages/BlogBrandConsistency"));
const NotFound = lazy(() => import("./pages/NotFound"));

export const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <People /> },
      { path: "services", element: <Navigate replace to="/#services" /> },
      { path: "brand-design", element: <Services /> },
      { path: "web-design", element: <Services /> },
      { path: "digital-marketing", element: <Services /> },
      { path: "ux-ui-design", element: <Services /> },
      { path: "web-development", element: <Services /> },
      { path: "works", element: <Works /> },
      { path: "works/:slug", element: <WorkDetail /> },
      { path: "contacts", element: <Contact /> },
      { path: "privacy", element: <Privacy /> },
      { path: "insights", element: <Insights /> },
      { path: "blog/brand-consistency-matters-for-growing-businesses-in-dubai", element: <BlogBrandConsistency /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
