"use client";
import { useEffect, useState } from "react";
import Nav from "../components/Nav";
import ProductGallery from "../components/ProductGallery";

/* ── FAQ data ── */
const faqs = [
  { q: "Is it really BPA-free?", a: "Yes. The Wave-Grip Hydration Bottle is crafted from food-grade, BPA-free plastic that meets all international safety standards. No harmful chemicals, ever." },
  { q: "Is it leak-proof?", a: "Absolutely. The flip-top cap features a silicone seal that locks securely, so your bag stays dry no matter what position the bottle is in." },
  { q: "How do I clean it?", a: "It's easy to rinse by hand with warm soapy water. The wide-mouth design allows thorough cleaning without any special tools." },
  { q: "What capacity is the bottle?", a: "The bottle holds 750ml — enough for a solid gym session, a morning commute, or a full day at your desk with one or two refills." },
  { q: "What is the delivery timeline?", a: "We ship across India within 1-2 business days. Most customers receive their order within 4-6 business days of placing it." },
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [added, setAdded] = useState(false);

  /* ── Scroll reveal ── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add("visible");
      }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* ── Razorpay ── */
  const handleBuy = () => {
    const win = window as any;
    if (!win.Razorpay) return alert("Payment gateway loading…");
    const options = {
      key: "rzp_test_YourKeyHere",
      amount: 34900,
      currency: "INR",
      name: "Water Bottle",
      description: "Wave-Grip Hydration Bottle",
      image: "/product-1.jpeg",
      handler: () => { window.location.href = "/checkout?status=success"; },
      prefill: { name: "", email: "", contact: "" },
      theme: { color: "#2A4BFF" },
    };
    new win.Razorpay(options).open();
  };

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <>
      {/* ── Razorpay SDK ── */}
      <script src="https://checkout.razorpay.com/v1/checkout.js" async></script>

      <Nav />

      {/* ════════════════════════════════
          HERO — Full-bleed with asymmetric layout
      ════════════════════════════════ */}
      <section id="home" style={{ padding: 0, background: "#fff", position: "relative", overflow: "visible" }}>
        {/* Background accent circle */}
        <div style={{
          position: "absolute",
          right: "5%", top: "10%",
          width: 520, height: 520,
          background: "radial-gradient(circle, rgba(42,75,255,0.07) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 0
        }} />

        <div className="hero">
          {/* Left: text */}
          <div className="hero-text">
            <div className="hero-badge" style={{ marginBottom: 28 }}>
              <span>⭐</span>
              <span>10,000+ Happy Customers</span>
            </div>

            <h1 className="hero-h1" style={{
              fontSize: "clamp(2.6rem, 6vw, 5.5rem)",
              fontWeight: 900,
              lineHeight: 1.0,
              letterSpacing: "-0.04em",
              color: "var(--text)",
              marginBottom: 24,
              maxWidth: 540
            }}>
              Pure hydration,<br />
              <span style={{ color: "var(--primary)" }}>minimal design</span>
            </h1>

            <p className="hero-sub" style={{
              fontSize: "1.1rem",
              fontWeight: 300,
              lineHeight: 1.75,
              color: "#555",
              maxWidth: 420,
              marginBottom: 36
            }}>
              Stay hydrated without the noise. Our thoughtfully designed water bottle keeps your water clean and your life simple. One bottle, endless refills.
            </p>

            <div className="hero-cta" style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center", marginBottom: 40 }}>
              <button onClick={handleBuy} className="btn-primary">Shop Now</button>
              <a href="#features" className="btn-outline">Learn More</a>
            </div>

            <div className="trust-strip hero-badge" style={{ animation: "none" }}>
              <span className="trust-item"><span style={{ color: "var(--primary)" }}>✓</span> Free Delivery</span>
              <span className="trust-item"><span style={{ color: "var(--primary)" }}>✓</span> Easy Returns</span>
              <span className="trust-item"><span style={{ color: "var(--primary)" }}>✓</span> Secure Payment</span>
            </div>
          </div>

          {/* Right: product image overflowing */}
          <div className="hero-image hero-img-anim">
            <img
              src="/product-1.jpeg"
              alt="Wave-Grip Hydration Bottle"
              style={{
                position: "relative",
                marginRight: "-80px",
                marginBottom: "-40px",
                zIndex: 2,
                width: "115%",
                filter: "drop-shadow(0 30px 60px rgba(42,75,255,0.22))",
              }}
            />
            {/* Floating accent stat */}
            <div style={{
              position: "absolute",
              bottom: 80, left: -20,
              background: "#fff",
              borderRadius: 14,
              padding: "12px 18px",
              boxShadow: "0 8px 32px rgba(42,75,255,0.14)",
              zIndex: 5,
              display: "flex",
              flexDirection: "column",
              gap: 2
            }}>
              <span style={{ fontSize: "1.6rem", fontWeight: 900, color: "var(--primary)", lineHeight: 1 }}>24h</span>
              <span style={{ fontSize: "0.72rem", color: "#777", fontWeight: 500 }}>Stays Cold</span>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <svg className="wave-bottom" viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ width: "100%", height: 60, display: "block" }}>
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#f5f8ff"/>
        </svg>
      </section>

      {/* ════════════════════════════════
          BADGE STRIP
      ════════════════════════════════ */}
      <section id="trust" style={{ background: "#f5f8ff", padding: "40px 60px" }}>
        <div style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          gap: 32,
          alignItems: "center",
          justifyContent: "space-between"
        }}>
          {[
            { icon: "🏆", label: "India's #1 Choice", sub: "2024 Hydration Awards" },
            { icon: "♻️", label: "Eco-Certified", sub: "100% Sustainable Materials" },
            { icon: "🧪", label: "Lab-Tested", sub: "Food-Grade BPA-Free" },
            { icon: "⭐", label: "4.9 / 5 Stars", sub: "10,000+ Verified Reviews" },
            { icon: "🛡️", label: "5-Year Guarantee", sub: "Backed by our promise" },
          ].map((item, i) => (
            <div key={i} className={`reveal reveal-delay-${i + 1}`} style={{
              display: "flex", alignItems: "center", gap: 12
            }}>
              <span style={{ fontSize: "1.6rem" }}>{item.icon}</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "#111" }}>{item.label}</div>
                <div style={{ fontSize: "0.78rem", color: "#888" }}>{item.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Wave */}
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ width: "100%", height: 50, display: "block", marginTop: 32, marginLeft: "-60px", width: "calc(100% + 120px)" }}>
          <path d="M0,0 C480,60 960,0 1440,40 L1440,60 L0,60 Z" fill="#fff"/>
        </svg>
      </section>

      {/* ════════════════════════════════
          FEATURES GRID — alternating row layout
      ════════════════════════════════ */}
      <section id="features" style={{ background: "#fff", paddingTop: 80, paddingBottom: 80 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="reveal" style={{ marginBottom: 56, maxWidth: 480 }}>
            <span style={{
              fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.15em",
              textTransform: "uppercase", color: "var(--primary)", display: "block", marginBottom: 12
            }}>Why Choose Us</span>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              Built for everyday<br />hydration
            </h2>
          </div>

          {/* Feature rows — alternating, not 3-col grid */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {/* Row 1: 2 wide + 1 tall */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1.4fr", gap: 20 }} className="feature-grid-row">
              <div className="feature-card reveal reveal-delay-1">
                <div style={{ fontSize: "2.2rem", marginBottom: 16 }}>💧</div>
                <h3 style={{ fontWeight: 800, fontSize: "1.1rem", marginBottom: 8 }}>Pure Hydration</h3>
                <p style={{ fontSize: "0.9rem", color: "#666", lineHeight: 1.65, fontWeight: 300 }}>
                  Double-wall insulation keeps your water fresh and cool for up to 24 hours.
                </p>
              </div>

              <div className="feature-card reveal reveal-delay-2">
                <div style={{ fontSize: "2.2rem", marginBottom: 16 }}>♻️</div>
                <h3 style={{ fontWeight: 800, fontSize: "1.1rem", marginBottom: 8 }}>Eco-Conscious</h3>
                <p style={{ fontSize: "0.9rem", color: "#666", lineHeight: 1.65, fontWeight: 300 }}>
                  Made from recycled materials with zero plastic waste in production.
                </p>
              </div>

              <div className="reveal reveal-delay-3" style={{
                background: "var(--primary)",
                borderRadius: 16,
                padding: "36px 28px",
                color: "#fff",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end"
              }}>
                <div style={{ fontSize: "5rem", fontWeight: 900, lineHeight: 1, marginBottom: 8, opacity: 0.3 }}>750</div>
                <div style={{ fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8, opacity: 0.7 }}>Millilitres</div>
                <h3 style={{ fontWeight: 800, fontSize: "1.1rem", marginBottom: 8 }}>Perfect Capacity</h3>
                <p style={{ fontSize: "0.88rem", lineHeight: 1.6, opacity: 0.85, fontWeight: 300 }}>
                  The ideal everyday carry — enough for a full workout, commute, or work session.
                </p>
              </div>
            </div>

            {/* Row 2: 1 tall + 2 wide */}
            <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: 20 }}>
              <div className="reveal reveal-delay-1" style={{
                background: "var(--subtle)",
                borderRadius: 16,
                padding: "36px 28px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 12
              }}>
                <div style={{ fontSize: "5rem", fontWeight: 900, lineHeight: 1, color: "var(--primary)", opacity: 0.25 }}>5yr</div>
                <h3 style={{ fontWeight: 800, fontSize: "1.15rem" }}>🔒 Built to Last</h3>
                <p style={{ fontSize: "0.9rem", color: "#555", lineHeight: 1.65, fontWeight: 300 }}>
                  Durable construction backed by a 5-year guarantee. If it breaks, we replace it.
                </p>
              </div>

              <div className="feature-card reveal reveal-delay-2">
                <div style={{ fontSize: "2.2rem", marginBottom: 16 }}>🎯</div>
                <h3 style={{ fontWeight: 800, fontSize: "1.1rem", marginBottom: 8 }}>Minimal Design</h3>
                <p style={{ fontSize: "0.9rem", color: "#666", lineHeight: 1.65, fontWeight: 300 }}>
                  No logos, no clutter — just a clean silhouette that fits everywhere.
                </p>
              </div>

              <div className="feature-card reveal reveal-delay-3" style={{ background: "#f9f9f9" }}>
                <div style={{ fontSize: "2.2rem", marginBottom: 16 }}>🌊</div>
                <h3 style={{ fontWeight: 800, fontSize: "1.1rem", marginBottom: 8 }}>Wave Grip</h3>
                <p style={{ fontSize: "0.9rem", color: "#666", lineHeight: 1.65, fontWeight: 300 }}>
                  Ergonomic wave-grip texture for comfortable, secure handling every time.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Responsive fix */}
        <style>{`
          @media(max-width:768px){
            .feature-grid-row, .feature-grid-row + div { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ════════════════════════════════
          PRODUCT DETAIL — Amazon-style
      ════════════════════════════════ */}
      <section id="product" style={{
        background: "var(--light-bg)",
        paddingTop: 96, paddingBottom: 96,
        position: "relative", overflow: "visible"
      }}>
        {/* Diagonal top */}
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 60 }}>
          <path d="M0,0 L1440,60 L1440,0 Z" fill="#fff"/>
        </svg>

        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2 }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 64,
            alignItems: "start"
          }} className="product-grid">
            {/* Gallery */}
            <div className="reveal overflow-section">
              <div className="overflow-img-wrap">
                <ProductGallery />
              </div>
            </div>

            {/* Details */}
            <div className="reveal reveal-delay-2" style={{ paddingTop: 12 }}>
              <span style={{
                fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.14em",
                textTransform: "uppercase", color: "var(--secondary)", display: "block", marginBottom: 10
              }}>Hydration Bottle</span>

              <h2 style={{
                fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                fontWeight: 900,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                marginBottom: 8
              }}>Wave-Grip Hydration Bottle</h2>

              <p style={{ fontSize: "0.95rem", color: "var(--secondary)", fontWeight: 500, marginBottom: 20 }}>
                Effortless Hydration, Ergonomic Wave Grip.
              </p>

              {/* Stars */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
                <span className="stars">★★★★★</span>
                <span style={{ fontSize: "0.9rem", color: "#555", fontWeight: 500 }}>4.9 / 5</span>
                <span style={{ fontSize: "0.85rem", color: "#999" }}>(10,000+ reviews)</span>
              </div>

              {/* Price */}
              <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 24 }}>
                <span style={{ fontSize: "2.2rem", fontWeight: 900, color: "var(--text)" }}>₹349</span>
                <span className="price-original">₹499</span>
                <span className="savings-badge">Save ₹150 (30% OFF)</span>
              </div>

              {/* Description */}
              <p style={{
                fontSize: "0.95rem",
                color: "#555",
                lineHeight: 1.75,
                fontWeight: 300,
                marginBottom: 28,
                borderLeft: "3px solid var(--muted)",
                paddingLeft: 16
              }}>
                Designed for daily hydration, this sleek blue bottle features an innovative wave-grip texture for comfortable, secure handling. Crafted from durable, food-grade BPA-free plastic, it's your ideal companion for workouts, office, or travel.
              </p>

              {/* Key features list */}
              <div style={{ marginBottom: 32 }}>
                {[
                  "Ergonomic Wave-Grip Design",
                  "Durable & BPA-Free Construction",
                  "Leak-Proof Flip-Top Cap",
                  "Lightweight & Portable",
                  "750ml Capacity"
                ].map((f, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <div style={{
                      width: 20, height: 20,
                      background: "var(--subtle)",
                      borderRadius: "50%",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0
                    }}>
                      <svg width="10" height="10" viewBox="0 0 12 12">
                        <path d="M2 6l3 3 5-5" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                      </svg>
                    </div>
                    <span style={{ fontSize: "0.9rem", fontWeight: 500 }}>{f}</span>
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
                <button
                  onClick={handleBuy}
                  className="btn-primary"
                  style={{ width: "100%", textAlign: "center", fontSize: "1rem" }}
                >
                  Buy Now — ₹349
                </button>
                <button
                  onClick={handleAddToCart}
                  className="btn-outline"
                  style={{ width: "100%", textAlign: "center" }}
                >
                  {added ? "✓ Added to Cart!" : "Add to Cart"}
                </button>
              </div>

              {/* Trust badges */}
              <div style={{
                display: "flex",
                gap: 20,
                flexWrap: "wrap",
                padding: "16px 0",
                borderTop: "1px solid #e8eeff"
              }}>
                {[
                  { icon: "🚚", text: "Free Delivery" },
                  { icon: "↩️", text: "Easy Returns" },
                  { icon: "🔐", text: "Secure Payment" },
                ].map((t, i) => (
                  <span key={i} className="trust-item">
                    <span>{t.icon}</span> {t.text}
                  </span>
                ))}
              </div>

              {/* Material info */}
              <div style={{
                marginTop: 20,
                background: "#fff",
                borderRadius: 12,
                padding: "14px 18px",
                fontSize: "0.85rem",
                color: "#777"
              }}>
                <strong style={{ color: "#111" }}>Material:</strong> Food-grade BPA-free Plastic
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @media(max-width:768px){
            .product-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          }
        `}</style>
      </section>

      {/* ════════════════════════════════
          HOW IT WORKS — Oversized numbers
      ════════════════════════════════ */}
      <section id="how" style={{
        background: "#fff",
        paddingTop: 96, paddingBottom: 96,
        position: "relative"
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="reveal" style={{ marginBottom: 56, textAlign: "center" }}>
            <span style={{
              fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.15em",
              textTransform: "uppercase", color: "var(--primary)", display: "block", marginBottom: 12
            }}>Simple Process</span>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              Hydration, simplified
            </h2>
          </div>

          {/* Steps — not equal 3-col, varied widths */}
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1.2fr", gap: 24 }} className="steps-grid">
            {[
              { n: "01", title: "Fill Once", body: "Fill your Wave-Grip Bottle with fresh water at the start of your day. The 750ml capacity is perfect for most activities." },
              { n: "02", title: "Carry Freely", body: "The leak-proof flip-top means it goes in your bag without worry. Lightweight enough that you won't even notice it." },
              { n: "03", title: "Stay Hydrated", body: "Drink throughout the day. Refill when you need to. No plastic waste, no compromise. Just clean, pure hydration." },
            ].map((s, i) => (
              <div key={i} className={`step-card reveal reveal-delay-${i + 1}`}>
                <span className="step-number">{s.n}</span>
                <h3 style={{ fontWeight: 800, fontSize: "1.2rem", marginBottom: 12, position: "relative", zIndex: 1 }}>{s.title}</h3>
                <p style={{ fontSize: "0.9rem", color: "#666", lineHeight: 1.7, fontWeight: 300, position: "relative", zIndex: 1 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @media(max-width:768px){
            .steps-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ════════════════════════════════
          MATERIAL SPOTLIGHT — parallax background
      ════════════════════════════════ */}
      <section id="materials" style={{
        background: "var(--subtle)",
        position: "relative",
        padding: 0,
        overflow: "visible"
      }}>
        {/* Wave top */}
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 60 }}>
          <path d="M0,60 C360,0 1080,60 1440,20 L1440,0 L0,0 Z" fill="#fff"/>
        </svg>

        <div className="material-row" style={{ maxWidth: "100%" }}>
          {/* Left: sticky image column */}
          <div style={{
            position: "relative",
            background: "var(--light-bg)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "60px 40px",
            minHeight: 480
          }}>
            <img
              src="/product-2.jpeg"
              alt="Bottle material detail"
              style={{
                maxWidth: 280,
                width: "100%",
                objectFit: "contain",
                filter: "drop-shadow(0 16px 40px rgba(42,75,255,0.15))",
                transform: "rotate(-4deg)",
              }}
            />
          </div>

          {/* Right: content */}
          <div style={{ padding: "80px 60px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <span className="reveal" style={{
              fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.15em",
              textTransform: "uppercase", color: "var(--primary)", display: "block", marginBottom: 16
            }}>Material Transparency</span>

            <h2 className="reveal reveal-delay-1" style={{
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              fontWeight: 900,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              marginBottom: 24
            }}>
              Honest materials.<br />Nothing to hide.
            </h2>

            <p className="reveal reveal-delay-2" style={{
              fontSize: "1rem",
              color: "#555",
              lineHeight: 1.8,
              fontWeight: 300,
              marginBottom: 36,
              maxWidth: 400
            }}>
              We use only food-grade BPA-free plastic, ethically sourced and certified. Every bottle is tested for purity before it reaches your hands.
            </p>

            <div className="reveal reveal-delay-3" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { label: "Food-Grade Plastic", pct: 100 },
                { label: "BPA-Free Certified", pct: 100 },
                { label: "Recyclable Packaging", pct: 95 },
                { label: "Carbon Footprint Offset", pct: 80 },
              ].map((item, i) => (
                <div key={i}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: "0.88rem", fontWeight: 600 }}>{item.label}</span>
                    <span style={{ fontSize: "0.85rem", color: "var(--primary)", fontWeight: 700 }}>{item.pct}%</span>
                  </div>
                  <div style={{ height: 6, background: "#dde8ff", borderRadius: 3 }}>
                    <div style={{
                      height: "100%",
                      width: `${item.pct}%`,
                      background: "var(--primary)",
                      borderRadius: 3,
                      transition: "width 1s ease"
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Wave bottom */}
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 60 }}>
          <path d="M0,0 C480,60 960,0 1440,40 L1440,60 L0,60 Z" fill="#fff"/>
        </svg>
      </section>

      {/* ════════════════════════════════
          COMPARISON TABLE
      ════════════════════════════════ */}
      <section id="compare" style={{ background: "#fff", paddingTop: 80, paddingBottom: 80 }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div className="reveal" style={{ marginBottom: 48, textAlign: "center" }}>
            <span style={{
              fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.15em",
              textTransform: "uppercase", color: "var(--primary)", display: "block", marginBottom: 12
            }}>Comparison</span>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 900, letterSpacing: "-0.03em" }}>
              Why Wave-Grip wins
            </h2>
          </div>

          <div className="reveal" style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 4px 40px rgba(42,75,255,0.08)" }}>
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th className="highlight-col">Wave-Grip Bottle</th>
                  <th>Generic Plastic</th>
                  <th>Steel Bottle</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["BPA-Free", "✓", "✗", "✓"],
                  ["Leak-Proof", "✓", "✗", "✓"],
                  ["Ergonomic Grip", "✓", "✗", "✗"],
                  ["Lightweight", "✓", "✓", "✗"],
                  ["Eco-Conscious", "✓", "✗", "~"],
                  ["Price", "₹349", "₹99–199", "₹600–1200"],
                ].map((row, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 600 }}>{row[0]}</td>
                    <td className="highlight-col">{row[1]}</td>
                    <td style={{ color: row[2] === "✗" ? "#e44" : "#111" }}>{row[2]}</td>
                    <td style={{ color: row[3] === "✗" ? "#e44" : "#111" }}>{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          REVIEWS — Magazine layout
      ════════════════════════════════ */}
      <section id="reviews" style={{
        background: "var(--light-bg)",
        paddingTop: 96, paddingBottom: 96,
        position: "relative"
      }}>
        {/* Wave top */}
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 60 }}>
          <path d="M0,60 C360,0 1080,60 1440,10 L1440,0 L0,0 Z" fill="#fff"/>
        </svg>

        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div className="reveal" style={{ marginBottom: 52, textAlign: "center" }}>
            <span style={{
              fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.15em",
              textTransform: "uppercase", color: "var(--primary)", display: "block", marginBottom: 12
            }}>Real Reviews</span>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, letterSpacing: "-0.03em" }}>
              10,000+ happy hydrators
            </h2>
            <div style={{ display: "flex", gap: 4, justifyContent: "center", marginTop: 16 }}>
              <span className="stars" style={{ fontSize: "1.3rem" }}>★★★★★</span>
              <span style={{ fontSize: "1rem", color: "#555", fontWeight: 600, marginLeft: 8 }}>4.9 out of 5</span>
            </div>
          </div>

          {/* Magazine: 1 featured + 2 stack */}
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 24, alignItems: "start" }} className="reviews-grid">
            {/* Featured */}
            <div className="testimonial-featured reveal">
              <div style={{ fontSize: "4rem", opacity: 0.3, lineHeight: 1, marginBottom: 16, fontFamily: "serif" }}>"</div>
              <p style={{ fontSize: "1.25rem", fontWeight: 300, lineHeight: 1.7, marginBottom: 32 }}>
                Finally a water bottle that doesn't scream at you. Simple, effective, and it actually keeps my water cold all day. Been using it for 8 months.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 48, height: 48,
                  background: "rgba(255,255,255,0.2)",
                  borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 800, fontSize: "1.1rem"
                }}>P</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "1rem" }}>Priya</div>
                  <div style={{ fontSize: "0.85rem", opacity: 0.75 }}>Mumbai</div>
                </div>
                <div style={{ marginLeft: "auto" }}>
                  <span style={{ color: "#FFD700", letterSpacing: 2 }}>★★★★★</span>
                </div>
              </div>
            </div>

            {/* Two small */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { quote: "The minimalist design caught my eye, but the quality kept me. No leaks, no fuss. This is what everyday hydration should be.", name: "Rahul", location: "Delhi" },
                { quote: "I love knowing my bottle is made from recycled materials. Great for my gym routine and better for the planet. Worth every rupee.", name: "Anita", location: "Ahmedabad" },
              ].map((r, i) => (
                <div key={i} className={`testimonial-small reveal reveal-delay-${i + 2}`}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{
                        width: 36, height: 36,
                        background: "var(--primary)",
                        borderRadius: "50%",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "#fff", fontWeight: 800, fontSize: "0.9rem"
                      }}>{r.name[0]}</div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{r.name}</div>
                        <div style={{ fontSize: "0.78rem", color: "#888" }}>{r.location}</div>
                      </div>
                    </div>
                    <span className="stars" style={{ fontSize: "0.85rem" }}>★★★★★</span>
                  </div>
                  <p style={{ fontSize: "0.9rem", color: "#555", lineHeight: 1.7, fontWeight: 300 }}>{r.quote}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <style>{`
          @media(max-width:768px){
            .reviews-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ════════════════════════════════
          FAQ ACCORDION
      ════════════════════════════════ */}
      <section id="faq" style={{ background: "#fff", paddingTop: 80, paddingBottom: 80 }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div className="reveal" style={{ marginBottom: 48, textAlign: "center" }}>
            <span style={{
              fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.15em",
              textTransform: "uppercase", color: "var(--primary)", display: "block", marginBottom: 12
            }}>Questions</span>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 900, letterSpacing: "-0.03em" }}>
              Frequently asked
            </h2>
          </div>

          {faqs.map((faq, i) => (
            <div key={i} className="faq-item reveal">
              <div
                className="faq-question"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <span>{faq.q}</span>
                <span style={{
                  color: "var(--primary)",
                  fontSize: "1.4rem",
                  fontWeight: 300,
                  transition: "transform 0.3s",
                  transform: openFaq === i ? "rotate(45deg)" : "rotate(0)"
                }}>+</span>
              </div>
              <div className={`faq-answer ${openFaq === i ? "open" : ""}`}>
                {faq.a}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════
          CTA BANNER
      ════════════════════════════════ */}
      <section id="cta" style={{ padding: 0 }}>
        <div className="cta-banner">
          <div style={{ position: "relative", zIndex: 2 }}>
            <div className="reveal" style={{ marginBottom: 24 }}>
              <span className="badge-pill" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", animation: "none" }}>
                ✨ Limited Time Offer
              </span>
            </div>
            <h2 className="reveal reveal-delay-1" style={{
              fontSize: "clamp(2.2rem, 5vw, 4rem)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              marginBottom: 20,
              maxWidth: 640,
              margin: "0 auto 20px"
            }}>
              Your hydration upgrade starts here
            </h2>
            <p className="reveal reveal-delay-2" style={{
              fontSize: "1.1rem",
              fontWeight: 300,
              opacity: 0.85,
              maxWidth: 480,
              margin: "0 auto 40px",
              lineHeight: 1.7
            }}>
              Join 10,000+ people who've made the switch to cleaner, simpler hydration.
            </p>
            <div className="reveal reveal-delay-3" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <button
                onClick={handleBuy}
                style={{
                  background: "#fff",
                  color: "var(--primary)",
                  border: "none",
                  borderRadius: 24,
                  padding: "16px 40px",
                  fontWeight: 800,
                  fontSize: "1rem",
                  cursor: "pointer",
                  boxShadow: "0 6px 24px rgba(0,0,0,0.15)",
                  transition: "transform 0.3s, box-shadow 0.3s"
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.05)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"; }}
              >
                Shop Now — ₹349
              </button>
              <button
                style={{
                  background: "transparent",
                  color: "#fff",
                  border: "1.5px solid rgba(255,255,255,0.5)",
                  borderRadius: 24,
                  padding: "14px 36px",
                  fontWeight: 600,
                  fontSize: "1rem",
                  cursor: "pointer",
                  transition: "background 0.3s"
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.1)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}
              >
                View All Features
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          NEWSLETTER
      ════════════════════════════════ */}
      <section id="newsletter" style={{ background: "var(--light-bg)", paddingTop: 72, paddingBottom: 72 }}>
        <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "center" }}>
          <div className="reveal">
            <h3 style={{ fontSize: "1.6rem", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 10 }}>
              Stay in the loop 💧
            </h3>
            <p style={{ color: "#666", fontWeight: 300, fontSize: "0.95rem", marginBottom: 28 }}>
              Get hydration tips, early product drops, and exclusive discounts.
            </p>
            <div style={{ display: "flex", maxWidth: 440, margin: "0 auto" }}>
              <input
                type="email"
                placeholder="your@email.com"
                className="newsletter-input"
              />
              <button
                className="btn-primary"
                style={{ borderRadius: "0 24px 24px 0", padding: "14px 24px", fontSize: "0.9rem", whiteSpace: "nowrap" }}
              >
                Subscribe
              </button>
            </div>
            <p style={{ fontSize: "0.78rem", color: "#aaa", marginTop: 12 }}>No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          FOOTER
      ════════════════════════════════ */}
      <footer style={{
        background: "#0a0f1a",
        color: "#fff",
        padding: "48px 60px 32px",
      }}>
        <div style={{
          maxWidth: 1100, margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1.5fr 1fr 1fr",
          gap: 48,
          paddingBottom: 40,
          borderBottom: "1px solid rgba(255,255,255,0.08)"
        }} className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div style={{ width: 28, height: 28, background: "var(--primary)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C8 8 4 12 4 16a8 8 0 0016 0c0-4-4-8-8-14z" fill="#fff"/>
                </svg>
              </div>
              <span style={{ fontWeight: 800, fontSize: "1rem" }}>Water Bottle</span>
            </div>
            <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.75, fontWeight: 300, maxWidth: 280 }}>
              We believe pure hydration shouldn't complicate your life—it should simplify it.
            </p>
          </div>

          <div>
            <div style={{ fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20, color: "rgba(255,255,255,0.4)" }}>Product</div>
            {["Features", "How It Works", "Materials", "Reviews", "FAQ"].map(link => (
              <a key={link} href={`#${link.toLowerCase().replace(" ", "")}`} style={{
                display: "block",
                color: "rgba(255,255,255,0.6)",
                textDecoration: "none",
                fontSize: "0.875rem",
                marginBottom: 10,
                fontWeight: 300,
                transition: "color 0.3s"
              }}
                onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
              >{link}</a>
            ))}
          </div>

          <div>
            <div style={{ fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20, color: "rgba(255,255,255,0.4)" }}>Support</div>
            {["Contact Us", "Shipping Policy", "Return Policy", "Privacy Policy"].map(link => (
              <a key={link} href="#" style={{
                display: "block",
                color: "rgba(255,255,255,0.6)",
                textDecoration: "none",
                fontSize: "0.875rem",
                marginBottom: 10,
                fontWeight: 300,
                transition: "color 0.3s"
              }}
                onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
              >{link}</a>
            ))}
          </div>
        </div>

        <div style={{
          maxWidth: 1100, margin: "24px auto 0",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          flexWrap: "wrap", gap: 12
        }}>
          <span style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.35)" }}>
            © 2024 Water Bottle. All rights reserved.
          </span>
          <span style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.35)" }}>
            Pure hydration, minimal design.
          </span>
        </div>

        <style>{`
          @media(max-width:768px){
            .footer-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
          }
        `}</style>
      </footer>
    </>
  );
}