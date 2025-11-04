import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Business Model Plan Generator",
  description: "Find the perfect low-competition, high-scalability business model for beginners",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
