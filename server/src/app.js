import express from "express"

const app = express()

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


import productRouter from "./routes/product.routes.js"
import listenerRouter from "./routes/listener.routes.js"

app.use("/api/v1/products", productRouter);
app.use("/api/v1/listener", listenerRouter);


app.use((error, _, res, _) => {

    return res.status(500).json({
        status: 500,
        statusText: error.message || "Internal Server Error"
    })

})

export default app;