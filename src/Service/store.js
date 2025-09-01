import { configureStore } from "@reduxjs/toolkit";
import wishlist from "./wishlist.slice";
import basket from "./basket.slice";

export const store = configureStore({
    reducer: {
        wishlist: wishlist,
        basket: basket
    }
})