import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { TESTIMONIALS } from '../../constants';
import { SectionWrapper, SectionHeader, GlassCard } from '../ui';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback(
    (newDirection) => {
      setDirection(newDirection);
      setCurrent(
        (prev) => (prev + newDirection + TESTIMONIALS.length) % TESTIMONIALS.length
      );
    },
    []
  );

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 6000);
    return () => clearInterval(timer);
  }, [paginate]);

  const testimonial = TESTIMONIALS[current];

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
    }),
  };

  return (
    <SectionWrapper className="section-padding">
      <div className="section-container">
        <SectionHeader
          title="Why Work With Me"
          subtitle="A quick look at the principles and strengths I bring into each build"
          eyebrow="Approach"
        />

        <div className="max-w-3xl mx-auto relative">
          <div className="overflow-hidden min-h-[280px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: 'easeInOut' }}
              >
                <GlassCard className="text-center p-8 md:p-12">
                  <FaQuoteLeft className="text-3xl text-primary/40 mx-auto mb-6" />
                  <p className="text-gray-300 text-lg leading-relaxed mb-8 italic">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-sm font-bold">
                      {testimonial.avatar}
                    </div>
                    <div className="text-left">
                      <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">
                        {testimonial.role} · {testimonial.company}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => paginate(-1)}
              className="p-3 rounded-full glass-hover"
              aria-label="Previous testimonial"
            >
              <FaChevronLeft size={16} />
            </button>

            <div className="flex gap-2">
              {TESTIMONIALS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > current ? 1 : -1);
                    setCurrent(index);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    index === current
                      ? 'bg-primary w-8'
                      : 'bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => paginate(1)}
              className="p-3 rounded-full glass-hover"
              aria-label="Next testimonial"
            >
              <FaChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
