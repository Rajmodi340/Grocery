import type { Metadata } from "next";

import "./globals.css";



export const metadata: Metadata = {
  title: "Snapcart|Your Ultimate Grocery Shopping Companion",
  description: "Shop smart, save time, and enjoy fresh groceries delivered to your doorstep with Snapcart.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
       className=" w-full min-h-screen bg-linear-to-b from-green-200 to-white"
      >
        {children}
      </body>
    </html>
  );
}
