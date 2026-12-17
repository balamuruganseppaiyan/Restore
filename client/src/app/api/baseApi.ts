
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseApi = createApi({
    reducerPath: "api",

    baseQuery: fetchBaseQuery({
        baseUrl: "https://localhost:5001/api/",
        credentials: "include",
    }),

    tagTypes: ["Products", "Basket"],

    endpoints: () => ({}),
});
