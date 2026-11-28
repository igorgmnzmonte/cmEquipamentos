// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import { aplicarFiltro, contadorTexto, cartaoOculto } from '../../src/scripts/fresa-filter';

let root: HTMLElement;

beforeEach(() => {
  root = document.createElement('div');
  root.innerHTML = `
    <article data-materiais="acm acrilico aluminio"></article>
    <article data-materiais="mdf madeira"></article>
    <article data-materiais="mdf acm pvc"></article>`;
});

const hidden = () => [...root.querySelectorAll('article')].map((a) => a.hasAttribute('hidden'));

describe('aplicarFiltro', () => {
  it('mostra só os cartões do material', () => {
    expect(aplicarFiltro(root, 'acm')).toBe(2);
    expect(hidden()).toEqual([false, true, false]);
    expect(aplicarFiltro(root, 'aluminio')).toBe(1);
    expect(hidden()).toEqual([false, true, true]);
  });

  it('não confunde material com parte de outro nome', () => {
    expect(aplicarFiltro(root, 'madeira')).toBe(1);
    expect(hidden()).toEqual([true, false, true]);
  });

  it('null (Todos) mostra tudo de novo', () => {
    aplicarFiltro(root, 'pvc');
    expect(aplicarFiltro(root, null)).toBe(3);
    expect(hidden()).toEqual([false, false, false]);
  });
});

describe('contadorTexto', () => {
  it('plural, singular e com material', () => {
    expect(contadorTexto(8)).toBe('8 tipos');
    expect(contadorTexto(2, 'ACM')).toBe('2 tipos para ACM');
    expect(contadorTexto(1, 'Alumínio')).toBe('1 tipo para Alumínio');
  });
});

describe('cartaoOculto', () => {
  it('diz se o id aponta para um cartão escondido pelo filtro', () => {
    root.innerHTML = '<article id="a" data-materiais="acm"></article><article id="b" data-materiais="mdf" hidden></article>';
    expect(cartaoOculto(root, 'a')).toBe(false);
    expect(cartaoOculto(root, 'b')).toBe(true);
    expect(cartaoOculto(root, 'nada')).toBe(false);
  });
});
