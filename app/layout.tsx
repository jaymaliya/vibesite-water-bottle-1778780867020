import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Water Bottle — Pure hydration, minimal design.",
  description: "Wave-Grip Hydration Bottle. Effortless Hydration, Ergonomic Wave Grip. BPA-free, leak-proof, built to last.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ fontFamily: "'Inter', sans-serif", background: "#ffffff", color: "#111111", margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  );
}