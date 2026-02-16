import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const socialLinks = [
    { Icon: Instagram, href: "https://www.instagram.com/ecogen_retreat/" },
    { Icon: Facebook, href: "https://www.facebook.com/people/Ecogen-retreat/61585211900664/#" }
  ];

  return (
    <footer className="bg-[#131F19] text-white py-16 md:py-32 px-6 lg:px-20 font-sans border-t border-white/5">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Brand */}
        <div className="lg:col-span-4 space-y-6 md:space-y-8">
          <h2 className="italic font-bold text-5xl md:text-6xl tracking-tighter font-serif">EcoGen</h2>
          <p className="font-serif italic text-lg md:text-xl opacity-60 leading-relaxed max-w-sm">
            "The luxury of silence, delivered exclusively to you."
          </p>
        </div>

        {/* Navigation */}
        <div className="lg:col-span-2 space-y-8 md:space-y-10">
          <span className="text-[11px] font-black uppercase tracking-[0.3em] text-gold block mb-8">Navigation</span>
          <ul className="space-y-4">
            {['Rooms & Stay', 'Events', 'Gallery', 'Contact'].map((item) => (
              <li key={item}>
                <Link to={`/${item.split(' ')[0].toLowerCase()}`} className="text-sm font-bold uppercase tracking-widest hover:text-gold transition-colors block">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="lg:col-span-4 space-y-8 md:space-y-10">
          <span className="text-[11px] font-black uppercase tracking-[0.3em] text-gold block mb-8">Contact</span>
          <ul className="space-y-6">
            <li className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-gold shrink-0 mt-1" />
              <a 
                href="https://maps.app.goo.gl/KxQXFr7JmMT9HSSf6" 
                target="_blank" 
                rel="noreferrer"
                className="text-[15px] font-medium opacity-90 hover:text-gold transition-colors leading-relaxed"
              >
                Beside Anjali film studios, Koheda(V), R.R. District, Telangana 501513.
              </a>
            </li>
            <li className="flex items-center gap-4">
              <Phone className="w-5 h-5 text-gold shrink-0" />
              <span className="text-[15px] font-medium opacity-90">+91 8106935999</span>
            </li>
            <li className="flex items-center gap-4">
              <Mail className="w-5 h-5 text-gold shrink-0" />
              <span className="text-[15px] font-medium opacity-90">ecogen9999@gmail.com</span>
            </li>
          </ul>
        </div>

        {/* Social & Legal */}
        <div className="lg:col-span-2 space-y-8 md:space-y-10">
          <span className="text-[11px] font-black uppercase tracking-[0.3em] text-gold block mb-8">Follow</span>
          <div className="flex gap-4 mb-8 md:mb-12">
            {socialLinks.map(({ Icon, href }, i) => (
              <a key={i} href={href} target="_blank" rel="noreferrer" className="w-11 h-11 border border-white/10 rounded-full flex items-center justify-center transition-all hover:bg-white/5 hover:border-gold hover:text-gold">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-30 leading-relaxed">
            © 2025 EcoGen Retreat.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;