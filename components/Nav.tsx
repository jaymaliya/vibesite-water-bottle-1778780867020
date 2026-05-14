"use client";
import { useEffect, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav-base ${scrolled ? "nav-scrolled" : ""}`}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{
          width: 32, height: 32,
          background: "var(--primary)",
          borderRadius: 8,
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C8 8 4 12 4 16a8 8 0 0016 0c0-4-4-8-8-14z" fill="#fff"/>
          </svg>
        </div>
        <span style={{ fontWeight: 800, fontSize: "1.1rem", letterSpacing: "-0.02em", color: "var(--text)" }}>
          Water Bottle
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
        <div className="nav-links" style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {["Features", "Product", "Reviews"].map(link => (
            <a key={link}
               href={`#${link.toLowerCase()}`}
               style={{
                 color: scrolled ? "#111" : "#111",
                 fontWeight: 500,
                 fontSize: "0.9rem",
                 textDecoration: "none",
                 transition: "color 0.3s"
               }}
               onMouseEnter={e => (e.currentTarget.style.color = "var(--primary)")}
               onMouseLeave={e => (e.currentTarget.style.color = "#111")}
            >{link}</a>
          ))}
        </div>
        <a href="#product" className="btn-primary" style={{ padding: "10px 24px", fontSize: "0.875rem" }}>
          Shop Now
        </a>
      </div>
    </nav>
  );
}