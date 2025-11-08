// src/App.tsx
import React, { useState, useEffect } from "react";
import {
  fetchProducts,
  fetchCart,
  addToCart,
  removeItemFromCart,
  checkout,
} from "./api/cartApi";

interface Product {
  _id: string;
  name: string;
  price: number;
}

interface CartItem extends Product {
  qty: number;
}

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [receipt, setReceipt] = useState<any>(null);

  useEffect(() => {
    async function loadData() {
      const productsData = await fetchProducts();
      const cartData = await fetchCart();
      setProducts(productsData);
      setCart(cartData.items);
      setTotal(cartData.total);
    }
    loadData();
  }, []);

  async function handleAddToCart(id: string) {
    const updatedCart = await addToCart(id, 1);
    setCart(updatedCart.items);
    setTotal(updatedCart.total);
  }

  async function handleRemoveFromCart(id: string) {
    const updatedCart = await removeItemFromCart(id);
    setCart(updatedCart.items);
    setTotal(updatedCart.total);
  }

  async function handleCheckout() {
    const receiptData = await checkout();
    setReceipt(receiptData);
    setCart([]);
    setTotal(0);
  }

  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        backgroundColor: "#f8f9fa",
        minHeight: "100vh",
        padding: "40px",
        color: "#333",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          backgroundColor: "#fff",
          borderRadius: "16px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          padding: "30px",
        }}
      >
        <h1 style={{ textAlign: "center", color: "#007bff" }}>🛒 Vibe Commerce Cart</h1>

        {/* Products */}
        <h2 style={{ marginTop: "30px", borderBottom: "2px solid #eee", paddingBottom: "8px" }}>
          Products
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "15px",
          }}
        >
          {products.map((p) => (
            <div
              key={p._id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "12px",
                padding: "15px",
                backgroundColor: "#fafafa",
                textAlign: "center",
                transition: "transform 0.2s",
              }}
            >
              <h3>{p.name}</h3>
              <p style={{ fontWeight: "bold", color: "#28a745" }}>₹{p.price}</p>
              <button
                onClick={() => handleAddToCart(p._id)}
                style={{
                  backgroundColor: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  padding: "8px 16px",
                  cursor: "pointer",
                }}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {/* Cart */}
        <h2 style={{ marginTop: "40px", borderBottom: "2px solid #eee", paddingBottom: "8px" }}>
          Cart
        </h2>
        {cart.length === 0 ? (
          <p style={{ color: "#888" }}>Your cart is empty</p>
        ) : (
          cart.map((item) => (
            <div
              key={item._id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "8px 0",
                borderBottom: "1px solid #eee",
              }}
            >
              <span>
                {item.name} × {item.qty}
              </span>
              <span>
                ₹{item.price * item.qty}{" "}
                <button
                  onClick={() => handleRemoveFromCart(item._id)}
                  style={{
                    marginLeft: "10px",
                    backgroundColor: "#dc3545",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    padding: "4px 8px",
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
              </span>
            </div>
          ))
        )}

        <h3 style={{ textAlign: "right", marginTop: "20px" }}>Total: ₹{total.toFixed(2)}</h3>

        <div style={{ textAlign: "right" }}>
          <button
            onClick={handleCheckout}
            disabled={cart.length === 0}
            style={{
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "8px",
              padding: "10px 20px",
              cursor: "pointer",
              marginTop: "10px",
            }}
          >
            Checkout
          </button>
        </div>

        {/* Receipt */}
        {receipt && (
          <div
            style={{
              marginTop: "30px",
              padding: "20px",
              backgroundColor: "#f1f3f5",
              borderRadius: "12px",
            }}
          >
            <h3>🧾 Checkout Receipt</h3>
            <p>
              <strong>Order ID:</strong> {receipt.orderId}
            </p>
            <p>
              <strong>Total Paid:</strong> ₹{receipt.total.toFixed(2)}
            </p>
            <p>
              <strong>Time:</strong> {receipt.timestamp}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
