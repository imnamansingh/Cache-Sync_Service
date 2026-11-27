import { configureStore } from "@reduxjs/toolkit"
import redisSlice from "./redisSlice.js"
import pageSlice from "./pageSlice.js"

const store = configureStore({
    reducer: {
        redis: redisSlice,
        page: pageSlice
    }
})

export default store;