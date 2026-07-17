'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';

export default function BasicPlacesPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const essentials = [
    { 
      id: "kashi-vishwanath",
      title: "Kashi Vishwanath Temple", 
      subtitle: "The Supreme Lord",
      desc: "The ultimate epicenter of Banaras. One of the twelve revered Jyotirlingas, this magnificent golden-spired temple is where the cosmos aligns. It is said that a single profound glimpse of the Vishwanath Lingam clears the karma of a thousand lifetimes.",
      image: "/Kashi Vishwanath golden temple night.jpg" 
    },
    { 
      id: "namo-ghat",
      title: "Namo Ghat", 
      subtitle: "The Modern Marvel",
      desc: "Varanasi's newest and most accessible riverfront. Famous for its three towering 'Namaste' sculptures, it seamlessly blends Kashi's ancient spiritual ethos with modern, eco-friendly infrastructure.",
      image: "/Namo ghat varanasi namaste sculpture.jpg" 
    },
    { 
      id: "dashashwamedh-ghat",
      title: "Dashashwamedh Ghat", 
      subtitle: "The Grand Spectacle",
      desc: "The most vibrant and spectacular ghat in Varanasi, believed to be created by Lord Brahma. It is the epicenter of the daily Ganga Aarti, pulsating with devotion, pilgrims, and ancient rituals.",
      image: "/Dashashwamedh ghat evening aarti wide.jpg" 
    },
    { 
      id: "manikarnika-ghat",
      title: "Manikarnika Ghat", 
      subtitle: "The Gateway to Moksha",
      desc: "The most sacred cremation ground in Kashi. Here, the fires of liberation never extinguish. To witness Manikarnika is to confront the profound Hindu philosophy of life, death, and eternal salvation.",
      image: "/Manikarnika ghat varanasi pyres photography.jpg" 
    },
    { 
      id: "assi-ghat",
      title: "Assi Ghat", 
      subtitle: "The Cultural Confluence",
      desc: "Situated at the confluence of the Ganges and Assi rivers. Known for the beautiful 'Subah-e-Banaras' morning rituals, it is a peaceful yet culturally rich hub favored by seekers, students, and travelers.",
      image: "/Assi ghat morning subah e banaras.jpg" 
    },
    { 
      id: "darbhanga-ghat",
      title: "Darbhanga Ghat", 
      subtitle: "The Palace on the River",
      desc: "Arguably the most visually stunning ghat, dominated by an imposing sandstone palace. Its magnificent Rajput architecture makes it a favorite for photographers and a majestic symbol of royal devotion.",
      image: "/Darbhanga ghat palace varanasi.jpg" 
    },
    { 
      id: "kedar-ghat",
      title: "Kedar Ghat", 
      subtitle: "The Southern Sanctuary",
      desc: "Instantly recognizable by its vibrant, red-and-white striped steps. It houses the sacred Kedareshwar Temple and serves as a major spiritual and cultural hub for South Indian pilgrims visiting the city.",
      image: "/Kedar ghat varanasi red and white steps.jpg" 
    },
    { 
      id: "panchganga-ghat",
      title: "Panchganga Ghat", 
      subtitle: "The Five Sacred Rivers",
      desc: "The mystical convergence of five sacred rivers. Crowned by the majestic Alamgir Mosque, this ghat offers a towering, panoramic view of the Ganges and holds immense spiritual weight.",
      image: "/Panchganga ghat alamgir mosque varanasi.jpg" 
    },
    { 
      id: "scindia-ghat",
      title: "Scindia Ghat", 
      subtitle: "The Sunken Temple",
      desc: "Famous for the partially submerged Ratneshwar Mahadev Shiva temple that sank under its own weight centuries ago. Bordering Manikarnika, it offers a deeply atmospheric space for meditation.",
      image: "/Scindia ghat leaning temple varanasi ratneshwar.jpg" 
    },
    { 
      id: "chet-singh-ghat",
      title: "Chet Singh Ghat", 
      subtitle: "The Fortress by the Water",
      desc: "Marked by a formidable historical fortress, this ghat was the site of a fierce battle between Maharaja Chet Singh and the British. Its massive stone walls drop dramatically into the holy river.",
      image: "/Chet singh ghat fort varanasi.jpg" 
    },
    { 
      id: "ahilyabai-ghat",
      title: "Ahilyabai Ghat", 
      subtitle: "The Queen's Devotion",
      desc: "Built by the visionary Maratha Queen, Ahilyabai Holkar. This serene and expansive ghat is a stunning architectural testament to her immense contributions to rebuilding Varanasi's spiritual infrastructure.",
      image: "/Ahilyabai ghat varanasi morning.jpg" 
    },
    { 
      id: "tulsi-ghat",
      title: "Tulsi Ghat", 
      subtitle: "The Poet's Sanctuary",
      desc: "Named after the great poet-saint Tulsidas, who wrote the epic Ramcharitmanas here. It remains a tranquil space steeped in literary and spiritual history, away from the intense crowds of the center.",
      image: "/Tulsi ghat varanasi photography.jpg" 
    },
    { 
      id: "harishchandra-ghat",
      title: "Harishchandra Ghat", 
      subtitle: "The Ancient Pyres",
      desc: "One of the two primary cremation ghats, often called Adi Manikarnika. Named after the legendary truth-loving King Harishchandra, it represents the absolute, unavoidable truth of mortality and liberation.",
      image: "/Harishchandra ghat varanasi pyres.jpg" 
    },
    { 
      id: "ganga-aarti",
      title: "Ganga Aarti", 
      subtitle: "The River of Light",
      desc: "When dusk falls, fire meets water in a magnificent choreography of devotion. Priests raise massive, flaming brass lamps to the sky, accompanied by the hypnotic rhythm of conch shells. It is a deeply emotional, visceral experience.",
      image: "/Ganga aarti varanasi priests brass lamps.jpg" 
    },
    { 
      id: "bhu",
      title: "Banaras Hindu University", 
      subtitle: "The Temple of Learning",
      desc: "Asia's largest residential university acts as a massive, peaceful lung for the city. Stepping through its gates transports you from the chaotic, narrow alleys into wide, tree-lined avenues of intellect and profound tranquility.",
      image: "/Banaras hindu university entrance aesthetic.jpg" 
    },
    { 
      id: "new-kashi-vishwanath",
      title: "New Kashi Vishwanath", 
      subtitle: "The Marble Canvas",
      desc: "Located within the serene grounds of BHU, this towering marvel of pristine white marble offers devotees a spacious, impeccably clean, and deeply meditative environment to worship Lord Shiva away from the main city's intensity.",
      image: "/New kashi vishwanath temple bhu white marble.jpg" 
    },
    { 
      id: "kaal-bhairav",
      title: "Kaal Bhairav Mandir", 
      subtitle: "The Fierce Guardian",
      desc: "Dedicated to the 'Kotwal' (Chief Police Officer) of Kashi. It is a strictly held belief that no soul can enter or leave Varanasi without his permission. This dark, fiercely atmospheric temple commands absolute awe.",
      image: "/Kaal bhairav temple varanasi deity.jpg" 
    },
    { 
      id: "sankat-mochan",
      title: "Sankat Mochan Hanuman", 
      subtitle: "The Ultimate Healer",
      desc: "Tucked away amidst ancient trees, this temple was founded by the great saint Tulsidas. Translating to 'The Reliever of Troubles', it is a sanctuary where devotees come to seek profound peace and relief from their worldly burdens.",
      image: "/Sankat mochan temple varanasi entrance.jpg" 
    }
  ];

  return (
    <div className="min-h-screen bg-[#08131E] text-[#F7F3EC] antialiased selection:bg-[#D4AF37] selection:text-[#08131E] overflow-x-hidden">
      
      {/* CINEMATIC BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-[#08131E] to-transparent z-10"></div>
        <div className="absolute top-[20%] left-[10%] w-[40vw] h-[40vw] bg-[#D4AF37]/10 blur-[100px] rounded-full mix-blend-screen animate-[pulse_6s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-[20%] right-[10%] w-[50vw] h-[50vw] bg-[#E27D3F]/5 blur-[120px] rounded-full mix-blend-screen"></div>
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
      </div>

      {/* FLUID NAVIGATION */}
      <nav className="relative z-50 px-4 sm:px-6 md:px-12 py-4 sm:py-6 flex justify-between items-center border-b border-[#D4AF37]/10 bg-[#08131E]/60 backdrop-blur-md">
        <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
          <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37] group-hover:-translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg>
          <span className="text-[#D8CBB7] text-[9px] sm:text-[10px] md:text-xs uppercase tracking-widest group-hover:text-[#D4AF37] transition-colors font-sans">Back</span>
        </Link>
        <span className="text-base sm:text-lg md:text-xl text-[#D4AF37] tracking-[0.25em] font-bold font-serif absolute left-1/2 -translate-x-1/2">AVIMUKTA</span>
        <div className="w-10 sm:w-16"></div> 
      </nav>

      <div className="relative z-10 w-full pb-16 md:pb-32">
        
        {/* GRAND HERO SECTION */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-12 py-16 sm:py-20 md:py-32 text-center">
          <span className="text-[#E27D3F] tracking-[0.25em] sm:tracking-[0.4em] uppercase text-[9px] sm:text-xs font-sans mb-4 sm:mb-6 block font-bold">The Spiritual Core</span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#F7F3EC] mb-6 sm:mb-8 drop-shadow-lg">The Essentials</h1>
          <div className="w-12 sm:w-16 md:w-24 h-[1px] bg-[#D4AF37] mx-auto shadow-[0_0_15px_rgba(212,175,55,0.6)]"></div>
          <p className="mt-6 sm:mt-8 md:mt-12 text-[#D8CBB7] text-[11px] sm:text-sm md:text-lg max-w-2xl mx-auto font-light leading-relaxed sm:leading-loose px-2">
            To walk these grounds is to step into the beating heart of the Hindu cosmos. These are not merely destinations; they are the ancient, unbreakable threads that weave the fabric of Varanasi.
          </p>
        </div>

        {/* TRUE 2-COLUMN PHONE-FOCUSED LAYOUT */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 md:px-12">
          {/* Strict grid-cols-2 on mobile, grid-cols-3 on desktop */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6 lg:gap-10">
            {essentials.map((item) => (
              <div 
                key={item.id} 
                className="flex flex-col bg-[#040A10] border border-[#D4AF37]/20 rounded-sm overflow-hidden shadow-[0_8px_20px_rgba(0,0,0,0.8)] sm:shadow-[0_10px_30px_rgba(0,0,0,0.8)] group hover:border-[#D4AF37]/60 hover:-translate-y-1 sm:hover:-translate-y-2 transition-all duration-500 h-full"
              >
                {/* Image Container */}
                <div className="w-full aspect-[4/3] bg-[#0A1826] relative overflow-hidden flex items-center justify-center shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25' viewBox='0 0 800 600'%3E%3Crect fill='%230A1826' width='800' height='600'/%3E%3Ctext fill='%23D4AF37' opacity='0.5' font-family='serif' font-size='20' x='50%25' y='50%25' text-anchor='middle' dominant-baseline='middle'%3EMissing Link%3C/text%3E%3C/svg%3E";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040A10] via-[#040A10]/20 to-transparent opacity-90 sm:opacity-100 pointer-events-none"></div>
                </div>

                {/* Content Container (Scaled perfectly for 2-column mobile) */}
                <div className="p-3 sm:p-6 lg:p-8 flex flex-col flex-grow relative z-10 -mt-3 sm:-mt-6">
                  <span className="text-[#E27D3F] text-[7px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-bold mb-1.5 sm:mb-3 block line-clamp-1">
                    {item.subtitle}
                  </span>
                  <h3 className="font-serif text-sm sm:text-xl lg:text-3xl text-[#D4AF37] mb-2 sm:mb-4 group-hover:text-[#F7F3EC] transition-colors duration-300 leading-tight">
                    {item.title}
                  </h3>
                  <div className="w-4 sm:w-8 h-[1px] bg-[#D4AF37]/30 mb-2 sm:mb-5"></div>
                  
                  {/* flex-grow pushes the button to the bottom. line-clamp-4 prevents overflow on mobile */}
                  <p className="text-[#D8CBB7] font-sans font-light text-[9px] sm:text-xs lg:text-sm leading-relaxed sm:leading-loose flex-grow line-clamp-4 sm:line-clamp-none">
                    {item.desc}
                  </p>

                  {/* Top-Tier Booking Button (Intelligent Text scaling) */}
                  <div className="mt-3 sm:mt-8 w-full">
                    <Link href={`/booking?interest=${item.title}`} className="w-full py-2 sm:py-3.5 border border-[#D4AF37]/30 text-[#D4AF37] bg-[#040A10] hover:bg-[#D4AF37] hover:text-[#040A10] text-[7px] sm:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.2em] font-bold flex items-center justify-center gap-1 sm:gap-2 transition-all duration-500 group/btn">
                      <span className="hidden sm:inline">Reserve Experience</span>
                      <span className="inline sm:hidden">Reserve</span>
                      <svg className="w-2.5 h-2.5 sm:w-4 sm:h-4 group-hover/btn:translate-x-1 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM CTA */}
        <div className="max-w-4xl mx-auto px-4 text-center mt-16 sm:mt-20 md:mt-32">
          <div className="w-8 sm:w-12 h-[1px] bg-[#D4AF37] mx-auto mb-6 sm:mb-8"></div>
          <h2 className="font-serif text-xl sm:text-2xl md:text-4xl text-[#F7F3EC] mb-5 sm:mb-6">Ready to walk the ancient path?</h2>
          <Link href="/booking" className="inline-block border border-[#D4AF37] text-[#08131E] bg-[#D4AF37] px-6 py-3 sm:px-8 sm:py-4 text-[10px] sm:text-xs tracking-widest uppercase font-bold hover:bg-[#F7F3EC] hover:border-[#F7F3EC] transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.3)]">
            Plan Your Journey
          </Link>
        </div>

      </div>
    </div>
  );
}