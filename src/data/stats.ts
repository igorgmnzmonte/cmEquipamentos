export type Stat = {
  value: number | 'years';
  prefix?: string;
  suffix?: string;
  label: string;
  /** Número de exemplo, ainda não confirmado pelo cliente. Não publicar com isto. */
  placeholder?: boolean;
};

export const stats: Stat[] = [
  { value: 'years', label: 'anos fabricando no Nordeste' },
  { value: 500, suffix: '+', label: 'máquinas entregues', placeholder: true },
  { value: 9, label: 'estados atendidos', placeholder: true },
  { value: 1, suffix: ' ano', label: 'de garantia de fábrica' },
];
