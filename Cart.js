import React, { useState } from "react";
import CartItem from "./CartItem";

function Cart() {
  const [couponApplied, setCouponApplied] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  const [items, setItems] = useState([
    {
      id: 1,
      name: "Wireless Mouse",
      price: 15,
      qty: 1,
      image: "https://via.placeholder.com/100?text=Mouse",
      rating: 4.5,
    },
    {
      id: 2,
      name: "Keyboard",
      price: 25,
      qty: 2,
      image: "https://via.placeholder.com/100?text=Keyboard",
      rating: 4.3,
    },
    {
      id: 3,
      name: "USB-C Cable",
      price: 8,
      qty: 1,
      image: "https://via.placeholder.com/100?text=Cable",
      rating: 4.6,
    },
  ]);

  const updateQty = (id, delta) => {
    setItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, qty: Math.max(1, item.qty + delta) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax - discount;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg,#eef2ff,#f9fbff)",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      {/* Top scrolling ad */}
      <div
        style={{
          background: "#4f6ef7",
          color: "#fff",
          padding: "12px",
          textAlign: "center",
          fontSize: "14px",
        }}
      >
        Free Delivery • Easy Returns • Secure Payments • Quality Products
      </div>

      <div style={{ maxWidth: "1000px", margin: "auto", padding: "32px" }}>
        <h1 style={{ color: "#1f2937" }}>🛒 Shopping Cart</h1>

        <button
          style={couponBtn}
          onClick={() => setCouponApplied(true)}
        >
          🎟️ Apply Coupon (10% OFF)
        </button>

        {/* Cart items */}
        <div style={{ marginTop: "30px" }}>
          {items.length === 0 && (
            <p style={{ color: "#6b7280" }}>Your cart is empty</p>
          )}

          {items.map(item => (
            <CartItem
              key={item.id}
              item={item}
              updateQty={updateQty}
              removeItem={removeItem}
            />
          ))}
        </div>

        {/* Summary */}
        {items.length > 0 && (
          <div style={summaryCard}>
            <p>Subtotal: ${subtotal}</p>
            <p>Tax: ${tax}</p>
            <p style={{ color: "#4f6ef7" }}>Discount: −${discount}</p>
            <hr />
            <h2 style={{ color: "#4f6ef7" }}>Total: ${total}</h2>

            <button
              style={payBtn}
              onClick={() => setShowPayment(true)}
            >
              Proceed to Payment →
            </button>
          </div>
        )}
      </div>

      {/* Payment Modal */}
      {showPayment && (
        <div style={overlay}>
          <div style={paymentCard}>
            <h2>Scan to Pay</h2>
            <p style={{ color: "#6b7280" }}>
              Dummy QR (demo only)
            </p>

            <div style={qrBox}>
              █ ▄ ▀ █ ▄ ▀ █  
              ▀ █ ▄ ▀ █ ▄ ▀  
              █ ▄ ▀ █ ▄ ▀ █  
              ▀ █ ▄ ▀ █ ▄ ▀  
            </div>

            <button
              style={secondaryBtn}
              onClick={() => setShowPayment(false)}
            >
              Cancel
            </button>

            <button
              style={payBtn}
              onClick={() => {
                alert("✅ Payment Successful (Demo)");
                setShowPayment(false);
              }}
            >
              Confirm Payment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* Styles */
const couponBtn = {
  background: "#e0e7ff",
  border: "1px solid #a5b4fc",
  padding: "10px 18px",
  borderRadius: "20px",
  cursor: "pointer",
  marginTop: "10px",
};

const summaryCard = {
  marginTop: "30px",
  background: "#ffffff",
  padding: "24px",
  borderRadius: "20px",
  boxShadow: "0 20px 40px rgba(79,110,247,0.15)",
};

const payBtn = {
  background: "#4f6ef7",
  color: "#fff",
  border: "none",
  padding: "14px",
  borderRadius: "22px",
  width: "100%",
  marginTop: "12px",
  cursor: "pointer",
};

const secondaryBtn = {
  background: "#e0e7ff",
  border: "none",
  padding: "10px 16px",
  borderRadius: "18px",
  cursor: "pointer",
  marginBottom: "10px",
};

const overlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(79,110,247,0.3)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const paymentCard = {
  background: "#fff",
  padding: "30px",
  borderRadius: "24px",
  width: "320px",
  textAlign: "center",
};

const qrBox = {
  background: "#eef2ff",
  padding: "20px",
  borderRadius: "14px",
  margin: "20px 0",
  fontFamily: "monospace",
};

export default Cart;
