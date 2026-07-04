import React, { useState, useEffect } from 'react';
import { Menu, X, UtensilsCrossed, CalendarRange } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RESTAURANT_INFO } from '../data';

interface NavbarProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Navbar({ onScrollToSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'About Us', id: 'about' },
    { name: 'Signatures', id: 'signatures' },
    { name: 'Menu', id: 'menu' },
    { name: 'Offers', id: 'offers' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Reviews', id: 'reviews' },
    { name: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active section detector
      const scrollPosition = window.scrollY + 120;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    onScrollToSection(id);
  };

  return (
    <>
      <nav
        id="main-navbar"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FFF8F0]/90 backdrop-blur-md shadow-md border-b border-primary/10 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div
              id="navbar-logo"
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => handleLinkClick('hero')}
            >
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-bg-warm shadow-md group-hover:rotate-12 transition-transform duration-300">
                <UtensilsCrossed className="w-5 h-5 text-bg-warm" />
              </div>
              <span className="font-display-serif text-2xl font-bold tracking-tight text-primary group-hover:text-secondary transition-colors duration-300">
                The Warm Hearth
              </span>
            </div>

            {/* Desktop Nav Links */}
            <div id="navbar-desktop-links" className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer ${
                    activeSection === link.id
                      ? 'text-primary bg-primary/5 font-semibold'
                      : 'text-text-dark/80 hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  {link.name}
                </button>
              ))}

              <button
                id="navbar-desktop-cta"
                onClick={() => handleLinkClick('reservation')}
                className="ml-4 flex items-center gap-2 bg-primary hover:bg-primary/90 text-bg-warm px-5 py-2.5 rounded-full text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                <CalendarRange className="w-4 h-4" />
                Reserve Table
              </button>
            </div>

            {/* Mobile menu button */}
            <div id="navbar-mobile-toggle" className="lg:hidden flex items-center gap-3">
              <button
                id="navbar-mobile-cta"
                onClick={() => handleLinkClick('reservation')}
                className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-bg-warm px-3.5 py-2 rounded-full text-xs font-semibold shadow-sm transition-all duration-300"
              >
                <CalendarRange className="w-3.5 h-3.5" />
                Book Table
              </button>
              <button
                id="navbar-burger-btn"
                onClick={() => setIsOpen(!isOpen)}
                className="text-text-dark p-2 hover:bg-primary/5 rounded-md transition-colors"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-nav-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#FFF8F0] border-t border-primary/10 overflow-hidden shadow-xl"
            >
              <div className="px-2 pt-2 pb-6 space-y-1">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className={`block w-full text-left px-4 py-3 rounded-md text-base font-medium transition-colors ${
                      activeSection === link.id
                        ? 'text-primary bg-primary/10 font-semibold'
                        : 'text-text-dark/80 hover:text-primary hover:bg-primary/5'
                    }`}
                  >
                    {link.name}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
