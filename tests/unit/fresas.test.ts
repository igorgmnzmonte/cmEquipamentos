import { describe, expect, it } from 'vitest';
import { fresas, fresasPorMaterial } from '../../src/data/fresas';
import { fresaMessage } from '../../src/lib/whatsapp';

describe('fresas', () => {
  it('tem 8 tipos com ids únicos', () => {
    expect(fresas).toHaveLength(8);
    expect(new Set(fresas.map((f) => f.id)).size).toBe(8);
  });

  it('filtra por material', () => {
    expect(fresasPorMaterial(fresas, null)).toHaveLength(8);
    expect(fresasPorMaterial(fresas, 'aluminio').map((f) => f.perfil)).toEqual(['reta-1c']);
    expect(fresasPorMaterial(fresas, 'acm').map((f) => f.perfil)).toEqual(['reta-1c', 'v']);
  });

  it('destaca 4 tipos na home', () => {
    expect(fresas.filter((f) => f.destaque).map((f) => f.perfil).sort()).toEqual([
      'compressao',
      'esferica',
      'reta-1c',
      'v',
    ]);
  });

  it('mensagem de WhatsApp da fresa', () => {
    expect(fresaMessage('Compressão')).toBe(
      'Olá! Vim pelo site e gostaria de consultar medidas e preço da fresa Compressão.',
    );
  });
});
