'use client';

import React, { useState } from 'react';

export default function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setStatus('sent');
  };

  return (
    <section className="py-20 bg-industrial-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl lg:text-4xl mb-6">Get In <span className="text-accent">Touch</span></h2>
            <p className="text-metallic mb-10 leading-relaxed">
              Have a technical question about a specific part? Need a custom build consultation? 
              Our engineering team is ready to assist you.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-background text-accent flex items-center justify-center shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.95c-5.4 0-11.9-1.85-11.9-1.85V4s-1 0-1-1-1 0-1 0V16.95c-5.4 0-11.9-1.85-11.9-1.85V4s-1 0-1 0-1 0 0 0z"/><path d="M12 12h.01"/><path d="M12 16h.01"/><path d="M12 20h.01"/></svg>
                </div>
                <div>
                  <h4 className="font-bold uppercase text-sm">Headquarters</h4>
                  <p className="text-metallic text-sm">123 Precision Way, Industrial District<br />Detroit, MI 48201</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-background text-accent flex items-center justify-center shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.95c-5.4 0-11.9-1.85-11.9-1.85V4s-1 0-1 0-1 0V16.95c-5.4 0-11.9-1.85-11.9-1.85V4s-1 0-1 0-1 0 0 0z"/><path d="M12 12h.01"/><path d="M12 16h.01"/><path d="M12 20h.01"/></svg>
                </div>
                <div>
                  <h4 className="font-bold uppercase text-sm">Direct Line</h4>
                  <p className="text-metallic text-sm">+1 (313) 555-0199</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-background p-8 border-t-4 border-accent">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-metallic">Full Name</label>
                  <input 
                    required 
                    type="text" 
                    className="w-full bg-industrial-gray-light text-foreground px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent" 
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-metallic">Email Address</label>
                  <input 
                    required 
                    type="email" 
                    className="w-full bg-industrial-gray-light text-foreground px-4 py-3 text-sm focus:outline-none focus:ring-none focus:ring-accent" 
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-metallic">Subject</label>
                <input 
                  required 
                  type="text" 
                  className="w-full bg-industrial-gray-light text-foreground px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent" 
                  placeholder="Technical Specification Inquiry"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-metallic">Message</label>
                <textarea 
                  required 
                  rows={4} 
                  className="w-full bg-industrial-gray-light text-foreground px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent" 
                  placeholder="Describe your project or the specific part you need..."
                />
              </div>
              <button 
                disabled={status !== 'idle'}
                className="w-full bg-accent text-background py-4 font-bold uppercase tracking-wider hover:bg-accent-hover transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'idle' && 'Send Message'}
                {status === 'sending' && 'Sending...'}
                {status === 'sent' && 'Message Sent!'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
