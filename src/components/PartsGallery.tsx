import React from 'react';

interface Part {
  id: number;
  name: string;
  price: string;
  description: string;
  tag: string;
}

const MOCK_PARTS: Part[] = [
  { id: 1, name: 'Forged Piston Set', price: '$849.00', description: 'High-strength forged aluminum for extreme boost.', tag: 'Best Seller' },
  { id: 2, name: 'Brembo Sport Kit', price: '$1,299.00', description: 'Multi-piston calipers with vented rotors for maximum stop.', tag: 'Premium' },
  { id: 3, name: 'Titanium Exhaust Manifold', price: '$2,100.00', description: 'Ultra-lightweight, heat-treated titanium for flow.', tag: 'Limited' },
  { id: 4, name: 'Cold Air Intake System', price: '$349.00', description: 'Optimized airflow and filtration for increased horsepower.', tag: 'Popular' },
  { id: 5, name: 'Adjustable Coilovers', price: '$1,100.00', description: 'Precision damping and height adjustment for track use.', tag: 'Performance' },
  { id: 6, name: 'High-Flow Fuel Pump', price: '$220.00', description: 'Reliable fuel delivery for high-output engine builds.', tag: 'Essential' },
  { id: 7, name: 'Carbon Fiber Hood', price: '$1,500.00', description: 'Aerodynamic and lightweight carbon fiber construction.', tag: 'Styling' },
  { id: 8, name: 'Performance Clutch Kit', price: '$650.00', description: 'Heavy-duty friction material for high-torque applications.', tag: 'Drivetrain' },
  { id: 9, name: 'Aluminum Radiator', price: '$420.00', description: 'Maximum cooling efficiency for high-stress environments.', tag: 'Cooling' },
  { id: 10, name: 'Stage 2 Camshaft', price: '$580.00', description: 'Aggressive lift and duration for peak power bands.', tag: 'Engine' },
  { id: 11, name: 'Billet Shift Knob', price: '$120.00', description: 'Weighted aluminum for precise and tactile shifting.', tag: 'Interior' },
  { id: 12, name: 'LED Headlight Conversion', price: '$299.00', description: 'High-intensity beam for maximum nighttime visibility.', tag: 'Electrical' },
];

export default function PartsGallery() {
  return (
    <section className="py-20 bg-industrial-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl mb-4">Performance Gallery</h2>
          <p className="text-metallic max-w-2xl mx-auto">
            Browse our curated selection of precision-engineered components.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {MOCK_PARTS.map((part) => (
            <div key={part.id} className="bg-background text-foreground group relative overflow-hidden flex flex-col">
              <div className="aspect-square bg-industrial-light flex items-center justify-center text-industrial-dark font-bold text-4xl relative">
                IMAGE
                <div className="absolute top-4 left-4 bg-accent text-background text-[10px] font-black uppercase px-2 py-1">
                  {part.tag}
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold mb-2">{part.name}</h3>
                <p className="text-metallic text-sm mb-4 flex-grow">{part.description}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-2xl font-black">{part.price}</span>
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
  );
}
