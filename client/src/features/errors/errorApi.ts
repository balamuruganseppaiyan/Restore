
import { baseApi } from "../../app/api/baseApi";

export const errorApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        get400Error: builder.query<string, void>({
            query: () => "buggy/bad-request",
        }),
        get401Error: builder.query<string, void>({
            query: () => "buggy/unauthorized",
        }),
        get404Error: builder.query<string, void>({
            query: () => "buggy/not-found",
        }),
        get500Error: builder.query<string, void>({
            query: () => "buggy/server-error",
        }),
        getValidationError: builder.query<string, void>({
            query: () => "buggy/validation-error",
        }),
    }),
});

export const {
    useLazyGet400ErrorQuery,
    useLazyGet401ErrorQuery,
    useLazyGet404ErrorQuery,
    useLazyGet500ErrorQuery,
    useLazyGetValidationErrorQuery,
} = errorApi;
