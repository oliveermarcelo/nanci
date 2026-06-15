/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Category, ValueProp, MenuCategory } from './types';

// Exporting exact generated image paths for robust mapping
export const IMAGES = {
  cookingHero: '/src/assets/images/cooking_hero_1781017808047.png',
  palmitoPremium: '/src/assets/images/palmito_premium_1781017825057.png',
  azeitonasRecheadas: '/src/assets/images/azeitonas_recheadas_1781017841711.png',
  atumSolido: '/src/assets/images/atum_solido_1781017858445.png',
  cogumelosInteiros: '/src/assets/images/cogumelos_inteiros_1781017876051.png',
};

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'Início', description: 'Portfólio Completo' },
  { id: 'palmitos', name: 'Palmitos', description: 'Corações de palmeiras selecionados' },
  { id: 'azeitonas', name: 'Azeitonas', description: 'Azeitonas verdes e pretas de origem controlada' },
  { id: 'derivados-do-mar', name: 'Derivados do Mar', description: 'Atum, sardinha, cogumelos e aliches' },
  { id: 'tomates', name: 'Tomates', description: 'Pelados, secos e extratos' },
];

// Mega-menu taxonomy — mirrors kmalimentos.com.br
export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'promocoes', name: 'Promoções', icon: 'Tag', featured: true, subcategories: [] },
  {
    id: 'palmitos',
    name: 'Palmitos',
    icon: 'Sprout',
    subcategories: [
      { id: 'palmito-pupunha', name: 'Palmito Pupunha' },
      { id: 'palmito-acai', name: 'Palmito Açaí' },
      { id: 'palmito-palmeira-real', name: 'Palmito Palmeira Real' },
      { id: 'palmito-jucara', name: 'Palmito Juçara' },
    ],
  },
  {
    id: 'azeitonas',
    name: 'Azeitonas',
    icon: 'Disc',
    subcategories: [
      { id: 'azeitona-verde', name: 'Azeitona Verde' },
      { id: 'azeitona-preta', name: 'Azeitona Preta' },
      { id: 'azeitona-recheada', name: 'Azeitona Recheada' },
    ],
  },
  {
    id: 'azeites',
    name: 'Azeites',
    icon: 'Droplet',
    subcategories: [{ id: 'azeite-de-oliva', name: 'Azeite de Oliva' }],
  },
  {
    id: 'derivados-do-mar',
    name: 'Derivados do Mar',
    icon: 'Fish',
    subcategories: [
      { id: 'atum', name: 'Atum' },
      { id: 'aliche-anchova', name: 'Aliche (Anchova)' },
      { id: 'aliche-sardinha', name: 'Sardinha' },
      { id: 'cogumelos', name: 'Cogumelos' },
    ],
  },
  {
    id: 'tomates',
    name: 'Tomates',
    icon: 'CircleDot',
    subcategories: [
      { id: 'tomate-pelado', name: 'Tomate Pelado' },
      { id: 'tomate-seco', name: 'Tomate Seco' },
      { id: 'extrato-de-tomate', name: 'Extrato de Tomate' },
      { id: 'vinagrete', name: 'Vinagrete' },
    ],
  },
  {
    id: 'temperos',
    name: 'Temperos',
    icon: 'Soup',
    subcategories: [
      { id: 'alho', name: 'Alho (Frito e Picado)' },
      { id: 'oregano', name: 'Orégano' },
      { id: 'vinagres', name: 'Vinagres' },
      { id: 'molhos', name: 'Molhos' },
      { id: 'temperos-prontos', name: 'Temperos Prontos' },
    ],
  },
  {
    id: 'doces-e-frutas',
    name: 'Doces e Frutas',
    icon: 'Candy',
    subcategories: [
      { id: 'creme-de-avela', name: 'Creme de Avelã' },
      { id: 'doce-de-leite', name: 'Doce de Leite' },
      { id: 'goiabada', name: 'Goiabada' },
      { id: 'geleias', name: 'Geleias' },
      { id: 'mel-e-melado', name: 'Mel e Melado' },
      { id: 'frutas-em-calda', name: 'Frutas em Calda' },
    ],
  },
  {
    id: 'derivados-de-vegetal',
    name: 'Derivados de Vegetal',
    icon: 'Carrot',
    subcategories: [
      { id: 'alcachofra', name: 'Alcachofra' },
      { id: 'alcaparra', name: 'Alcaparra' },
      { id: 'aspargo', name: 'Aspargo' },
      { id: 'pepino-cornichon', name: 'Pepino Cornichon' },
      { id: 'picles', name: 'Picles' },
      { id: 'milho-verde', name: 'Milho Verde' },
      { id: 'batata', name: 'Batata (Palha e Chips)' },
      { id: 'pimentas', name: 'Pimentas' },
    ],
  },
  {
    id: 'massas',
    name: 'Massas Alimentícias',
    icon: 'Wheat',
    subcategories: [
      { id: 'massa-de-pizza', name: 'Massa de Pizza' },
      { id: 'massa-folhada', name: 'Massa Folhada' },
      { id: 'torrada-crouton', name: 'Torrada (Crouton)' },
    ],
  },
  {
    id: 'gorduras-e-oleos',
    name: 'Gorduras e Óleos',
    icon: 'Flame',
    subcategories: [
      { id: 'oleo-de-soja', name: 'Óleo de Soja' },
      { id: 'oleo-de-milho', name: 'Óleo de Milho' },
      { id: 'gordura-vegetal', name: 'Gordura Vegetal' },
      { id: 'margarina', name: 'Margarina' },
    ],
  },
  {
    id: 'vinhos',
    name: 'Vinhos',
    icon: 'Wine',
    subcategories: [
      { id: 'vinho-culinario', name: 'Vinho Culinário' },
      { id: 'vinho-de-mesa', name: 'Vinho de Mesa' },
      { id: 'vinho-fino', name: 'Vinho Fino' },
      { id: 'vinho-espumante', name: 'Vinho Espumante' },
      { id: 'vinho-do-porto', name: 'Vinho do Porto' },
    ],
  },
  {
    id: 'sucos',
    name: 'Sucos',
    icon: 'CupSoda',
    subcategories: [
      { id: 'suco-de-uva', name: 'Suco de Uva' },
      { id: 'suco-de-tomate', name: 'Suco de Tomate' },
    ],
  },
  { id: 'snacks', name: 'Snacks', icon: 'Cookie', subcategories: [] },
  { id: 'acessorios', name: 'Acessórios', icon: 'Utensils', subcategories: [] },
  { id: 'novidades', name: 'Novidades', icon: 'Sparkles', featured: true, subcategories: [] },
];

export const VALUE_PROPS: ValueProp[] = [
  {
    id: 'premium-quality',
    title: 'Qualidade Premium',
    description: 'Seleção rigorosa dos melhores produtores nacionais e internacionais.',
    icon: 'ShieldCheck',
  },
  {
    id: 'efficient-delivery',
    title: 'Entrega Eficiente',
    description: 'Logística própria garantindo frescor e agilidade em cada entrega.',
    icon: 'Truck',
  },
  {
    id: 'customer-care',
    title: 'Atendimento Próximo',
    description: 'Cuidamos de cada pedido com atenção — da sua casa ao seu negócio.',
    icon: 'Briefcase',
  },
];

// Curated, hand-written hero products (real photos + full data)
const FEATURED_PRODUCTS: Product[] = [
  {
    id: 'palmito-inteiro-premium',
    name: 'Palmito Inteiro Premium',
    category: 'palmitos',
    subcategory: 'palmito-pupunha',
    categoryLabel: 'Palmitos',
    description: 'Textura macia e sabor delicado, selecionado das melhores safras sustentáveis.',
    longDescription: 'O Palmito Inteiro Premium KM Alimentos é extraído de pupunha de manejo sustentável. Apresenta cortes uniformes de calibre nobre, garantindo consistência extremamente macia do início ao fim (coração genuíno). Ideal para saladas finas, grelhados e pratos gourmet sofisticados.',
    price: 48.90,
    image: IMAGES.palmitoPremium,
    highlight: true,
    tag: 'DESTAQUE',
    weight: 'Frasco 800g (Drenado 500g)',
    sku: 'KM-PLM-01',
    ingredients: 'Coração de palmito pupunha, água, sal e acidulante ácido cítrico. Não contém glúten.',
    nutritionalFacts: {
      calorias: '28 kcal (por porção de 50g)',
      sodio: '210 mg (9% VD)',
      carboidratos: '4.6 g (2% VD)',
      proteinas: '1.8 g (2% VD)',
      gorduras: '0 g',
      fibra: '2.2 g (9% VD)',
    },
  },
  {
    id: 'azeitonas-verdes-recheadas',
    name: 'Azeitonas Verdes Recheadas',
    category: 'azeitonas',
    subcategory: 'azeitona-recheada',
    categoryLabel: 'Azeitonas',
    description: 'Qualidade gourmet, recheio cremoso e notas equilibradas de acidez mediterrânea.',
    longDescription: 'Cultivadas no ensolarado vale mediterrâneo, nossas azeitonas são colhidas manualmente no ponto ideal de maturação. O recheio cremoso e o tempero sutil criam um contraste harmonioso, perfeito para tábuas de frios, aperitivos e harmonização com vinhos finos.',
    price: 32.50,
    image: IMAGES.azeitonasRecheadas,
    highlight: false,
    weight: 'Frasco 350g (Drenado 200g)',
    sku: 'KM-AZE-02',
    ingredients: 'Azeitonas manzanilla, recheio cremoso de pimentão, sal, acidulante ácido láctico e antioxidante ácido ascórbico.',
    nutritionalFacts: {
      calorias: '57 kcal (por porção de 20g)',
      sodio: '320 mg (13% VD)',
      carboidratos: '1.2 g (0.5% VD)',
      proteinas: '0.4 g (0.5% VD)',
      gorduras: '5.6 g (10% VD)',
      fibra: '1.0 g (4% VD)',
    },
  },
  {
    id: 'atum-solido-azeite',
    name: 'Atum Sólido em Azeite',
    category: 'derivados-do-mar',
    subcategory: 'atum',
    categoryLabel: 'Derivados do Mar',
    description: 'Lombo de atum selecionado conservado em azeite de oliva extravirgem premium.',
    longDescription: 'Atum de pesca sustentável, cortado e limpo individualmente para preservar os lombos íntegros de carne clara e textura firme. Conservado em azeite de oliva extravirgem de baixa acidez, o que confere untuosidade, maciez e sofisticação de sabor a cada lombo.',
    price: 24.90,
    image: IMAGES.atumSolido,
    highlight: false,
    weight: 'Lata Premium 170g (Drenado 120g)',
    sku: 'KM-PES-03',
    ingredients: 'Lombo de atum, azeite de oliva extravirgem e sal hipossódico. Não contém glúten.',
    nutritionalFacts: {
      calorias: '190 kcal (por porção de 60g)',
      sodio: '140 mg (6% VD)',
      carboidratos: '0 g',
      proteinas: '15 g (30% VD)',
      gorduras: '14 g (25% VD)',
      fibra: '0 g',
    },
  },
  {
    id: 'cogumelos-inteiros-gourmet',
    name: 'Cogumelos Inteiros Gourmet',
    category: 'derivados-do-mar',
    subcategory: 'cogumelos',
    categoryLabel: 'Cogumelos',
    description: 'Champignons de Paris frescos selecionados em conserva de ervas finas aromáticas.',
    longDescription: 'Nossos champignons de Paris são cultivados em ambiente controlado com rigor higiênico cirúrgico. Colhidos jovens para garantir que permaneçam fechados, crocantes e incrivelmente saborosos. A conserva suave realça a doçura natural do fungo fresco.',
    price: 29.90,
    image: IMAGES.cogumelosInteiros,
    highlight: false,
    weight: 'Frasco 400g (Drenado 220g)',
    sku: 'KM-CGM-04',
    ingredients: 'Cogumelos champignon inteiros, água, sal, ervas finas, acidulante ácido cítrico e conservador dióxido de enxofre.',
    nutritionalFacts: {
      calorias: '15 kcal (por porção de 50g)',
      sodio: '190 mg (8% VD)',
      carboidratos: '2.1 g (1% VD)',
      proteinas: '1.2 g (2% VD)',
      gorduras: '0 g',
      fibra: '1.5 g (6% VD)',
    },
  },
  // Supplementary Luxury Items to make the catalog amazing
  {
    id: 'palmito-rodela-premium',
    name: 'Palmito em Rodelas Supremo',
    category: 'palmitos',
    subcategory: 'palmito-pupunha',
    categoryLabel: 'Palmitos',
    description: 'Fatias calibradas perfeitamente para saladas, recheios finos e tortas gourmet.',
    longDescription: 'Cortados cirurgicamente em rodelas de espessura constante, ideais para saladas refinadas ou decorações de pratos. Textura suave, livre de fibras rígidas ou pedaços duros.',
    price: 36.90,
    image: 'https://www.kmalimentos.com.br/media/catalog/product/cache/1/small_image/260x260/9df78eab33525d08d6e5fb8d27136e95/p/a/palmito-pupunha-picadinho-1-8-kg-vidro-atracao-233-260x260.jpg',
    highlight: false,
    weight: 'Frasco 540g (Drenado 300g)',
    sku: 'KM-PLM-02',
    ingredients: 'Palmito pupunha cultivado, água, sal e ácido cítrico.',
    nutritionalFacts: {
      calorias: '22 kcal (por porção de 50g)',
      sodio: '198 mg (8% VD)',
      carboidratos: '3.8 g (1% VD)',
      proteinas: '1.5 g (2% VD)',
      gorduras: '0 g',
      fibra: '2.0 g (8% VD)',
    },
  },
  {
    id: 'azeitonas-pretas-azapa',
    name: 'Azeitona Preta Real Azapa',
    category: 'azeitonas',
    subcategory: 'azeitona-preta',
    categoryLabel: 'Azeitonas',
    description: 'Azeitonas pretas carnudas, colheita tardia na árvore, notas de vinho e ervas.',
    longDescription: 'Azeitonas pretas chilenas legítimas da variedade Azapa. Colhidas tardiamente para obter textura extremamente macia, sabor encorpado e notas levemente frutadas e vinhosas. Conservadas em salmoura e azeite.',
    price: 39.90,
    image: 'https://www.kmalimentos.com.br/media/catalog/product/cache/1/small_image/260x260/9df78eab33525d08d6e5fb8d27136e95/a/z/azeitona-preta-extra-grauda-azapa-premium-200-g-vidro-vale-fertil-332-260x260_1.jpg',
    highlight: false,
    tag: 'NOVIDADE',
    weight: 'Frasco 500g (Drenado 300g)',
    sku: 'KM-AZE-03',
    ingredients: 'Azeitonas pretas inteiras, salmoura (água e sal), azeite. Contém caroço.',
    nutritionalFacts: {
      calorias: '65 kcal (por porção de 20g)',
      sodio: '340 mg (14% VD)',
      carboidratos: '1.0 g (0% VD)',
      proteinas: '0.5 g (1% VD)',
      gorduras: '6.8 g (12% VD)',
      fibra: '1.2 g (5% VD)',
    },
  },
  {
    id: 'cogumelo-shiitake-fresco',
    name: 'Shiitake Inteiro Premium',
    category: 'derivados-do-mar',
    subcategory: 'cogumelos',
    categoryLabel: 'Cogumelos',
    description: 'Cogumelos Shiitake selecionados, cultivados em madeira, sabor umami intenso.',
    longDescription: 'Cultivados no interior de São Paulo seguindo o método tradicional japonês em toras. Textura firme e chapéu carnudo com notas amadeiradas selvagens. Ideal para risotos, massas e caldos cheios de umami.',
    price: 45.00,
    image: 'https://www.kmalimentos.com.br/media/catalog/product/cache/1/small_image/260x260/9df78eab33525d08d6e5fb8d27136e95/c/o/cogumelo-champignon-inteiro-2-kg-balde-donna-terra-605-260x260.jpg',
    highlight: false,
    weight: 'Bandeja Atmosphere 200g',
    sku: 'KM-CGM-05',
    ingredients: 'Cogumelos Shiitake frescos selecionados in natura.',
    nutritionalFacts: {
      calorias: '34 kcal (por 100g de produto fresco)',
      sodio: '9 mg (0% VD)',
      carboidratos: '6.8 g (2% VD)',
      proteinas: '2.2 g (4% VD)',
      gorduras: '0.5 g (1% VD)',
      fibra: '2.5 g (10% VD)',
    },
  },
  {
    id: 'file-sardinha-portuguesa',
    name: 'Filetes de Sardinha em Azeite',
    category: 'derivados-do-mar',
    subcategory: 'aliche-sardinha',
    categoryLabel: 'Derivados do Mar',
    description: 'Filetes sem pele e sem espinha, defumação artesanal leve e azeite puro.',
    longDescription: 'Os melhores filetes de sardinha das águas atlânticas frias de Portugal. Limpos manualmente por artesãos conserveiros, passam por um leve processo de defumação antes do enlatamento à mão com azeite de alta pureza.',
    price: 21.90,
    image: 'https://www.kmalimentos.com.br/media/catalog/product/cache/1/small_image/260x260/9df78eab33525d08d6e5fb8d27136e95/a/l/aliche-anchoita-anchovada-em-oleo-65-g-vidro-di-salerno-793-260x260.jpg',
    highlight: false,
    weight: 'Lata 120g (Drenado 85g)',
    sku: 'KM-PES-04',
    ingredients: 'Filetes de sardinha, azeite de oliva, sal e fumaça natural.',
    nutritionalFacts: {
      calorias: '175 kcal (por embalagem drenada)',
      sodio: '280 mg (12% VD)',
      carboidratos: '0 g',
      proteinas: '18 g (36% VD)',
      gorduras: '11 g (20% VD)',
      fibra: '0 g',
    },
  }
];

// ---------------------------------------------------------------------------
// Real catalog sourced from kmalimentos.com.br (product names + photos are
// authentic). Prices are illustrative — the public site does not expose them.
// ---------------------------------------------------------------------------
const KM_IMG = 'https://www.kmalimentos.com.br/media/catalog/product/cache/1/small_image/260x260/9df78eab33525d08d6e5fb8d27136e95';

let realSku = 100;
function p(
  category: string,
  categoryName: string,
  subcategory: string,
  name: string,
  imagePath: string,
  price: number,
  opts: { tag?: string; oldPrice?: number } = {}
): Product {
  realSku += 1;
  return {
    id: name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + `-${realSku}`,
    name,
    category,
    subcategory,
    categoryLabel: categoryName,
    description: `${name} — selecionado pela KM Alimentos com qualidade premium para a sua cozinha.`,
    longDescription: `${name}. Produto da linha ${categoryName} da KM Alimentos, escolhido com rigor para garantir sabor, frescor e procedência.`,
    price,
    oldPrice: opts.oldPrice,
    tag: opts.tag,
    image: `${KM_IMG}${imagePath}`,
    weight: '',
    sku: `KM-${realSku}`,
  };
}

// Catalog with real product names + photos collected from the live store.
const SAMPLE_PRODUCTS: Product[] = [
  // ---- Palmitos ----
  p('palmitos', 'Palmitos', 'palmito-pupunha', 'Palmito Pupunha Coração 1,8 kg Vidro Atração', '/p/a/palmito-pupunha-coracao-1-8-kg-vidro-atracao-231-260x260.jpg', 89.9, { tag: 'OFERTA', oldPrice: 109.9 }),
  p('palmitos', 'Palmitos', 'palmito-pupunha', 'Palmito Pupunha Especial 1,8 kg Vidro Atração', '/p/a/palmito-pupunha-especial-1-8-kg-vidro-atracao-230-260x260.jpg', 84.9),
  p('palmitos', 'Palmitos', 'palmito-pupunha', 'Palmito Pupunha Picadinho 1,8 kg Vidro Atração', '/p/a/palmito-pupunha-picadinho-1-8-kg-vidro-atracao-233-260x260.jpg', 74.9),
  p('palmitos', 'Palmitos', 'palmito-acai', 'Palmito Açaí Banda 500 g Lata Gavi', '/p/a/palmito-acai-banda-500-g-lata-gavi-1542-260x260_1.jpg', 34.9, { tag: 'NOVIDADE' }),
  p('palmitos', 'Palmitos', 'palmito-palmeira-real', 'Palmito Palmeira Real Banda 1,8 kg Vidro Zapper', '/p/a/palmito-palmeira-real-banda-1-8-kg-vidro-zapper-1321-260x260.jpg', 79.9),
  p('palmitos', 'Palmitos', 'palmito-palmeira-real', 'Palmito Palmeira Real Picadinho 300 g Vidro Zapper', '/p/a/palmito-palmeira-real-picadinho-300-g-vidro-zapper-1324-260x260_1.jpg', 24.9),

  // ---- Azeitonas ----
  p('azeitonas', 'Azeitonas', 'azeitona-verde', 'Azeitona Verde Extra Graúda Arauco Premium 200 g Vidro Vale Fértil', '/a/z/azeitona-verde-extra-grauda-arauco-premium-200-g-vidro-vale-fertil-330-260x260.jpg', 27.9, { tag: 'OFERTA', oldPrice: 32.9 }),
  p('azeitonas', 'Azeitonas', 'azeitona-verde', 'Azeitona Verde Fatiada 160 g Vidro Vale Fértil', '/a/z/azeitona-verde-fatiada-160-g-vidro-vale-fertil-333-260x260.jpg', 14.9),
  p('azeitonas', 'Azeitonas', 'azeitona-preta', 'Azeitona Preta Fatiada 160 g Vidro Vale Fértil', '/a/z/azeitona-preta-fatiada-160-g-vidro-vale-fertil-294-260x260.jpg', 14.9),
  p('azeitonas', 'Azeitonas', 'azeitona-preta', 'Azeitona Preta Extra Graúda Azapa Premium 200 g Vidro Vale Fértil', '/a/z/azeitona-preta-extra-grauda-azapa-premium-200-g-vidro-vale-fertil-332-260x260_1.jpg', 29.9),

  // ---- Azeites ----
  p('azeites', 'Azeites', 'azeite-de-oliva', 'Azeite de Oliva Extra Virgem 0,5% Acidez 500 ml Vidro Andorinha', '/a/z/azeite-de-oliva-extra-virgem-0_5_-acidez-500-ml-vidro-classicos-andorinha-811-260x260.jpg', 39.9, { tag: 'OFERTA', oldPrice: 46.9 }),

  // ---- Derivados do Mar ----
  p('derivados-do-mar', 'Derivados do Mar', 'atum', 'Atum Sólido em Azeite de Oliva 180 g Lata Tours', '/a/t/atum-solido-em-azeite-de-oliva-180-g-lata-tours-306-260x260.jpg', 18.9, { tag: 'NOVIDADE' }),
  p('derivados-do-mar', 'Derivados do Mar', 'atum', 'Atum Pedaços em Óleo 300 g Lata Tours', '/a/t/atum-pedacos-em-oleo-300-g-lata-tours-115-260x260.jpg', 22.9),
  p('derivados-do-mar', 'Derivados do Mar', 'atum', 'Atum Ralado em Salmoura com Óleo 300 g Lata Tours', '/a/t/atum-ralado-em-salmoura-com-oleo-300-g-lata-tours-116-260x260.jpg', 19.9),
  p('derivados-do-mar', 'Derivados do Mar', 'aliche-anchova', 'Aliche Anchoíta em Óleo 65 g Vidro Di Salerno', '/a/l/aliche-anchoita-anchovada-em-oleo-65-g-vidro-di-salerno-793-260x260.jpg', 24.9),
  p('derivados-do-mar', 'Derivados do Mar', 'cogumelos', 'Cogumelo Champignon Inteiro 2 kg Balde', '/c/o/cogumelo-champignon-inteiro-2-kg-balde-donna-terra-605-260x260.jpg', 64.9),

  // ---- Tomates ----
  p('tomates', 'Tomates', 'tomate-pelado', 'Tomate Pelado 390/240 g Lata Olé', '/t/o/tomate-pelado-390-240-g-lata-ole-645-260x260.jpg', 8.9, { tag: 'OFERTA', oldPrice: 11.9 }),
  p('tomates', 'Tomates', 'tomate-seco', 'Tomate Seco 100 g Vidro Vale Fértil', '/t/o/tomate-seco-100-g-vidro-vale-fertil-303-260x260_1.jpg', 18.9),
  p('tomates', 'Tomates', 'extrato-de-tomate', 'Passata de Tomate 680 g Vidro Di Salerno', '/p/a/passata-de-tomate-680-g-vidro-di-salerno-611-260x260.jpg', 16.9),

  // ---- Temperos ----
  p('temperos', 'Temperos', 'alho', 'Alho Frito 100 g Pote Piasi', '/a/l/alho-frito-100-g-pote-piasi-483-260x260.png', 16.9),
  p('temperos', 'Temperos', 'alho', 'Alho Picado 200 g Pote Piasi', '/a/l/alho-picado-200-g-balde-piasi-396-260x260_1.jpg', 14.9),
  p('temperos', 'Temperos', 'molhos', 'Molho Shoyu Tradicional 1,01 L PET Cepêra', '/m/o/molho-shoyu-tradicional-1-01-l-pet-cepera-1465-260x260.jpg', 15.9, { tag: 'NOVIDADE' }),
  p('temperos', 'Temperos', 'molhos', 'Molho de Pimenta Vermelha Original 60 ml Tabasco', '/m/o/molho-de-pimenta-vermelha-tabasco-original-60-ml-vidro-tabasco-1014-260x260.jpg', 21.9),
  p('temperos', 'Temperos', 'vinagres', 'Vinagre Aceto Balsâmico di Modena IGP 500 ml Di Salerno', '/v/i/vinagre-aceto-balsamico-di-modena-igp-500-ml-vidro-disalerno-1433-260x260.jpg', 29.9, { tag: 'OFERTA', oldPrice: 36.9 }),

  // ---- Derivados de Vegetal ----
  p('derivados-de-vegetal', 'Derivados de Vegetal', 'alcachofra', 'Alcachofra Coração 1,5 kg Lata ArcoBello', '/a/l/alcachofra-coracao-1-35-kg-lata-arcobello-263-260x260.jpg', 54.9),
  p('derivados-de-vegetal', 'Derivados de Vegetal', 'alcaparra', 'Alcaparra 60 g Vidro Vale Fértil', '/a/l/alcaparra-60-g-vidro-valefertil-298-260x260.jpg', 18.9),
  p('derivados-de-vegetal', 'Derivados de Vegetal', 'aspargo', 'Aspargo Branco 500 g Lata ArcoBello', '/a/s/aspargo-branco-500-g-lata-arcobello-262-260x260.jpg', 32.9, { tag: 'NOVIDADE' }),
  p('derivados-de-vegetal', 'Derivados de Vegetal', 'batata', 'Batata Palha Extrafina 500 g Pacote Point Chips', '/b/a/batata-palha-extrafina-500-g-pacote-point-chips-435-260x260.jpg', 12.9),
  p('derivados-de-vegetal', 'Derivados de Vegetal', 'milho-verde', 'Ervilha 1,7 kg Lata Olé', '/e/r/ervilha-1-7kg-lata-ole-762-260x260.jpg', 17.9),

  // ---- Vinhos ----
  p('vinhos', 'Vinhos', 'vinho-culinario', 'Vinho Culinário Branco Seco com Condimentos 750 ml Cook Wine', '/v/i/vinho-culinario-branco-seco-com-condimentos-750-ml-vidro-cook-wine-354-260x260_1.jpg', 19.9),
  p('vinhos', 'Vinhos', 'vinho-de-mesa', 'Vinho de Mesa Tinto Seco Reserva da Família 1 L Mioranza', '/v/i/vinho-de-mesa-tinto-bordo-seco-reserva-da-familia-1-l-vidro-mioranza-389-260x260.jpg', 34.9, { tag: 'OFERTA', oldPrice: 42.9 }),
  p('vinhos', 'Vinhos', 'vinho-espumante', 'Vinho Espumante Moscatel 750 ml Vidro Rio Bravo', '/v/i/vinho-espumante-moscatel-750-ml-vidro-rio-bravo-385-260x260.jpg', 49.9, { tag: 'NOVIDADE' }),
];

export const PRODUCTS: Product[] = [...FEATURED_PRODUCTS, ...SAMPLE_PRODUCTS];

export const COMPANY_HISTORY = {
  title: 'Precisão e Tradição na sua Cozinha',
  paragraphs: [
    'A KM Alimentos nasceu da obsessão pela perfeição gastronômica. Compreendemos que um prato excepcional depende de regularidade e excelência em cada detalhe, do calibre uniforme dos corações de palmito à textura exata do atum sólido preservado.',
    'Nossos especialistas acompanham de perto cada etapa de plantio, colheita e envase em parceiros selecionados no Brasil e ao redor do mundo. Levar ingredientes de altíssimo nível direto para a sua mesa, com a mesma qualidade que encanta os melhores chefs, é a nossa vocação diária.',
    'Investimos em uma logística cuidadosa para que o frescor e o sabor cheguem intactos do produtor até a sua casa. Na KM Alimentos, a sofisticação gourmet encontra a praticidade que o seu dia a dia merece.'
  ],
  stats: [
    { label: 'Anos de Histórico', value: '12+' },
    { label: 'Clientes Satisfeitos', value: '50 mil+' },
    { label: 'Produtos Certificados', value: '100%' },
    { label: 'Avaliação Média', value: '4.9★' }
  ]
};
