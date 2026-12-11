import { Inter } from "next/font/google";
import "./globals.css";

// Self-hosted at build time. next/font generates a size-adjusted fallback face
// (size-adjust plus ascent/descent/line-gap overrides) so the swap keeps the
// same metrics as the system font shown first.
const priceFont = Inter({
  subsets: ["latin"],
  weight: "700",
  display: "swap",
  variable: "--font-price",
});

export const metadata = {
  title: "Nike Pegasus 43",
  description: "Nike Pegasus 43 — Black/White-Volt",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={priceFont.variable}>
      <body>{children}</body>
    </html>
  );
}
