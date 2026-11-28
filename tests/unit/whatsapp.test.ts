import { describe, expect, it } from 'vitest';
import { formMessage, quoteMessage, waLink } from '../../src/lib/whatsapp';

describe('waLink', () => {
  it('sem mensagem devolve o link base', () => {
    expect(waLink()).toBe('https://wa.me/5583998012706');
  });
  it('codifica acentos, &, # e quebras de linha', () => {
    expect(waLink('Ação & #1\nok')).toBe(
      'https://wa.me/5583998012706?text=A%C3%A7%C3%A3o%20%26%20%231%0Aok',
    );
  });
});

describe('quoteMessage', () => {
  it('cita o modelo', () => {
    expect(quoteMessage('CMRouter Force X')).toBe(
      'Olá! Vim pelo site e gostaria de um orçamento da CMRouter Force X.',
    );
  });
  it('sem modelo é genérica', () => {
    expect(quoteMessage()).toBe('Olá! Vim pelo site e gostaria de um orçamento.');
  });
});

describe('formMessage', () => {
  it('inclui só os campos preenchidos, na ordem', () => {
    expect(formMessage({ name: 'Ana', model: 'Laser CO2' })).toBe(
      'Olá! Vim pelo site e gostaria de um orçamento.\nNome: Ana\nModelo: Laser CO2',
    );
  });
  it('omite campos só com espaços e apara valores', () => {
    expect(
      formMessage({ name: ' Ana ', company: '  ', city: 'Natal-RN', message: 'Corte de MDF' }),
    ).toBe('Olá! Vim pelo site e gostaria de um orçamento.\nNome: Ana\nCidade: Natal-RN\nMensagem: Corte de MDF');
  });
});
