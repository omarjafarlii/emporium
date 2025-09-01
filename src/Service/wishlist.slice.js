import { createSlice } from "@reduxjs/toolkit";

const wishlistslice = createSlice({
    name: 'wishlist',
    initialState: {
        item: []
    },
    reducers: {
        add: (state, actions) => {
            const checkedItem = state.item.find(elm => elm.id === actions.payload.id)
            if(checkedItem) {
                state.item = state.item.filter(item => item.id !== actions.payload.id);
            }
            else{
                state.item.push({...actions.payload})
            }
        },
        remove: (state, actions) => {
        state.item = state.item.filter(elm => elm.id !== actions.payload.id)
    }
    }
})

export const { add, remove } = wishlistslice.actions

const wishlist = wishlistslice.reducer

export default wishlist