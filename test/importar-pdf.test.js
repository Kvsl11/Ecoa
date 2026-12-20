import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lerMusicasDoPdf, ehAcorde } from '../public/js/lib/importar-pdf.js';
import { parseChordPro } from '../public/js/chordpro.js';

// páginas como o pdf.js entrega (y de cima para baixo), no formato do PDF exportado pelo outro app: título grande,
// "Key: X" à direita, a parte embaixo, os nomes dos desenhos dos acordes e a cifra (acorde 13 pt acima da letra)
const W = 595;
const H = 842;
const L = 7; // largura de cada letra (o teste não mede o texto: a média da linha basta)
const txt = (str, x, y, { tam = 12, fonte = 'f2' } = {}) => ({ str, x, y, w: str.length * L, tam, fonte });
const acorde = (str, x, y) => txt(str, x, y, { fonte: 'f1' });
function pagina(titulo, parte, tom, corpo) {
  const itens = [];
  if (titulo) itens.push(txt(titulo, 28, 52, { tam: 21.7, fonte: 'f1' }), txt(`Key: ${tom}`, 527, 43, { tam: 13.9 }), txt(parte, 28, 71));
  itens.push(...corpo, txt('1', 560, 817));
  return { largura: W, altura: H, itens };
}
// uma linha de cifra: [[acorde, posição da letra embaixo]], e a letra
const cifra = (y, acordes, letra, x0 = 28) => [...acordes.map(([a, i]) => acorde(a, x0 + i * L, y)), txt(letra, x0, y + 13.5)];

test('acordes: reconhece os nomes do PDF e não confunde palavras', () => {
  for (const a of ['Am', 'E7M', 'Ebº', 'D#dim', 'A/C#', 'Bm7', 'A9', 'F#m', 'C#', 'G4']) assert.ok(ehAcorde(a), a);
  for (const p of ['Ai', 'As', 'Em nome', 'Verse', 'Deus']) assert.ok(!ehAcorde(p), p);
});

test('PDF com cifra: título, tom, parte, acordes na sílaba e refrão marcado', () => {
  const corpo = [
    acorde('Am', 46, 95), acorde('G', 108, 95), acorde('C', 164, 95), // os nomes dos desenhos dos acordes
    txt('Verse', 28, 196, { tam: 13.9, fonte: 'f1' }),
    ...cifra(231, [['Am', 0], ['G', 7]], 'Santo, Santo, Santo'),
    ...cifra(261, [['C', 6]], 'Senhor, Deus do universo!'),
    txt('Chorus', 28, 341, { tam: 13.9, fonte: 'f1' }),
    ...cifra(376, [['Am', 0], ['C', 14]], 'Hosana nas alturas!'),
  ];
  const [m] = lerMusicasDoPdf([pagina('Santo - III', 'Santo', 'C', corpo)]);
  assert.equal(m.titulo, 'Santo - III');
  assert.equal(m.tom, 'C');
  assert.equal(m.parte, 'Santo');
  assert.ok(m.comAcordes);
  assert.match(m.chordpro, /\{key: C\}/);
  assert.match(m.chordpro, /\{x_parte: Santo\}/);
  assert.match(m.chordpro, /\[Am\]Santo, \[G\]Santo, Santo/);
  assert.match(m.chordpro, /Senhor\[C\], Deus/);
  assert.doesNotMatch(m.chordpro, /Verse|Chorus|\b1\b/); // nem as marcações nem o número da página viram letra
  const { sections } = parseChordPro(m.chordpro);
  assert.deepEqual(sections.map((s) => s.type), ['verse', 'chorus']);
  // os nomes dos desenhos dos acordes, no alto, não entram na cifra
  assert.doesNotMatch(m.chordpro, /^\[Am\] \[G\] \[C\]$/m);
});

test('PDF só com a letra: o bloco que se repete é o refrão, e cada música começa na página com título', () => {
  const p1 = pagina('Salmo — Sl 23(24)', 'Salmo', 'A', [
    txt('O Rei da glória é o Senhor onipotente!', 28, 105),
    txt('Ao Senhor pertence a terra e o que ela encerra,', 28, 140),
    txt('o mundo inteiro com os seres que o povoam;', 28, 156),
    txt('O Rei da glória é o Senhor onipotente!', 28, 190),
    txt('“Quem subirá até o monte do Senhor,', 28, 225),
    txt('quem ficará em sua santa habitação?”', 28, 241),
    txt('O Rei da glória é o Senhor onipotente!', 28, 275),
  ]);
  const p2 = pagina('Te Deum', 'Comunhão', 'A', [txt('A ti ó Deus, louvamos', 28, 208), txt('A ti, Senhor, cantamos: louvor', 28, 224)]);
  const ms = lerMusicasDoPdf([p1, p2]);
  assert.deepEqual(ms.map((m) => [m.titulo, m.parte, m.comAcordes]), [['Salmo — Sl 23(24)', 'Salmo', false], ['Te Deum', 'Comunhão', false]]);
  assert.equal(ms[0].refroes, 3);
  const { sections } = parseChordPro(ms[0].chordpro);
  assert.deepEqual(sections.map((s) => s.type), ['chorus', 'verse', 'chorus', 'verse', 'chorus']);
});

test('PDF em duas colunas: a da esquerda inteira e depois a da direita; a parte igual ao título não vale', () => {
  const corpo = [
    ...cifra(194, [['Am', 6]], 'Se ouvires a voz do vento', 67),
    ...cifra(224, [['E', 3]], 'Chamando sem cessar', 67),
    txt('Primeira Parte', 67, 349),
    ...cifra(194, [['Am', 0]], 'O trigo já se perdeu', 340),
    ...cifra(224, [['E', 2]], 'Cresceu ninguém colheu', 340),
  ];
  const [m] = lerMusicasDoPdf([pagina('Vocação', 'Vocação', 'C', corpo)]);
  assert.equal(m.parte, '');
  assert.doesNotMatch(m.chordpro, /x_parte/);
  const letra = m.chordpro.replace(/\[[^\]]*\]/g, '');
  const ordem = ['Se ouvires', 'Chamando', 'Primeira Parte', 'O trigo', 'Cresceu'].map((t) => letra.indexOf(t));
  assert.ok(ordem.every((v, i) => v >= 0 && (!i || v > ordem[i - 1])), m.chordpro);
  assert.match(m.chordpro, /\{comment: Primeira Parte\}/);
});

test('linha dividida em pedaços colados no PDF não ganha espaço no meio da palavra', () => {
  const corpo = [acorde('Bm7', 28, 195), acorde('C#m', 63, 195), txt('Dai-n', 28, 208.5), { str: '-os a paz', x: 28 + 5 * L, y: 208.5, w: 9 * L, tam: 12, fonte: 'f2' }];
  const [m] = lerMusicasDoPdf([pagina('Cordeiro de Deus - I', 'Cordeiro', 'A', corpo)]);
  assert.match(m.chordpro, /\[Bm7\]Dai-n\[C#m\]-os a paz/);
});
