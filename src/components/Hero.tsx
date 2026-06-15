/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Truck, Tag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface HeroProps {
  onOpenProducts: () => void;
  onSelectCategory: (categoryId: string, subcategoryId?: string) => void;
}

interface Slide {
  id: string;
  kicker: string;
  title: string;
  highlight: string;
  subtitle: string;
  cta: string;
  action: () => void;
  image: string;
  // gradient overlay direction tint
  tint: string;
}

export default function Hero({ onOpenProducts, onSelectCategory }: HeroProps) {
  const slides: Slide[] = [
    {
      id: 'ofertas',
      kicker: 'Semana de Ofertas',
      title: 'Até 30% OFF',
      highlight: 'em conservas premium',
      subtitle: 'Palmitos, azeitonas e azeites selecionados com preços imperdíveis.',
      cta: 'Ver ofertas',
      action: () => onSelectCategory('promocoes'),
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop',
      tint: 'from-[#0c0b4a]/95 via-[#15147d]/80 to-[#15147d]/20',
    },
    {
      id: 'palmitos',
      kicker: 'Mais vendidos',
      title: 'Palmito Pupunha',
      highlight: 'do produtor à sua mesa',
      subtitle: 'Corações macios e calibre nobre, prontos para suas melhores receitas.',
      cta: 'Comprar palmitos',
      action: () => onSelectCategory('palmitos'),
      image: 'https://images.unsplash.com/photo-1590779033100-9f60a05a013d?q=80&w=1200&auto=format&fit=crop',
      tint: 'from-[#0c0b4a]/95 via-[#15147d]/75 to-transparent',
    },
    {
      id: 'novidades',
      kicker: 'Acabou de chegar',
      title: 'Novidades gourmet',
      highlight: 'para experimentar agora',
      subtitle: 'Vinhos, cogumelos e molhos especiais que vão elevar a sua cozinha.',
      cta: 'Ver novidades',
      action: () => onSelectCategory('novidades'),
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1200&auto=format&fit=crop',
      tint: 'from-[#0c0b4a]/95 via-[#15147d]/80 to-[#15147d]/20',
    },
  ];

  const [index, setIndex] = useState(0);
  const count = slides.length;

  const go = useCallback((dir: number) => {
    setIndex((prev) => (prev + dir + count) % count);
  }, [count]);

  useEffect(() => {
    const t = setInterval(() => setIndex((p) => (p + 1) % count), 6000);
    return () => clearInterval(t);
  }, [count]);

  const slide = slides[index];

  return (
    <section id="hero-section" className="bg-brand-bg pt-40 lg:pt-44 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5">

          {/* Main rotating banner */}
          <div className="lg:col-span-8 relative rounded-2xl overflow-hidden h-[260px] sm:h-[360px] lg:h-[420px] shadow-sm group">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <img
                  src={slide.image}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${slide.tint}`} />

                <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-10 lg:px-14 max-w-xl">
                  <span className="inline-block w-fit text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-brand-gold mb-3">
                    {slide.kicker}
                  </span>
                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.05] tracking-tight">
                    {slide.title}
                  </h1>
                  <p className="text-lg sm:text-2xl font-semibold text-white/90 mt-1">
                    {slide.highlight}
                  </p>
                  <p className="hidden sm:block text-sm text-white/75 mt-3 max-w-md leading-relaxed">
                    {slide.subtitle}
                  </p>
                  <button
                    onClick={slide.action}
                    className="group/btn mt-5 w-fit inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-primary-blue text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-brand-gold hover:text-white transition-all duration-300 shadow-lg cursor-pointer"
                  >
                    {slide.cta}
                    <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Arrows */}
            <button
              onClick={() => go(-1)}
              aria-label="Anterior"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Próximo"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setIndex(i)}
                  aria-label={`Ir para banner ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? 'w-6 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Side mini-banners */}
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-5">
            {/* Free shipping */}
            <button
              onClick={onOpenProducts}
              className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#0c0b4a] via-primary-blue to-primary-container text-white p-5 sm:p-6 text-left flex flex-col justify-between h-[120px] sm:h-[170px] lg:h-[200px] hover:shadow-xl transition-shadow group cursor-pointer"
            >
              <Truck size={120} className="absolute -right-5 -bottom-6 text-white/10 group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute -top-8 -left-8 w-32 h-32 rounded-full bg-brand-gold/10 blur-2xl pointer-events-none" />
              <div className="relative w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center text-brand-gold">
                <Truck size={20} />
              </div>
              <div className="relative">
                <p className="text-base sm:text-lg font-extrabold leading-tight">Frete grátis</p>
                <p className="text-xs text-white/80 mt-0.5">em compras acima de R$ 199</p>
              </div>
            </button>

            {/* Promo */}
            <button
              onClick={() => onSelectCategory('promocoes')}
              className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#8a1320] via-brand-red to-[#d11a2a] text-white p-5 sm:p-6 text-left flex flex-col justify-between h-[120px] sm:h-[170px] lg:h-[200px] hover:shadow-xl transition-shadow group cursor-pointer"
            >
              <Tag size={120} className="absolute -right-5 -bottom-6 text-white/10 group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute -top-8 -left-8 w-32 h-32 rounded-full bg-white/10 blur-2xl pointer-events-none" />
              <div className="relative w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Tag size={20} />
              </div>
              <div className="relative">
                <p className="text-base sm:text-lg font-extrabold leading-tight">Ofertas da semana</p>
                <p className="text-xs text-white/90 mt-0.5">descontos de até 30%</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
