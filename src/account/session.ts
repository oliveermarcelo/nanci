/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Mock customer session for the storefront. No backend — persists a simple
 * profile in localStorage so "Minha Conta" works for the demo.
 */

export interface CustomerAddress {
  id: string;
  label: string;
  cep: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  isDefault?: boolean;
}

export interface CustomerOrderItem {
  name: string;
  quantity: number;
  unitPrice: number;
}

export interface CustomerOrder {
  id: string;
  date: string; // ISO
  status: 'processing' | 'shipped' | 'delivered' | 'canceled';
  items: CustomerOrderItem[];
  total: number;
}

export interface CustomerAccount {
  name: string;
  email: string;
  phone: string;
  cpf: string;
  addresses: CustomerAddress[];
  orders: CustomerOrder[];
  favorites: string[]; // product ids
}

const KEY = 'km_customer_session_v2';

function demoAccount(name: string, email: string): CustomerAccount {
  const d = (daysAgo: number) => {
    const x = new Date();
    x.setDate(x.getDate() - daysAgo);
    return x.toISOString();
  };
  return {
    name,
    email,
    phone: '(11) 99999-0000',
    cpf: '529.982.247-25',
    addresses: [
      {
        id: 'addr-1', label: 'Casa', cep: '01310-100', street: 'Av. Paulista',
        number: '1000', complement: 'Apto 52', neighborhood: 'Bela Vista',
        city: 'São Paulo', state: 'SP', isDefault: true,
      },
    ],
    orders: [
      {
        id: 'KM-784512', date: d(3), status: 'shipped',
        items: [
          { name: 'Palmito Pupunha Coração 1,8 kg', quantity: 1, unitPrice: 89.9 },
          { name: 'Azeitona Verde Graúda 200 g', quantity: 2, unitPrice: 24.9 },
        ],
        total: 139.7,
      },
      {
        id: 'KM-781203', date: d(18), status: 'delivered',
        items: [{ name: 'Atum Sólido em Azeite 180 g', quantity: 3, unitPrice: 18.9 }],
        total: 56.7,
      },
      {
        id: 'KM-779880', date: d(42), status: 'delivered',
        items: [
          { name: 'Vinho Espumante Moscatel 750 ml', quantity: 1, unitPrice: 49.9 },
          { name: 'Tomate Seco 100 g', quantity: 2, unitPrice: 18.9 },
        ],
        total: 87.7,
      },
    ],
    favorites: [],
  };
}

export function getSession(): CustomerAccount | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CustomerAccount) : null;
  } catch {
    return null;
  }
}

export function saveSession(acc: CustomerAccount): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(acc));
  } catch {
    /* ignore */
  }
}

/** Mock login/registration — creates (or reuses) a demo account. */
export function startSession(name: string, email: string): CustomerAccount {
  const existing = getSession();
  const acc = existing && existing.email === email
    ? existing
    : demoAccount(name || email.split('@')[0], email);
  saveSession(acc);
  return acc;
}

export function endSession(): void {
  localStorage.removeItem(KEY);
}
