import PartsGallery from '@/components/PartsGallery';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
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
              <Link href="#" className="text-accent font-bold uppercase text-sm hover:underline">View All Catalog &rarr;</Link>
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
