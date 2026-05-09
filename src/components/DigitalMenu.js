import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Clock, ChevronRight, Leaf } from 'lucide-react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const DigitalMenu = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const services = [
    {
      category: "Massages",
      icon: Clock,
      items: [
        { name: "Refresh Signature Massage", price: "$45", description: "Perfect blend of relaxation and therapeutic techniques", duration: "60 min" },
        { name: "Deep Tissue Massage", price: "$55", description: "Targeted relief for chronic muscle tension", duration: "60 min" }
      ]
    },
    {
      category: "Facials",
      icon: Sparkles,
      items: [
        { name: "Mini-Refresh Facial", price: "$30", description: "Quick rejuvenation for glowing skin", duration: "30 min" }
      ]
    },
    {
      category: "Add-ons",
      icon: Leaf,
      items: [
        { name: "Aromatherapy", price: "+$5", description: "Enhance your experience with essential oils", duration: "Add-on" },
        { name: "Peppermint Foot Scrub", price: "+$10", description: "Revitalizing foot treatment", duration: "Add-on" }
      ]
    }
  ];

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

  return (
    <section id="services" ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-warm-off-white to-cream">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-sage-green/5 rounded-full blur-3xl organic-shape" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-muted-gold/5 rounded-full blur-3xl organic-shape-alt" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="luxury-heading text-4xl md:text-5xl font-bold mb-6"
          >
            Digital Menu
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="premium-text text-lg md:text-xl max-w-2xl mx-auto"
          >
            Choose from our curated selection of premium wellness services
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              variants={itemVariants}
              className="space-y-6"
            >
              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                className="bento-card-luxury h-full"
              >
                <div className="flex items-center space-x-4 mb-8">
                  <div className="w-14 h-14 bg-gradient-to-br from-sage-green to-soft-olive rounded-full flex items-center justify-center shadow-gold">
                    <category.icon size={28} className="text-white" />
                  </div>
                  <h3 className="luxury-heading text-2xl md:text-3xl font-bold">
                    {category.category}
                  </h3>
                </div>

                <div className="space-y-6">
                  {category.items.map((service, serviceIndex) => (
                    <motion.div
                      key={service.name}
                      whileHover={{ x: 8 }}
                      className="group cursor-pointer pb-6"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="text-lg md:text-xl font-semibold text-deep-charcoal group-hover:text-sage-green transition-colors mb-2">
                            {service.name}
                          </h4>
                          <p className="premium-text text-sm md:text-base mb-3">
                            {service.description}
                          </p>
                          <div className="flex items-center space-x-2">
                            <span className="gold-accent-text text-xs md:text-sm font-medium">
                              {service.duration}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col items-end space-y-2 ml-6">
                          <span className="text-2xl md:text-3xl font-bold gold-accent-text">
                            {service.price}
                          </span>
                          <ChevronRight 
                            size={20} 
                            className="text-slate-grey/40 group-hover:text-sage-green transition-all duration-300 group-hover:translate-x-1" 
                          />
                        </div>
                      </div>
                      {serviceIndex < category.items.length - 1 && (
                        <div className="border-b border-sage-green/20 mt-6" />
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="premium-button gold-button text-lg md:text-xl px-12 py-5"
            onClick={() => window.open('https://wa.me/1234567890', '_blank')}
          >
            Book Your Session Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default DigitalMenu;
