export type Material = 'mdf' | 'madeira' | 'acm' | 'acrilico' | 'aluminio' | 'pvc';

export const materiais: { id: Material; nome: string }[] = [
  { id: 'mdf', nome: 'MDF e compensado' },
  { id: 'madeira', nome: 'Madeira maciça' },
  { id: 'acm', nome: 'ACM' },
  { id: 'acrilico', nome: 'Acrílico' },
  { id: 'aluminio', nome: 'Alumínio' },
  { id: 'pvc', nome: 'PVC e espumados' },
];

/** identificador do desenho SVG do perfil da fresa */
export type Perfil =
  | 'reta-1c'
  | 'reta-2c'
  | 'upcut'
  | 'downcut'
  | 'compressao'
  | 'v'
  | 'esferica'
  | 'rebaixo';

export type Fresa = {
  id: string;
  nome: string;
  paraQue: string;
  materiais: Material[];
  perfil: Perfil;
  /** aparece na faixa de fresas da home */
  destaque: boolean;
};

/** Mapeamento de materiais pelo uso técnico padrão; o cliente deve revisar. */
export const fresas: Fresa[] = [
  {
    id: 'topo-reto-1-corte',
    nome: 'Topo reto 1 corte',
    paraQue: 'Corta acrílico, ACM, alumínio e PVC com acabamento liso e boa saída de cavaco.',
    materiais: ['acm', 'acrilico', 'aluminio', 'pvc'],
    perfil: 'reta-1c',
    destaque: true,
  },
  {
    id: 'topo-reto-2-cortes',
    nome: 'Topo reto 2 cortes',
    paraQue: 'Corta MDF, compensado e madeira em trabalhos do dia a dia.',
    materiais: ['mdf', 'madeira', 'pvc'],
    perfil: 'reta-2c',
    destaque: false,
  },
  {
    id: 'helicoidal-up-cut',
    nome: 'Helicoidal corte para cima (up-cut)',
    paraQue: 'Faz desbaste e furos, puxando o cavaco para fora do corte.',
    materiais: ['mdf', 'madeira'],
    perfil: 'upcut',
    destaque: false,
  },
  {
    id: 'helicoidal-down-cut',
    nome: 'Helicoidal corte para baixo (down-cut)',
    paraQue: 'Deixa a face superior sem lascar, ideal para melamínico.',
    materiais: ['mdf', 'madeira'],
    perfil: 'downcut',
    destaque: false,
  },
  {
    id: 'compressao',
    nome: 'Compressão',
    paraQue: 'Corta MDF melamínico e BP sem lascar dos dois lados da chapa.',
    materiais: ['mdf', 'madeira'],
    perfil: 'compressao',
    destaque: true,
  },
  {
    id: 'v-gravacao-vinco',
    nome: 'V para gravação e vinco',
    paraQue: 'Grava, chanfra e faz o vinco do ACM para dobra, em 60°, 90° ou 135°.',
    materiais: ['mdf', 'madeira', 'acm', 'acrilico', 'pvc'],
    perfil: 'v',
    destaque: true,
  },
  {
    id: 'ponta-esferica',
    nome: 'Ponta esférica',
    paraQue: 'Usina relevos e peças em 3D.',
    materiais: ['mdf', 'madeira', 'pvc'],
    perfil: 'esferica',
    destaque: true,
  },
  {
    id: 'rebaixo-planificar',
    nome: 'Fresa de rebaixo / planificar',
    paraQue: 'Faz rebaixos e planifica a mesa de sacrifício.',
    materiais: ['mdf', 'madeira'],
    perfil: 'rebaixo',
    destaque: false,
  },
];

export function fresasPorMaterial(lista: Fresa[], m: Material | null): Fresa[] {
  return m ? lista.filter((f) => f.materiais.includes(m)) : lista;
}
