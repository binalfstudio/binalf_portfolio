import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaArrowUp } from 'react-icons/fa';
import { HiHeart } from 'react-icons/hi';
import { NAV_LINKS, SITE } from '../../constants';
import { scrollToSection } from '../../utils';

const socialLinks = [
  { icon: FaGithub, href: SITE.social.github, label: 'GitHub' },
  { icon: FaLinkedin, href: SITE.social.linkedin, label: 'LinkedIn' },
  { icon: FaInstagram, href: SITE.social.instagram, label: 'Instagram' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10">
      <div className="section-container section-padding pb-8">
        <div className="mb-10 rounded-[32px] border border-white/10 bg-white/[0.04] p-8 shadow-[0_18px_60px_rgba(2,6,23,0.3)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.26em] text-primary/80">Ready to build</p>
              <h3 className="mt-3 text-3xl font-display font-semibold text-white">
                Need a portfolio, store, dashboard, or polished product UI?
              </h3>
              <p className="mt-4 text-sm leading-7 text-gray-400">
                I build interfaces that look more professional, feel easier to use, and present
                your work or business with more confidence.
              </p>
            </div>
            <motion.a
              href={`mailto:${SITE.email}`}
              className="btn-primary"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Start a Project
            </motion.a>
          </div>
        </div>

        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center gap-4 md:justify-start">
              <span className="flex h-14 w-14 items-center justify-center rounded-[20px] border border-white/10 bg-white/[0.06] p-2 shadow-lg shadow-primary/10">
                <img src={SITE.logo} alt="" className="h-full w-full object-contain" />
              </span>
              <div>
                <h3 className="text-xl font-display font-bold tracking-[0.08em] text-white">
                  BINALF
                </h3>
                <p className="text-xs uppercase tracking-[0.32em] text-primary/80">Studio</p>
              </div>
            </div>
            <p className="text-sm text-gray-500">
              {SITE.role} · Premium web, mobile, and AI-assisted products
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-gray-400 transition-colors hover:border-white/20 hover:text-white"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl glass-hover flex items-center justify-center text-gray-400 hover:text-white"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.label}
              >
                <social.icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="flex items-center gap-1 text-sm text-gray-500">
            © {new Date().getFullYear()} {SITE.name}. Built with
            <HiHeart className="text-red-400 inline mx-0.5" />
            in Ethiopia
          </p>

          <motion.button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-xl glass-hover text-sm text-gray-400 hover:text-white"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Back to top"
          >
            Back to top
            <FaArrowUp size={12} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
