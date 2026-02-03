import React, { useState } from "react";

function CartItem({ item, updateQty, removeItem }) {
  const [saved, setSaved] = useState(false);

  return (
    <div
      style={{
        background: "#ffffff",
        padding: "20px",
        marginBottom: "18px",
        borderRadius: "22px",
        display: "flex",
        gap: "20px",
        boxShadow: "0 15px 35px rgba(0,0,0,0.08)",
      }}
    >
      {/* Image */}
      <img
        src={item.image}
        alt={item.name}
        style={{
          width: "90px",
          height: "90px",
          borderRadius: "14px",
          objectFit: "cover",
        }}
      />

      {/* Info */}
      <div style={{ flex: 1 }}>
        <h3 style={{ margin: 0, color: "#1f2937" }}>
          {item.name}
        </h3>

        <p style={{ color: "#6b7280", margin: "6px 0" }}>
          ⭐ {item.rating} • Free Delivery
        </p>

        <p style={{ fontSize: "14px" }}>
          ${item.price} × {item.qty}
        </p>

        <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
          <Btn onClick={() => updateQty(item.id, 1)}>+</Btn>
          <Btn onClick={() => updateQty(item.id, -1)}>−</Btn>
          <Btn onClick={() => setSaved(!saved)}>
            {saved ? "Saved ✓" : "Save"}
          </Btn>
          <Btn danger onClick={() => removeItem(item.id)}>
            Remove
          </Btn>
        </div>
      </div>

      {/* Price */}
      <div
        style={{
          fontWeight: "bold",
          color: "#4f6ef7",
          fontSize: "18px",
        }}
      >
        ${item.price * item.qty}
      </div>
    </div>
  );
}

function Btn({ children, onClick, danger }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: danger ? "#fee2e2" : "#e0e7ff",
        border: "1px solid #ddd",
        padding: "6px 14px",
        borderRadius: "16px",
        cursor: "pointer",
        fontSize: "13px",
      }}
    >
      {children}
    </button>
  );
}

export default CartItem;
