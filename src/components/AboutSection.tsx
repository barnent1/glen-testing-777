import React from 'react';

export default function AboutSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl mb-6">Engineering the <span className="text-accent">Future of Speed</span></h2>
            <div className="space-y-4 text-metallic leading-relaxed">
              <p>
                Founded in 1984, AutoParts Pro began as a small garage workshop with a single mission: to build components that outperform the factory standard. 
                Over four decades, we've evolved into a global leader in high-performance automotive engineering.
              </p>
              <p>
                We don't just sell parts; we engineer solutions. Every component in our catalog undergoes rigorous stress-testing and 
                thermal analysis to ensure it can withstand the most demanding track conditions and street performance.
              </p>
              <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="border-l-4 border-accent pl-4">
                  <h4 className="font-bold uppercase text-sm mb-1">Precision Milling</h4>
                  <p className="text-xs text-metallic">Tolerances within 0.001 inches for perfect fitment.</p>
                </div>
                <div className="border-l-4 border-accent pl-4">
                  <h4 className="font-bold uppercase text-sm mb-1">Aerospace Materials</h4>
                  <p className="text-xs text-metallic">Grade 5 Titanium and 7075 Aluminum alloys.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-video bg-industrial-dark border-4 border-industrial-light flex items-center justify-center text-industrial-light font-bold text-2xl uppercase tracking-widest">
              Workshop Image
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent text-background p-6 flex items-center justify-center text-center font-black text-xl leading-tight rotate-3">
              40+ Years <br /> Experience
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
