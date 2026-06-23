import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "AutoParts Pro | Precision Performance",
  description: "The industry standard for high-performance automotive components.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      >
        <header className="bg-industrial-dark text-foreground border-b-4 border-accent sticky top-0 z-50">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-10 h-10 bg-accent rounded-sm flex items-center justify-center font-black text-background text-2xl">
                  AP
                </div>
                <span className="text-xl font-black tracking-tighter uppercase">Auto<span className="text-accent">Parts</span> Pro</span>
              </Link>
            </div>
            
            <div className="hidden md:flex items-center gap-8 font-semibold uppercase text-sm tracking-wide">
              <Link href="#" className="hover:text-accent transition-colors">Catalog</Link>
              <Link href="#" className="hover:text-accent transition-colors">Brands</Link>
              <Link href="#" className="hover:text-accent transition-colors">My Garage</Link>
              <Link href="#" className="hover:text-accent transition-colors">Support</Link>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 hover:text-accent transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              </button>
              <button className="bg-accent text-background px-4 py-2 font-bold uppercase text-xs rounded-sm hover:bg-accent-hover transition-colors">
                Cart (0)
              </button>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
