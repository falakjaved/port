import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Falak's Portfolio",
  description: "Personal portfolio built with Next.js + Tailwind",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        {/* Header */}
        <header className="bg-white shadow-md sticky top-0 z-50">
          <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-blue-600">Falak’s Portfolio</h1>
            <nav className="space-x-6 text-gray-700 font-medium">
              <a href="#about" className="hover:text-blue-500">About</a>
              <a href="#projects" className="hover:text-blue-500">Projects</a>
              <a href="#contact" className="hover:text-blue-500">Contact</a>
            </nav>
          </div>
        </header>

        {/* Main */}
        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-100 border-t mt-12">
          <div className="container mx-auto px-6 py-4 text-center text-gray-600">
            © {new Date().getFullYear()} Falak. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
