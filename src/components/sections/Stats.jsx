import { motion } from 'framer-motion';
import { STATS } from '../../constants';
import { useCounter, useInView } from '../../hooks';
import { SectionWrapper, variants } from '../ui';

function StatItem({ stat }) {
  const [setRef, isInView] = useInView(0.3);
  const count = useCounter(stat.value, 2000, 0, isInView);

  return (
    <motion.div
      ref={setRef}
      variants={variants.fadeInUp}
      className="text-center"
    >
      <div className="glass rounded-2xl p-8 hover:bg-white/[0.08] transition-colors duration-300">
        <motion.p
          className="text-4xl md:text-5xl font-display font-bold gradient-text mb-2"
          initial={{ scale: 0.5 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          {count.toLocaleString()}
          {stat.suffix}
        </motion.p>
        <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
      </div>
    </motion.div>
  );
}

export default function Stats() {
  return (
    <SectionWrapper className="section-padding bg-white/[0.02]">
      <div className="section-container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={variants.staggerContainer}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {STATS.map((stat) => (
            <StatItem key={stat.id} stat={stat} />
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
