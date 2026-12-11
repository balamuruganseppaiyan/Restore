
import { baseApi } from "../../app/api/baseApi";
import type { Product } from "../../app/models/Products";

export const catalogApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        fetchProducts: builder.query<Product[], void>({
            query: () => "products",
            providesTags: ["Products"],
        }),

        fetchProductDetails: builder.query<Product, number>({
            query: (id) => `products/${id}`,
            providesTags: ["Products"],
        }),
    }),
});

export const {
    useFetchProductsQuery,
    useFetchProductDetailsQuery,
} = catalogApi;
