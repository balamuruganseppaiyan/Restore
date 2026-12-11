
import { createBrowserRouter, Navigate } from "react-router-dom";

import App from "../layout/App";
import Catalog from "../../features/catalog/Catalog";
import AboutPage from "../../features/about/AboutPage";
import ContactPage from "../../features/contact/ContactPage";
import ProductDetails from "../../features/catalog/ProductDetails";
import ServerError from "../errors/ServerError";
import NotFound from "../errors/NotFound";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            { index: true, element: <Catalog /> },
            { path: "about", element: <AboutPage /> },
            { path: "contact", element: <ContactPage /> },
            { path: "catalog/:id", element: <ProductDetails /> },
        ],
    },
    {
        path: "/server-error",
        element: <ServerError />,
    },
    {
        path: "/not-found",
        element: <NotFound />,
    },
    {
        path: "*",
        element: <Navigate to="/not-found" replace />,
    },
]);
