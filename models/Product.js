const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: [true, "Product name is required"],
        trim: true
    },
    price: {
        type: Number,
        required: true,
        min: [0, "Price must be positive"]
    },
    category: {
        type: String,
        required: true,
        enum: ["Electronics", "Clothing", "Food", "Books"]
    },
    inStock: {
        type: Boolean,
        default: true
    }
},
{ timestamps: true }
);


productSchema.methods.getProductInfo = function () {
    return `${this.name} costs $${this.price}`;
};

module.exports = mongoose.model("Product", productSchema);