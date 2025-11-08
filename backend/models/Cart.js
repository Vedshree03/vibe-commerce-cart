const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Define the schema for a single item within the cart (sub-document)
const CartItemSchema = new Schema({
    // Use Mongoose.Schema.Types.ObjectId to reference the Product model
    productId: {
        type: Schema.Types.ObjectId,
        ref: 'Product', // This tells Mongoose which model to reference
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
        min: [1, 'Quantity must be at least 1'],
        default: 1
    },
});

// The main Cart schema will just be an array of CartItemSchema sub-documents.
// Since the assignment implies a simple, single-session cart (no mock user persistence),
// we will structure it as a collection of individual cart items.

// However, a simpler design for a REST API and a single-session cart is to 
// treat the entire Cart collection as holding the individual items themselves.

const CartSchema = new Schema({
    // Item Reference
    productId: {
        type: Schema.Types.ObjectId,
        ref: 'Product', 
        required: true,
        unique: true // Ensures only one entry per product in the cart
    },
    quantity: {
        type: Number,
        required: true,
        min: [1, 'Quantity must be at least 1']
    },
    // Optional: You could track which user owns the cart, but for this mock assignment, 
    // we'll assume the cart is session-based and manage it globally or by session ID later.
}, {
    timestamps: true 
});

const Cart = mongoose.model('Cart', CartSchema);
module.exports = Cart;