
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { router } from "../routes/Routes";


const baseQuery = fetchBaseQuery({
    baseUrl: "https://localhost:5001/api/",
});

const baseQueryWithErrorHandling: typeof baseQuery = async (
    args,
    api,
    extraOptions
) => {
    const result = await baseQuery(args, api, extraOptions);

    if (result.error?.status === 404) {
        router.navigate("/not-found");
    }

    if (result.error?.status === 500) {
        router.navigate("/server-error", {
            state: {
                error: result.error.data,
            },
        });
    }

    return result;
};

export const baseApi = createApi({
    reducerPath: "api",
    baseQuery: baseQueryWithErrorHandling,
    tagTypes: ["Products"],
    endpoints: () => ({}),
});
