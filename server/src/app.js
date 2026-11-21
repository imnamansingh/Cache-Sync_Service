import express from "express"

const app = express()

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


import productRouter from "./routes/product.routes.js"
app.use("/api/v1/products", productRouter);


app.use((error, req, res, next) => {

    return res.status(500).json({
        status: 500,
        statusText: "Internal Server Error"
    })

})

export default app;