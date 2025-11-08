// src/api/cartApi.ts

// --- Mock API Data & Functions ---

export async function fetchProducts() {
  // 🛍️ Mock Products in ₹
  return [
    { _id: '1', name: 'Cotton T-shirt', price: 499 },
    { _id: '2', name: 'Denim Jeans', price: 1199 },
    { _id: '3', name: 'Sneakers', price: 2499 },
    { _id: '4', name: 'Smart Watch', price: 3999 },
    { _id: '5', name: 'Backpack', price: 899 },
    { _id: '6', name: 'Wireless Earbuds', price: 1999 },
    { _id: '7', name: 'Sunglasses', price: 699 },
    { _id: '8', name: 'Leather Wallet', price: 599 },
  ];
}

// Mock cart data in memory
let cart: { _id: string; name: string; price: number; qty: number }[] = [];

export async function fetchCart() {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return { items: cart, total };
}

export async function addToCart(productId: string, qty: number) {
  const products = await fetchProducts();
  const product = products.find((p) => p._id === productId);
  if (!product) return { items: cart, total: 0 };

  const existing = cart.find((item) => item._id === productId);
  if (existing) existing.qty += qty;
  else cart.push({ ...product, qty });

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return { items: cart, total };
}

export async function removeItemFromCart(itemId: string) {
  cart = cart.filter((item) => item._id !== itemId);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return { items: cart, total };
}

export async function checkout() {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const receipt = {
    orderId: 'ORDER-' + Math.floor(Math.random() * 100000),
    total,
    timestamp: new Date().toLocaleString(),
  };
  cart = [];
  return receipt;
}

export {}; // ✅ ensures it's treated as a module
