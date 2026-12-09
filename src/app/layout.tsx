import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SHL Management",
  description: "Unified access to Social House Learning CRM and HRM.",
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
