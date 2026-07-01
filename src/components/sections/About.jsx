import { motion } from 'framer-motion';
import { FaCode, FaRocket, FaBrain, FaHeart } from 'react-icons/fa';
import { SITE } from '../../constants';
import { SectionWrapper, SectionHeader, GlassCard, variants } from '../ui';

const highlights = [
  {
    icon: FaCode,
    title: 'Clean Code',
    description: 'Writing maintainable, scalable code following industry best practices.',
    color: 'from-primary to-indigo-500',
  },
  {
    icon: FaRocket,
    title: 'Fast Delivery',
    description: 'Efficient development workflow delivering quality projects on time.',
    color: 'from-secondary to-purple-500',
  },
  {
    icon: FaBrain,
    title: 'AI-Powered',
    description: 'Leveraging AI tools to accelerate development and enhance solutions.',
    color: 'from-accent to-cyan-500',
  },
  {
    icon: FaHeart,
    title: 'Passion Driven',
    description: 'Genuine love for software engineering and continuous learning.',
    color: 'from-pink-500 to-rose-500',
  },
];

export default function About() {
  return (
    <SectionWrapper id="about" className="section-padding">
      <div className="section-container">
        <SectionHeader
          title="About Me"
          subtitle="A developer focused on building products that look polished, feel intuitive, and perform reliably."
          eyebrow="Profile"
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={variants.slideInLeft}
            transition={{ duration: 0.7 }}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-2xl" />
              <GlassCard className="relative">
                <div className="overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-primary/15 via-slate-950/40 to-accent/15 p-8">
                  <div className="text-center">
                    <div className="mx-auto mb-6 flex h-36 w-36 items-center justify-center rounded-[28px] border border-white/10 bg-white/5 shadow-2xl shadow-primary/20">
                      <img
                        src={SITE.avatar}
                        alt={`${SITE.name} portrait`}
                        className="h-20 w-20 object-contain"
                      />
                    </div>
                    <h3 className="text-2xl font-display font-bold text-white">{SITE.name}</h3>
                    <p className="mt-2 text-gray-300">{SITE.role}</p>
                    <p className="mt-1 text-sm text-gray-500">Based in {SITE.location}</p>
                  </div>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-slate-950/35 p-4 text-left">
                      <p className="text-sm text-gray-500">Primary stack</p>
                      <p className="mt-2 font-medium text-gray-100">React, Node.js, MySQL</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-slate-950/35 p-4 text-left">
                      <p className="text-sm text-gray-500">Product focus</p>
                      <p className="mt-2 font-medium text-gray-100">Performance, UI quality, clarity</p>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={variants.slideInRight}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <p className="text-gray-300 text-lg leading-8">
              I build applications with the mindset that every screen should look credible, every
              interaction should feel smooth, and every feature should support a real business goal.
            </p>
            <p className="text-gray-400 leading-8">
              My core experience spans React frontends, Node.js backends, Flutter mobile apps, and
              MySQL database design. I also use AI-assisted workflows to speed up delivery without
              sacrificing code quality, maintainability, or visual detail.
            </p>
            <p className="text-gray-400 leading-8">
              From planning to launch, I aim to deliver products that are practical for users,
              scalable for growth, and polished enough to leave a strong first impression.
            </p>

            <div className="grid gap-3 rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
              {[
                'Translate ideas into production-ready interfaces',
                'Build backend logic with clean structure and maintainable APIs',
                'Turn rough concepts into professional, modern product experiences',
              ].map((point) => (
                <div key={point} className="flex items-start gap-3 text-sm text-gray-300">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-gradient-to-r from-primary to-accent" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              {['React', 'Node.js', 'Flutter', 'MySQL', 'AI Tools'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-gray-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={variants.staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
        >
          {highlights.map((item) => (
            <motion.div key={item.title} variants={variants.fadeInUp}>
              <GlassCard hover3d className="h-full text-center">
                <div
                  className={`w-14 h-14 mx-auto rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4`}
                >
                  <item.icon className="text-white text-xl" />
                </div>
                <h4 className="font-display font-semibold text-lg mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
