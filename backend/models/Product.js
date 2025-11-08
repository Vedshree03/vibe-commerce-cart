const mongoose = require('mongoose');

// Define the schema for a single product item
const ProductSchema = new mongoose.Schema({
    // MongoDB automatically adds an _id field, but it's good practice
    // to include a unique identifier if you plan to reference it by a simple ID.
    // However, since we'll use the _id for lookup, we'll keep it simple.

    name: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true,
        unique: true
    },
    price: {
        type: Number,
        required: [true, 'Product price is required'],
        min: [0.01, 'Price must be greater than zero']
    },
    // Optional: add a description or image URL for a richer product
    description: {
        type: String,
        trim: true,
        default: 'A cool product from Vibe Commerce.'
    }
}, {
    timestamps: true // Adds createdAt and updatedAt fields automatically
});

// Create and export the Product model
const Product = mongoose.model('Product', ProductSchema);
module.exports = Product;