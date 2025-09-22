import type { Metadata } from "next";
import { Roboto_Flex, Geist_Mono } from "next/font/google"; // Import Roboto_Flex and keep Geist_Mono
import "./globals.css";

// Configure Roboto Flex
const robotoFlex = Roboto_Flex({
  variable: "--font-roboto-flex", // Define a CSS variable for Roboto Flex
  subsets: ["latin"],
  display: "swap", // Optimize font loading
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UUID v4 Generator", // Updated title
  description: "Bulk UUID v4 Generator with copy and download options.", // Updated description
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${robotoFlex.variable} ${geistMono.variable} antialiased`} // Use robotoFlex.variable
      >
        {children}
      </body>
    </html>
  );
}
