/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import imgPalmitos from '../assets/categories/palmito.webp';
import imgAzeitonas from '../assets/categories/azeitonas.jpg';
import imgMar from '../assets/categories/derivados-do-mar.webp';
import imgTomates from '../assets/categories/tomates.jpg';
import imgTemperos from '../assets/categories/temperos.webp';
import imgVinhos from '../assets/categories/vinhos.jpg';

interface CategoryFilterProps {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

// Full-bleed lookbook cards with curated brand photos.
const CATEGORY_CARDS = [
  { id: 'palmitos', name: 'Palmitos', blurb: 'Corações nobres e macios', image: imgPalmitos },
  { id: 'azeitonas', name: 'Azeitonas', blurb: 'Verdes, pretas e recheadas', image: imgAzeitonas },
  { id: 'derivados-do-mar', name: 'Derivados do Mar', blurb: 'Atum, sardinha e cogumelos', image: imgMar },
  { id: 'tomates', name: 'Tomates', blurb: 'Pelados, secos e extratos', image: imgTomates },
  { id: 'temperos', name: 'Temperos', blurb: 'Molhos, ervas e vinagres', image: imgTemperos },
  { id: 'vinhos', name: 'Vinhos', blurb: 'Da cozinha à harmonização', image: imgVinhos },
] as const;

export default function CategoryFilter({ setActiveCategory }: CategoryFilterProps) {
  return (
    <section id="categories-section" className="bg-white py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-brand-red">
              Navegue
            </span>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-primary-blue tracking-tight">
              Explore por categoria
            </h2>
          </div>
          <p className="text-sm text-gray-500 max-w-xs sm:text-right">
            Uma seleção premium para cada momento da sua cozinha.
          </p>
        </div>

        {/* Full-bleed photo cards */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {CATEGORY_CARDS.map((cat, i) => (
            <motion.button
              id={`cat-card-${cat.id}`}
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative h-44 sm:h-60 rounded-2xl overflow-hidden text-left cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              {/* Readability gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0b4a]/95 via-primary-blue/40 to-transparent" />

              <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end">
                <h3 className="text-lg sm:text-2xl font-extrabold text-white leading-tight drop-shadow-sm">
                  {cat.name}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 mt-0.5">{cat.blurb}</p>
              </div>

              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm border border-white/25 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                <ArrowUpRight size={18} />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
