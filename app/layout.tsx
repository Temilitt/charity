import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Charity — Local Resource Sharing",
  description: "Donate and request food, clothes, and essential items in your local community.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <footer className="border-t border-gray-200 mt-20 py-10 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <p className="font-serif text-xl font-bold">Charity</p>
              <p className="text-gray-500 text-sm mt-1">Connecting communities through giving.</p>
            </div>
            <p className="text-gray-400 text-xs">
              © {new Date().getFullYear()} Charity. Built for communities.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}