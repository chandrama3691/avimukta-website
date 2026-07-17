'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';

const DetailIcon = ({ type }: { type: string }) => {
  const icons: any = {
    time: <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
    group: <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    transport: <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
    exclusivity: <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
  };
  return <div className="text-[#D4AF37]">{icons[type]}</div>;
};

export default function CuratedToursPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const tours = [
    { 
      id: "dawn-awakening",
      title: "The Dawn Awakening", 
      subtitle: "River Journey",
      details: [{type: 'time', text: '3.5 Hours'}, {type: 'transport', text: 'Private Boat'}],
      desc: "To truly understand Kashi, you must witness its rebirth at sunrise. This silent, guided journey begins before dawn, drifting on a private boat as the first rays of light catch the ancient stone palaces.",
      image: "/dawn-tour.jpg",
      desktopBtn: "Inquire About Tour",
      mobileBtn: "Inquire"
    },
    { 
      id: "artisan-trail",
      title: "Antiquities & Artisan Trail", 
      subtitle: "Heritage Walk",
      details: [{type: 'time', text: '4 Hours'}, {type: 'group', text: 'Small Group'}],
      desc: "Varanasi's true architectural wealth lies behind unassuming wooden doors in alleys too narrow for maps. Led by a heritage conservationist, you will visit private havelis with intricate stone carvings.",
      image: "/artisan-tour.jpg",
      desktopBtn: "Inquire About Tour",
      mobileBtn: "Inquire"
    },
    { 
      id: "illumination-trail",
      title: "The Illumination Trail", 
      subtitle: "Evening Experience",
      details: [{type: 'time', text: '3 Hours'}, {type: 'exclusivity', text: 'Highly Limited'}],
      desc: "As the sun sets, the ancient stone alleys are bathed in the rich, warm glow of brass decorative lights and heavy oil lamps. Experience the tactile luxury of Varanasi's nightlife, rooted in quiet spirituality.",
      image: "/night-tour.jpg",
      desktopBtn: "Inquire About Tour",
      mobileBtn: "Inquire"
    },
    { 
      id: "culinary-expedition",
      title: "Heritage Culinary Expedition", 
      subtitle: "Sensory Journey",
      details: [{type: 'time', text: '4 Hours'}, {type: 'transport', text: 'Private Sedan'}],
      desc: "To taste the food of Kashi is to taste centuries of refined vegetarian tradition. Savor the delicate froth of winter Malaiyyo, authentic kachori sabzi, and the sweet perfection of traditional Banarasi paan.",
      image: "/food-tour.jpg",
      desktopBtn: "Inquire About Tour",
      mobileBtn: "Inquire"
    }
  ];

  return (
    <div className="min-h-screen text-[#F7F3EC] antialiased selection:bg-[#D4AF37] relative bg-[#020406] overflow-x-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0A1826] via-[#020406] to-[#000000]"></div>
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <nav className="fixed w-full z-50 px-4 md:px-12 py-4 md:py-6 bg-[#020406]/60 backdrop-blur-xl border-b border-[#D4AF37]/10 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <svg className="w-4 h-4 text-[#D4AF37] group-hover:-translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg>
            <span className="text-[#D8CBB7] text-[10px] uppercase tracking-widest hidden sm:block">Return Home</span>
          </Link>
          <span className="text-lg md:text-xl text-[#D4AF37] tracking-[0.25em] font-bold font-serif absolute left-1/2 -translate-x-1/2">AVIMUKTA</span>
          <div className="w-6"></div>
        </nav>

        <section className="pt-32 pb-12 md:pb-20 px-4 max-w-5xl mx-auto text-center">
            <span className="text-[#E27D3F] tracking-[0.3em] uppercase text-[10px] font-bold mb-4 block">Curated Tours</span>
            <h1 className="font-serif text-4xl md:text-7xl text-[#F7F3EC] mb-6">Meaningful <span className="text-[#D4AF37] italic">Journeys</span></h1>
            <div className="w-16 h-[1px] bg-[#E27D3F] mx-auto mb-8"></div>
        </section>

        {/* ALIGNMENT FIXED GRID */}
        <section className="w-full pb-16 md:pb-32 px-3 sm:px-6 md:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:flex md:flex-col gap-3 sm:gap-6 md:gap-16 lg:gap-24">
            {tours.map((item, index) => (
              <div 
                key={item.id} 
                className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} bg-[#0A1826]/40 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none border border-[#D4AF37]/20 md:border-0 rounded-sm md:rounded-none overflow-hidden md:overflow-visible shadow-[0_8px_20px_rgba(0,0,0,0.5)] md:shadow-none h-full md:h-auto md:items-center md:gap-8 lg:gap-16 group transition-all duration-500`}
              >
                {/* IMAGE BOX */}
                <div className="w-full md:w-1/2 aspect-[4/3] md:aspect-[4/5] lg:aspect-[3/4] bg-[#020406] md:bg-[#0A1826]/20 md:backdrop-blur-md md:border md:border-[#D4AF37]/20 md:p-2 md:rounded-sm relative overflow-hidden flex items-center justify-center shrink-0 md:shadow-[0_0_30px_rgba(0,0,0,0.8)]">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1826] via-[#0A1826]/20 to-transparent opacity-90 sm:opacity-100 md:opacity-90 pointer-events-none"></div>
                </div>

                {/* TEXT BOX WITH FLEX-GROW FOR ALIGNMENT */}
                <div className="p-3 sm:p-6 md:p-0 flex flex-col flex-grow relative z-10 -mt-3 sm:-mt-6 md:mt-0 md:w-1/2 text-left">
                  <span className="text-[#E27D3F] text-[7px] sm:text-[9px] md:text-[10px] lg:text-xs uppercase tracking-[0.15em] font-bold mb-1.5 md:mb-4 block line-clamp-1">{item.subtitle}</span>
                  <h3 className="font-serif text-sm sm:text-xl md:text-3xl lg:text-4xl text-[#D4AF37] mb-2 md:mb-4 leading-tight">{item.title}</h3>
                  <div className="w-4 h-[1px] bg-[#D4AF37]/30 mb-2 md:hidden"></div>
                  
                  {/* ICON BAR */}
                  <div className="flex flex-wrap gap-2 md:gap-4 mb-2 md:mb-6">
                    {item.details.map((d, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-[7px] sm:text-[8px] md:text-[10px] uppercase tracking-widest text-[#D8CBB7]/80">
                            <DetailIcon type={d.type} /> {d.text}
                        </div>
                    ))}
                  </div>

                  {/* DESCRIPTION WITH LINE-CLAMP */}
                  <p className="text-[#D8CBB7] font-sans font-light text-[9px] sm:text-xs md:text-sm lg:text-base leading-relaxed flex-grow md:flex-grow-0 line-clamp-4 md:line-clamp-none mb-4 md:mb-8">{item.desc}</p>
                  
                  {/* BUTTON ANCHORED TO BOTTOM */}
                  <div className="mt-auto w-full md:w-auto">
                    <Link href={`/booking?interest=${item.title}`} className="w-full md:w-fit md:px-8 py-2 md:py-4 border border-[#D4AF37]/30 md:border-[#D4AF37] text-[#D4AF37] bg-[#0A1826]/50 hover:bg-[#D4AF37] hover:text-[#020406] text-[7px] sm:text-[10px] md:text-xs uppercase font-bold tracking-[0.1em] flex items-center justify-center gap-2 transition-all">
                      <span className="hidden sm:inline">{item.desktopBtn}</span>
                      <span className="inline sm:hidden">{item.mobileBtn}</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}