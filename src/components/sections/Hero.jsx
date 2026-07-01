import { motion } from 'framer-motion';
import { FaGithub, FaArrowDown, FaLinkedin, FaArrowRight } from 'react-icons/fa';
import { HiMail } from 'react-icons/hi';
import { SITE, TYPING_PHRASES } from '../../constants';
import { useTypingEffect, useScrollPosition } from '../../hooks';
import { scrollToSection } from '../../utils';

const heroStats = [
  { label: 'Projects built', value: '15+' },
  { label: 'Core stack', value: 'React, Node, Flutter' },
  { label: 'Focus', value: 'Premium UI and clean delivery' },
];

export default function Hero() {
  const typedText = useTypingEffect(TYPING_PHRASES);
  const scrollY = useScrollPosition();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center section-padding pt-32"
    >
      <motion.div
        style={{ y: scrollY * 0.3 }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div
        style={{ y: scrollY * 0.2 }}
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-[100px] pointer-events-none"
      />

      <div className="section-container relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for freelance and full product builds
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mb-6 text-5xl font-display font-bold leading-[1.05] sm:text-6xl md:text-7xl"
            >
              Building sleek digital experiences that feel
              <span className="gradient-text"> modern, fast, and trustworthy.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-4 text-xl font-medium text-gray-200 md:text-2xl"
            >
              {SITE.name} · {SITE.title}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mb-6 h-8"
            >
              <span className="font-mono text-lg text-accent">
                {typedText}
                <span className="animate-pulse">|</span>
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mx-auto mb-10 max-w-3xl text-lg leading-8 text-slate-400 lg:mx-0"
            >
              {SITE.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="mb-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <motion.button
                onClick={() => scrollToSection('projects')}
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
                <FaArrowRight size={14} />
              </motion.button>
              <motion.button
                onClick={() => scrollToSection('contact')}
                className="btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <HiMail size={18} />
                Contact Me
              </motion.button>
              <motion.a
                href={SITE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="GitHub profile"
              >
                <FaGithub size={18} />
                GitHub
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex flex-wrap items-center justify-center gap-3 text-sm text-slate-400 lg:justify-start"
            >
              <a
                href={SITE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-hover inline-flex items-center gap-2 rounded-full px-4 py-2"
              >
                <FaLinkedin size={16} />
                LinkedIn
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="glass-hover inline-flex items-center gap-2 rounded-full px-4 py-2"
              >
                <HiMail size={16} />
                {SITE.email}
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="relative"
          >
            <div className="absolute -inset-6 rounded-[36px] bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20 blur-3xl" />
            <div className="glass relative overflow-hidden rounded-[32px] p-8">
              <div className="mb-8 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Profile</p>
                  <h2 className="mt-3 text-2xl font-display font-semibold text-white">
                    Product-minded developer
                  </h2>
                </div>
                <img
                  src={SITE.avatar}
                  alt={`${SITE.name} avatar`}
                  className="h-16 w-16 rounded-2xl border border-white/10 bg-white/10 object-cover p-2"
                />
              </div>

              <div className="grid gap-4">
                {heroStats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-slate-950/30 p-4"
                  >
                    <p className="text-sm text-slate-500">{item.label}</p>
                    <p className="mt-2 text-base font-medium text-slate-100">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-primary/20 bg-primary/10 p-5">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary/80">
                  Working Style
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Clean code, business-focused thinking, responsive interfaces, and a finish level
                  that makes products feel ready for real users.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="fixed bottom-8 left-1/2 z-10 -translate-x-1/2"
        >
          <motion.button
            onClick={() => scrollToSection('about')}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-gray-500 transition-colors hover:text-white"
            aria-label="Scroll to about section"
          >
            <FaArrowDown size={20} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
