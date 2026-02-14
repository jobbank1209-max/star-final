import { motion } from "framer-motion";
import { Facebook, Instagram, Linkedin, Twitter, ArrowUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const quickLinks = [
    { name: t('nav.home'), href: "#home" },
    { name: t('nav.about'), href: "#about" },
    { name: t('nav.services'), href: "#services" },
    { name: t('nav.projects'), href: "#projects" },
    { name: t('nav.contact'), href: "#contact" },
  ];

  const services = [
    t('services.residential.title'),
    t('services.commercial.title'),
    t('services.renovation.title'),
    t('services.planning.title'),
    t('services.structural.title'),
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container-custom py-12 md:py-16 px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1 text-center md:text-left">
            <div className="flex items-center gap-3 mb-6 justify-center md:justify-start">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-poppins font-bold text-xl">S</span>
              </div>
              <div>
                <h3 className="font-poppins font-bold text-xl leading-tight">Star Builder</h3>
                <p className="text-xs text-primary-foreground/60 font-medium tracking-wide">CONSTRUCTION</p>
              </div>
            </div>
            <p className="text-primary-foreground/70 mb-6 leading-relaxed">{t('footer.description')}</p>
            <div className="flex gap-4 justify-center md:justify-start">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="text-center md:text-left">
            <h4 className="font-poppins font-bold text-lg mb-6">{t('footer.quickLinks')}</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="text-primary-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h4 className="font-poppins font-bold text-lg mb-6">{t('footer.services')}</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => { e.preventDefault(); scrollToSection("#services"); }}
                    className="text-primary-foreground/70 hover:text-primary transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h4 className="font-poppins font-bold text-lg mb-6">{t('footer.contact')}</h4>
            <ul className="space-y-4">
              <li className="text-primary-foreground/70">
                <span className="block text-primary-foreground font-medium mb-1">{t('contact.info.location')}</span>
                Jaffna, Sri Lanka
              </li>
              <li className="text-primary-foreground/70">
                <span className="block text-primary-foreground font-medium mb-1">{t('contact.info.phone')}</span>
                +94 123 456 789
              </li>
              <li className="text-primary-foreground/70">
                <span className="block text-primary-foreground font-medium mb-1">{t('contact.info.email')}</span>
                info@starbuilder.lk
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="container-custom py-6 px-6 md:px-8 flex flex-col items-center justify-center gap-2 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} Star Builder Construction. {t('footer.rights')}
          </p>
        </div>
      </div>

      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-hero z-50 hover:bg-steel-blue transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  );
};

export default Footer;