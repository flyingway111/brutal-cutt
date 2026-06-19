'use client';

import { useEffect, useRef, useState } from 'react';
import { Scissors, User, Star, Phone, MapPin, Clock, Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'РЈСЃР»СѓРіРё', href: '#services' },
  { name: 'РњР°СЃС‚РµСЂР°', href: '#masters' },
  { name: 'Р¦РµРЅС‹', href: '#services' },
  { name: 'РљРѕРЅС‚Р°РєС‚С‹', href: '#contacts' },
];

const services = [
  {
    icon: Scissors,
    name: 'РЎС‚СЂРёР¶РєР°',
    price: '800в‚Ѕ',
    description: 'РљР»Р°СЃСЃРёС‡РµСЃРєР°СЏ РёР»Рё СЃРѕРІСЂРµРјРµРЅРЅР°СЏ СЃС‚СЂРёР¶РєР° СЃ СѓС‡С‘С‚РѕРј РѕСЃРѕР±РµРЅРЅРѕСЃС‚РµР№ Р»РёС†Р°',
  },
  {
    icon: User,
    name: 'Р‘РѕСЂРѕРґР°',
    price: '600в‚Ѕ',
    description: 'РњРѕРґРµР»РёСЂРѕРІР°РЅРёРµ Рё РѕС„РѕСЂРјР»РµРЅРёРµ Р±РѕСЂРѕРґС‹ РїСЂРѕС„РµСЃСЃРёРѕРЅР°Р»СЊРЅС‹Рј РёРЅСЃС‚СЂСѓРјРµРЅС‚РѕРј',
  },
  {
    icon: Star,
    name: 'РљРѕРјР±Рѕ',
    price: '1300в‚Ѕ',
    description: 'РЎС‚СЂРёР¶РєР° + РѕС„РѕСЂРјР»РµРЅРёРµ Р±РѕСЂРѕРґС‹ вЂ” РёРґРµР°Р»СЊРЅС‹Р№ РІС‹Р±РѕСЂ РґР»СЏ РїРѕР»РЅРѕРіРѕ РїСЂРµРѕР±СЂР°Р¶РµРЅРёСЏ',
  },
  {
    icon: Scissors,
    name: 'РљРѕСЂРѕР»РµРІСЃРєРѕРµ Р±СЂРёС‚СЊС‘',
    price: '900в‚Ѕ',
    description: 'РљР»Р°СЃСЃРёС‡РµСЃРєРѕРµ Р±СЂРёС‚СЊС‘ РѕРїР°СЃРЅРѕР№ Р±СЂРёС‚РІРѕР№ СЃ РіРѕСЂСЏС‡РёРјРё РїРѕР»РѕС‚РµРЅС†Р°РјРё',
  },
];

const masters = [
  {
    name: 'РђР»РµРєСЃРµР№',
    specialty: 'РњР°СЃС‚РµСЂ-Р±Р°СЂР±РµСЂ',
    experience: '8 Р»РµС‚',
  },
  {
    name: 'Р”РјРёС‚СЂРёР№',
    specialty: 'РЎРїРµС†РёР°Р»РёСЃС‚ РїРѕ Р±РѕСЂРѕРґРµ',
    experience: '5 Р»РµС‚',
  },
  {
    name: 'РЎРµСЂРіРµР№',
    specialty: 'РЎС‚РёР»РёСЃС‚-РїР°СЂРёРєРјР°С…РµСЂ',
    experience: '4 РіРѕРґР°',
  },
];

function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

function AnimatedSection({ children, className = '', delay = '' }: { children: React.ReactNode; className?: string; delay?: string }) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${delay} ${className}`}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <a href="#" className="font-heading text-xl sm:text-2xl font-bold tracking-wider">
              <span className="gold-text">BRUTAL</span> <span className="text-white">CUT</span>
            </a>

            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-gold transition-colors duration-300 text-sm uppercase tracking-wider"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <a
              href="https://t.me/xapsu" target="_blank" rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center px-6 py-2.5 gold-gradient text-black font-semibold text-sm uppercase tracking-wider rounded hover:scale-105 transition-transform duration-300"
            >
              Р—Р°РїРёСЃР°С‚СЊСЃСЏ
            </a>

            <button
              className="lg:hidden p-2 text-gray-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0A0A0A] border-t border-[#2A2A2A]">
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-gray-300 hover:text-gold transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://t.me/xapsu" target="_blank" rel="noopener noreferrer"
                className="block w-full text-center px-6 py-3 gold-gradient text-black font-semibold text-sm uppercase tracking-wider rounded mt-4"
                onClick={() => setMobileMenuOpen(false)}
              >
                Р—Р°РїРёСЃР°С‚СЊСЃСЏ
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center relative pt-16 lg:pt-20 overflow-hidden">
        {/* Animated geometric background */}
        <div className="absolute inset-0 hero-bg">
          <div className="geometric-shape shape-1" />
          <div className="geometric-shape shape-2" />
          <div className="geometric-shape shape-3" />
          <div className="geometric-shape shape-4" />
          <div className="geometric-shape shape-5" />
          <div className="geometric-shape shape-6" />
          <div className="geometric-shape shape-7" />
          <div className="geometric-shape shape-8" />
          <div className="particle particle-1" />
          <div className="particle particle-2" />
          <div className="particle particle-3" />
          <div className="particle particle-4" />
          <div className="particle particle-5" />
          <div className="particle particle-6" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/30 via-[#0A0A0A]/50 to-[#0A0A0A]" />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          {/* Scissors and lines animation */}
          <div className="flex items-center justify-center gap-4 mb-8 scissors-container">
            <div className="line-left-wrapper">
              <div className="line-left gold-gradient" />
              <div className="line-left-fragment gold-gradient" />
            </div>
            <div className="scissors-wrapper">
              <Scissors className="scissors-icon w-6 h-6 text-gold" />
            </div>
            <div className="line-right-wrapper">
              <div className="line-right gold-gradient" />
              <div className="line-right-fragment gold-gradient" />
            </div>
          </div>

          {/* Animated title with letter reveal */}
          <h1 className="font-heading text-5xl sm:text-7xl lg:text-9xl font-bold tracking-wider mb-6 title-reveal">
            <span className="word-brutal inline-block mr-4">
              {'BRUTAL'.split('').map((letter, index) => (
                <span
                  key={`brutal-${index}`}
                  className="letter-brutal gold-text inline-block"
                  style={{ animationDelay: `${1.5 + index * 0.08}s` }}
                >
                  {letter}
                </span>
              ))}
            </span>
            <br />
            <span className="word-cut inline-block">
              {'CUT'.split('').map((letter, index) => (
                <span
                  key={`cut-${index}`}
                  className="letter-cut inline-block"
                  style={{ animationDelay: `${1.5 + 6 * 0.08 + index * 0.08}s` }}
                >
                  {letter}
                </span>
              ))}
            </span>
          </h1>

          <AnimatedSection delay="delay-200">
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              РњС‹ РЅРµ РїСЂРѕСЃС‚Рѕ СЃС‚СЂРёР¶С‘Рј вЂ”
              <br className="hidden sm:block" />
              <span className="text-white"> РјС‹ СЃРѕР·РґР°С‘Рј РѕР±СЂР°Р·</span>
            </p>
          </AnimatedSection>

          <AnimatedSection delay="delay-300">
            <a
              href="https://t.me/xapsu" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center px-10 py-4 shimmer-button text-black font-heading font-semibold text-lg uppercase tracking-wider rounded-lg hover:scale-105 transition-transform duration-300 shadow-lg shadow-gold/20"
            >
              Р—Р°РїРёСЃР°С‚СЊСЃСЏ СЃРµР№С‡Р°СЃ
            </a>
          </AnimatedSection>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gold/50 rounded-full flex items-start justify-center pt-2">
            <div className="w-1 h-2 bg-gold rounded-full" />
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-16 lg:py-20 bg-[#0A0A0A] border-y border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {[
              { value: '5', label: 'Р»РµС‚ РѕРїС‹С‚Р°' },
              { value: '2000+', label: 'РєР»РёРµРЅС‚РѕРІ' },
              { value: '15', label: 'РјР°СЃС‚РµСЂРѕРІ' },
              { value: '4.9', label: 'СЂРµР№С‚РёРЅРі', isRating: true },
            ].map((stat, index) => (
              <AnimatedSection key={stat.label} delay={`delay-${(index + 1) * 100}`}>
                <div className="text-center">
                  <div className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-2">
                    {stat.isRating && <Star className="inline w-6 h-6 text-gold mr-1" />}
                    <span className="gold-text">{stat.value}</span>
                  </div>
                  <div className="text-gray-400 text-sm uppercase tracking-wider">{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
              РќР°С€Рё <span className="gold-text">СѓСЃР»СѓРіРё</span>
            </h2>
            <div className="w-20 h-1 gold-gradient mx-auto" />
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <AnimatedSection key={service.name} delay={`delay-${(index + 1) * 100}`}>
                <div className="card-hover bg-[#141414] rounded-xl p-6 lg:p-8 border border-[#2A2A2A] h-full flex flex-col">
                  <div className="w-14 h-14 rounded-lg gold-gradient flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7 text-black" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-2">{service.name}</h3>
                  <p className="text-gray-400 text-sm mb-4 flex-grow">{service.description}</p>
                  <div className="text-2xl font-heading font-bold gold-text">{service.price}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Masters */}
      <section id="masters" className="py-20 lg:py-32 bg-[#0E0E0E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
              РќР°С€Рё <span className="gold-text">РјР°СЃС‚РµСЂР°</span>
            </h2>
            <div className="w-20 h-1 gold-gradient mx-auto" />
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {masters.map((master, index) => (
              <AnimatedSection key={master.name} delay={`delay-${(index + 1) * 100}`}>
                <div className="card-hover bg-[#141414] rounded-xl p-8 border border-[#2A2A2A] text-center relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-full h-1 gold-gradient opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full border-2 border-gold/30 flex items-center justify-center bg-[#1A1A1A]">
                    <User className="w-8 h-8 text-gold" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold mb-2">{master.name}</h3>
                  <p className="text-gray-400 text-sm mb-3 uppercase tracking-wider">{master.specialty}</p>
                  <div className="flex items-center justify-center gap-2 text-gold">
                    <Star className="w-4 h-4" />
                    <span className="font-heading text-lg">{master.experience} РѕРїС‹С‚Р°</span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <AnimatedSection>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Р“РѕС‚РѕРІ Рє <span className="gold-text">РЅРѕРІРѕРјСѓ РѕР±СЂР°Р·Сѓ?</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection delay="delay-100">
            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
              Р—Р°РїРёС€РёСЃСЊ СЃРµР№С‡Р°СЃ Рё РїРѕР»СѓС‡Рё СЃРєРёРґРєСѓ 10% РЅР° РїРµСЂРІРѕРµ РїРѕСЃРµС‰РµРЅРёРµ
            </p>
          </AnimatedSection>

          <AnimatedSection delay="delay-200">
            <a
              href="https://t.me/xapsu" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center px-12 py-5 shimmer-button text-black font-heading font-semibold text-lg uppercase tracking-wider rounded-lg hover:scale-105 transition-transform duration-300 shadow-lg shadow-gold/20"
            >
              Р—Р°РїРёСЃР°С‚СЊСЃСЏ
            </a>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer id="contacts" className="py-16 lg:py-20 bg-[#0E0E0E] border-t border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
            <AnimatedSection>
              <div className="font-heading text-2xl font-bold tracking-wider mb-4">
                <span className="gold-text">BRUTAL</span> <span className="text-white">CUT</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                РџСЂРµРјРёСѓРј Р±Р°СЂР±РµСЂС€РѕРї РґР»СЏ С‚РµС…, РєС‚Рѕ С†РµРЅРёС‚ РєР°С‡РµСЃС‚РІРѕ Рё СЃС‚РёР»СЊ. РЎРѕР·РґР°С‘Рј РѕР±СЂР°Р·С‹, РєРѕС‚РѕСЂС‹Рµ СЂР°Р±РѕС‚Р°СЋС‚.
              </p>
            </AnimatedSection>

            <AnimatedSection delay="delay-100">
              <h3 className="font-heading text-lg font-semibold mb-4 uppercase tracking-wider">РљРѕРЅС‚Р°РєС‚С‹</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-400">
                  <MapPin className="w-5 h-5 text-gold" />
                  <span>СѓР». РџСЂРёРјРµСЂРЅР°СЏ, 123</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <Phone className="w-5 h-5 text-gold" />
                  <span>+7 (999) 123-45-67</span>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay="delay-200">
              <h3 className="font-heading text-lg font-semibold mb-4 uppercase tracking-wider">Р§Р°СЃС‹ СЂР°Р±РѕС‚С‹</h3>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gold" />
                  <span>РџРЅ-РџС‚: 10:00 - 21:00</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gold" />
                  <span>РЎР±-Р’СЃ: 11:00 - 19:00</span>
                </div>
              </div>
            </AnimatedSection>
          </div>

          <div className="mt-12 pt-8 border-t border-[#2A2A2A] text-center text-gray-500 text-sm">
            2024 BRUTAL CUT. Р’СЃРµ РїСЂР°РІР° Р·Р°С‰РёС‰РµРЅС‹.
          </div>
        </div>
      </footer>
    </div>
  );
}

