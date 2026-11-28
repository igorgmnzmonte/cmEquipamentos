import type { ImageMetadata } from 'astro';
import linhaX from '../assets/linhaX.png';
import force from '../assets/linhaForce.png';
import duo from '../assets/Router5.0duo.png';

export type Spec = { label: string; value: string };

export type Product = {
  id: string;
  /** trecho da URL da página da máquina */
  slug: string;
  name: string;
  /** nome curto para o botão "Orçar a ..." */
  short: string;
  /** segunda frase do título, em cinza */
  note: string;
  description: string;
  specs: Spec[];
  applications: string[];
  sizes?: { model: string; area: string }[];
  image: ImageMetadata;
  imageAlt: string;
};

export const featuredRouters: Product[] = [
  {
    id: 'linhas',
    slug: 'cmrouter-x',
    applications: ['Marcenaria', 'Comunicação visual'],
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
    slug: 'force-x',
    applications: ['Marcenaria de alta produção'],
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
    slug: 'x-5-0-duo',
    applications: ['Corte e vinco de ACM', 'Comunicação visual'],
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
];

/** Todos os modelos, para o seletor do formulário de orçamento.
 *  Cada máquina tem a opção com o próprio nome (a página dela a pré-seleciona), seguida dos tamanhos. */
export const allModels: string[] = [
  ...featuredRouters.flatMap((p) => [p.name, ...(p.sizes ?? []).map((z) => `CMRouter ${z.model}`)]),
  'Fresas',
];
