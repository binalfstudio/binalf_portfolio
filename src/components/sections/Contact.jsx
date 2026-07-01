import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  HiMail,
  HiLocationMarker,
} from 'react-icons/hi';
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaPaperPlane,
} from 'react-icons/fa';
import { SITE } from '../../constants';
import { SectionWrapper, SectionHeader, GlassCard, variants } from '../ui';

const contactInfo = [
  { icon: HiMail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: FaInstagram, label: 'Instagram', value: '@binalfstudio', href: SITE.social.instagram },
  { icon: FaGithub, label: 'GitHub', value: 'binalfstudio', href: SITE.social.github },
  { icon: FaLinkedin, label: 'LinkedIn', value: 'binalfstudio', href: SITE.social.linkedin },
  { icon: HiLocationMarker, label: 'Location', value: SITE.location, href: null },
];

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey ||
        serviceId === 'your_service_id') {
      setStatus({
        type: 'error',
        message: 'EmailJS is not configured. Add your credentials to a .env file.',
      });
      setIsSubmitting(false);
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        publicKey
      );

      setStatus({
        type: 'success',
        message: 'Message sent successfully! I\'ll get back to you soon.',
      });
      setForm(initialForm);
    } catch {
      setStatus({
        type: 'error',
        message: 'Failed to send message. Please try again or email directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SectionWrapper id="contact" className="section-padding bg-white/[0.02]">
      <div className="section-container">
        <SectionHeader
          title="Get In Touch"
          subtitle="Have a product idea, redesign, or full-stack project in mind? Let's talk about it."
          eyebrow="Contact"
        />

        <div className="grid lg:grid-cols-5 gap-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={variants.staggerContainer}
            className="lg:col-span-2 space-y-4"
          >
            <GlassCard className="p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-primary/80">Let's work</p>
              <h3 className="mt-4 text-2xl font-display font-semibold text-white">
                Professional websites, product UIs, and full-stack builds
              </h3>
              <p className="mt-4 text-sm leading-7 text-gray-400">
                I can help turn an idea, redesign, or unfinished build into something cleaner,
                more attractive, and ready to present professionally.
              </p>
              <div className="mt-6 grid gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-sm text-gray-500">Response style</p>
                  <p className="mt-1 text-sm font-medium text-gray-200">Clear communication and practical suggestions</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-sm text-gray-500">Project types</p>
                  <p className="mt-1 text-sm font-medium text-gray-200">Landing pages, stores, dashboards, mobile apps</p>
                </div>
              </div>
            </GlassCard>

            {contactInfo.map((info) => (
              <motion.div key={info.label} variants={variants.fadeInUp}>
                {info.href ? (
                  <a
                    href={info.href}
                    target={info.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl p-4 glass-hover"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                      <info.icon className="text-primary text-xl" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{info.label}</p>
                      <p className="font-medium text-gray-200">{info.value}</p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-4 rounded-2xl p-4 glass">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                      <info.icon className="text-primary text-xl" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{info.label}</p>
                      <p className="font-medium text-gray-200">{info.value}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <GlassCard className="p-8">
              <div className="mb-6 flex flex-col gap-3 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-gray-500">Project form</p>
                  <h3 className="mt-2 text-2xl font-display font-semibold text-white">
                    Tell me what you want to build
                  </h3>
                </div>
                <p className="max-w-sm text-sm leading-6 text-gray-400">
                  Share your goals, current progress, and the kind of result you want.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm text-gray-400 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/50"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm text-gray-400 mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/50"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm text-gray-400 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/50"
                    placeholder="Project Inquiry"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm text-gray-400 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/50"
                    placeholder="Tell me about your project..."
                  />
                </div>

                {status.message && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`text-sm ${
                      status.type === 'success' ? 'text-green-400' : 'text-red-400'
                    }`}
                    role="alert"
                  >
                    {status.message}
                  </motion.p>
                )}

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                >
                  <FaPaperPlane size={16} />
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </motion.button>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
