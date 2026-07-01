import { motion } from 'framer-motion';
import { FaGraduationCap, FaCode, FaBrain, FaMobileAlt } from 'react-icons/fa';
import { EXPERIENCE } from '../../constants';
import { SectionWrapper, SectionHeader, variants } from '../ui';

const iconMap = {
  FaGraduationCap,
  FaCode,
  FaBrain,
  FaMobileAlt,
};

export default function Experience() {
  return (
    <SectionWrapper id="experience" className="section-padding">
      <div className="section-container">
        <SectionHeader
          title="My Journey"
          subtitle="The path that shaped me into the developer I am today"
        />

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent md:-translate-x-px" />

          {EXPERIENCE.map((item, index) => {
            const Icon = iconMap[item.icon];
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative flex items-start gap-8 mb-12 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="hidden md:block flex-1" />

                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/30"
                  >
                    <Icon className="text-white text-lg" />
                  </motion.div>
                </div>

                <div className={`flex-1 ml-16 md:ml-0 ${isEven ? 'md:pr-16' : 'md:pl-16'}`}>
                  <div className="glass rounded-2xl p-6 hover:bg-white/[0.08] transition-colors duration-300">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-medium text-accent bg-accent/10 mb-3">
                      {item.period}
                    </span>
                    <h3 className="text-xl font-display font-semibold mb-2">{item.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
