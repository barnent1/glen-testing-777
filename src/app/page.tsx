import PartsGallery from '@/components/PartsGallery';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-industrial-dark text-foreground border-b-4 border-accent sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-accent rounded-sm flex items-center justify-center font-black text-background text-2xl">
              AP
            </div>
            <span className="text-xl font-black tracking-tighter uppercase">Auto<span className="text-accent">Parts</span> Pro</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 font-semibold uppercase text-sm tracking-wide">
            <a href="#" className="hover:text-accent transition-colors">Catalog</a>
            <a href="#" className="hover:text-accent transition-colors">Brands</a>
            <a href="#" className="hover:text-accent transition-colors">My Garage</a>
            <a href="#" className="hover:text-accent transition-colors">Support</a>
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

      {/* Main */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-industrial-dark overflow-hidden py-20 lg:py-32 border-b border-industrial-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl">
              <h1 className="text-5xl lg:text-7xl leading-tight mb-6">
                Precision Parts. <br />
                <span className="text-accent">Peak Performance.</span>
              </h1>
              <p className="text-lg lg:text-xl text-metallic mb-10 max-w-2xl">
                The industry standard for high-performance automotive components. 
                Engineered for durability, tested for speed, delivered to your door.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-accent text-background px-8 py-4 font-bold uppercase tracking-wider hover:bg-accent-hover transition-all transform hover:-translate-y-1">
                  Shop All Parts
                </button>
                <button className="border-2 border-metallic text-foreground px-8 py-4 font-bold uppercase tracking-wider hover:bg-metallic hover:text-background transition-all transform hover:-translate-y-1">
                  Find My Vehicle
                </button>
              </div>
            </div>
          </div>
          {/* Decorative industrial element */}
          <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-industrial-light/20 to-transparent pointer-events-none" />
          <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
        </section>

        {/* Featured Categories */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-3xl lg:text-4xl mb-2">Featured Categories</h2>
                <div className="h-1 w-20 bg-accent" />
              </div>
              <a href="#" className="text-accent font-bold uppercase text-sm hover:underline">View All Catalog &rarr;</a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: 'Engine & Drivetrain', desc: 'Pistons, cams, and cranks' },
                { name: 'Braking Systems', desc: 'Rotors, pads, and calipers' },
                { name: 'Suspension', desc: 'Coilovers, bushings, and arms' },
                { name: 'Electrical', desc: 'ECUs, wiring, and sensors' },
              ].map((cat) => (
                <div key={cat.name} className="group bg-industrial-dark p-8 border-l-4 border-transparent hover:border-accent transition-all cursor-pointer">
                  <h3 className="text-xl mb-2 group-hover:text-accent transition-colors">{cat.name}</h3>
                  <p className="text-metallic text-sm">{cat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <PartsGallery />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
