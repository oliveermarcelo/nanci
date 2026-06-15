/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Truck, ShieldCheck, CreditCard, Headphones } from 'lucide-react';

const ITEMS = [
  { icon: Truck, title: 'Frete grátis', sub: 'Acima de R$ 199' },
  { icon: CreditCard, title: 'Até 6x sem juros', sub: 'Ou 5% OFF no Pix' },
  { icon: ShieldCheck, title: 'Compra segura', sub: 'Ambiente protegido' },
  { icon: Headphones, title: 'Atendimento', sub: 'Suporte humano' },
];

export default function TrustBar() {
  return (
    <section className="bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-4">
        {ITEMS.map((it) => (
          <div key={it.title} className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-primary-blue/5 text-primary-blue flex items-center justify-center flex-shrink-0">
              <it.icon size={20} />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-bold text-gray-800">{it.title}</p>
              <p className="text-xs text-gray-500">{it.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
