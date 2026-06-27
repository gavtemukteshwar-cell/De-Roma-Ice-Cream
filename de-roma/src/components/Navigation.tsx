import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Our Story', href: '#story' },
    { name: 'Flavours', href: '#flavours' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Order', href: '#order' },
    { name: 'Locations', href: '#locations' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-deroma-bg/90 backdrop-blur-md shadow-sm py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="#" className={`font-serif text-2xl font-bold tracking-wider ${scrolled ? 'text-deroma-chocolate' : 'text-deroma-vanilla'}`}>
            DE ROMA
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-sans text-sm tracking-wide uppercase transition-colors ${
                  scrolled ? 'text-deroma-chocolate/80 hover:text-deroma-chocolate' : 'text-white/80 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#order"
              className={`px-6 py-2 rounded-full font-sans text-sm font-medium transition-all ${
                scrolled
                  ? 'bg-deroma-chocolate text-deroma-vanilla hover:bg-deroma-chocolate/90'
                  : 'bg-deroma-vanilla text-deroma-chocolate hover:bg-white'
              }`}
            >
              Order Online
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X className={scrolled ? 'text-deroma-chocolate' : 'text-deroma-vanilla'} />
            ) : (
              <Menu className={scrolled ? 'text-deroma-chocolate' : 'text-deroma-vanilla'} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-deroma-chocolate flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center space-y-8">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-serif text-3xl text-deroma-vanilla hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
