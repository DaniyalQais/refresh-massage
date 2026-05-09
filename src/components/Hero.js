import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Shield, Heart, Sparkles, Leaf } from 'lucide-react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Hero = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };

  const floatingElements = [
    { icon: Sparkles, delay: 0, className: "top-20 left-10 md:left-20" },
    { icon: Heart, delay: 1, className: "top-40 right-10 md:right-20" },
    { icon: Leaf, delay: 2, className: "bottom-40 left-10 md:left-32" },
    { icon: Star, delay: 3, className: "top-60 right-1/4" },
  ];

  const trustBadges = [
    { icon: Shield, text: "Certified Therapists" },
    { icon: Star, text: "5-Star Experience" },
    { icon: Heart, text: "Relaxation Guaranteed" },
  ];

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Luxury background gradient */}
      <div className="absolute inset-0 luxury-gradient" />
      
      {/* Organic blur elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-sage-green/10 rounded-full blur-3xl organic-shape" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-muted-gold/10 rounded-full blur-3xl organic-shape-alt" />
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-cream/30 rounded-full blur-2xl organic-shape" />
      
      {/* Floating decorative elements */}
      {floatingElements.map((element, index) => (
        <motion.div
          key={index}
          className={`absolute ${element.className} opacity-20 hidden md:block`}
          animate={{
            y: [0, -15, 0],
            rotate: [0, 3, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: element.delay,
            ease: "easeInOut"
          }}
        >
          <element.icon size={48} className="text-sage-green" />
        </motion.div>
      ))}

      {/* Main content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Mobile Trust badges - positioned below navbar */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-3 mb-6 md:mb-8 mt-8 md:mt-0"
        >
          {trustBadges.map((badge, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="glass-card-gold px-3 py-1.5 md:px-4 md:py-2 rounded-full flex items-center space-x-2"
            >
              <badge.icon size={14} className="text-muted-gold" />
              <span className="text-xs md:text-sm font-medium text-deep-charcoal">{badge.text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Main headline */}
        <motion.h1
          variants={itemVariants}
          className="luxury-heading text-3xl md:text-5xl lg:text-7xl font-bold mb-4 md:mb-6 leading-tight"
        >
          Your 24/7 Digital Hub for
          <span className="block text-sage-green mt-2">Total Body Refreshment</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="premium-text text-base md:text-lg lg:text-xl mb-8 md:mb-10 max-w-3xl mx-auto"
        >
          Experience the perfect blend of ancient healing wisdom and modern wellness science. 
          Your journey to complete relaxation begins here.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 md:mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="premium-button whatsapp-button group flex items-center space-x-2 text-sm md:text-base"
            onClick={() => window.open('https://wa.me/1234567890', '_blank')}
          >
            <span>Book via WhatsApp</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="premium-button luxury-button group flex items-center space-x-2 text-sm md:text-base"
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span>View Services</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        {/* Additional trust indicators */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-3 gap-4 md:gap-8 max-w-4xl mx-auto"
        >
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold gold-accent-text mb-1 md:mb-2">500+</div>
            <div className="text-xs md:text-sm text-slate-grey/70">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold gold-accent-text mb-1 md:mb-2">10+</div>
            <div className="text-xs md:text-sm text-slate-grey/70">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold gold-accent-text mb-1 md:mb-2">1000+</div>
            <div className="text-xs md:text-sm text-slate-grey/70">Relaxation Sessions</div>
          </div>
        </motion.div>
      </motion.div>

      {/* Luxury scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-sage-green rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-sage-green rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
