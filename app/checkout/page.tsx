"use client";
import { useEffect, useState } from "react";

export default function CheckoutPage() {
  const [status, setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("status") === "success") setStatus("success");
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePay = async () => {
    if (!form.name || !form.email || !form.phone) {
      alert("Please fill in all required fields.");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: 34900, currency: "INR", receipt: "order_001" }),
      });
      const data = await res.json();
      if (!data.id) throw new Error("Order creation failed");

      const win = window as any;
      const options = {
        key: "rzp_test_YourKeyHere",
        amount: 34900,
        currency: "INR",
        name: "Water Bottle",
        description: "Wave-Grip Hydration Bottle",
        order_id: data.id,
        image: "/product-1.jpeg",
        prefill: { name: form.name, email: form.email, contact: form.phone },
        theme: { color: "#2A4BFF" },
        handler: () => setStatus("success"),
      };
      new win.Razorpay(options).open();
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <script src="https://checkout.razorpay.com/v1/checkout.js" async></script>
      <div style={{ minHeight: "100vh", background: "#f5f8ff", fontFamily: "'Inter', sans-serif", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
        {status === "success" ? (
          <div style={{ background: "#fff", borderRadius: 20, padding: "60px 48px", textAlign: "center", maxWidth: 480, width: "100%", boxShadow: "0 8px 48px rgba(42,75,255,0.1)" }}>
            <div style={{ fontSize: "4rem", marginBottom: 20 }}>💧</div>
            <h2 style={{ fontSize: "2rem", fontWeight: 900, color: "#111", marginBottom: 12 }}>Order Confirmed!</h2>
            <p style={{ color: "#666", marginBottom: 32, lineHeight: 1.7, fontWeight: 300 }}>
              Thank you for choosing Wave-Grip. Your hydration upgrade is on its way.
            </p>
            <a href="/" style={{
              background: "#2A4BFF",
              color: "#fff",
              textDecoration: "none",
              borderRadius: 24,
              padding: "14px 36px",
              fontWeight: 700,
              display: "inline-block"
            }}>Back to Home</a>
          </div>
        ) : (
          <div style={{ background: "#fff", borderRadius: 20, padding: "48px", maxWidth: 560, width: "100%", boxShadow: "0 8px 48px rgba(42,75,255,0.1)" }}>
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 32 }}>
              <div style={{ width: 32, height: 32, background: "#2A4BFF", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C8 8 4 12 4 16a8 8 0 0016 0c0-4-4-8-8-14z" fill="#fff"/>
                </svg>
              </div>
              <span style={{ fontWeight: 800, fontSize: "1.1rem" }}>Water Bottle</span>
            </div>

            <h1 style={{ fontSize: "1.8rem", fontWeight: 900, marginBottom: 8 }}>Complete Your Order</h1>
            <p style={{ color: "#888", fontSize: "0.9rem", marginBottom: 36, fontWeight: 300 }}>Wave-Grip Hydration Bottle — ₹349</p>

            {/* Product summary */}
            <div style={{ display: "flex", gap: 16, padding: "16px", background: "#f5f8ff", borderRadius: 12, marginBottom: 32, alignItems: "center" }}>
              <img src="/product-1.jpeg" alt="Wave-Grip Bottle" style={{ width: 64, height: 64, objectFit: "contain", borderRadius: 8 }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>Wave-Grip Hydration Bottle</div>
                <div style={{ fontSize: "0.85rem", color: "#777", fontWeight: 300 }}>750ml · BPA-Free · Blue</div>
              </div>
              <div style={{ marginLeft: "auto", fontWeight: 800, fontSize: "1.1rem", color: "#2A4BFF" }}>₹349</div>
            </div>

            {/* Form */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 28 }}>
              {[
                { name: "name", label: "Full Name *", type: "text", placeholder: "Priya Sharma" },
                { name: "email", label: "Email *", type: "email", placeholder: "priya@email.com" },
                { name: "phone", label: "Phone *", type: "tel", placeholder: "+91 98765 43210" },
              ].map(field => (
                <div key={field.name}>
                  <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: 6, color: "#444" }}>{field.label}</label>
                  <input
                    type={field.type}
                    name={field.name}
                    value={form[field.name as keyof typeof form]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    style={{
                      width: "100%",
                      border: "1.5px solid #e0e0e0",
                      borderRadius: 12,
                      padding: "12px 16px",
                      fontSize: "0.95rem",
                      outline: "none",
                      fontFamily: "'Inter', sans-serif",
                      transition: "border-color 0.3s"
                    }}
                    onFocus={e => e.target.style.borderColor = "#2A4BFF"}
                    onBlur={e => e.target.style.borderColor = "#e0e0e0"}
                  />
                </div>
              ))}
              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: 6, color: "#444" }}>Delivery Address</label>
                <textarea
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Your full delivery address"
                  rows={3}
                  style={{
                    width: "100%",
                    border: "1.5px solid #e0e0e0",
                    borderRadius: 12,
                    padding: "12px 16px",
                    fontSize: "0.95rem",
                    outline: "none",
                    fontFamily: "'Inter', sans-serif",
                    resize: "vertical",
                    transition: "border-color 0.3s"
                  }}
                  onFocus={e => e.target.style.borderColor = "#2A4BFF"}
                  onBlur={e => e.target.style.borderColor = "#e0e0e0"}
                />
              </div>
            </div>

            {/* Summary */}
            <div style={{ borderTop: "1px solid #eee", paddingTop: 20, marginBottom: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", marginBottom: 8 }}>
                <span style={{ color: "#777" }}>Wave-Grip Bottle × 1</span>
                <span>₹349</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", marginBottom: 8 }}>
                <span style={{ color: "#777" }}>Delivery</span>
                <span style={{ color: "#1a9e5a", fontWeight: 600 }}>FREE</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "1.1rem", marginTop: 12, paddingTop: 12, borderTop: "1px solid #eee" }}>
                <span>Total</span>
                <span style={{ color: "#2A4BFF" }}>₹349</span>
              </div>
            </div>

            <button
              onClick={handlePay}
              disabled={status === "loading"}
              style={{
                width: "100%",
                background: "#2A4BFF",
                color: "#fff",
                border: "none",
                borderRadius: 24,
                padding: "16px",
                fontWeight: 800,
                fontSize: "1rem",
                cursor: "pointer",
                boxShadow: "0 6px 24px rgba(42,75,255,0.28)",
                transition: "transform 0.3s, box-shadow 0.3s",
                opacity: status === "loading" ? 0.7 : 1
              }}
              onMouseEnter={e => { if (status !== "loading") (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"; }}
            >
              {status === "loading" ? "Processing…" : "Pay ₹349 Securely"}
            </button>

            {status === "error" && (
              <p style={{ color: "#e44", textAlign: "center", marginTop: 12, fontSize: "0.875rem" }}>
                Payment failed. Please try again.
              </p>
            )}

            <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 20 }}>
              {["🔐 SSL Secured", "💳 Razorpay", "✓ Safe Checkout"].map((t, i) => (
                <span key={i} style={{ fontSize: "0.78rem", color: "#aaa" }}>{t}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}