import { createSlice } from "@reduxjs/toolkit";

const basketslice = createSlice({
    name: 'basket',
    initialState: {
        flag: false
    },
    reducers: {
        toggle: (state) => {
            state.flag = !state.flag
        }
    }
})

export const { toggle } = basketslice.actions

const basket = basketslice.reducer

export default basket