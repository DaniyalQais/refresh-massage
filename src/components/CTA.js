import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Calendar, Sparkles } from 'lucide-react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const CTA = () => {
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

  const benefits = [
    {
      icon: Clock,
      title: "Same Day Appointments",
      description: "Book your session today and start feeling better immediately"
    },
    {
      icon: Calendar,
      title: "Flexible Scheduling",
      description: "Evening and weekend slots available for your convenience"
    },
    {
      icon: Sparkles,
      title: "Instant Confirmation",
      description: "Receive immediate booking confirmation via WhatsApp"
    }
  ];

  return (
    <section id="contact" ref={ref} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="rounded-3xl p-8 md:p-16 luxury-shadow bg-gradient-to-br from-sage-green to-deep-charcoal text-white overflow-hidden relative border border-white/20"
        >
          {/* Background decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24" />

          <div className="relative z-10">
            <motion.div
              variants={itemVariants}
              className="text-center mb-12"
            >
              <motion.h2
                variants={itemVariants}
                className="font-serif text-4xl md:text-5xl font-bold mb-6 text-white drop-shadow-lg"
              >
                Ready to Refresh Your Body & Mind?
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-xl md:text-2xl mb-8 text-white max-w-3xl mx-auto font-medium leading-relaxed"
              >
                Take the first step towards total relaxation. Book your session now and experience the transformative power of professional wellness therapy.
              </motion.p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
            >
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-4 border border-white/40 shadow-luxury">
                    <benefit.icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-white">{benefit.title}</h3>
                  <p className="text-sm text-white/95 font-medium">{benefit.description}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="text-center"
            >
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="premium-button bg-white text-soft-green hover:bg-gray-100 shadow-xl hover:shadow-2xl group flex items-center space-x-2 text-lg px-10 py-5"
                  onClick={() => window.open('https://wa.me/1234567890?text=Hi!%20I%20would%20like%20to%20book%20a%20massage%20session.', '_blank')}
                >
                  <span className="font-semibold">Book via WhatsApp</span>
                  <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>

              <motion.div
                variants={itemVariants}
                className="bg-white/20 backdrop-blur-md rounded-2xl p-6 max-w-2xl mx-auto border border-white/30 shadow-luxury"
              >
                <motion.p
                  variants={itemVariants}
                  className="text-xl text-white font-bold mb-4"
                >
                  Same Day Appointments Available • Instant Response
                </motion.p>

                <motion.div
                  variants={itemVariants}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4 text-white"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-white/30 rounded-full flex items-center justify-center">
                      <Clock size={20} className="text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold">Mon-Fri</p>
                      <p className="text-white/90">9AM - 8PM</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-white/30 rounded-full flex items-center justify-center">
                      <Calendar size={20} className="text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold">Sat-Sun</p>
                      <p className="text-white/90">10AM - 6PM</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Additional trust section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-12 text-center"
        >
          <motion.p
            variants={itemVariants}
            className="text-slate-grey/70 text-sm"
          >
            Join over 500+ satisfied clients who have discovered the Refresh difference
          </motion.p>
          <motion.div
            variants={itemVariants}
            className="flex justify-center items-center space-x-1 mt-4"
          >
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />
            ))}
            <span className="ml-2 text-slate-grey font-medium">4.9/5 Average Rating</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Star = ({ size, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

export default CTA;
