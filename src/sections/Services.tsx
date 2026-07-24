import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { services, type Service } from '../data/portfolio';
import { staggerContainer, staggerItem, viewportOnce } from '../animations/variants';
import { scrollToSection } from '../hooks/useLenis';

export default function Services() {
  return (
    <section id="services" className="relative py-32 section-pad overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px] pointer-events-none" />

      <div className="container-max relative">
        <SectionHeading
          index="04"
          eyebrow="What I Do"
          title={
            <>
              <span className="gradient-text">Services</span> I Offer
            </>
          }
          description="End-to-end engineering — from first schema to last deployment. These are the capabilities I bring to a team or product."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <motion.div
      variants={staggerItem}
      whileHover={{ y: -6 }}
      data-cursor={service.title}
      className="group relative glass-card p-7 overflow-hidden glow-border hover:bg-white/[0.05] transition-colors"
    >
      {/* gradient accent line */}
      <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity`} />

      <div className={`inline-grid place-items-center w-14 h-14 rounded-2xl bg-gradient-to-br ${service.accent} mb-5 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform`}>
        <service.icon className="text-white" size={24} />
      </div>

      <h3 className="text-xl font-semibold mb-2 group-hover:text-white transition-colors">
        {service.title}
      </h3>
      <p className="text-text-secondary text-sm leading-relaxed mb-5">
        {service.description}
      </p>

      <ul className="space-y-2 mb-6">
        {service.features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm text-text-secondary">
            <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.accent}`} />
            {f}
          </li>
        ))}
      </ul>

      <button
        onClick={() => scrollToSection('#contact')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 group-hover:text-white transition-colors"
      >
        Learn more
        <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </button>
    </motion.div>
  );
}
