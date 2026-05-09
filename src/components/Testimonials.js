import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      service: "Deep Tissue Massage",
      rating: 5,
      text: "Absolutely incredible experience! The therapist was professional and really knew how to target my problem areas. I left feeling completely refreshed and pain-free.",
      date: "2 weeks ago"
    },
    {
      name: "Michael Chen",
      service: "Refresh Signature Massage",
      rating: 5,
      text: "Best massage I've ever had! The atmosphere is so calming and the attention to detail is amazing. I've already booked my next session.",
      date: "1 month ago"
    },
    {
      name: "Emily Rodriguez",
      service: "Mini-Refresh Facial",
      rating: 5,
      text: "The facial was wonderful! My skin has never looked better. The products used were high-quality and the esthetician was very knowledgeable.",
      date: "3 weeks ago"
    },
    {
      name: "David Thompson",
      service: "Deep Tissue Massage + Aromatherapy",
      rating: 5,
      text: "The combination of deep tissue work with aromatherapy was perfect. I've struggled with back pain for years and finally found relief!",
      date: "2 months ago"
    },
    {
      name: "Jessica Martinez",
      service: "Refresh Signature Massage + Foot Scrub",
      rating: 5,
      text: "Such a luxurious experience! The foot scrub was the perfect addition to an already amazing massage. Worth every penny.",
      date: "1 week ago"
    }
  ];

  useEffect(() => {
    if (!isInView) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isInView, testimonials.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}
      />
    ));
  };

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

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const [direction, setDirection] = useState(0);

  const paginate = (newDirection) => {
    setDirection(newDirection);
    if (newDirection > 0) {
      goToNext();
    } else {
      goToPrevious();
    }
  };

  return (
    <section id="testimonials" ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-off-white to-pale-green">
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
            Client Reviews
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-slate-grey/80 max-w-2xl mx-auto"
          >
            Hear what our satisfied clients have to say about their Refresh experience
          </motion.p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="relative max-w-4xl mx-auto"
        >
          {/* Main testimonial slider */}
          <div className="relative h-96 md:h-80">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 }
                }}
                className="absolute inset-0 glass-card rounded-3xl p-8 md:p-12 luxury-shadow"
              >
                <div className="flex flex-col h-full">
                  <Quote size={32} className="text-soft-green mb-4" />
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-lg md:text-xl text-slate-grey leading-relaxed mb-6 italic">
                        "{testimonials[currentIndex].text}"
                      </p>
                      
                      <div className="flex items-center space-x-2 mb-4">
                        {renderStars(testimonials[currentIndex].rating)}
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-end">
                      <div>
                        <h4 className="text-lg font-semibold text-slate-grey">
                          {testimonials[currentIndex].name}
                        </h4>
                        <p className="text-sm text-soft-green">
                          {testimonials[currentIndex].service}
                        </p>
                        <p className="text-xs text-slate-grey/60">
                          {testimonials[currentIndex].date}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation buttons */}
          <button
            onClick={() => paginate(-1)}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-soft-green hover:text-white transition-colors z-10"
          >
            <ChevronLeft size={20} />
          </button>
          
          <button
            onClick={() => paginate(1)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-soft-green hover:text-white transition-colors z-10"
          >
            <ChevronRight size={20} />
          </button>
        </motion.div>

        {/* Dot indicators */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center space-x-2 mt-8"
        >
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "w-8 bg-soft-green"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </motion.div>

        {/* Additional testimonials grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16"
        >
          {testimonials.slice(0, 4).map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl p-6 soft-shadow hover:luxury-shadow transition-all duration-300"
            >
              <div className="flex items-center space-x-2 mb-3">
                {renderStars(testimonial.rating)}
              </div>
              <p className="text-slate-grey/80 mb-4 line-clamp-3">
                "{testimonial.text}"
              </p>
              <div>
                <h5 className="font-medium text-slate-grey">{testimonial.name}</h5>
                <p className="text-sm text-soft-green">{testimonial.service}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
