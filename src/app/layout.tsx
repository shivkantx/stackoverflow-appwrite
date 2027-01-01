import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "./components/Header";
export const metadata: Metadata = {
  title: "StackFlow — Developer Q&A",
  description: "Ask, answer and grow with the developer community.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="overflow-x-clip bg-black font-sans text-white antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
