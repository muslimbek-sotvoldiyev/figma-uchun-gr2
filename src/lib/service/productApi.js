import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const productApi = createApi({
    reducerPath: "productApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "https://user-crud2-production.up.railway.app/",
        prepareHeaders: (headers) => {
            headers.set("Authorization", `Bearer ${localStorage.getItem("accesstoken")}`)
            return headers
        }
    }),
    endpoints: (builder) => ({
        GetProduct: builder.query({
            query: () => `/products`,
        })
    })
})

export const {
    useGetProductQuery
} = productApi;

export default productApi