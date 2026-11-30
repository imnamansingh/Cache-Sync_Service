import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    activePage: 0
}

const pageSlice = createSlice({
    name: "page",
    initialState,
    reducers: {
        setActivePage: (state, action) => {
            state.activePage = action.payload.index
        }
    }
})

export const { setActivePage } = pageSlice.actions;
export default pageSlice.reducer;