import { motion } from 'framer-motion';
import {
  FaGlobe,
  FaMobileAlt,
  FaLayerGroup,
  FaDatabase,
  FaRobot,
  FaPaintBrush,
} from 'react-icons/fa';
import { SERVICES } from '../../constants';
import { SectionWrapper, SectionHeader, GlassCard, variants } from '../ui';

const iconMap = {
  FaGlobe,
  FaMobileAlt,
  FaLayerGroup,
  FaDatabase,
  FaRobot,
  FaPaintBrush,
};

export default function Services() {
  return (
    <SectionWrapper id="services" className="section-padding">
      <div className="section-container">
        <SectionHeader
          title="Services I Offer"
          subtitle="Comprehensive development solutions tailored to your needs"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={variants.staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div key={service.id} variants={variants.fadeInUp}>
                <GlassCard
                  hover3d
                  className="h-full group relative overflow-hidden"
                  style={{ perspective: '1000px' }}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-5 group-hover:from-primary/30 group-hover:to-secondary/30 transition-all duration-300">
                      <Icon className="text-2xl text-primary group-hover:text-white transition-colors duration-300" />
                    </div>

                    <h3 className="text-xl font-display font-semibold mb-3 group-hover:gradient-text transition-all">
                      {service.title}
                    </h3>

                    <p className="text-gray-400 text-sm leading-relaxed">
                      {service.description}
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Learn more
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
