import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Services', href: '#services' },
    { name: 'Experience', href: '#experience' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled ? 'glass-card-luxury shadow-luxury' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Luxury Logo */}
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-sage-green to-soft-olive rounded-full flex items-center justify-center shadow-gold">
                  <span className="text-white font-elegant text-xl">R</span>
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-muted-gold rounded-full animate-pulse-soft" />
              </div>
              <div>
                <span className="font-elegant text-xl md:text-2xl font-bold text-deep-charcoal block leading-tight">
                  Refresh
                </span>
                <span className="gold-accent-text text-sm md:text-base font-medium">
                  Massage Therapy
                </span>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="premium-text hover:text-sage-green transition-all duration-300 font-medium relative group"
                  whileHover={{ y: -2 }}
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-sage-green transition-all duration-300 group-hover:w-full" />
                </motion.a>
              ))}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="premium-button gold-button text-sm font-medium shadow-gold"
                onClick={() => window.open('https://wa.me/1234567890', '_blank')}
              >
                Book Now
              </motion.button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="text-deep-charcoal hover:text-sage-green transition-colors p-2"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-80 bg-white/95 backdrop-blur-lg shadow-luxury"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center space-x-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-sage-green to-soft-olive rounded-full flex items-center justify-center">
                      <span className="text-white font-elegant text-lg">R</span>
                    </div>
                    <span className="font-elegant text-lg font-bold text-deep-charcoal">
                      Refresh
                    </span>
                  </div>
                  <motion.button
                    onClick={() => setIsOpen(false)}
                    className="text-deep-charcoal hover:text-sage-green transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X size={24} />
                  </motion.button>
                </div>

                <nav className="space-y-6">
                  {navItems.map((item) => (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      className="block text-lg font-medium text-deep-charcoal hover:text-sage-green transition-colors py-3 border-b border-cream/50"
                      onClick={() => setIsOpen(false)}
                      whileHover={{ x: 10 }}
                    >
                      {item.name}
                    </motion.a>
                  ))}
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="premium-button gold-button w-full text-lg font-medium shadow-gold mt-8"
                    onClick={() => window.open('https://wa.me/1234567890', '_blank')}
                  >
                    Book Now
                  </motion.button>
                </nav>

                {/* Mobile trust badges */}
                <div className="mt-12 p-4 bg-cream/50 rounded-2xl">
                  <div className="flex items-center space-x-2 mb-3">
                    <Sparkles size={16} className="text-muted-gold" />
                    <span className="text-sm font-medium text-deep-charcoal">Premium Wellness</span>
                  </div>
                  <p className="text-xs text-slate-grey leading-relaxed">
                    Experience luxury wellness therapy with certified professionals
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
