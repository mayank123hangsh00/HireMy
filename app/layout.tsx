import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Olive | The Safest Way to Shop for Groceries",
  description: "Use the Olive Food Scanner App to Instantly Eliminate Harmful Ingredients from Your Family's Diet and Get Expert-Backed Food Insights. Join 200,000+ families.",
  keywords: "food scanner, grocery shopping, healthy eating, ingredient checker, family nutrition",
  openGraph: {
    title: "Olive | The Safest Way to Shop for Groceries",
    description: "Scan barcodes to instantly detect harmful ingredients. Trusted by thousands of healthy families.",
    type: "website",
    url: "https://www.oliveapp.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
