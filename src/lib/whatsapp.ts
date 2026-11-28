import { site } from '../data/site';

const GREETING = 'Olá! Vim pelo site e gostaria de um orçamento';

export function waLink(message?: string): string {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function quoteMessage(model?: string): string {
  return model ? `${GREETING} da ${model}.` : `${GREETING}.`;
}

export function fresaMessage(nome: string): string {
  return `Olá! Vim pelo site e gostaria de consultar medidas e preço da fresa ${nome}.`;
}

export type QuoteForm = {
  name: string;
  company?: string;
  city?: string;
  model?: string;
  message?: string;
};

const FIELDS: [keyof QuoteForm, string][] = [
  ['name', 'Nome'],
  ['company', 'Empresa'],
  ['city', 'Cidade'],
  ['model', 'Modelo'],
  ['message', 'Mensagem'],
];

export function formMessage(f: QuoteForm): string {
  const lines = FIELDS.flatMap(([key, label]) => {
    const value = f[key]?.trim();
    return value ? [`${label}: ${value}`] : [];
  });
  return [`${GREETING}.`, ...lines].join('\n');
}
