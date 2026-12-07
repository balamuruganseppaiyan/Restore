
import { createApi } from "@reduxjs/toolkit/query/react";
import { fetchBaseQuery } from "@reduxjs/toolkit/query";

import type { Product } from "../../app/models/Products";

export const catalogApi = createApi({
    reducerPath: "catalogApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "https://localhost:5001/api/"
    }),

    tagTypes: ["Products"],

    endpoints: (builder) => ({
        fetchProducts: builder.query<Product[], void>({
            query: () => "products",
            providesTags: ["Products"]
        }),

        fetchProductDetails: builder.query<Product, number>({
            query: (id) => `products/${id}`
        })
    })
});

export const {
    useFetchProductsQuery,
    useFetchProductDetailsQuery
} = catalogApi;
