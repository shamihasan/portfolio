import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../context/ThemeContext"; // Import ThemeProvider
import ThemeCustomizer from "../components/ThemeCustomizer"; // Import ThemeCustomizer

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Shubham Mehrotra - Portfolio",
  description: "Full-stack developer with a passion for building innovative solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <ThemeProvider> {/* Wrap children with ThemeProvider */}
          {children}
          <ThemeCustomizer /> {/* Render ThemeCustomizer */}
        </ThemeProvider>
      </body>
    </html>
  );
}
