import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Check, Loader2, Mail, User, MessageSquare } from 'lucide-react';
import { Github, Linkedin, Twitter } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { supabase } from '../lib/supabase';
import { fadeUp, staggerContainer, viewportOnce } from '../animations/variants';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'loading') return;
    setStatus('loading');
    setError('');

    const { error: insertError } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    });

    if (insertError) {
      setStatus('error');
      setError('Something went wrong sending your message. Please try again.');
      return;
    }

    setStatus('success');
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus('idle'), 5000);
  };

  const socials = [
    { icon: Github, href: 'https://github.com', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Mail, href: 'mailto:hello@alexrivera.dev', label: 'Email' },
  ];

  return (
    <section id="contact" className="relative py-32 section-pad overflow-hidden">
      <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-purple-accent/10 blur-[140px] pointer-events-none" />

      <div className="container-max relative">
        <SectionHeading
          index="07"
          eyebrow="Get In Touch"
          title={
            <>
              Let's Build <span className="gradient-text">Together</span>
            </>
          }
          description="Have a project in mind, a role to fill, or just want to say hello? My inbox is always open."
        />

        <div className="grid lg:grid-cols-5 gap-8">
          {/* left: info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <motion.div variants={fadeUp} className="glass-card p-7">
              <h3 className="text-2xl font-semibold mb-3">Current status</h3>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse-slow" />
                <span className="text-success font-medium">Available for new projects</span>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed">
                I'm currently taking on select full stack, backend, and AI
                integration work. Typical response time is under 24 hours.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="glass-card p-7">
              <h3 className="text-lg font-semibold mb-4">Connect</h3>
              <div className="grid grid-cols-2 gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor={s.label}
                    className="group flex items-center gap-3 p-3 rounded-xl glass hover:bg-white/[0.06] transition-colors"
                  >
                    <s.icon size={18} className="text-text-secondary group-hover:text-white transition-colors" />
                    <span className="text-sm text-text-secondary group-hover:text-white transition-colors">
                      {s.label}
                    </span>
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="glass-card p-7">
              <h3 className="text-lg font-semibold mb-2">Location</h3>
              <p className="text-text-secondary text-sm">Bangalore, India</p>
              <p className="text-text-secondary text-sm">Working worldwide · Remote</p>
            </motion.div>
          </motion.div>

          {/* right: form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card p-7 md:p-9 space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <FloatingInput
                  id="name"
                  label="Your name"
                  icon={User}
                  value={form.name}
                  onChange={update('name')}
                  required
                />
                <FloatingInput
                  id="email"
                  type="email"
                  label="Email address"
                  icon={Mail}
                  value={form.email}
                  onChange={update('email')}
                  required
                />
              </div>

              <FloatingInput
                id="subject"
                label="Subject"
                icon={MessageSquare}
                value={form.subject}
                onChange={update('subject')}
                required
              />

              <FloatingTextarea
                id="message"
                label="Tell me about your project..."
                value={form.message}
                onChange={update('message')}
                required
              />

              <SubmitButton status={status} />

              <AnimatePresence>
                {status === 'error' && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-sm text-red-400"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-sm text-success"
                  >
                    <Check size={16} />
                    Message sent! I'll get back to you soon.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FloatingInput({
  id,
  label,
  icon: Icon,
  value,
  onChange,
  type = 'text',
  required,
}: {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number | string; className?: string }>;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <div className="absolute left-4 top-4 text-text-secondary pointer-events-none">
        <Icon size={18} />
      </div>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        placeholder=" "
        className="peer w-full bg-white/[0.03] border border-white/10 rounded-xl pl-12 pr-4 pt-5 pb-2 text-sm text-white focus:outline-none focus:border-primary/50 focus:bg-white/[0.05] transition-colors"
      />
      <label
        htmlFor={id}
        className="absolute left-12 top-4 text-text-secondary text-sm transition-all duration-200 peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[10px] pointer-events-none"
      >
        {label}
      </label>
    </div>
  );
}

function FloatingTextarea({
  id,
  label,
  value,
  onChange,
  required,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <textarea
        id={id}
        required={required}
        value={value}
        onChange={onChange}
        rows={5}
        placeholder=" "
        className="peer w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 pt-5 pb-2 text-sm text-white focus:outline-none focus:border-primary/50 focus:bg-white/[0.05] transition-colors resize-none"
      />
      <label
        htmlFor={id}
        className="absolute left-4 top-4 text-text-secondary text-sm transition-all duration-200 peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[10px] pointer-events-none"
      >
        {label}
      </label>
    </div>
  );
}

function SubmitButton({ status }: { status: Status }) {
  return (
    <motion.button
      type="submit"
      disabled={status === 'loading'}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      data-cursor="send"
      className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-primary to-purple-accent text-white font-medium py-4 shadow-glow disabled:opacity-70"
    >
      <span className="absolute inset-0 bg-gradient-to-r from-purple-accent to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <span className="relative z-10 flex items-center justify-center gap-2">
        {status === 'loading' ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Message
            <Send size={18} className="group-hover:translate-x-1 transition-transform" />
          </>
        )}
      </span>
    </motion.button>
  );
}
