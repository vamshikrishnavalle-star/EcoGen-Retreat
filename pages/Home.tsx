import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Waves, Flame, Trees, Club, UtensilsCrossed, LayoutTemplate } from 'lucide-react';
import BookingWidget from '../components/BookingWidget';
import RevealSection from '../components/RevealSection';
import WeatherWidget from '../components/WeatherWidget';
import { REVIEWS } from '../constants';

const Home: React.FC = () => {
  const [isDay, setIsDay] = useState(true);

  const ATTRACTIONS = [
    { 
      title: "Sanghi Temple", 
      time: "5 Mins Drive", 
      img: "https://res.cloudinary.com/dxtvxv8mf/image/upload/v1769459857/Screenshot_2026-01-27_020038_vgjkm1.png" 
    },
    { 
      title: "Ramoji Film City", 
      time: "10 Mins Drive", 
      img: "https://blog.ramojifilmcity.com/rfcblog_cms/uploads/1757483951_Bahubali%20movie%20sets%20at%20Ramoji%20Film%20City%20Hyderabad%20%E2%80%93%20iconic%20film%20shooting%20location.jpg" 
    },
    { 
      title: "Wonderla Park", 
      time: "15 Mins Drive", 
      img: "https://www.hyderabadtourism.travel/images/v2/places-to-visit/wonderla-hyderabad-amusement-water-park-header-hyderabad-tourism.jpg" 
    },
    { 
      title: "Anjani Studio", 
      time: "Beside", 
      img: "https://anjalifilmstudio.com/uploads/venuehighlights/1765644487_WhatsApp%20Image%202025-12-13%20at%2021.55.26.jpeg" 
    },
    { 
      title: "Hyderabad Studio", 
      time: "Opposite", 
      img: "https://res.cloudinary.com/duoemrmsy/image/upload/10_jjrss4" 
    },
    { 
      title: "Koheda Gutta", 
      time: "5 Mins Drive", 
      img: "https://res.cloudinary.com/duoemrmsy/image/upload/maxresdefault_pdfu20" 
    },
    { 
      title: "Hanuman Temple View Point", 
      time: "8 Mins Drive", 
      img: "https://res.cloudinary.com/duoemrmsy/image/upload/e46b8e9cd325297f91f191406d9fc563_mni3vn" 
    },
    { 
      title: "Pedda Amberpet ORR Exit No", 
      time: "8 Mins Drive", 
      img: "https://res.cloudinary.com/duoemrmsy/image/upload/ORR-Exit-No.1-3-696x583_eibrzg" 
    },
    { 
      title: "Bonguluru ORR Exit No", 
      time: "8 Mins Drive", 
      img: "https://res.cloudinary.com/duoemrmsy/image/upload/maxresdefault_zqexhn" 
    },
    { 
      title: "L. B. Nagar Circle", 
      time: "20 Mins Drive", 
      img: "https://res.cloudinary.com/duoemrmsy/image/upload/43-facts-about-l-b-nagar-1689241399_ewmwiz" 
    }
  ];

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero */}
      <div className="relative min-h-[90vh] lg:min-h-[100dvh] flex items-center justify-center py-20 px-6 lg:px-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://ecogenretreat.com/wp-content/uploads/2025/12/DSC01999-768x512.jpg" 
            className="w-full h-full object-cover ken-burns" 
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-black/40 lg:bg-gradient-to-r lg:from-black/70 lg:via-black/20 lg:to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-[1600px] mx-auto w-full grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-16 items-center">
          <div className="xl:col-span-7 text-white text-center xl:text-left pt-16 xl:pt-0">
            <RevealSection>
              <div className="flex flex-wrap items-center justify-center xl:justify-start gap-4 mb-6 md:mb-10">
                <span className="inline-block px-5 py-2 rounded-full bg-forest/40 backdrop-blur-md border border-white/20 text-[10px] md:text-sm font-bold tracking-[0.4em] uppercase font-sans">
                  KOHEDA EXCLUSIVE
                </span>
                <div className="hidden md:block">
                  <WeatherWidget />
                </div>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl leading-[1.1] font-bold mb-6 md:mb-10 italic tracking-tight text-white uppercase font-serif">
                BE A BUTTERFLY <br /> IN OUR PARADISE!
              </h1>
              <p className="font-subtitle text-base md:text-lg lg:text-2xl text-white/90 max-w-2xl mx-auto xl:mx-0 mb-8 md:mb-12 leading-relaxed italic">
                A Premium Destination for Stays & Celebrations.
              </p>
              
              <div className="block md:hidden mb-10 mx-auto max-w-[280px]">
                <WeatherWidget />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center xl:justify-start font-sans">
                <Link to="/booking" className="bg-forest text-white border border-forest px-8 py-4 rounded-full font-bold text-base md:text-lg hover:bg-gold hover:border-gold transition shadow-xl w-full sm:w-auto">
                  Book Now
                </Link>
                <Link to="/rooms" className="bg-white text-forest px-8 py-4 rounded-full font-bold text-base md:text-lg hover:bg-gold transition shadow-xl w-full sm:w-auto">
                  Explore Estate
                </Link>
              </div>
            </RevealSection>
          </div>
          <div className="xl:col-span-5 hidden xl:block">
            <RevealSection delay={200}>
              <BookingWidget />
            </RevealSection>
          </div>
        </div>
      </div>

      {/* Amenities */}
      <section className="py-16 md:py-32 bg-ivory">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
          <RevealSection>
            <h2 className="font-serif italic text-3xl md:text-5xl text-charcoal mb-16">Everything You Need for a Comfortable Stay</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16 mb-16 max-w-5xl mx-auto">
                <div className="flex flex-col items-center gap-4">
                    <div className="p-4 rounded-full bg-sand/30 text-charcoal"><Waves className="w-10 h-10 stroke-[1.5]" /></div>
                    <div>
                        <h4 className="font-sans font-bold text-xl text-charcoal">Swimming Pool</h4>
                        <p className="font-serif text-gray-500 italic font-medium text-base">(Private pool facilities)</p>
                    </div>
                </div>
                <div className="flex flex-col items-center gap-4">
                    <div className="p-4 rounded-full bg-sand/30 text-charcoal"><Flame className="w-10 h-10 stroke-[1.5]" /></div>
                    <div>
                        <h4 className="font-sans font-bold text-xl text-charcoal">Fire Camp</h4>
                        <p className="font-serif text-gray-500 italic font-medium text-base">(Night ambience)</p>
                    </div>
                </div>
                <div className="flex flex-col items-center gap-4">
                    <div className="p-4 rounded-full bg-sand/30 text-charcoal"><Trees className="w-10 h-10 stroke-[1.5]" /></div>
                    <div>
                        <h4 className="font-sans font-bold text-xl text-charcoal">Open Lawn</h4>
                        <p className="font-serif text-gray-500 italic font-medium text-base">(Spacious green areas)</p>
                    </div>
                </div>
                <div className="flex flex-col items-center gap-4">
                    <div className="p-4 rounded-full bg-sand/30 text-charcoal"><Club className="w-10 h-10 stroke-[1.5]" /></div>
                    <div>
                        <h4 className="font-sans font-bold text-xl text-charcoal">Indoor Games</h4>
                    </div>
                </div>
                <div className="flex flex-col items-center gap-4">
                    <div className="p-4 rounded-full bg-sand/30 text-charcoal"><UtensilsCrossed className="w-10 h-10 stroke-[1.5]" /></div>
                    <div>
                        <h4 className="font-sans font-bold text-xl text-charcoal">Fully Equipped Kitchen</h4>
                    </div>
                </div>
                <div className="flex flex-col items-center gap-4">
                    <div className="p-4 rounded-full bg-sand/30 text-charcoal"><LayoutTemplate className="w-10 h-10 stroke-[1.5]" /></div>
                    <div>
                        <h4 className="font-sans font-bold text-xl text-charcoal">Spacious Event Hall</h4>
                    </div>
                </div>
            </div>

            <p className="font-serif italic text-2xl md:text-3xl text-charcoal mt-12">Relax & Enjoy with us in your holidays.</p>
          </RevealSection>
        </div>
      </section>

      {/* Day/Night Toggle */}
      <section className="py-16 bg-white overflow-hidden">
        <RevealSection>
          <div className="max-w-[1600px] mx-auto px-4 md:px-12 text-center">
            <span className="text-forest uppercase tracking-[0.4em] text-sm font-black font-sans mb-4 block">TRANSFORMATION</span>
            <h2 className="font-serif italic text-3xl md:text-6xl text-charcoal mb-8 md:mb-12">Day to Night</h2>
            
            <div 
              className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl group cursor-pointer h-[350px] md:h-[650px] border border-gray-100"
              onClick={() => setIsDay(!isDay)}
            >
              <img 
                src={isDay ? "https://ecogenretreat.com/wp-content/uploads/2025/12/DSC02019-1536x1025.jpg" : "https://ecogenretreat.com/wp-content/uploads/2025/12/image00002-1536x1024.jpeg"} 
                className="w-full h-full object-cover transition-opacity duration-1000 transform group-hover:scale-105" 
                alt="Day Night View"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500"></div>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-white/30 backdrop-blur-md px-6 py-3 rounded-full text-white font-bold uppercase tracking-widest border border-white/40 shadow-lg animate-pulse text-xs md:text-sm">
                  Tap to Toggle View
                </div>
              </div>
              <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 text-white text-left pointer-events-none">
                <h3 className="text-2xl md:text-4xl font-serif italic drop-shadow-lg">{isDay ? "Serene Days" : "Magical Nights"}</h3>
              </div>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* Philosophy */}
      <section className="py-16 md:py-24 bg-sand/20">
        <RevealSection>
          <div className="max-w-4xl mx-auto text-center px-6">
            <span className="text-forest uppercase tracking-[0.4em] text-xs font-black font-sans mb-6 block">OUR PHILOSOPHY</span>
            <h2 className="font-serif italic text-2xl md:text-5xl lg:text-6xl text-charcoal mb-8 leading-tight">
              "We offer what modern life lacks: total silence, absolute privacy, and a landscape that responds only to you."
            </h2>
            <p className="font-subtitle text-base md:text-xl text-gray-500 italic">
              Escape the noise. Reconnect with your inner circle in a space designed for slow living.
            </p>
          </div>
        </RevealSection>
      </section>

      {/* Interiors */}
      <section className="py-16 md:py-24 bg-white overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <RevealSection>
            <div className="text-center mb-16">
              <span className="text-forest uppercase tracking-[0.4em] text-xs font-black font-sans">Inside EcoGen</span>
              <h2 className="font-serif italic text-3xl md:text-7xl mt-4 text-charcoal">Designed for Indulgence</h2>
            </div>
          </RevealSection>
          {/* Improved Grid for Tablet: sm:grid-cols-2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { img: "https://ecogenretreat.com/wp-content/uploads/2025/12/DSC02059-1024x683.jpg", title: "Grand Dining", mt: false },
              { img: "https://ecogenretreat.com/wp-content/uploads/2025/12/DSC02098-1024x683.jpg", title: "Elegant Details", mt: true },
              { img: "https://ecogenretreat.com/wp-content/uploads/2025/12/DSC02063-1024x683.jpg", title: "Lounge & Relax", mt: false }
            ].map((item, i) => (
              <RevealSection key={i} delay={i * 150} className={item.mt ? 'lg:mt-16' : ''}>
                <div className="group relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] h-[300px] md:h-[500px] shadow-lg">
                  <img src={item.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={item.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="absolute bottom-8 left-8 text-white font-serif italic text-2xl">{item.title}</span>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Attractions */}
      <section className="py-16 bg-sand/10 border-t border-gray-100">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 text-center">
          <RevealSection>
            <span className="text-forest uppercase tracking-[0.4em] text-sm font-black font-sans mb-4 block">EXPLORE</span>
            <h2 className="font-serif italic text-3xl md:text-6xl text-charcoal mb-12">Nearby Attractions</h2>
          </RevealSection>
          
          <div className="flex flex-wrap justify-center gap-8">
            {ATTRACTIONS.map((place, i) => (
              <RevealSection key={i} delay={i * 100} className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(25%-1.5rem)]">
                <div className="group relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] h-[280px] md:h-[350px] shadow-lg cursor-pointer">
                  <img 
                    src={place.img} 
                    onError={(e) => (e.currentTarget.src = 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=600&auto=format&fit=crop')} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    alt={place.title} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent">
                    <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 text-left">
                      <h4 className="text-white font-serif italic text-xl md:text-2xl mb-1">{place.title}</h4>
                      <p className="text-white/80 text-xs md:text-sm font-sans font-bold uppercase tracking-widest">{place.time}</p>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <RevealSection>
            <div className="text-center mb-16">
              <span className="text-forest uppercase tracking-[0.4em] text-sm font-black font-sans">Guest Experiences</span>
              <h2 className="font-serif italic text-3xl md:text-7xl mt-4 text-charcoal">What Our Guests Say</h2>
            </div>
          </RevealSection>
          {/* Improved Grid for Tablet: sm:grid-cols-2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {REVIEWS.map((review, i) => (
              <RevealSection key={i} delay={i * 100} className={i === 1 ? 'lg:translate-y-8' : ''}>
                <div className="bg-white p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-xl border border-gray-50 flex flex-col h-full">
                  <div className="flex gap-1 text-gold mb-6">
                    {Array.from({ length: 5 }).map((_, idx) => <Star key={idx} className="fill-current w-5 h-5" />)}
                  </div>
                  <p className="text-lg md:text-xl text-gray-600 italic leading-relaxed mb-6">“{review.text}”</p>
                  <div className="mt-auto pt-6 border-t border-gray-100">
                    <span className="font-bold text-forest uppercase tracking-widest text-sm">— {review.name}</span>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;