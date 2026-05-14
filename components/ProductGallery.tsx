"use client";
import { useState } from "react";

const images = [
  { src: "/product-1.jpeg", alt: "Wave-Grip Hydration Bottle — Front" },
  { src: "/product-2.jpeg", alt: "Wave-Grip Hydration Bottle — Side" },
  { src: "/product-3.jpeg", alt: "Wave-Grip Hydration Bottle — Cap Detail" },
  { src: "/product-4.jpeg", alt: "Wave-Grip Hydration Bottle — Lifestyle" },
];

export default function ProductGallery() {
  const [active, setActive] = useState(0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Main image */}
      <div style={{
        background: "var(--light-bg)",
        borderRadius: 20,
        overflow: "visible",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: 420,
        padding: "24px 12px 0"
      }}>
        <img
          src={images[active].src}
          alt={images[active].alt}
          style={{
            maxHeight: 400,
            width: "100%",
            objectFit: "contain",
            filter: "drop-shadow(0 20px 50px rgba(42,75,255,0.18))",
            transition: "opacity 0.35s ease, transform 0.35s ease",
          }}
        />
        {/* Floating stat */}
        <div style={{
          position: "absolute",
          top: 20, left: 20,
          background: "#fff",
          borderRadius: 12,
          padding: "8px 14px",
          boxShadow: "0 4px 20px rgba(42,75,255,0.1)",
          fontSize: "0.78rem",
          fontWeight: 700,
          color: "var(--primary)"
        }}>
          750ml · BPA-Free
        </div>
      </div>

      {/* Thumbnails */}
      <div style={{ display: "flex", gap: 10 }}>
        {images.map((img, i) => (
          <img
            key={i}
            src={img.src}
            alt={img.alt}
            onClick={() => setActive(i)}
            className={`thumb-img ${active === i ? "active" : ""}`}
            style={{ opacity: active === i ? 1 : 0.55 }}
          />
        ))}
      </div>
    </div>
  );
}