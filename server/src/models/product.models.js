import mongoose from "mongoose"

const productSchema = new mongoose.Schema({

    _id: {
        type: Number,
        required: true,
        unique: true,

    },
    name: {
        type: String,
        required: true,
        unique: true
    },
    price: Number,
    category: String,
    description: String,

},{ timestamps: true });

export const Product = mongoose.model("Product", productSchema);