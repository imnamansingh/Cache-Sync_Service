import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    redisData: null
}

const redisSlice = createSlice({
    name: "redis",
    initialState,
    reducers: {
        setData: (state, action) => {
            state.redisData = action.payload.redisData
        }
    }
})

export const { setData } = redisSlice.actions;
export default redisSlice.reducer;
