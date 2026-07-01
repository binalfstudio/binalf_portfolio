import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
};

const slideInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0 },
};

const slideInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0 },
};

export const variants = {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
};

export const defaultTransition = {
  duration: 0.6,
  ease: [0.25, 0.46, 0.45, 0.94],
};

export function SectionWrapper({ children, id, className = '' }) {
  return (
    <section id={id} className={`relative isolate ${className}`}>
      {children}
    </section>
  );
}

export function AnimatedSection({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={fadeInUp}
      transition={{ ...defaultTransition, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({ title, subtitle, align = 'center', eyebrow }) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const label = eyebrow || title.split(' ')[0];

  return (
    <AnimatedSection className={`mb-16 ${alignClass}`}>
      <motion.span
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-primary/90 mb-5"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        {label}
      </motion.span>
      <h2 className={`section-title ${align === 'center' ? 'mx-auto' : ''}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`section-subtitle mt-4 ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </AnimatedSection>
  );
}

export function GlassCard({ children, className = '', hover3d = false, ...props }) {
  return (
    <motion.div
      whileHover={hover3d ? { y: -8, scale: 1.02 } : { y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`glass rounded-[28px] p-6 ${hover3d ? 'hover:shadow-xl hover:shadow-primary/10' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
