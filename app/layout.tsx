import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Voyage Creator Hub",
  description: "A companion workspace for organizing AI gaming projects and ideas.",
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
