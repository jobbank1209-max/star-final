import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Home, Building, Wrench, ClipboardList, HardHat, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  const services = [
    {
      icon: Home,
      title: t('services.residential.title'),
      description: t('services.residential.desc'),
      features: [t('services.residential.f1'), t('services.residential.f2'), t('services.residential.f3')],
    },
    {
      icon: Building,
      title: t('services.commercial.title'),
      description: t('services.commercial.desc'),
      features: [t('services.commercial.f1'), t('services.commercial.f2'), t('services.commercial.f3')],
    },
    {
      icon: Wrench,
      title: t('services.renovation.title'),
      description: t('services.renovation.desc'),
      features: [t('services.renovation.f1'), t('services.renovation.f2'), t('services.renovation.f3')],
    },
    {
      icon: ClipboardList,
      title: t('services.planning.title'),
      description: t('services.planning.desc'),
      features: [t('services.planning.f1'), t('services.planning.f2'), t('services.planning.f3')],
    },
    {
      icon: HardHat,
      title: t('services.structural.title'),
      description: t('services.structural.desc'),
      features: [t('services.structural.f1'), t('services.structural.f2'), t('services.structural.f3')],
    },
  ];

  return (
    <section id="services" className="section-padding bg-card" ref={ref}>
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-primary rounded-full" />
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              {t('services.label')}
            </span>
          </div>

          <h2 className="font-poppins font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            {t('services.title')}
          </h2>

          <p className="text-muted-foreground text-lg">
            {t('services.description')}
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="group bg-background rounded-2xl p-8 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 border border-border/50"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>

              {/* Title */}
              <h3 className="font-poppins font-bold text-xl text-foreground mb-4">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Learn More Link */}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 text-primary font-semibold text-sm group/link"
              >
                {t('services.learnMore')}
                <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;