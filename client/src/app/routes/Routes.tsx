import { createBrowserRouter } from "react-router-dom";
import App from "../layout/App";
import ProductDetails from "../../features/catalog/ProductDetails";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />
    },
    {
        path: "/catalog/:id",
        element: <ProductDetails />
    }
]);
    