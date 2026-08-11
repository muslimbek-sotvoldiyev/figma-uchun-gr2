import { configureStore } from "@reduxjs/toolkit";
import { productApi } from "./service/productApi";
import userApi from "./service/UserApi";

export const store = configureStore({
    reducer: {
        [productApi.reducerPath]: productApi.reducer,
        [userApi.reducerPath]: userApi.reducer,
    },
    middleware: (getDefaultMiddleware) => {
        return getDefaultMiddleware().concat(productApi.middleware, userApi.middleware)
    }
})

export default store

// @reduxjs/toolkit
// react-redux 