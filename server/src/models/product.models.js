import mongoose from "mongoose"

const productSchema = new mongoose.Schema({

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