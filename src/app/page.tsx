import Link from "next/link";
import Hero from "@/components/Hero";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow">
        <Hero />

        {/* Featured Categories */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-3xl lg:text-4xl mb-2">Featured Categories</h2>
                <div className="h-1 w-20 bg-accent" />
              </div>
              <Link href="/catalog" className="text-accent font-bold uppercase text-sm hover:underline">View All Catalog &rarr;</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: 'Engine & Drivetrain', desc: 'Pistons, cams, and cranks', href: '/category/engine' },
                { name: 'Braking Systems', desc: 'Rotors, pads, and calipers', href: '/category/braking' },
                { name: 'Suspension', desc: 'Coilovers, bushings, and arms', href: '/category/suspension' },
                { name: 'Electrical', desc: 'ECUs, wiring, and sensors', href: '/category/electrical' },
              ].map((cat) => (
                <Link key={cat.name} href={cat.href} className="group bg-industrial-dark p-8 border-l-4 border-transparent hover:border-accent transition-all cursor-pointer">
                  <h3 className="text-xl mb-2 group-hover:text-accent transition-colors">{cat.name}</h3>
                  <p className="text-metallic text-sm">{cat.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-20 bg-industrial-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl mb-4">Performance Essentials</h2>
              <p className="text-metallic max-w-2xl mx-auto">
                Curated components selected for maximum reliability and output.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {[
                { name: 'Forged Piston Set', price: '$849.00', tag: 'Best Seller' },
                { name: 'Brembo Sport Kit', price: '$1,299.00', tag: 'Premium' },
                { name: 'Titanium Exhaust Manifold', price: '$2,100.00', tag: 'Limited' },
              ].map((prod) => (
                <div key={prod.name} className="bg-background text-foreground group relative overflow-hidden">
                  <div className="aspect-square bg-industrial-light flex items-center justify-center text-industrial-dark font-bold text-4xl">
                    IMAGE
                  </div>
                  <div className="absolute top-4 left-4 bg-accent text-background text-[10px] font-black uppercase px-2 py-1">
                    {prod.tag}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{prod.name}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-black">{prod.price}</span>
                      <button className="bg-industrial-dark text-foreground p-2 hover:bg-accent hover:text-background transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 2-1.58L22 2.05h-2"/></svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Information Section */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="flex flex-col gap-4">
                <div className="w-12 h-12 bg-industrial-dark text-accent flex items-center justify-center font-bold text-xl">01</div>
                <h3 className="text-xl font-bold uppercase">Fast Shipping</h3>
                <p className="text-metallic">Next-day delivery on all in-stock components to keep your build on schedule.</p>
              </div>
              <div className="flex flex-col gap-4">
                <div className="w-12 h-12 bg-industrial-dark text-accent flex items-center justify-center font-bold text-xl">02</div>
                <h3 className="text-xl font-bold uppercase">Expert Support</h3>
                <p className="text-metallic">Our engineers are available 24/7 to help you specify the right part for your rig.</p>
              </div>
              <div className="flex flex-col gap-4">
                <div className="w-12 h-12 bg-industrial-dark text-accent flex items-center justify-center font-bold text-xl">03</div>
                <h3 className="text-xl font-bold uppercase">Lifetime Warranty</h3>
                <p className="text-metallic">We stand by every bolt. Full lifetime warranty on all our signature performance lines.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-industrial-dark text-foreground py-12 border-t-8 border-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center font-black text-background text-lg">
                  AP
                </div>
                <Link href="/" className="text-lg font-black tracking-tighter uppercase">Auto<span className="text-accent">Parts</span> Pro</Link>
              </div>
              <p className="text-metallic text-sm leading-relaxed">
                Precision engineering for the modern automotive enthusiast. High-performance parts for those who refuse to compromise.
              </p>
            </div>
            <div>
              <h4 className="font-bold uppercase mb-6 text-accent">Shop</h4>
              <ul className="space-y-4 text-sm text-metallic">
                <li><Link href="/parts" className="hover:text-foreground transition-colors">All Parts</Link></li>
                <li><Link href="/new-arrivals" className="hover:text-foreground transition-colors">New Arrivals</Link></li>
                <li><Link href="/clearance" className="hover:text-foreground transition-colors">Clearance</Link></li>
                <li><Link href="/brands" className="hover:text-foreground transition-colors">Brands</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold uppercase mb-6 text-accent">Support</h4>
              <ul className="space-y-4 text-sm text-metallic">
                <li><Link href="/shipping" className="hover:text-foreground transition-colors">Shipping Policy</Link></li>
                <li><Link href="/returns" className="hover:text-foreground transition-colors">Shipping Policy</Link></li>
                <li><Link href="/faq" className="hover:text-foreground transition-colors">FAQ</Link></li>
                <li><Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold uppercase mb-6 text-accent">Newsletter</h4>
              <p className="text-sm text-metallic mb-4">Get technical updates and deals.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="bg-industrial-gray-light text-foreground px-3 py-2 text-sm flex-grow focus:outline-none focus:ring-1 focus:ring-accent"
                />
                <button className="bg-accent text-background px-4 py-2 text-xs font-bold uppercase">Join</button>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-industrial-light text-center text-xs text-metallic">
            © {new Date().getFullYear()} AutoParts Pro. All rights reserved. Precision Engineered.
          </div>
        </div>
      </footer>
    </div>
  );
}
