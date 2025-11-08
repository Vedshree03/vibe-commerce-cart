// backend/seed.js

require('dotenv').config(); // Load environment variables
const mongoose = require('mongoose');
const Product = require('./models/Product'); // Import the Product model

const MONGO_URI = process.env.MONGODB_URI;

// 8 Mock Products for Vibe Commerce
const mockProducts = [
    { name: 'Vibe T-Shirt (Organic)', price: 29.99, description: 'Soft, organic cotton for maximum vibes.' },
    { name: 'Zen Garden Kit', price: 45.00, description: 'Create your own miniature oasis of calm.' },
    { name: 'Aura Candle (Lavender)', price: 19.50, description: 'A relaxing scent to set the mood.' },
    { name: 'Digital Detox Timer', price: 35.00, description: 'A simple hourglass to limit screen time.' },
    { name: 'Acoustic Headset', price: 120.99, description: 'Premium sound without the noise.' },
    { name: 'Vintage Polaroids', price: 8.99, description: 'A pack of retro-inspired photo prints.' },
    { name: 'Lunar Phase Desk Mat', price: 24.00, description: 'Stylish and spacious desk protection.' },
    { name: 'Minimalist Coffee Mug', price: 14.95, description: 'Perfect vessel for slow mornings.' },
];

async function seedProducts() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('--- MongoDB Connected for Seeding ---');

        // 1. Clear existing products (optional, but good for starting fresh)
        await Product.deleteMany({});
        console.log('Existing products cleared.');

        // 2. Insert new products
        await Product.insertMany(mockProducts);
        console.log(`✅ ${mockProducts.length} Products seeded successfully!`);

    } catch (error) {
        console.error('❌ Error during seeding:', error.message);
    } finally {
        // 3. Disconnect when done
        await mongoose.disconnect();
        console.log('--- MongoDB Disconnected ---');
        process.exit();
    }
}

seedProducts();