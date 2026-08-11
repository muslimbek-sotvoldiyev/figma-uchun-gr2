import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const userApi = createApi({
    reducerPath: "userApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "https://user-crud2-production.up.railway.app/",
        prepareHeaders: (headers) => {
            headers.set("Authorization", `Bearer ${localStorage.getItem("accesstoken")}`)
            return headers
        }
    }),
    endpoints: (builder) => ({
        GetUser: builder.query({
            query: () => `/products`,
        })
    })
})

export const {
    useGetUserQuery
} = userApi;

export default userApi