import { motion } from 'framer-motion';
import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiFlutter,
  SiGit,
  SiGithub,
  SiOpenai,
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import { SKILLS } from '../../constants';
import { SectionWrapper, SectionHeader, GlassCard, variants } from '../ui';

const iconMap = {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiFlutter,
  SiGit,
  SiGithub,
  VscCode,
  SiOpenai,
};

export default function Skills() {
  return (
    <SectionWrapper id="skills" className="section-padding bg-white/[0.02]">
      <div className="section-container">
        <SectionHeader
          title="Skills & Technologies"
          subtitle="Technologies I use to bring ideas to life"
        />

        <div className="space-y-12">
          {Object.entries(SKILLS).map(([category, skills], catIndex) => (
            <motion.div
              key={category}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={variants.staggerContainer}
            >
              <motion.h3
                variants={variants.fadeInUp}
                className="text-xl font-display font-semibold mb-6 flex items-center gap-3"
              >
                <span className="w-8 h-0.5 bg-gradient-to-r from-primary to-secondary rounded" />
                {category}
              </motion.h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {skills.map((skill, index) => {
                  const Icon = iconMap[skill.icon];
                  return (
                    <motion.div
                      key={skill.name}
                      variants={variants.fadeInUp}
                      custom={index}
                      transition={{ delay: catIndex * 0.1 + index * 0.05 }}
                    >
                      <GlassCard
                        hover3d
                        className="group cursor-default text-center py-8"
                      >
                        <motion.div
                          whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                          transition={{ duration: 0.5 }}
                          className="mb-4 flex justify-center"
                        >
                          <Icon
                            className="text-4xl transition-colors duration-300"
                            style={{ color: skill.color }}
                          />
                        </motion.div>
                        <p className="font-medium text-sm text-gray-300 group-hover:text-white transition-colors">
                          {skill.name}
                        </p>
                      </GlassCard>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
