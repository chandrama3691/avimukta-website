'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabase'; // Connecting to your database

function BookingFormContent() {
  const searchParams = useSearchParams();
  const preselectedInterest = searchParams.get('interest');

  // 1. We create state variables to store everything the user types
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [date, setDate] = useState('');
  const [interest, setInterest] = useState(preselectedInterest || "spiritual");
  const [notes, setNotes] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (preselectedInterest) {
      setInterest(preselectedInterest);
    }
  }, [preselectedInterest]);

  // 2. The function that fires when they click Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Send the data directly to your 'bookings' table in Supabase
    const { error } = await supabase
      .from('bookings')
      .insert([
        {
          customer_name: name,
          email: email,
          whatsapp: whatsapp,
          experience: interest,
          preferred_date: date ? date : null,
          customer_notes: notes
        }
      ]);

    setIsSubmitting(false);

    // Check if it worked
    if (error) {
      console.error("Database Error:", error);
      setSubmitStatus('error');
    } else {
      setSubmitStatus('success');
      // Clear the form
      setName('');
      setEmail('');
      setWhatsapp('');
      setDate('');
      setNotes('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label className="text-[#E27D3F] text-[9px] uppercase tracking-widest font-bold">Full Name</label>
          <input required type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full bg-[#020406]/50 border border-[#D4AF37]/20 text-[#F7F3EC] px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37]/80 focus:bg-[#0A1826]/80 transition-all placeholder:text-[#D8CBB7]/30 rounded-sm" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-[#E27D3F] text-[9px] uppercase tracking-widest font-bold">Email Address</label>
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" className="w-full bg-[#020406]/50 border border-[#D4AF37]/20 text-[#F7F3EC] px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37]/80 focus:bg-[#0A1826]/80 transition-all placeholder:text-[#D8CBB7]/30 rounded-sm" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label className="text-[#E27D3F] text-[9px] uppercase tracking-widest font-bold">WhatsApp Number</label>
          <input required type="tel" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="+91" className="w-full bg-[#020406]/50 border border-[#D4AF37]/20 text-[#F7F3EC] px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37]/80 focus:bg-[#0A1826]/80 transition-all placeholder:text-[#D8CBB7]/30 rounded-sm" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-[#E27D3F] text-[9px] uppercase tracking-widest font-bold">Estimated Arrival</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full bg-[#020406]/50 border border-[#D4AF37]/20 text-[#F7F3EC] px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37]/80 focus:bg-[#0A1826]/80 transition-all rounded-sm [color-scheme:dark]" />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[#E27D3F] text-[9px] uppercase tracking-widest font-bold">Primary Interest</label>
        <div className="relative">
          <select 
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="w-full bg-[#020406]/50 border border-[#D4AF37]/20 text-[#F7F3EC] px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37]/80 focus:bg-[#0A1826]/80 transition-all appearance-none rounded-sm"
          >
            {preselectedInterest && (
              <option value={preselectedInterest}>Exclusive Access: {preselectedInterest}</option>
            )}
            <option value="spiritual">Spiritual Awakenings & Private Aarti</option>
            <option value="tours">Curated Heritage & Culinary Tours</option>
            <option value="local">Local Stories & Artisan Meetings</option>
            <option value="comprehensive">A Comprehensive Custom Journey</option>
          </select>
          <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37] pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[#E27D3F] text-[9px] uppercase tracking-widest font-bold">Tell us about your journey</label>
        <textarea rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Are you celebrating a special occasion? Seeking deep spiritual immersion? Let us know..." className="w-full bg-[#020406]/50 border border-[#D4AF37]/20 text-[#F7F3EC] px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37]/80 focus:bg-[#0A1826]/80 transition-all placeholder:text-[#D8CBB7]/30 rounded-sm resize-none"></textarea>
      </div>

      {submitStatus === 'success' && (
        <div className="p-4 bg-green-500/10 border border-green-500/30 text-green-400 text-xs text-center uppercase tracking-widest">
          Request Received. Our concierge will contact you shortly.
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-400 text-xs text-center uppercase tracking-widest">
          Something went wrong. Please try again or message us on WhatsApp.
        </div>
      )}

      <button 
        type="submit" 
        disabled={isSubmitting || submitStatus === 'success'}
        className="mt-4 w-full py-4 border border-[#D4AF37] text-[#020406] bg-[#D4AF37] hover:bg-transparent hover:text-[#D4AF37] uppercase text-[10px] md:text-xs font-bold tracking-[0.2em] flex items-center justify-center gap-3 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group/btn"
      >
        {isSubmitting ? 'Securing Request...' : submitStatus === 'success' ? 'Confirmed' : 'Initiate Inquiry'}
        {!isSubmitting && submitStatus !== 'success' && <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>}
      </button>
    </form>
  );
}

export default function BookingPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen text-[#F7F3EC] antialiased selection:bg-[#D4AF37] selection:text-[#08131E] relative bg-[#020406] overflow-x-hidden flex flex-col">
      
      {/* ULTRA-PREMIUM CSS-ONLY CINEMATIC BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0A1826] via-[#020406] to-[#000000]"></div>
        <div className="absolute -top-[10%] -left-[20%] w-[100vw] h-[100vw] md:w-[50vw] md:h-[50vw] bg-[#D4AF37]/10 blur-[80px] md:blur-[140px] rounded-full mix-blend-screen"></div>
        <div className="absolute top-[30%] -right-[30%] w-[120vw] h-[120vw] md:w-[60vw] md:h-[60vw] bg-[#E27D3F]/5 blur-[90px] md:blur-[160px] rounded-full mix-blend-screen"></div>
        <div className="absolute inset-0 opacity-[0.05] mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90"></div>
      </div>

      <div className="relative z-10 flex flex-col flex-grow">
        
        {/* NAV */}
        <nav className="fixed w-full z-50 px-4 md:px-12 py-4 md:py-6 bg-[#020406]/60 backdrop-blur-xl border-b border-[#D4AF37]/10 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <svg className="w-4 h-4 text-[#D4AF37] group-hover:-translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg>
            <span className="text-[#D8CBB7] text-[10px] uppercase tracking-widest hidden sm:block">Return Home</span>
          </Link>
          <span className="text-lg md:text-xl text-[#D4AF37] tracking-[0.25em] font-bold font-serif absolute left-1/2 -translate-x-1/2">AVIMUKTA</span>
          <div className="w-6"></div>
        </nav>

        <section className="pt-32 pb-16 md:pt-48 md:pb-32 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto w-full flex-grow flex flex-col md:flex-row gap-12 md:gap-24 items-center">
          
          {/* LEFT: The Concierge Promise */}
          <div className="w-full md:w-5/12 flex flex-col justify-center">
            <span className="text-[#E27D3F] tracking-[0.3em] uppercase text-[10px] font-bold mb-4 block">Private Concierge</span>
            <h1 className="font-serif text-4xl md:text-6xl text-[#F7F3EC] mb-6 leading-tight">
              Design Your <span className="text-[#D4AF37] italic block">Journey</span>
            </h1>
            <div className="w-16 h-[1px] bg-[#E27D3F] mb-8 shadow-[0_0_15px_rgba(226,125,63,0.6)]"></div>
            
            <p className="text-[#D8CBB7] font-sans font-light text-sm md:text-base leading-relaxed mb-6">
              Varanasi reveals her truest self only to those who know how to ask. At Avimukta, we do not sell pre-packaged itineraries. We curate bespoke spiritual and cultural experiences tailored entirely to your pace, preferences, and curiosities.
            </p>
            <p className="text-[#D8CBB7] font-sans font-light text-sm md:text-base leading-relaxed mb-12">
              Submit your inquiry below. Our lead curator will reach out within 24 hours to begin designing your personal narrative in the eternal city.
            </p>

            <div className="space-y-4 border-l border-[#D4AF37]/30 pl-4">
              <div className="flex flex-col">
                <span className="text-[#D8CBB7]/60 text-[9px] uppercase tracking-widest mb-1">Direct WhatsApp</span>
                <span className="text-[#D4AF37] font-serif text-lg">+91 98765 43210</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[#D8CBB7]/60 text-[9px] uppercase tracking-widest mb-1">Concierge Email</span>
                <span className="text-[#D4AF37] font-serif text-lg">journeys@avimukta.com</span>
              </div>
            </div>
          </div>

          {/* RIGHT: The Glassmorphism Form */}
          <div className="w-full md:w-7/12">
            <div className="bg-[#0A1826]/40 backdrop-blur-md border border-[#D4AF37]/20 p-6 md:p-10 rounded-sm shadow-[0_10px_40px_rgba(0,0,0,0.5)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/5 blur-[100px] rounded-full pointer-events-none"></div>
              
              <Suspense fallback={<div className="text-[#D4AF37] text-xs uppercase tracking-widest animate-pulse">Initializing Secure Connection...</div>}>
                <BookingFormContent />
              </Suspense>

            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-[#000000]/90 backdrop-blur-2xl py-8 mt-auto border-t border-white/5 text-center font-sans px-4">
          <div className="font-serif text-xl md:text-2xl font-bold tracking-widest text-[#D4AF37] mb-2 drop-shadow-sm">AVIMUKTA</div>
          <p className="text-[#D8CBB7]/40 text-[10px] md:text-xs tracking-widest uppercase leading-loose">
            © 2026 The Never Forsaken City. All Rights Reserved.
          </p>
        </footer>

      </div>
    </div>
  );
}