import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiChevronDown, HiMail, HiMenuAlt3, HiX } from 'react-icons/hi';
import { NAV_LINKS, SITE } from '../constants';
import { scrollToSection } from '../utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = NAV_LINKS.map((link) => link.id);
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    scrollToSection(id);
    setIsOpen(false);
    setIsProfileOpen(false);
  };

  const handleProfileContact = () => {
    handleNavClick('contact');
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass py-3 shadow-lg shadow-black/20' : 'py-5 bg-transparent'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="section-container px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <motion.button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Go to home"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] p-2 shadow-lg shadow-primary/10">
            <img src={SITE.logo} alt="" className="h-full w-full object-contain" />
          </span>
          <span className="min-w-0">
            <span className="block text-base font-display font-bold tracking-[0.08em] text-white sm:text-lg">
              BINALF
            </span>
            <span className="block text-xs uppercase tracking-[0.26em] text-slate-400">
              Studio
            </span>
          </span>
        </motion.button>

        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeSection === link.id
                  ? 'text-white bg-white/10'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="hidden md:block relative">
          <motion.button
            type="button"
            onClick={() => setIsProfileOpen((open) => !open)}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] py-1.5 pl-1.5 pr-3 text-left backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:bg-white/[0.09]"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            aria-label="Open profile menu"
            aria-expanded={isProfileOpen}
          >
            <img
              src={SITE.avatar}
              alt={`${SITE.name} profile`}
              className="h-10 w-10 rounded-lg object-cover ring-2 ring-primary/40"
            />
            <span className="min-w-0">
              <span className="block max-w-32 truncate text-sm font-semibold text-white">
                {SITE.name}
              </span>
              <span className="block max-w-32 truncate text-xs text-gray-400">
                {SITE.role}
              </span>
            </span>
            <HiChevronDown
              size={18}
              className={`text-gray-400 transition-transform duration-300 ${
                isProfileOpen ? 'rotate-180' : ''
              }`}
            />
          </motion.button>

          <AnimatePresence>
            {isProfileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 8, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="absolute right-0 top-full w-72 overflow-hidden rounded-2xl border border-white/10 bg-background/95 p-4 shadow-2xl shadow-black/30 backdrop-blur-xl"
              >
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <img
                    src={SITE.avatar}
                    alt=""
                    className="h-14 w-14 rounded-xl object-cover ring-2 ring-primary/40"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-display text-lg font-semibold text-white">
                      {SITE.name}
                    </p>
                    <p className="text-sm text-gray-400">{SITE.title}</p>
                  </div>
                </div>

                <div className="py-4 text-sm text-gray-400">
                  <p className="text-gray-300">
                    Building modern web, mobile, and AI-assisted products from {SITE.location}.
                  </p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="mt-3 inline-flex items-center gap-2 text-accent hover:text-white"
                  >
                    <HiMail size={16} />
                    {SITE.email}
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleNavClick('projects')}
                    className="rounded-lg bg-white/[0.06] px-3 py-2 text-sm font-medium text-gray-300 transition-colors hover:bg-white/[0.1] hover:text-white"
                  >
                    Projects
                  </button>
                  <button
                    type="button"
                    onClick={handleProfileContact}
                    className="rounded-lg bg-gradient-to-r from-primary to-secondary px-3 py-2 text-sm font-medium text-white transition-transform hover:scale-[1.02]"
                  >
                    Hire Me
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button
          className="md:hidden p-2 text-white"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              <div className="mb-3 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-3">
                <img
                  src={SITE.avatar}
                  alt={`${SITE.name} profile`}
                  className="h-12 w-12 rounded-xl object-cover ring-2 ring-primary/40"
                />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-white">{SITE.name}</p>
                  <p className="truncate text-sm text-gray-400">{SITE.role}</p>
                </div>
              </div>
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-4 py-3 rounded-lg text-left text-sm font-medium transition-colors ${
                    activeSection === link.id
                      ? 'text-white bg-white/10'
                      : 'text-gray-400'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => handleNavClick('contact')}
                className="btn-primary text-sm mt-2"
              >
                Hire Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
