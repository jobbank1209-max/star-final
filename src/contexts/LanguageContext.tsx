import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'ta';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// English translations
const en = {
  // Navigation
  'nav.home': 'Home',
  'nav.about': 'About Us',
  'nav.services': 'Services',
  'nav.projects': 'Projects',
  'nav.gallery': 'Gallery',
  'nav.contact': 'Contact',
  'nav.getQuote': 'Get a Quote',
  
  // Header
  'header.phone': '+94 21 222 3456',
  'header.email': 'info@starbuilder.lk',
  
  // Hero Slider
  'hero.slide1.headline': 'Building Dreams Into Reality',
  'hero.slide1.subtext': 'With 50 years of excellence in construction, we transform your vision into magnificent structures that stand the test of time.',
  'hero.slide1.cta': 'Start Your Project',
  'hero.slide2.headline': 'Trusted Builders of Jaffna',
  'hero.slide2.subtext': 'From residential homes to commercial complexes, we bring expertise and dedication to every project across the Northern Province.',
  'hero.slide2.cta': 'View Our Work',
  'hero.slide3.headline': 'Quality Construction, Lasting Value',
  'hero.slide3.subtext': 'Using premium materials and skilled craftsmanship, we deliver construction excellence that exceeds expectations.',
  'hero.slide3.cta': 'Get Free Consultation',
  'hero.stats.experience': 'Years Experience',
  'hero.stats.projects': 'Projects Completed',
  'hero.stats.clients': 'Happy Clients',
  
  // About Section
  'about.label': 'About Us',
  'about.title': 'Building Excellence Since 1974',
  'about.subtitle': '50 Years of Trust & Quality',
  'about.description1': 'Star Builder Construction has been a cornerstone of the Jaffna construction industry for five decades. We pride ourselves on delivering exceptional quality, innovative designs, and reliable service to our valued clients.',
  'about.description2': 'Our team of experienced professionals understands the unique requirements of construction in the Northern Province, from local soil conditions to climate considerations.',
  'about.feature1.title': '50+ Years Experience',
  'about.feature1.desc': 'Five decades of construction excellence and trust',
  'about.feature2.title': 'Expert Team',
  'about.feature2.desc': 'Skilled professionals dedicated to quality',
  'about.feature3.title': 'Modern Techniques',
  'about.feature3.desc': 'Latest construction methods and materials',
  'about.feature4.title': 'Quality Assured',
  'about.feature4.desc': 'Rigorous standards for lasting results',
  'about.experienceBadge': 'Years of Excellence',
  
  // Services Section
  'services.label': 'Our Services',
  'services.title': 'Comprehensive Construction Solutions',
  'services.description': 'From concept to completion, we offer a full range of construction services tailored to meet your specific needs and exceed your expectations.',
  'services.residential.title': 'Residential Construction',
  'services.residential.desc': 'Custom homes, apartments, and housing developments designed for modern living with traditional values.',
  'services.residential.f1': 'Custom Home Design',
  'services.residential.f2': 'Multi-story Buildings',
  'services.residential.f3': 'Housing Complexes',
  'services.commercial.title': 'Commercial Construction',
  'services.commercial.desc': 'Office buildings, retail spaces, and industrial facilities built to support your business growth.',
  'services.commercial.f1': 'Office Buildings',
  'services.commercial.f2': 'Retail Spaces',
  'services.commercial.f3': 'Industrial Facilities',
  'services.renovation.title': 'Renovation & Remodeling',
  'services.renovation.desc': 'Transform existing spaces with modern upgrades while preserving structural integrity.',
  'services.renovation.f1': 'Home Renovations',
  'services.renovation.f2': 'Commercial Upgrades',
  'services.renovation.f3': 'Heritage Restoration',
  'services.planning.title': 'Project Planning',
  'services.planning.desc': 'Comprehensive planning and management services to ensure your project stays on track.',
  'services.planning.f1': 'Architectural Planning',
  'services.planning.f2': 'Cost Estimation',
  'services.planning.f3': 'Timeline Management',
  'services.structural.title': 'Structural Works',
  'services.structural.desc': 'Foundation work, structural reinforcement, and civil engineering solutions.',
  'services.structural.f1': 'Foundation Work',
  'services.structural.f2': 'Structural Analysis',
  'services.structural.f3': 'Civil Engineering',
  'services.interior.title': 'Interior Finishing',
  'services.interior.desc': 'Complete interior solutions including flooring, painting, and custom finishes.',
  'services.interior.f1': 'Flooring Solutions',
  'services.interior.f2': 'Paint & Finishes',
  'services.interior.f3': 'Custom Interiors',
  'services.learnMore': 'Learn More',
  
  // Why Choose Us
  'why.label': 'Why Choose Us',
  'why.title': 'The Star Builder Difference',
  'why.description': 'We combine decades of experience with modern innovation to deliver construction excellence that stands the test of time.',
  'why.experience.title': '50 Years Experience',
  'why.experience.desc': 'Half a century of building trust and delivering quality construction across Jaffna.',
  'why.team.title': 'Expert Team',
  'why.team.desc': 'Skilled architects, engineers, and craftsmen dedicated to excellence.',
  'why.quality.title': 'Quality Materials',
  'why.quality.desc': 'We use only premium materials that ensure durability and longevity.',
  'why.delivery.title': 'On-Time Delivery',
  'why.delivery.desc': 'We respect your time and deliver projects within agreed timelines.',
  'why.pricing.title': 'Transparent Pricing',
  'why.pricing.desc': 'No hidden costs. Clear, detailed estimates from the start.',
  'why.support.title': 'After-Sales Support',
  'why.support.desc': 'Our relationship continues with maintenance and support services.',
  'why.cta.title': 'Ready to Build Your Dream?',
  'why.cta.description': 'Contact us today for a free consultation and quote. Let\'s bring your vision to life.',
  'why.cta.button': 'Get Free Quote',
  
  // Projects Section
  'projects.label': 'Our Projects',
  'projects.title': 'Featured Projects',
  'projects.description': 'Explore our portfolio of successful construction projects across Jaffna and the Northern Province.',
  'projects.filter.all': 'All',
  'projects.filter.completed': 'Completed',
  'projects.filter.ongoing': 'Ongoing',
  'projects.loading': 'Loading projects...',
  'projects.noProjects': 'No projects found',
  'projects.viewDetails': 'View Details',
  
  // Testimonials
  'testimonials.label': 'Testimonials',
  'testimonials.title': 'What Our Clients Say',
  'testimonials.description': 'Don\'t just take our word for it. Here\'s what our valued clients have to say about their experience with Star Builder.',
  
  // Contact Section
  'contact.label': 'Contact Us',
  'contact.title': 'Get In Touch',
  'contact.description': 'Ready to start your construction project? Contact us today for a free consultation and quote.',
  'contact.form.name': 'Your Name',
  'contact.form.email': 'Email Address',
  'contact.form.phone': 'Phone Number',
  'contact.form.service': 'Service Required',
  'contact.form.selectService': 'Select a service',
  'contact.form.residential': 'Residential Construction',
  'contact.form.commercial': 'Commercial Construction',
  'contact.form.renovation': 'Renovation & Remodeling',
  'contact.form.planning': 'Project Planning',
  'contact.form.message': 'Your Message',
  'contact.form.messagePlaceholder': 'Tell us about your project...',
  'contact.form.submit': 'Send Message',
  'contact.form.submitting': 'Sending...',
  'contact.info.location': 'Our Location',
  'contact.info.phone': 'Phone Number',
  'contact.info.email': 'Email Address',
  'contact.info.hours': 'Working Hours',
  'contact.info.hoursValue': 'Mon - Sat: 8AM - 6PM',
  'contact.trust': 'Trusted by 500+ clients across Jaffna',
  
  // Footer
  'footer.description': 'Building dreams into reality since 1974. Your trusted construction partner in Jaffna with 50 years of excellence.',
  'footer.quickLinks': 'Quick Links',
  'footer.services': 'Services',
  'footer.contact': 'Contact Info',
  'footer.newsletter': 'Newsletter',
  'footer.newsletterDesc': 'Subscribe for updates and construction tips.',
  'footer.emailPlaceholder': 'Your email',
  'footer.subscribe': 'Subscribe',
  'footer.rights': 'All rights reserved.',
  'footer.scrollTop': 'Scroll to Top',
  
  // Gallery
  'gallery.title': 'Project Gallery',
  'gallery.subtitle': 'Explore our completed projects',
  'gallery.filter.all': 'All Projects',
  'gallery.loading': 'Loading gallery...',
  'gallery.noImages': 'No images available',
};

// Tamil translations
const ta = {
  // Navigation
  'nav.home': 'முகப்பு',
  'nav.about': 'எங்களைப் பற்றி',
  'nav.services': 'சேவைகள்',
  'nav.projects': 'திட்டங்கள்',
  'nav.gallery': 'படத்தொகுப்பு',
  'nav.contact': 'தொடர்பு',
  'nav.getQuote': 'விலைக்கோரல்',
  
  // Header
  'header.phone': '+94 21 222 3456',
  'header.email': 'info@starbuilder.lk',
  
  // Hero Slider
  'hero.slide1.headline': 'கனவுகளை நனவாக்குகிறோம்',
  'hero.slide1.subtext': '50 ஆண்டுகள் கட்டுமான சிறப்புடன், உங்கள் கனவுகளை காலத்தை தாங்கும் கட்டிடங்களாக மாற்றுகிறோம்.',
  'hero.slide1.cta': 'திட்டத்தை தொடங்குங்கள்',
  'hero.slide2.headline': 'யாழ்ப்பாணத்தின் நம்பகமான கட்டுமானம்',
  'hero.slide2.subtext': 'வீடுகள் முதல் வணிக வளாகங்கள் வரை, வடமாகாணம் முழுவதும் எங்கள் நிபுணத்துவத்தை வழங்குகிறோம்.',
  'hero.slide2.cta': 'எங்கள் படைப்புகள்',
  'hero.slide3.headline': 'தரமான கட்டுமானம், நிலையான மதிப்பு',
  'hero.slide3.subtext': 'உயர்தர பொருட்கள் மற்றும் திறமையான கைவினைஞர்களுடன், எதிர்பார்ப்புகளை மிஞ்சும் கட்டுமான சிறப்பை வழங்குகிறோம்.',
  'hero.slide3.cta': 'இலவச ஆலோசனை',
  'hero.stats.experience': 'ஆண்டுகள் அனுபவம்',
  'hero.stats.projects': 'முடிக்கப்பட்ட திட்டங்கள்',
  'hero.stats.clients': 'மகிழ்ச்சியான வாடிக்கையாளர்கள்',
  
  // About Section
  'about.label': 'எங்களைப் பற்றி',
  'about.title': '1974 முதல் சிறப்பான கட்டுமானம்',
  'about.subtitle': '50 ஆண்டுகள் நம்பிக்கை & தரம்',
  'about.description1': 'ஸ்டார் பில்டர் கன்ஸ்ட்ரக்ஷன் ஐந்து தசாப்தங்களாக யாழ்ப்பாண கட்டுமான தொழிலின் அடித்தளமாக உள்ளது. சிறந்த தரம், புதுமையான வடிவமைப்புகள் மற்றும் நம்பகமான சேவையை வழங்குவதில் நாங்கள் பெருமைப்படுகிறோம்.',
  'about.description2': 'எங்கள் அனுபவமுள்ள நிபுணர்கள் குழு வடமாகாணத்தில் கட்டுமானத்தின் தனித்துவமான தேவைகளை புரிந்துகொள்கிறது.',
  'about.feature1.title': '50+ ஆண்டுகள் அனுபவம்',
  'about.feature1.desc': 'ஐந்து தசாப்தங்கள் கட்டுமான சிறப்பு மற்றும் நம்பிக்கை',
  'about.feature2.title': 'நிபுணர் குழு',
  'about.feature2.desc': 'தரத்திற்கு அர்ப்பணிக்கப்பட்ட திறமையான நிபுணர்கள்',
  'about.feature3.title': 'நவீன நுட்பங்கள்',
  'about.feature3.desc': 'சமீபத்திய கட்டுமான முறைகள் மற்றும் பொருட்கள்',
  'about.feature4.title': 'தர உத்தரவாதம்',
  'about.feature4.desc': 'நிலையான முடிவுகளுக்கான கடுமையான தரநிலைகள்',
  'about.experienceBadge': 'ஆண்டுகள் சிறப்பு',
  
  // Services Section
  'services.label': 'எங்கள் சேவைகள்',
  'services.title': 'விரிவான கட்டுமான தீர்வுகள்',
  'services.description': 'கருத்து முதல் நிறைவு வரை, உங்கள் குறிப்பிட்ட தேவைகளை பூர்த்தி செய்யும் முழு அளவிலான கட்டுமான சேவைகளை வழங்குகிறோம்.',
  'services.residential.title': 'குடியிருப்பு கட்டுமானம்',
  'services.residential.desc': 'பாரம்பரிய மதிப்புகளுடன் நவீன வாழ்க்கைக்கான தனிப்பயன் வீடுகள், அடுக்குமாடி குடியிருப்புகள்.',
  'services.residential.f1': 'தனிப்பயன் வீட்டு வடிவமைப்பு',
  'services.residential.f2': 'பல மாடி கட்டிடங்கள்',
  'services.residential.f3': 'குடியிருப்பு வளாகங்கள்',
  'services.commercial.title': 'வணிக கட்டுமானம்',
  'services.commercial.desc': 'உங்கள் வணிக வளர்ச்சியை ஆதரிக்க அலுவலக கட்டிடங்கள், சில்லறை விற்பனை இடங்கள்.',
  'services.commercial.f1': 'அலுவலக கட்டிடங்கள்',
  'services.commercial.f2': 'சில்லறை விற்பனை இடங்கள்',
  'services.commercial.f3': 'தொழிற்சாலை வசதிகள்',
  'services.renovation.title': 'புனரமைப்பு & மறுவடிவமைப்பு',
  'services.renovation.desc': 'கட்டமைப்பு ஒருமைப்பாட்டை பாதுகாக்கும் அதே வேளையில் நவீன மேம்பாடுகளுடன் இருக்கும் இடங்களை மாற்றுங்கள்.',
  'services.renovation.f1': 'வீட்டு புனரமைப்பு',
  'services.renovation.f2': 'வணிக மேம்பாடுகள்',
  'services.renovation.f3': 'பாரம்பரிய மீட்டெடுப்பு',
  'services.planning.title': 'திட்ட திட்டமிடல்',
  'services.planning.desc': 'உங்கள் திட்டம் சரியான பாதையில் இருப்பதை உறுதிசெய்ய விரிவான திட்டமிடல் மற்றும் மேலாண்மை சேவைகள்.',
  'services.planning.f1': 'கட்டிடக்கலை திட்டமிடல்',
  'services.planning.f2': 'செலவு மதிப்பீடு',
  'services.planning.f3': 'காலவரிசை மேலாண்மை',
  'services.structural.title': 'கட்டமைப்பு வேலைகள்',
  'services.structural.desc': 'அடித்தள வேலை, கட்டமைப்பு வலுவூட்டல் மற்றும் சிவில் பொறியியல் தீர்வுகள்.',
  'services.structural.f1': 'அடித்தள வேலை',
  'services.structural.f2': 'கட்டமைப்பு பகுப்பாய்வு',
  'services.structural.f3': 'சிவில் பொறியியல்',
  'services.interior.title': 'உள்புற முடிவு',
  'services.interior.desc': 'தரை, வர்ணம் மற்றும் தனிப்பயன் முடிவுகள் உள்ளிட்ட முழுமையான உள்புற தீர்வுகள்.',
  'services.interior.f1': 'தரை தீர்வுகள்',
  'services.interior.f2': 'வர்ணம் & முடிவுகள்',
  'services.interior.f3': 'தனிப்பயன் உள்புறங்கள்',
  'services.learnMore': 'மேலும் அறிக',
  
  // Why Choose Us
  'why.label': 'ஏன் எங்களை தேர்வு செய்ய வேண்டும்',
  'why.title': 'ஸ்டார் பில்டர் வேறுபாடு',
  'why.description': 'காலத்தை தாங்கும் கட்டுமான சிறப்பை வழங்க தசாப்தங்களின் அனுபவத்தை நவீன புதுமையுடன் இணைக்கிறோம்.',
  'why.experience.title': '50 ஆண்டுகள் அனுபவம்',
  'why.experience.desc': 'யாழ்ப்பாணம் முழுவதும் அரை நூற்றாண்டு நம்பிக்கை மற்றும் தர கட்டுமானம்.',
  'why.team.title': 'நிபுணர் குழு',
  'why.team.desc': 'சிறப்புக்கு அர்ப்பணிக்கப்பட்ட திறமையான கட்டிடக்கலைஞர்கள், பொறியாளர்கள்.',
  'why.quality.title': 'தரமான பொருட்கள்',
  'why.quality.desc': 'நீடித்த தன்மையை உறுதி செய்யும் உயர்தர பொருட்களை மட்டுமே பயன்படுத்துகிறோம்.',
  'why.delivery.title': 'சரியான நேரத்தில் வழங்கல்',
  'why.delivery.desc': 'உங்கள் நேரத்தை மதிக்கிறோம், ஒப்புக்கொண்ட காலவரிசையில் திட்டங்களை வழங்குகிறோம்.',
  'why.pricing.title': 'வெளிப்படையான விலை',
  'why.pricing.desc': 'மறைக்கப்பட்ட செலவுகள் இல்லை. தொடக்கத்திலிருந்தே தெளிவான மதிப்பீடுகள்.',
  'why.support.title': 'விற்பனைக்கு பின் ஆதரவு',
  'why.support.desc': 'பராமரிப்பு மற்றும் ஆதரவு சேவைகளுடன் எங்கள் உறவு தொடர்கிறது.',
  'why.cta.title': 'உங்கள் கனவை கட்ட தயாரா?',
  'why.cta.description': 'இலவச ஆலோசனை மற்றும் மேற்கோளுக்கு இன்றே எங்களை தொடர்பு கொள்ளுங்கள்.',
  'why.cta.button': 'இலவச மேற்கோள் பெறுங்கள்',
  
  // Projects Section
  'projects.label': 'எங்கள் திட்டங்கள்',
  'projects.title': 'சிறப்பு திட்டங்கள்',
  'projects.description': 'யாழ்ப்பாணம் மற்றும் வடமாகாணம் முழுவதும் வெற்றிகரமான கட்டுமான திட்டங்களின் தொகுப்பை ஆராயுங்கள்.',
  'projects.filter.all': 'அனைத்தும்',
  'projects.filter.completed': 'நிறைவடைந்தவை',
  'projects.filter.ongoing': 'நடப்பில் உள்ளவை',
  'projects.loading': 'திட்டங்கள் ஏற்றப்படுகின்றன...',
  'projects.noProjects': 'திட்டங்கள் இல்லை',
  'projects.viewDetails': 'விவரங்களைக் காண',
  
  // Testimonials
  'testimonials.label': 'சான்றுகள்',
  'testimonials.title': 'எங்கள் வாடிக்கையாளர்கள் என்ன சொல்கிறார்கள்',
  'testimonials.description': 'எங்கள் வார்த்தையை மட்டும் நம்ப வேண்டாம். ஸ்டார் பில்டருடன் அவர்களின் அனுபவத்தைப் பற்றி எங்கள் மதிப்புமிக்க வாடிக்கையாளர்கள் என்ன சொல்கிறார்கள் என்பதை பாருங்கள்.',
  
  // Contact Section
  'contact.label': 'தொடர்பு கொள்ளுங்கள்',
  'contact.title': 'எங்களை தொடர்பு கொள்ளுங்கள்',
  'contact.description': 'உங்கள் கட்டுமான திட்டத்தை தொடங்க தயாரா? இலவச ஆலோசனை மற்றும் மேற்கோளுக்கு இன்றே எங்களை தொடர்பு கொள்ளுங்கள்.',
  'contact.form.name': 'உங்கள் பெயர்',
  'contact.form.email': 'மின்னஞ்சல் முகவரி',
  'contact.form.phone': 'தொலைபேசி எண்',
  'contact.form.service': 'தேவையான சேவை',
  'contact.form.selectService': 'சேவையை தேர்ந்தெடுங்கள்',
  'contact.form.residential': 'குடியிருப்பு கட்டுமானம்',
  'contact.form.commercial': 'வணிக கட்டுமானம்',
  'contact.form.renovation': 'புனரமைப்பு & மறுவடிவமைப்பு',
  'contact.form.planning': 'திட்ட திட்டமிடல்',
  'contact.form.message': 'உங்கள் செய்தி',
  'contact.form.messagePlaceholder': 'உங்கள் திட்டத்தைப் பற்றி சொல்லுங்கள்...',
  'contact.form.submit': 'செய்தி அனுப்புங்கள்',
  'contact.form.submitting': 'அனுப்புகிறது...',
  'contact.info.location': 'எங்கள் இடம்',
  'contact.info.phone': 'தொலைபேசி எண்',
  'contact.info.email': 'மின்னஞ்சல் முகவரி',
  'contact.info.hours': 'வேலை நேரம்',
  'contact.info.hoursValue': 'திங்கள் - சனி: காலை 8 - மாலை 6',
  'contact.trust': 'யாழ்ப்பாணம் முழுவதும் 500+ வாடிக்கையாளர்களால் நம்பப்படுகிறது',
  
  // Footer
  'footer.description': '1974 முதல் கனவுகளை நனவாக்குகிறோம். 50 ஆண்டுகள் சிறப்புடன் யாழ்ப்பாணத்தில் உங்கள் நம்பகமான கட்டுமான பங்காளி.',
  'footer.quickLinks': 'விரைவு இணைப்புகள்',
  'footer.services': 'சேவைகள்',
  'footer.contact': 'தொடர்பு தகவல்',
  'footer.newsletter': 'செய்திமடல்',
  'footer.newsletterDesc': 'புதுப்பிப்புகள் மற்றும் கட்டுமான குறிப்புகளுக்கு சந்தா செலுத்துங்கள்.',
  'footer.emailPlaceholder': 'உங்கள் மின்னஞ்சல்',
  'footer.subscribe': 'சந்தா',
  'footer.rights': 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
  'footer.scrollTop': 'மேலே செல்லுங்கள்',
  
  // Gallery
  'gallery.title': 'திட்ட படத்தொகுப்பு',
  'gallery.subtitle': 'எங்கள் முடிக்கப்பட்ட திட்டங்களை ஆராயுங்கள்',
  'gallery.filter.all': 'அனைத்து திட்டங்கள்',
  'gallery.loading': 'படத்தொகுப்பு ஏற்றப்படுகிறது...',
  'gallery.noImages': 'படங்கள் இல்லை',
};

const translations: Record<Language, Record<string, string>> = { en, ta };

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
