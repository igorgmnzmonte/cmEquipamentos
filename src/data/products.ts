import type { ImageMetadata } from 'astro';
import routerBlue from '../assets/RouterBlue.png';
import linhaX from '../assets/linhaX.png';
import force from '../assets/linhaForce.png';
import duo from '../assets/Router5.0duo.png';
import laser from '../assets/laser.png';
import fiber from '../assets/fiber.png';

export type Spec = { label: string; value: string };

export type Product = {
  id: string;
  name: string;
  /** nome curto para o botão "Orçar a ..." */
  short: string;
  /** segunda frase do título, em cinza */
  note: string;
  description: string;
  specs: Spec[];
  sizes?: { model: string; area: string }[];
  image: ImageMetadata;
  imageAlt: string;
  /** a peça traz uma tabela impressa embaixo: mostrar só o topo */
  cropTop?: boolean;
  badge?: string;
};

export const featuredRouters: Product[] = [
  {
    id: 'linhas',
    name: 'CMRouter X',
    short: 'CMRouter X',
    note: 'linha 2025',
    description:
      'Estrutura reforçada, controle DDCS e motores com 85 kg de força. O padrão da CM para marcenaria e comunicação visual de alto volume.',
    specs: [
      { label: 'Controladora', value: 'Comando DDCS' },
      { label: 'Motor', value: '85 kg + red. 4:1' },
      { label: 'Spindle', value: '4 CV a ar' },
      { label: 'Deslocamento', value: 'até 20 m/min' },
    ],
    sizes: [
      { model: 'X 2.5', area: '2500 × 1500 mm' },
      { model: 'X 3.0', area: '2750 × 1850 mm' },
      { model: 'X 5.0', area: '5000 × 1850 mm' },
    ],
    image: linhaX,
    imageAlt: 'CMRouter X 3.0, router CNC preta com detalhes em azul e cabeçote de 4 CV',
  },
  {
    id: 'force-x',
    name: 'CMRouter Force X',
    short: 'Force X',
    note: 'a nova linha Force',
    description:
      'Easy Servo de 120 kg, spindle de 6 CV e até 30 m/min de deslocamento. Para marcenarias que precisam do máximo em produtividade e precisão.',
    specs: [
      { label: 'Controladora', value: 'Comando DDCS' },
      { label: 'Motor', value: 'Easy Servo 120 kg' },
      { label: 'Spindle', value: '6 CV a ar' },
      { label: 'Deslocamento', value: 'até 30 m/min' },
    ],
    image: force,
    imageAlt: 'CMRouter Force X 3.0, router CNC preta e azul com cabeçote de 6 CV',
  },
  {
    id: 'x-duo',
    name: 'CMRouter X 5.0 DUO',
    short: 'X 5.0 DUO',
    note: 'para corte e vinco de ACM',
    description:
      'Área útil de 5 × 2 m com spindle duplo. Corta e vinca duas chapas de ACM ao mesmo tempo: o dobro da produção no mesmo espaço.',
    specs: [
      { label: 'Controladora', value: 'Comando DDCS' },
      { label: 'Motor', value: '85 kg + red. 4:1' },
      { label: 'Spindle', value: '2 × 3 CV' },
      { label: 'Deslocamento', value: 'até 20 m/min' },
    ],
    image: duo,
    imageAlt: 'CMRouter X 5.0 DUO com dois spindles para corte e vinco automático de ACM',
  },
  {
    id: 'blue',
    name: 'CMRouter Blue',
    short: 'CMRouter Blue',
    note: 'a linha de entrada',
    description:
      'Qualidade CM com ótimo custo-benefício, para quem está começando ou quer uma segunda máquina para ampliar a produção.',
    specs: [],
    sizes: [
      { model: 'Blue 1.0', area: '1200 × 1500 mm' },
      { model: 'Blue 2.5', area: '2500 × 1500 mm' },
      { model: 'Blue 3.0', area: '2750 × 1850 mm' },
    ],
    image: routerBlue,
    imageAlt: 'CMRouter Blue 3.0, router CNC azul com computador acoplado',
    cropTop: true,
  },
];

export const machines: Product[] = [
  {
    id: 'laser-co2',
    name: 'Laser CO2',
    short: 'Laser CO2',
    note: 'Corte e gravação.',
    description: 'Mesa móvel ou fixa para cortar e gravar acrílico, MDF, couro e tecidos.',
    specs: [
      { label: 'Área útil', value: '1400 × 900 ou 1600 × 1000 mm' },
      { label: 'Potência', value: '100 ou 150 W' },
      { label: 'Chiller', value: 'CW-5200' },
    ],
    image: laser,
    imageAlt: 'Máquina de corte a laser CO2 azul e cinza com tampa aberta e chiller',
    badge: 'Pronta entrega',
  },
  {
    id: 'fiber-split',
    name: 'Fiber Split',
    short: 'Fiber Split',
    note: 'Marcação em metal.',
    description: 'Laser fiber portátil de bancada para marcar e gravar metais com alta definição.',
    specs: [
      { label: 'Área útil', value: '200 × 200 mm' },
      { label: 'Potência', value: '30 W' },
      { label: 'Formato', value: 'Portátil de bancada' },
    ],
    image: fiber,
    imageAlt: 'Laser fiber de bancada com coluna vertical e cabeçote de marcação',
    badge: 'Pronta entrega',
  },
];

/** Todos os modelos, para o seletor do formulário de orçamento. */
export const allModels: string[] = [
  ...featuredRouters.flatMap((p) =>
    p.sizes ? p.sizes.map((z) => `CMRouter ${z.model}`) : [p.name],
  ),
  ...machines.map((m) => m.name),
];
