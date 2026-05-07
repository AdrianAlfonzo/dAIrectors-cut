import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Importamos Inter por su legibilidad y estilo moderno
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter", // Definimos una variable CSS para usarla en Tailwind
});

export const metadata: Metadata = {
  title: "dAIrector's cut | AI Creative Suite",
  description: "AI-powered tool for script structuring and creative vision.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} font-sans antialiased bg-black`}>
        {children}
      </body>
    </html>
  );
}