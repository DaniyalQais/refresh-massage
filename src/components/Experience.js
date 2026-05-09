import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Droplets, Wind, Heart, Award, Users } from 'lucide-react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [counters, setCounters] = useState({
    clients: 0,
    years: 0,
    sessions: 0
  });

  useEffect(() => {
    if (isInView) {
      const timeoutId = setTimeout(() => {
        const duration = 2000;
        const steps = 60;
        const interval = duration / steps;

        let currentStep = 0;
        const counterInterval = setInterval(() => {
          currentStep++;
          const progress = currentStep / steps;
          const easeOutQuart = 1 - Math.pow(1 - progress, 4);

          setCounters({
            clients: Math.floor(500 * easeOutQuart),
            years: Math.floor(10 * easeOutQuart),
            sessions: Math.floor(1000 * easeOutQuart)
          });

          if (currentStep >= steps) {
            clearInterval(counterInterval);
          }
        }, interval);

        return () => clearInterval(counterInterval);
      }, 300);

      return () => clearTimeout(timeoutId);
    }
  }, [isInView]);

  const features = [
    {
      icon: Leaf,
      title: "Natural Environment",
      description: "Surrounded by calming greenery and natural elements to enhance your relaxation journey"
    },
    {
      icon: Droplets,
      title: "Aromatherapy",
      description: "Premium essential oils create a multisensory experience that soothes both body and mind"
    },
    {
      icon: Wind,
      title: "Peaceful Atmosphere",
      description: "Carefully curated soundscapes and temperature control for optimal comfort"
    },
    {
      icon: Heart,
      title: "Personalized Care",
      description: "Each treatment is tailored to your specific needs and wellness goals"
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

  const statsVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };

  return (
    <section id="experience" ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 bg-off-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="font-serif text-4xl md:text-5xl font-bold text-slate-grey mb-4"
          >
            The Refresh Experience
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-slate-grey/80 max-w-2xl mx-auto"
          >
            Step into a sanctuary designed for total relaxation and rejuvenation
          </motion.p>
        </motion.div>

        {/* Animated Statistics */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          <motion.div
            variants={statsVariants}
            whileHover={{ scale: 1.05 }}
            className="glass-card rounded-3xl p-8 text-center luxury-shadow"
          >
            <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-4">
              <Users size={32} className="text-white" />
            </div>
            <div className="text-4xl font-bold text-soft-green mb-2">
              {counters.clients}+
            </div>
            <div className="text-slate-grey font-medium">Happy Clients</div>
          </motion.div>

          <motion.div
            variants={statsVariants}
            whileHover={{ scale: 1.05 }}
            className="glass-card rounded-3xl p-8 text-center luxury-shadow"
          >
            <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-4">
              <Award size={32} className="text-white" />
            </div>
            <div className="text-4xl font-bold text-soft-green mb-2">
              {counters.years}+
            </div>
            <div className="text-slate-grey font-medium">Years Experience</div>
          </motion.div>

          <motion.div
            variants={statsVariants}
            whileHover={{ scale: 1.05 }}
            className="glass-card rounded-3xl p-8 text-center luxury-shadow"
          >
            <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart size={32} className="text-white" />
            </div>
            <div className="text-4xl font-bold text-soft-green mb-2">
              {counters.sessions}+
            </div>
            <div className="text-slate-grey font-medium">Relaxation Sessions</div>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="glass-card rounded-2xl p-6 h-full soft-shadow hover:luxury-shadow transition-all duration-300">
                <div className="w-12 h-12 bg-soft-green/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-soft-green/20 transition-colors">
                  <feature.icon size={24} className="text-soft-green" />
                </div>
                <h3 className="text-lg font-semibold text-slate-grey mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-grey/70 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          variants={itemVariants}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="premium-button secondary-button"
            onClick={() => window.open('https://wa.me/1234567890', '_blank')}
          >
            Experience the Difference
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
