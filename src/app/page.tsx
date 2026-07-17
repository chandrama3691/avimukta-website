'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AvimuktaHome() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMenuOpen]);

  return (
    <div suppressHydrationWarning className="min-h-screen bg-[#08131E] text-[#F7F3EC] antialiased overflow-x-hidden selection:bg-[#D4AF37] selection:text-[#08131E]">
      
      {/* 
        =========================================
        CUSTOM SPIRITUAL ANIMATIONS
        =========================================
      */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes mystical-flame {
          0%, 100% { transform: scaleY(1) rotate(-2deg); opacity: 0.85; filter: drop-shadow(0 0 4px #E27D3F); }
          50% { transform: scaleY(1.2) rotate(2deg); opacity: 1; filter: drop-shadow(0 0 12px #E27D3F); }
        }
        @keyframes aura-spin-outer {
          0% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(180deg) scale(1.05); opacity: 0.8; filter: drop-shadow(0 0 8px #D4AF37); }
          100% { transform: rotate(360deg) scale(1); }
        }
        @keyframes aura-spin-inner {
          0% { transform: rotate(360deg) scale(1); }
          50% { transform: rotate(180deg) scale(0.95); opacity: 1; }
          100% { transform: rotate(0deg) scale(1); }
        }
        @keyframes portal-breathe {
          0%, 100% { transform: scale(1); opacity: 0.2; }
          50% { transform: scale(1.05); opacity: 0.7; filter: drop-shadow(0 0 15px #D4AF37); }
        }
        @keyframes dash-flow {
          to { stroke-dashoffset: -20; }
        }
        .anim-flame {
          animation: mystical-flame 2.5s ease-in-out infinite;
          transform-origin: bottom center;
        }
        .anim-spin-outer {
          animation: aura-spin-outer 12s linear infinite;
          transform-origin: center;
        }
        .anim-spin-inner {
          animation: aura-spin-inner 8s linear infinite;
          transform-origin: center;
        }
        .anim-portal {
          animation: portal-breathe 4s ease-in-out infinite;
          transform-origin: center bottom;
        }
        .anim-dash {
          stroke-dasharray: 4 6;
          animation: dash-flow 2s linear infinite;
        }
      `}} />

      {/* 
        =========================================
        LEFT-ALIGNED 50VW LUXURY MENU
        =========================================
      */}
      
      {/* 1. The Backdrop (Darkens the background slightly but keeps it visible) */}
      <div 
        className={`fixed inset-0 z-[90] bg-[#08131E]/40 backdrop-blur-sm transition-opacity duration-700 ease-in-out ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMenuOpen(false)}
      ></div>

      {/* 2. The Glass Panel (Slides in from the LEFT, strictly 50vw wide) */}
      <div 
        className={`fixed top-0 left-0 h-full w-[50vw] z-[100] bg-[#08131E]/80 backdrop-blur-3xl border-r border-[#D4AF37]/20 shadow-[30px_0_80px_rgba(0,0,0,0.8)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col items-center justify-center overflow-hidden ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Subtle decorative background ring inside the panel */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] border border-[#D4AF37]/5 rounded-full pointer-events-none animate-[spin_60s_linear_infinite]"></div>

        {/* Close Button - Adjusted for narrow 50vw mobile layout */}
        <button 
          onClick={() => setIsMenuOpen(false)} 
          className="absolute top-4 right-4 sm:top-8 sm:right-8 md:top-10 md:right-10 text-[#D4AF37] hover:text-[#F7F3EC] hover:rotate-90 transition-all duration-500 p-1.5 sm:p-2 z-20"
        >
          <svg className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Menu Items - Dynamically scaled to fit beautifully within 50vw */}
        <div className="flex flex-col items-center gap-6 sm:gap-10 md:gap-12 relative z-10 w-full px-4 mt-8">
          
          <div className="text-center group">
            <Link href="#destinations" onClick={() => setIsMenuOpen(false)} className="inline-block font-serif text-lg sm:text-3xl md:text-4xl lg:text-5xl text-[#F7F3EC] hover:text-[#D4AF37] transition-colors duration-300 drop-shadow-lg leading-tight">
              Destinations
            </Link>
            {/* Sub-links: Stacked on mobile, row on desktop to save space */}
            <div className="flex flex-col lg:flex-row justify-center items-center gap-2 sm:gap-3 lg:gap-4 mt-3 sm:mt-5 text-[8px] sm:text-[10px] md:text-xs tracking-[0.15em] sm:tracking-widest uppercase font-sans text-[#D8CBB7]/60 group-hover:text-[#D8CBB7] transition-colors duration-300">
              <Link href="/basic-places" onClick={() => setIsMenuOpen(false)} className="hover:text-[#D4AF37] transition-colors">The Essentials</Link>
              <span className="hidden lg:inline text-[#D4AF37]/30">•</span>
              <Link href="/hidden-gems" onClick={() => setIsMenuOpen(false)} className="hover:text-[#D4AF37] transition-colors">Hidden Gems</Link>
              <span className="hidden lg:inline text-[#D4AF37]/30">•</span>
              <Link href="/forts" onClick={() => setIsMenuOpen(false)} className="hover:text-[#D4AF37] transition-colors">The Forts</Link>
            </div>
          </div>

          <div className="w-8 sm:w-12 md:w-16 h-[1px] bg-[#D4AF37]/20"></div>

          <div className="text-center">
            <Link href="#packages" onClick={() => setIsMenuOpen(false)} className="inline-block font-serif text-lg sm:text-3xl md:text-4xl lg:text-5xl text-[#F7F3EC] hover:text-[#D4AF37] transition-colors duration-300 drop-shadow-lg leading-tight">
              Spiritual Journeys
            </Link>
          </div>

          <div className="w-8 sm:w-12 md:w-16 h-[1px] bg-[#D4AF37]/20"></div>

          <div className="text-center">
            <Link href="#about" onClick={() => setIsMenuOpen(false)} className="inline-block font-serif text-lg sm:text-3xl md:text-4xl lg:text-5xl text-[#F7F3EC] hover:text-[#D4AF37] transition-colors duration-300 drop-shadow-lg leading-tight">
              About Us
            </Link>
          </div>

          <div className="w-8 sm:w-12 md:w-16 h-[1px] bg-[#D4AF37]/20"></div>

          <div className="text-center">
            <Link href="#location" onClick={() => setIsMenuOpen(false)} className="inline-block font-serif text-lg sm:text-3xl md:text-4xl lg:text-5xl text-[#F7F3EC] hover:text-[#D4AF37] transition-colors duration-300 drop-shadow-lg leading-tight">
              Contact
            </Link>
          </div>

        </div>

        <div className="absolute bottom-6 sm:bottom-10 md:bottom-12 flex flex-col items-center gap-2 sm:gap-3">
          <svg className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-[#D4AF37]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="4"/>
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
          </svg>
          <span className="text-[#D4AF37] tracking-[0.2em] sm:tracking-[0.3em] text-[8px] sm:text-[9px] md:text-xs font-sans uppercase">Avimukta</span>
        </div>
      </div>

      {/* FLUID RESPONSIVE NAVIGATION */}
      <nav className={`fixed w-full z-50 transition-all duration-500 px-4 sm:px-6 md:px-12 lg:px-16 flex justify-between items-center ${
        isScrolled ? 'bg-[#08131E]/95 backdrop-blur-md border-b border-[#D4AF37]/15 py-3 md:py-4' : 'py-4 sm:py-5 md:py-6 lg:py-8'
      }`}>
        
        {/* Left Side: Premium Menu Button + Logo */}
        <div className="flex items-center gap-4 sm:gap-6 md:gap-8 lg:gap-10">
          
          {/* Custom Staggered Hamburger Button */}
          <button 
            onClick={() => setIsMenuOpen(true)} 
            className="group flex flex-col items-start gap-1.5 p-2 focus:outline-none relative z-50"
            aria-label="Open Menu"
          >
            <span className="w-6 sm:w-8 h-[1.5px] bg-[#D4AF37] group-hover:w-8 transition-all duration-300"></span>
            <span className="w-4 sm:w-6 h-[1.5px] bg-[#D4AF37] group-hover:w-8 transition-all duration-300"></span>
            <span className="w-6 sm:w-8 h-[1.5px] bg-[#D4AF37] group-hover:w-8 transition-all duration-300"></span>
          </button>

          {/* Logo */}
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4 relative z-50">
            <svg className="text-[#D4AF37] w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-10 lg:h-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] transition-all" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="4"/>
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
            </svg>
            <Link href="/" className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-[#D4AF37] tracking-[0.2em] sm:tracking-[0.25em] font-bold font-serif drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] transition-all">
              AVIMUKTA
            </Link>
          </div>
        </div>
        
        {/* Right Side: Plan Journey Button */}
        <Link href="#booking" className="relative z-50 px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 lg:px-8 lg:py-4 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#08131E] transition-all duration-300 font-serif tracking-wider text-[10px] sm:text-xs md:text-sm lg:text-base flex items-center gap-2 bg-[#08131E]/40 md:bg-transparent backdrop-blur-md md:backdrop-blur-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          <span>Plan Journey</span>
          <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 lg:w-5 lg:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
        </Link>
      </nav>

      {/* FLUID HERO SECTION */}
      <section id="home" className="relative w-full min-h-[100svh] flex flex-col items-center justify-between overflow-hidden bg-[#08131E] pt-24 md:pt-0">
        
        <img 
          src="/image_935e201.jpg" 
          alt="Premium view space of Varanasi Ghats" 
          className="absolute inset-0 w-full h-full object-cover object-center hidden md:block"
        />

        <img 
          src="/hero-mobile.jpg" 
          alt="Premium vertical view space of Varanasi Ghats" 
          className="absolute inset-0 w-full h-full object-cover object-center block md:hidden"
        />

        <div className="absolute top-0 left-0 w-full h-32 sm:h-40 md:h-48 lg:h-64 bg-gradient-to-b from-[#08131E]/80 to-transparent z-10 pointer-events-none transition-all"></div>
        <div className="absolute inset-x-0 bottom-0 h-2/3 sm:h-3/5 md:h-1/2 bg-gradient-to-t from-[#08131E] via-[#08131E]/60 md:via-[#08131E]/30 to-transparent z-10 pointer-events-none transition-all"></div>
        
        <div className="absolute right-4 sm:right-6 md:right-10 lg:right-16 top-1/2 transform -translate-y-1/2 z-20 pointer-events-none hidden md:block transition-all">
          <h2 
            className="font-serif text-6xl sm:text-7xl md:text-[7rem] lg:text-[9rem] xl:text-[11rem] text-[#F7F3EC]/20 tracking-[0.3em] uppercase drop-shadow-xl select-none transition-all duration-500"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            Avimukta
          </h2>
        </div>

        <div className="absolute left-4 sm:left-6 md:left-10 lg:left-16 top-1/2 transform -translate-y-1/2 z-20 pointer-events-none hidden md:block transition-all">
          <p 
            className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#D4AF37]/20 tracking-[0.4em] uppercase drop-shadow-xl select-none transition-all duration-500"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            हर हर महादेव
          </p>
        </div>

        <div className="flex-grow"></div> 

        {/* COMPACT ROUTING CARDS */}
        <div id="experiences" className="relative z-20 w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12 pb-8 sm:pb-10 md:pb-12 flex flex-col items-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8 w-full mb-8 sm:mb-10 md:mb-12">
            
            <Link href="/spiritual-experiences" className="bg-black/20 backdrop-blur-sm border border-[#D4AF37]/20 p-4 sm:p-5 md:p-6 lg:p-8 rounded-sm flex items-center justify-between cursor-pointer hover:bg-black/40 hover:border-[#D4AF37]/50 transition-colors duration-300 group min-h-[80px] sm:min-h-[90px] md:min-h-[100px] lg:min-h-[120px]">
              <div className="flex items-center gap-3 sm:gap-4 lg:gap-6">
                <div className="relative w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center shrink-0">
                  <div className="absolute inset-0 bg-[#D4AF37]/10 rounded-full blur-md group-hover:bg-[#D4AF37]/30 transition-all duration-700 group-hover:scale-150"></div>
                  <svg className="w-full h-full text-[#D4AF37] relative z-10 group-hover:scale-110 transition-transform duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <path d="M12 22s-8-4.5-8-11.5a4 4 0 0 1 8-3.5 4 4 0 0 1 8 3.5c0 7-8 11.5-8 11.5z" className="group-hover:fill-[#D4AF37]/10 transition-colors duration-500"/>
                    <path d="M12 22s-4-4.5-4-10a3 3 0 0 1 8 0c0 5.5-4 10-4 10z" className="group-hover:fill-[#D4AF37]/20 transition-colors duration-500 delay-100"/>
                    <circle cx="12" cy="10" r="1.5" className="fill-[#E27D3F] stroke-none animate-pulse" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-[10px] sm:text-xs md:text-[13px] lg:text-sm uppercase tracking-widest text-[#D8CBB7] group-hover:text-[#D4AF37] transition-colors">Spiritual</h4>
                  <h3 className="font-serif text-base sm:text-lg md:text-xl lg:text-2xl text-[#F7F3EC]">Experiences</h3>
                </div>
              </div>
              <svg className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-[#D8CBB7] group-hover:text-[#D4AF37] transition-colors transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
            </Link>

            <Link href="/local-stories" className="bg-black/20 backdrop-blur-sm border border-[#D4AF37]/20 p-4 sm:p-5 md:p-6 lg:p-8 rounded-sm flex items-center justify-between cursor-pointer hover:bg-black/40 hover:border-[#D4AF37]/50 transition-colors duration-300 group min-h-[80px] sm:min-h-[90px] md:min-h-[100px] lg:min-h-[120px]">
              <div className="flex items-center gap-3 sm:gap-4 lg:gap-6">
                <div className="relative w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center shrink-0">
                  <div className="absolute inset-0 bg-[#D4AF37]/10 rounded-full blur-md group-hover:bg-[#D4AF37]/30 transition-all duration-700 group-hover:scale-150"></div>
                  <svg className="w-full h-full text-[#D4AF37] relative z-10 group-hover:scale-110 transition-transform duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <path d="M8 8a4 4 0 1 0 0 8h8a4 4 0 1 0 0-8H8z" className="group-hover:stroke-[#E27D3F] transition-colors duration-500" />
                    <path d="M8 16a4 4 0 1 1 0-8h8a4 4 0 1 1 0 8H8z" className="group-hover:stroke-[#E27D3F] transition-colors duration-500 delay-100" />
                    <circle cx="12" cy="12" r="1.5" className="fill-[#D4AF37] animate-pulse stroke-none" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-[10px] sm:text-xs md:text-[13px] lg:text-sm uppercase tracking-widest text-[#D8CBB7] group-hover:text-[#D4AF37] transition-colors">Local Stories</h4>
                  <h3 className="font-serif text-base sm:text-lg md:text-xl lg:text-2xl text-[#F7F3EC]">Real Connections</h3>
                </div>
              </div>
              <svg className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-[#D8CBB7] group-hover:text-[#D4AF37] transition-colors transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
            </Link>

            <Link href="/curated-tours" className="bg-black/20 backdrop-blur-sm border border-[#D4AF37]/20 p-4 sm:p-5 md:p-6 lg:p-8 rounded-sm flex items-center justify-between cursor-pointer hover:bg-black/40 hover:border-[#D4AF37]/50 transition-colors duration-300 group min-h-[80px] sm:min-h-[90px] md:min-h-[100px] lg:min-h-[120px]">
              <div className="flex items-center gap-3 sm:gap-4 lg:gap-6">
                <div className="relative w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center shrink-0">
                  <div className="absolute inset-0 bg-[#D4AF37]/10 rounded-full blur-md group-hover:bg-[#D4AF37]/30 transition-all duration-700 group-hover:scale-150"></div>
                  <svg className="w-full h-full text-[#D4AF37] relative z-10 group-hover:scale-110 transition-transform duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <circle cx="12" cy="12" r="10" strokeDasharray="4 4" className="animate-[spin_20s_linear_infinite]" />
                    <circle cx="12" cy="12" r="7" className="group-hover:fill-[#D4AF37]/10 transition-colors duration-500" />
                    <polygon points="12,4 14,12 12,20 10,12" className="group-hover:rotate-180 origin-center transition-transform duration-1000 fill-[#D4AF37]/20 stroke-[#D4AF37]" />
                    <circle cx="12" cy="12" r="2" className="fill-[#E27D3F] stroke-none" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-[10px] sm:text-xs md:text-[13px] lg:text-sm uppercase tracking-widest text-[#D8CBB7] group-hover:text-[#D4AF37] transition-colors">Curated Tours</h4>
                  <h3 className="font-serif text-base sm:text-lg md:text-xl lg:text-2xl text-[#F7F3EC]">Meaningful Journeys</h3>
                </div>
              </div>
              <svg className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-[#D8CBB7] group-hover:text-[#D4AF37] transition-colors transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
            </Link>

          </div>

          <div className="flex flex-col items-center text-[#D8CBB7]/50 text-[10px] sm:text-xs md:text-sm lg:text-base tracking-[0.3em] uppercase transition-all">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 mb-2 sm:mb-3 animate-bounce text-[#D4AF37]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
            <span>Scroll to continue your story</span>
          </div>
        </div>
      </section>

      {/* 
        =========================================
        FLUID SPIRITUAL DESTINATIONS
        =========================================
      */}
      <section id="destinations" className="py-20 sm:py-24 md:py-32 lg:py-40 px-4 sm:px-6 md:px-12 lg:px-16 bg-[#08131E] relative w-full z-20 transition-all border-t border-[#D4AF37]/10">
        <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="flex flex-col items-center mb-12 sm:mb-16 md:mb-20 lg:mb-24">
            <span className="text-[#E27D3F] tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[10px] sm:text-xs md:text-sm lg:text-base font-sans mb-3 sm:mb-4 text-center transition-all">
              Map Your Journey
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-center text-[#F7F3EC] leading-tight drop-shadow-lg transition-all duration-500">
              The Three Faces of <span className="text-[#D4AF37] italic">Kashi</span>
            </h2>
            <div className="w-12 sm:w-16 md:w-20 h-[1px] bg-[#E27D3F] mx-auto mt-6 sm:mt-8 md:mt-10 shadow-[0_0_15px_rgba(226,125,63,0.6)]"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10 md:gap-12 lg:gap-8 xl:gap-12 items-end">
            
            <Link href="/basic-places" className="flex flex-col bg-[#040A10] border border-[#D4AF37]/20 rounded-t-[80px] sm:rounded-t-[100px] md:rounded-t-[120px] rounded-b-lg p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] group hover:border-[#D4AF37]/80 hover:scale-[1.02] hover:-translate-y-2 sm:hover:-translate-y-4 hover:shadow-[0_20px_60px_rgba(226,125,63,0.15)] transition-all duration-700 min-h-[380px] sm:min-h-[420px] lg:min-h-[480px] relative overflow-hidden">
              <div className="absolute top-16 sm:top-20 left-1/2 -translate-x-1/2 w-32 sm:w-40 h-32 sm:h-40 bg-[#E27D3F]/10 rounded-full blur-[30px] sm:blur-[40px] group-hover:scale-150 group-hover:bg-[#E27D3F]/20 transition-all duration-700"></div>
              <div className="relative z-10 flex flex-col items-center text-center h-full pt-6 sm:pt-8">
                <div className="mb-6 sm:mb-8 relative group-hover:scale-125 transition-transform duration-700 drop-shadow-2xl">
                  <svg className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 text-[#D4AF37] transition-all" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 2C12 2 9 5 9 8C9 10.5 10.5 12 12 12C13.5 12 15 10.5 15 8C15 5 12 2 12 2Z" className="anim-flame fill-[#E27D3F] stroke-[#E27D3F]"/>
                    <path d="M7 14h10M6 17h12M4 21h16" strokeLinecap="round"/>
                    <path d="M12 12v9" className="anim-dash" />
                    <path d="M9 14v3M15 14v3" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#D4AF37] mb-2 sm:mb-3 group-hover:text-[#F7F3EC] transition-colors duration-500">The Essentials</h3>
                <p className="text-[#E27D3F]/80 font-sans font-light text-[9px] sm:text-[10px] md:text-xs mb-4 sm:mb-6 uppercase tracking-[0.15em] sm:tracking-[0.2em] group-hover:text-[#D4AF37] transition-colors">
                  Kashi Vishwanath • Ghats • Aarti
                </p>
                <p className="text-[#D8CBB7] font-sans font-light text-xs sm:text-sm lg:text-base leading-relaxed sm:leading-loose mb-6 sm:mb-8">
                  The foundational spiritual heartbeat of Banaras. Experience the legendary temples, historic university grounds, and the divine ceremonies of the Ganges.
                </p>
                <div className="mt-auto w-full flex justify-center">
                  <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-[#D4AF37]/30 flex items-center justify-center group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] transition-all duration-500">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37] group-hover:text-[#040A10] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </span>
                </div>
              </div>
            </Link>

            <Link href="/hidden-gems" className="flex flex-col bg-[#020508] border border-[#D4AF37]/40 rounded-t-[80px] sm:rounded-t-[100px] md:rounded-t-[120px] rounded-b-lg p-6 sm:p-8 md:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.9)] group hover:border-[#D4AF37] hover:scale-[1.03] hover:-translate-y-4 sm:hover:-translate-y-6 hover:shadow-[0_20px_80px_rgba(212,175,55,0.2)] transition-all duration-700 min-h-[400px] sm:min-h-[460px] lg:min-h-[520px] relative overflow-hidden z-10 lg:-mt-10">
              <div className="absolute top-20 sm:top-24 left-1/2 -translate-x-1/2 w-40 sm:w-48 h-40 sm:h-48 bg-[#D4AF37]/5 rounded-full blur-[40px] sm:blur-[50px] group-hover:scale-150 group-hover:bg-[#D4AF37]/15 transition-all duration-700"></div>
              <div className="relative z-10 flex flex-col items-center text-center h-full pt-8 sm:pt-10">
                <div className="mb-8 sm:mb-10 relative group-hover:scale-125 transition-transform duration-700">
                  <svg className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 text-[#D4AF37] transition-all" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <circle cx="12" cy="12" r="10" className="anim-spin-outer" strokeDasharray="4 8"/>
                    <circle cx="12" cy="12" r="7" className="anim-spin-inner" strokeDasharray="2 4"/>
                    <path d="M12 8l3 4-3 4-3-4 3-4z" className="animate-[ping_3s_ease-in-out_infinite] fill-[#D4AF37]/40"/>
                    <path d="M12 9l2 3-2 3-2-3 2-3z" className="fill-[#D4AF37]"/>
                  </svg>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F7F3EC] mb-2 sm:mb-3 drop-shadow-md transition-all duration-500">Hidden Gems</h3>
                <p className="text-[#E27D3F] font-sans font-light text-[9px] sm:text-[10px] md:text-xs mb-4 sm:mb-6 uppercase tracking-[0.15em] sm:tracking-[0.2em] font-bold group-hover:text-[#D4AF37] transition-colors">
                  Durga Ghat • Moksha Bhawan • Kunds
                </p>
                <p className="text-[#D8CBB7] font-sans font-light text-xs sm:text-sm lg:text-base leading-relaxed sm:leading-loose mb-6 sm:mb-8">
                  Strictly exclusive. Step off the map to discover silent courtyards, ancient step-wells, and tranquil spots separated entirely from the tourist crowds.
                </p>
                <div className="mt-auto w-full flex justify-center">
                  <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#D4AF37] border border-[#D4AF37] flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#040A10]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </span>
                </div>
              </div>
            </Link>

            <Link href="/forts" className="flex flex-col bg-[#040A10] border border-[#D4AF37]/20 rounded-t-[80px] sm:rounded-t-[100px] md:rounded-t-[120px] rounded-b-lg p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] group hover:border-[#D4AF37]/80 hover:scale-[1.02] hover:-translate-y-2 sm:hover:-translate-y-4 hover:shadow-[0_20px_60px_rgba(212,175,55,0.15)] transition-all duration-700 min-h-[380px] sm:min-h-[420px] lg:min-h-[480px] relative overflow-hidden">
              <div className="absolute top-16 sm:top-20 left-1/2 -translate-x-1/2 w-32 sm:w-40 h-32 sm:h-40 bg-[#D4AF37]/5 rounded-full blur-[30px] sm:blur-[40px] group-hover:scale-150 group-hover:bg-[#E27D3F]/15 transition-all duration-700"></div>
              <div className="relative z-10 flex flex-col items-center text-center h-full pt-6 sm:pt-8">
                <div className="mb-6 sm:mb-8 relative group-hover:scale-125 transition-transform duration-700">
                  <svg className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 text-[#D4AF37] transition-all" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 22V10a8 8 0 0 1 16 0v12" strokeLinecap="round"/>
                    <path d="M8 22V12a4 4 0 0 1 8 0v10" className="anim-portal"/>
                    <line x1="12" y1="12" x2="12" y2="22" className="anim-dash stroke-[#D4AF37]"/>
                  </svg>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#D4AF37] mb-2 sm:mb-3 group-hover:text-[#F7F3EC] transition-colors duration-500">The Forts</h3>
                <p className="text-[#E27D3F]/80 font-sans font-light text-[9px] sm:text-[10px] md:text-xs mb-4 sm:mb-6 uppercase tracking-[0.15em] sm:tracking-[0.2em] group-hover:text-[#D4AF37] transition-colors">
                  Ramnagar • Chunar • Aghori
                </p>
                <p className="text-[#D8CBB7] font-sans font-light text-xs sm:text-sm lg:text-base leading-relaxed sm:leading-loose mb-6 sm:mb-8">
                  Journey through the formidable historical bastions that have stood watch over the sacred river, echoing the grand empires of antiquity.
                </p>
                <div className="mt-auto w-full flex justify-center">
                  <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-[#D4AF37]/30 flex items-center justify-center group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] transition-all duration-500">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37] group-hover:text-[#040A10] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </span>
                </div>
              </div>
            </Link>

          </div>
        </div>
      </section>

      {/* FLUID ITINERARIES GRID SECTION */}
      <section id="packages" className="py-20 sm:py-24 md:py-32 lg:py-40 px-4 sm:px-6 md:px-12 lg:px-24 bg-[#08131E] relative z-20 border-t border-[#D4AF37]/10">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#D4AF37] mb-3 sm:mb-4">Curated Itineraries</h2>
          <div className="w-16 sm:w-20 md:w-24 h-[1px] bg-[#E27D3F] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
          
          <div className="group relative h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden rounded-sm cursor-pointer border border-white/5 transition-all duration-300">
            <img src="https://images.unsplash.com/photo-1561361513-2d000a50f0db?q=80&w=1000&auto=format&fit=crop" alt="Ganga Aarti" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08131E] via-[#08131E]/50 to-transparent opacity-90 transition-opacity duration-500"></div>
            <div className="absolute bottom-0 left-0 p-5 sm:p-6 md:p-8 w-full bg-[#08131E]/40 backdrop-blur-md border-t border-[#D4AF37]/20 transition-transform duration-500">
              <span className="text-[#E27D3F] text-[9px] sm:text-[10px] md:text-xs tracking-widest uppercase mb-1.5 sm:mb-2 block font-sans">3 Days / 2 Nights</span>
              <h3 className="font-serif text-lg sm:text-xl md:text-2xl lg:text-3xl text-[#F7F3EC] mb-1.5 sm:mb-2">Divine Banaras</h3>
              <p className="text-[#D8CBB7]/80 text-[11px] sm:text-xs md:text-sm font-sans font-light line-clamp-2">Witness the ethereal Ganga Aarti, explore ancient alleys, and find peace at Kashi Vishwanath.</p>
            </div>
          </div>

          <div className="group relative h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden rounded-sm cursor-pointer border border-white/5 transition-all duration-300">
            <img src="https://images.unsplash.com/photo-1627894483216-2138af692e32?q=80&w=1000&auto=format&fit=crop" alt="Morning Boat Ride" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08131E] via-[#08131E]/50 to-transparent opacity-90 transition-opacity duration-500"></div>
            <div className="absolute bottom-0 left-0 p-5 sm:p-6 md:p-8 w-full bg-[#08131E]/40 backdrop-blur-md border-t border-[#D4AF37]/20 transition-transform duration-500">
              <span className="text-[#E27D3F] text-[9px] sm:text-[10px] md:text-xs tracking-widest uppercase mb-1.5 sm:mb-2 block font-sans">1 Day Experience</span>
              <h3 className="font-serif text-lg sm:text-xl md:text-2xl lg:text-3xl text-[#F7F3EC] mb-1.5 sm:mb-2">Spiritual Sunrise</h3>
              <p className="text-[#D8CBB7]/80 text-[11px] sm:text-xs md:text-sm font-sans font-light line-clamp-2">Float past the ancient ghats as the first rays of the sun touch the holy Ganges.</p>
            </div>
          </div>

          <div className="group relative h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden rounded-sm cursor-pointer border border-white/5 transition-all duration-300">
            <img src="https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?q=80&w=1000&auto=format&fit=crop" alt="Sarnath" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08131E] via-[#08131E]/50 to-transparent opacity-90 transition-opacity duration-500"></div>
            <div className="absolute bottom-0 left-0 p-5 sm:p-6 md:p-8 w-full bg-[#08131E]/40 backdrop-blur-md border-t border-[#D4AF37]/20 transition-transform duration-500">
              <span className="text-[#E27D3F] text-[9px] sm:text-[10px] md:text-xs tracking-widest uppercase mb-1.5 sm:mb-2 block font-sans">4 Days / 3 Nights</span>
              <h3 className="font-serif text-lg sm:text-xl md:text-2xl lg:text-3xl text-[#F7F3EC] mb-1.5 sm:mb-2">Complete Varanasi</h3>
              <p className="text-[#D8CBB7]/80 text-[11px] sm:text-xs md:text-sm font-sans font-light line-clamp-2">A deeply curated journey encompassing Kashi, Sarnath, and the hidden ashrams.</p>
            </div>
          </div>

        </div>
      </section>

      {/* FLUID ABOUT SECTION */}
      <section id="about" className="py-20 sm:py-24 md:py-32 bg-[#0A1826] relative z-20 border-t border-white/5 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex flex-col md:flex-row items-center gap-10 sm:gap-12 md:gap-16 lg:gap-20">
            <div className="w-full md:w-1/2 relative px-4 md:px-0">
                <div 
                  className="aspect-[3/4] overflow-hidden border border-[#D4AF37]/20 p-2 sm:p-3"
                  style={{ borderTopLeftRadius: '500px', borderTopRightRadius: '500px' }}
                >
                    <img 
                      src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1000&auto=format&fit=crop" 
                      alt="Timeless Banaras" 
                      className="w-full h-full object-cover transition-transform hover:scale-105 duration-1000" 
                      style={{ borderTopLeftRadius: '500px', borderTopRightRadius: '500px' }}
                    />
                </div>
                <div className="absolute -bottom-6 sm:-bottom-10 -right-4 sm:-right-8 md:-right-10 w-32 sm:w-48 md:w-64 h-32 sm:h-48 md:h-64 bg-[#D4AF37]/10 rounded-full blur-3xl z-[-1] transition-all"></div>
            </div>
            <div className="w-full md:w-1/2 space-y-5 sm:space-y-6 md:space-y-8 text-center md:text-left transition-all">
                <span className="text-[#E27D3F] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-[9px] sm:text-[10px] md:text-xs lg:text-sm font-sans flex items-center justify-center md:justify-start gap-3 sm:gap-4">
                    <span className="w-4 sm:w-6 md:w-8 h-[1px] bg-[#E27D3F]"></span>
                    <span>The Gateway to Eternity</span>
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#F7F3EC] leading-tight transition-all">
                    <span>Beyond a destination.</span><br /><span className="text-[#D4AF37] italic font-normal">An awakening.</span>
                </h2>
                <div className="space-y-3 sm:space-y-4 md:space-y-6 text-[#D8CBB7] font-sans font-light leading-relaxed text-xs sm:text-sm md:text-base lg:text-lg transition-all">
                    <p>{"Avimukta is not merely a travel curator; we are the keepers of Kashi's timeless soul. We open doors to experiences that resonate with the divine—from the silent mist of a dawn boat ride to the resounding bells of the evening Aarti."}</p>
                    <p>{"Here in the never forsaken city, spirituality is not just witnessed, it is felt in every breath. Let us guide you through the sacred alleys, ancient rituals, and profound peace of Banaras, tailoring a journey as unique as your own soul."}</p>
                </div>
                <button className="px-5 py-2.5 sm:px-6 sm:py-3 md:px-8 md:py-4 bg-transparent border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#08131E] transition-all duration-500 font-serif tracking-widest mt-4 text-[9px] sm:text-[10px] md:text-xs lg:text-sm font-bold w-full md:w-auto">
                    Discover Our Story
                </button>
            </div>
        </div>
      </section>

      {/* FLUID REVIEWS SECTION */}
      <section id="reviews" className="py-20 sm:py-24 md:py-32 bg-[#08131E] relative z-20 overflow-hidden transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
            <div className="text-center mb-10 sm:mb-12 md:mb-20">
                <span className="text-[#D4AF37] tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[9px] sm:text-[10px] md:text-xs lg:text-sm mb-3 sm:mb-4 block font-sans">Guest Experiences</span>
                <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl lg:text-6xl text-[#F7F3EC] mb-3 sm:mb-4">Voices of the Awakened</h2>
                <div className="w-12 sm:w-16 md:w-24 h-[1px] bg-[#E27D3F] mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
                
                <div className="bg-[#08131E]/40 backdrop-blur-md border border-[#D4AF37]/20 p-6 sm:p-8 md:p-10 rounded-sm relative group hover:border-[#D4AF37]/50 transition-colors duration-500">
                    <div className="absolute -top-3 sm:-top-4 left-5 sm:left-6 md:left-10 text-4xl sm:text-5xl md:text-6xl text-[#D4AF37]/20 font-serif">{'"'}</div>
                    <div className="flex gap-1 mb-4 sm:mb-6 text-[#D4AF37]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <svg key={i} className="w-3.5 sm:w-4 lg:w-5 h-full fill-current" viewBox="0 0 24 24"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                        ))}
                    </div>
                    <p className="text-[#D8CBB7]/90 font-light leading-relaxed mb-6 sm:mb-8 relative z-10 italic text-[11px] sm:text-xs md:text-sm lg:text-base">
                        {'"Avimukta didn\'t just show us Kashi; they made us feel its eternal heartbeat. The private evening boat ride under the stars was the most profoundly moving experience of our lives."'}
                    </p>
                    <div className="flex items-center gap-3 sm:gap-4 border-t border-white/5 pt-5 sm:pt-6 font-sans">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-[#D8CBB7]/20 flex items-center justify-center font-serif text-[#D4AF37] text-sm lg:text-base">E</div>
                        <div>
                            <h4 className="text-[#F7F3EC] font-serif tracking-wider text-xs sm:text-sm lg:text-base">Eleanor & James</h4>
                            <span className="text-[#D8CBB7]/50 text-[9px] sm:text-[10px] lg:text-xs uppercase tracking-widest">London, UK</span>
                        </div>
                    </div>
                </div>

                <div className="bg-[#08131E]/40 backdrop-blur-md border border-[#D4AF37]/20 p-6 sm:p-8 md:p-10 rounded-sm relative group hover:border-[#D4AF37]/50 transition-colors duration-500 border-[#D4AF37]/30 shadow-[0_0_30px_rgba(212,175,55,0.05)]">
                    <div className="absolute -top-3 sm:-top-4 left-5 sm:left-6 md:left-10 text-4xl sm:text-5xl md:text-6xl text-[#D4AF37]/20 font-serif">{'"'}</div>
                    <div className="flex gap-1 mb-4 sm:mb-6 text-[#D4AF37]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <svg key={i} className="w-3.5 sm:w-4 lg:w-5 h-full fill-current" viewBox="0 0 24 24"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                        ))}
                    </div>
                    <p className="text-[#D8CBB7]/90 font-light leading-relaxed mb-6 sm:mb-8 relative z-10 italic text-[11px] sm:text-xs md:text-sm lg:text-base">
                        {'"An absolute masterpiece of a journey. The curation, the deep local connections, and the premium service made every moment in Banaras feel seamless and truly divine."'}
                    </p>
                    <div className="flex items-center gap-3 sm:gap-4 border-t border-white/5 pt-5 sm:pt-6 font-sans">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-[#D4AF37] flex items-center justify-center font-serif text-[#08131E] font-bold text-sm lg:text-base">S</div>
                        <div>
                            <h4 className="text-[#F7F3EC] font-serif tracking-wider text-xs sm:text-sm lg:text-base">Shiva Singh</h4>
                            <span className="text-[#D8CBB7]/50 text-[9px] sm:text-[10px] lg:text-xs uppercase tracking-widest">Madhya Pradesh, India</span>
                        </div>
                    </div>
                </div>

                <div className="bg-[#08131E]/40 backdrop-blur-md border border-[#D4AF37]/20 p-6 sm:p-8 md:p-10 rounded-sm relative group hover:border-[#D4AF37]/50 transition-colors duration-500">
                    <div className="absolute -top-3 sm:-top-4 left-5 sm:left-6 md:left-10 text-4xl sm:text-5xl md:text-6xl text-[#D4AF37]/20 font-serif">{'"'}</div>
                    <div className="flex gap-1 mb-4 sm:mb-6 text-[#D4AF37]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <svg key={i} className="w-3.5 sm:w-4 lg:w-5 h-full fill-current" viewBox="0 0 24 24"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                        ))}
                    </div>
                    <p className="text-[#D8CBB7]/90 font-light leading-relaxed mb-6 sm:mb-8 relative z-10 italic text-[11px] sm:text-xs md:text-sm lg:text-base">
                        {'"From the deeply knowledgeable guides who walked us through the hidden shrines to the flawless luxury transportation. Avimukta is the only way to experience Varanasi."'}
                    </p>
                    <div className="flex items-center gap-3 sm:gap-4 border-t border-white/5 pt-5 sm:pt-6 font-sans">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-[#D8CBB7]/20 flex items-center justify-center font-serif text-[#D4AF37] text-sm lg:text-base">M</div>
                        <div>
                            <h4 className="text-[#F7F3EC] font-serif tracking-wider text-xs sm:text-sm lg:text-base">Marcus Vance</h4>
                            <span className="text-[#D8CBB7]/50 text-[9px] sm:text-[10px] lg:text-xs uppercase tracking-widest">New York, USA</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
      </section>

      {/* FLUID RESERVATION SECTION */}
      <section id="booking" className="py-20 sm:py-24 md:py-32 bg-[#2A1F18] relative overflow-hidden border-t border-white/5 transition-all">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
            <div className="text-center mb-10 sm:mb-12 md:mb-16">
                <span className="text-[#D4AF37] tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[9px] sm:text-[10px] md:text-xs lg:text-sm mb-3 sm:mb-4 block font-sans">Reserve Your Stay</span>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#F7F3EC]">Begin Your Journey</h2>
            </div>

            <div className="bg-[#08131E]/40 backdrop-blur-md border border-[#D4AF37]/20 p-5 sm:p-8 md:p-12 rounded-sm shadow-2xl">
                <form className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-8 font-sans">
                    <div className="flex flex-col gap-1.5 sm:gap-2">
                        <label className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm uppercase tracking-widest text-[#D8CBB7]">Arrival Date</label>
                        <input type="date" className="w-full text-sm sm:text-base md:text-lg lg:text-xl font-serif bg-transparent border-b border-[#D4AF37]/30 text-[#F7F3EC] py-1.5 sm:py-2 outline-none focus:border-b-[#D4AF37] transition-all duration-300" style={{ colorScheme: 'dark' }} />
                    </div>
                    <div className="flex flex-col gap-1.5 sm:gap-2">
                        <label className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm uppercase tracking-widest text-[#D8CBB7]">Departure Date</label>
                        <input type="date" className="w-full text-sm sm:text-base md:text-lg lg:text-xl font-serif bg-transparent border-b border-[#D4AF37]/30 text-[#F7F3EC] py-1.5 sm:py-2 outline-none focus:border-b-[#D4AF37] transition-all duration-300" style={{ colorScheme: 'dark' }} />
                    </div>
                    <div className="flex flex-col gap-1.5 sm:gap-2">
                        <label className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm uppercase tracking-widest text-[#D8CBB7]">Number of Souls</label>
                        <select defaultValue="1 Guest" className="w-full text-sm sm:text-base md:text-lg lg:text-xl font-serif bg-transparent border-b border-[#D4AF37]/30 text-[#F7F3EC] py-1.5 sm:py-2 outline-none focus:border-b-[#D4AF37] transition-all duration-300 appearance-none">
                            <option value="1 Guest" className="bg-[#08131E] text-[#F7F3EC]">1 Guest</option>
                            <option value="2 Guests" className="bg-[#08131E] text-[#F7F3EC]">2 Guests</option>
                            <option value="3 Guests" className="bg-[#08131E] text-[#F7F3EC]">3 Guests</option>
                            <option value="4+ Guests" className="bg-[#08131E] text-[#F7F3EC]">4+ Guests</option>
                        </select>
                    </div>
                    <div className="flex flex-col gap-1.5 sm:gap-2">
                        <label className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm uppercase tracking-widest text-[#D8CBB7]">Desired Experience</label>
                        <select defaultValue="Divine Banaras (3 Days)" className="w-full text-sm sm:text-base md:text-lg lg:text-xl font-serif bg-transparent border-b border-[#D4AF37]/30 text-[#F7F3EC] py-1.5 sm:py-2 outline-none focus:border-b-[#D4AF37] transition-all duration-300 appearance-none">
                            <option value="Divine Banaras (3 Days)" className="bg-[#08131E] text-[#F7F3EC]">Divine Banaras (3 Days)</option>
                            <option value="Spiritual Sunrise (1 Day)" className="bg-[#08131E] text-[#F7F3EC]">Spiritual Sunrise (1 Day)</option>
                            <option value="Complete Varanasi (4 Days)" className="bg-[#08131E] text-[#F7F3EC]">Complete Varanasi (4 Days)</option>
                            <option value="Secrets of the Alleys (Half Day)" className="bg-[#08131E] text-[#F7F3EC]">Secrets of the Alleys (Half Day)</option>
                            <option value="Mystic Awakening (2 Days)" className="bg-[#08131E] text-[#F7F3EC]">Mystic Awakening (2 Days)</option>
                            <option value="River of Light (Evening)" className="bg-[#08131E] text-[#F7F3EC]">River of Light (Evening)</option>
                            <option value="Custom Itinerary" className="bg-[#08131E] text-[#F7F3EC]">Custom Itinerary</option>
                        </select>
                    </div>
                    <div className="md:col-span-2 mt-4 sm:mt-5 md:mt-6">
                        <button type="button" className="w-full py-3 sm:py-3.5 md:py-4 bg-[#D4AF37] text-[#08131E] font-serif font-bold tracking-[0.15em] sm:tracking-widest hover:bg-[#F7F3EC] transition-colors duration-300 text-[10px] sm:text-xs md:text-sm lg:text-base uppercase">
                            Request Reservation
                        </button>
                    </div>
                </form>
            </div>
        </div>
      </section>

      {/* FLUID MAP / LOCATION SECTION */}
      <section id="location" className="py-20 sm:py-24 md:py-32 bg-[#08131E] border-t border-white/5 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex flex-col lg:flex-row items-center gap-8 sm:gap-10 md:gap-12">
            <div className="w-full lg:w-1/3 space-y-5 sm:space-y-6 md:space-y-8 text-center lg:text-left">
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#D4AF37]">The Center of the Universe</h2>
                <p className="text-[#D8CBB7] font-sans font-light leading-relaxed text-xs sm:text-sm md:text-base lg:text-lg">
                    Our sanctuary is located near the ancient Dashashwamedh Ghat, placing you steps away from the eternal heartbeat of Kashi.
                </p>
                <div className="space-y-3 sm:space-y-4 font-sans text-[11px] sm:text-xs md:text-sm lg:text-base flex flex-col items-center lg:items-start">
                    <div className="flex items-center gap-2 sm:gap-3 md:gap-4 text-[#F7F3EC]">
                        <svg className="text-[#D4AF37] w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                        <span className="font-light">Near Dashashwamedh Ghat, Varanasi</span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3 md:gap-4 text-[#F7F3EC]">
                        <svg className="text-[#D4AF37] w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                        <span className="font-light">+91 98765 43210</span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3 md:gap-4 text-[#F7F3EC]">
                        <svg className="text-[#D4AF37] w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                        <span className="font-light">namaste@avimukta.com</span>
                    </div>
                </div>
            </div>
            <div className="w-full lg:w-2/3 h-[250px] sm:h-[300px] md:h-[400px] lg:h-[450px] bg-[#08131E]/40 backdrop-blur-md border border-[#D4AF37]/20 p-2 sm:p-3 rounded-sm relative transition-all">
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14431.144186591322!2d83.00318534720966!3d25.308726200236178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e2e21b71d9d93%3A0xc3e13d548b813b2e!2sDashashwamedh%20Ghat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                    className="w-full h-full filter grayscale contrast-125 rounded-sm border-0"
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                />
            </div>
        </div>
      </section>

      {/* FLUID FOOTER */}
      <footer className="bg-black py-8 sm:py-10 md:py-12 border-t border-white/10 text-center font-sans">
        <div className="font-serif text-xl sm:text-2xl md:text-3xl font-bold tracking-widest text-[#D4AF37] mb-1.5 sm:mb-2">AVIMUKTA</div>
        <p className="text-[#D8CBB7]/50 text-[9px] sm:text-[10px] md:text-xs lg:text-sm tracking-widest uppercase">{"© 2026 The Never Forsaken City. All Rights Reserved."}</p>
      </footer>

    </div>
  );
}