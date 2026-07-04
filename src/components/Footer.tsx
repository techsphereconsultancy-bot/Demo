import React from 'react';
import { UtensilsCrossed, Facebook, Instagram, Twitter, ArrowUp, Mail, Phone, MapPin } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    onScrollToSection('hero');
  };

  return (
    <footer id="main-footer" className="bg-text-dark text-[#FFF8F0]/80 pt-16 pb-8 relative overflow-hidden">
      {/* Subtle border accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Upper footer grids */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          
          {/* Logo & Description */}
          <div className="space-y-4">
            <div
              onClick={() => onScrollToSection('hero')}
              className="flex items-center gap-2 cursor-pointer group w-fit"
            >
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-bg-warm shadow-md group-hover:rotate-12 transition-transform">
                <UtensilsCrossed className="w-5 h-5 text-bg-warm" />
              </div>
              <span className="font-display-serif text-2xl font-bold tracking-tight text-[#FFF8F0]">
                The Warm Hearth
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#FFF8F0]/60 leading-relaxed">
              Step into culinary warmth. Where rustic stone-oven craft meets freshly harvested ingredients to forge delicious memories.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="font-display-serif font-bold text-base text-[#FFF8F0] tracking-wide">
              Quick Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
              {[
                { name: 'Home', id: 'hero' },
                { name: 'About Us', id: 'about' },
                { name: 'Signatures', id: 'signatures' },
                { name: 'Full Menu', id: 'menu' },
                { name: 'Offers', id: 'offers' },
                { name: 'Gallery', id: 'gallery' },
                { name: 'Reviews', id: 'reviews' },
                { name: 'Contact', id: 'contact' },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => onScrollToSection(link.id)}
                  className="text-left hover:text-primary transition-colors cursor-pointer py-1 block"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          {/* Direct Address / Quick Call */}
          <div className="space-y-4">
            <h4 className="font-display-serif font-bold text-base text-[#FFF8F0] tracking-wide">
              Contact Desk
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-[#FFF8F0]/70">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                <span>{RESTAURANT_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-secondary flex-shrink-0" />
                <span>{RESTAURANT_INFO.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                <span>{RESTAURANT_INFO.email}</span>
              </p>
            </div>
          </div>

          {/* Social connections */}
          <div className="space-y-4">
            <h4 className="font-display-serif font-bold text-base text-[#FFF8F0] tracking-wide">
              Follow Our Kitchen
            </h4>
            <p className="text-xs sm:text-sm text-[#FFF8F0]/60">
              Stay updated on fresh seasonal arrivals, BOGO pizzas, and live acoustic patio nights!
            </p>
            
            {/* Social icons */}
            <div className="flex items-center gap-3">
              <a
                id="footer-facebook-link"
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary hover:text-bg-warm border border-white/10 flex items-center justify-center text-[#FFF8F0] transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                id="footer-instagram-link"
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-secondary hover:text-text-dark border border-white/10 flex items-center justify-center text-[#FFF8F0] transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                id="footer-twitter-link"
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-accent hover:text-text-dark border border-white/10 flex items-center justify-center text-[#FFF8F0] transition-all"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Lower footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF8F0]/40">
          <p>
            &copy; {currentYear} The Warm Hearth. All Rights Reserved. Crafted with care.
          </p>

          <button
            id="back-to-top-btn"
            onClick={handleBackToTop}
            className="flex items-center gap-1 bg-white/5 border border-white/10 hover:border-primary/20 px-4 py-2 rounded-full hover:bg-primary/10 hover:text-white transition-colors cursor-pointer text-xs"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
