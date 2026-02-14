import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import heroImage from "@/assets/hero-construction.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { t } = useLanguage();

  const slides = [
    {
      id: 1,
      headline: t('hero.slide1.headline'),
      subtext: t('hero.slide1.subtext'),
      cta: t('hero.slide1.cta'),
      ctaLink: "#projects",
    },
    {
      id: 2,
      headline: t('hero.slide2.headline'),
      subtext: t('hero.slide2.subtext'),
      cta: t('hero.slide2.cta'),
      ctaLink: "#projects",
    },
    {
      id: 3,
      headline: t('hero.slide3.headline'),
      subtext: t('hero.slide3.subtext'),
      cta: t('hero.slide3.cta'),
      ctaLink: "#contact",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative h-[85vh] md:h-[90vh] min-h-[550px] md:min-h-[600px] overflow-hidden">
      {/* Background Images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1.05 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(to right, hsl(var(--navy) / 0.85), hsl(var(--navy) / 0.6)), url(${heroImage})`,
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Geometric Overlay */}
      <div className="absolute inset-0 opacity-10 hidden md:block">
        <div className="absolute top-20 right-10 w-72 h-72 border-2 border-primary-foreground rotate-45" />
        <div className="absolute bottom-20 left-10 w-48 h-48 border-2 border-primary-foreground rotate-12" />
      </div>

      {/* Content */}
      <div className="relative h-full container-custom flex items-center px-6 md:px-8">
        <div className="max-w-3xl w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm px-3 md:px-4 py-2 rounded-full mb-4 md:mb-6"
              >
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="text-primary-foreground/90 font-medium text-xs md:text-sm">
                  Established 1974
                </span>
              </motion.div>

              {/* Headline */}
              <h2 className="font-poppins font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight mb-4 md:mb-6">
                {slides[currentSlide].headline}
              </h2>

              {/* Subtext */}
              <p className="font-inter text-base sm:text-lg md:text-xl lg:text-2xl text-primary-foreground/80 mb-6 md:mb-8">
                {slides[currentSlide].subtext}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <motion.button
                  onClick={() => scrollToSection(slides[currentSlide].ctaLink)}
                  className="btn-hero text-center"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {slides[currentSlide].cta}
                </motion.button>
                <motion.button
                  onClick={() => scrollToSection("#about")}
                  className="btn-hero-outline !border-primary-foreground/50 !text-primary-foreground hover:!bg-primary-foreground/10 text-center"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {t('nav.about')}
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-24 md:bottom-12 left-6 right-6 md:left-auto md:right-8 md:bottom-16"
        >
          <div className="bg-card/95 backdrop-blur-md rounded-xl md:rounded-2xl p-4 md:p-6 shadow-hero max-w-sm md:max-w-md mx-auto md:mx-0">
            <div className="grid grid-cols-3 gap-3 md:gap-6 text-center">
              <div>
                <div className="font-poppins font-bold text-xl md:text-3xl text-primary">50+</div>
                <div className="text-xs md:text-sm text-muted-foreground">{t('hero.stats.experience')}</div>
              </div>
              <div>
                <div className="font-poppins font-bold text-xl md:text-3xl text-primary">500+</div>
                <div className="text-xs md:text-sm text-muted-foreground">{t('hero.stats.projects')}</div>
              </div>
              <div>
                <div className="font-poppins font-bold text-xl md:text-3xl text-primary">100%</div>
                <div className="text-xs md:text-sm text-muted-foreground">{t('hero.stats.clients')}</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-card/20 backdrop-blur-sm rounded-full text-primary-foreground hover:bg-card/40 transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-card/20 backdrop-blur-sm rounded-full text-primary-foreground hover:bg-card/40 transition-colors"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-primary w-8"
                : "bg-primary-foreground/40 hover:bg-primary-foreground/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;