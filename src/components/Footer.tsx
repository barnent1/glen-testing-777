import React, { useState } from 'react';
import Link from 'next/link';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Subscribing email:', email);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-industrial-dark text-foreground py-12 border-t-8 border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center font-black text-background text-lg">
                AP
              </div>
              <span className="text-lg font-black tracking-tighter uppercase">Auto<span className="text-accent">Parts</span> Pro</span>
            </div>
            <p className="text-metallic text-sm leading-relaxed">
              Precision engineering for the modern automotive enthusiast. High-performance parts for those who refuse to compromise.
            </p>
          </div>
          <div>
            <h4 className="font-bold uppercase mb-6 text-accent">Shop</h4>
            <ul className="space-y-4 text-sm text-metallic">
              <li><Link href="#" className="hover:text-foreground transition-colors">All Parts</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">New Arrivals</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Clearance</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Brands</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase mb-6 text-accent">Support</h4>
            <ul className="space-y-4 text-sm text-metallic">
              <li><Link href="#" className="hover:text-foreground transition-colors">Shipping Policy</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Returns</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">FAQ</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase mb-6 text-accent">Newsletter</h4>
            <p className="text-sm text-metallic mb-4">Get technical updates and deals.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Email address" 
                className="bg-industrial-gray-light text-foreground px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
              />
              <button className="bg-accent text-background px-4 py-2 text-xs font-bold uppercase">
                {subscribed ? 'Joined!' : 'Join'}
              </button>
            </form>
          </div>
        </div>
        <div className="pt-8 border-t border-industrial-light text-center text-xs text-metallic">
          © {new Date().getFullYear()} AutoParts Pro. All rights reserved. Precision Engineered.
        </div>
      </div>
    </footer>
  );
}
