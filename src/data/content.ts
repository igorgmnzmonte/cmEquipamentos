import { site } from './site';

export const reasons: { title: string; text: string }[] = [
  {
    title: 'Fabricação própria no Nordeste',
    text: 'Projetamos e montamos cada máquina na nossa fábrica em Cabedelo-PB, com controle de qualidade em cada etapa.',
  },
  {
    title: 'Estrutura de aço pesado',
    text: 'Construção tubular soldada para cortar sem vibração e manter a precisão milimétrica por anos.',
  },
  {
    title: 'Garantia de 1 ano',
    text: 'Cobertura contra defeitos de fabricação, com peças de reposição sempre à mão.',
  },
  {
    title: 'Treinamento operacional',
    text: 'Treinamento personalizado para sua equipe operar com segurança e tirar o máximo da máquina.',
  },
  {
    title: 'Peças sem esperar importação',
    text: 'Reposição rápida e assistência técnica local. Sua produção não fica parada esperando navio.',
  },
  {
    title: 'Suporte que responde',
    text: 'Atendimento técnico próximo, do orçamento ao pós-venda, com gente que conhece sua máquina.',
  },
];

export const steps: { title: string; text: string }[] = [
  { title: 'Solicite', text: 'Fale com a gente pelo WhatsApp e conte o que você produz e em qual material.' },
  { title: 'Consultoria', text: 'Nossa equipe técnica indica o modelo e a configuração certos para o seu volume.' },
  { title: 'Proposta', text: 'Você recebe um orçamento detalhado, com todas as condições comerciais.' },
  { title: 'Instalação e treinamento', text: 'Entregamos, instalamos e treinamos o operador. A máquina produz desde o primeiro dia.' },
];

export const testimonial = {
  quote:
    'Passando aqui para agradecer todo o atendimento prestado. A máquina continua em perfeito estado, sem problema algum.',
  author: 'Nova Print',
  place: 'Recife-PE',
  product: 'CMRouter 2.5',
} as const;

/** Descrição fixa da empresa: meta description da home e LocalBusiness do JSON-LD. */
export const companyDescription = `Fabricante de router CNC e fresas em Cabedelo-PB desde ${site.foundedYear}. Instalação, treinamento e suporte em todo o Nordeste.`;

export const included: { title: string; text: string }[] = [
  { title: 'Instalação na sua empresa', text: 'Nossa equipe entrega e instala a máquina no seu espaço, pronta para produzir.' },
  { title: 'Treinamento do operador', text: 'Treinamento para sua equipe operar com segurança e tirar o máximo da máquina.' },
  // Pendente de confirmação do cliente: prazo e cobertura da garantia; o cliente deve revisar.
  { title: 'Garantia de 1 ano', text: 'Cobertura contra defeitos de fabricação, com peças de reposição sempre à mão.' },
];
