import test from 'node:test';
import assert from 'node:assert/strict';
import { emPedacos, frasesParaTraduzir, idiomasDaLista, lerRespostaGoogle, mesmoIdioma, nomeDoIdioma, traducaoDasLinhas, traduzirFrases } from '../public/js/lib/traducao.js';

test('tradução: só as frases com letras, sem repetir o refrão', () => {
  assert.deepEqual(frasesParaTraduzir(['I just wanna be her', '♪', '', 'I just wanna be her ', 'Yeah']), ['I just wanna be her', 'Yeah']);
});

test('tradução: frases em pedaços que cabem no endereço', () => {
  const frases = Array.from({ length: 50 }, (_, i) => `frase número ${i} da letra`);
  const pedacos = emPedacos(frases, 200);
  assert.ok(pedacos.length > 1);
  assert.deepEqual(pedacos.flat(), frases);
  assert.ok(pedacos.every((p) => p.join('\n').length <= 200));
});

test('tradução: lê a resposta do Google, uma tradução por frase', () => {
  const json = [[['Eu só quero ser ela\n', 'I just wanna be her\n'], ['Sim, dói tanto', 'Yeah, it hurts so bad']], null, 'en'];
  assert.deepEqual(lerRespostaGoogle(json, 2), { linhas: ['Eu só quero ser ela', 'Sim, dói tanto'], origem: 'en' });
  // (o tradutor juntou duas frases: não dá para casar)
  assert.equal(lerRespostaGoogle([[['Uma só', 'a\nb']], null, 'en'], 2).linhas, null);
  assert.equal(lerRespostaGoogle(null, 2), null);
});

test('tradução: cada linha recebe a sua, também o refrão repetido', async () => {
  const pedidos = [];
  const lerJson = async (url) => {
    pedidos.push(url);
    const q = decodeURIComponent(new URL(url).searchParams.get('q'));
    return [[[q.split('\n').map((f) => `<${f}>`).join('\n'), q]], null, 'en'];
  };
  const linhas = ['Be her', '♪', 'So bad', 'Be her'];
  const r = await traduzirFrases(linhas, 'pt', lerJson);
  assert.equal(pedidos.length, 1);
  assert.match(pedidos[0], /tl=pt&/);
  assert.deepEqual(traducaoDasLinhas(linhas, r.mapa), ['<Be her>', '', '<So bad>', '<Be her>']);
});

test('tradução: a letra já no idioma escolhido não é traduzida', async () => {
  const r = await traduzirFrases(['Eu só quero ser ela'], 'pt', async () => [[['Eu só quero ser ela', 'Eu só quero ser ela']], null, 'pt']);
  assert.equal(r.mesmo, true);
  assert.ok(mesmoIdioma('pt', 'pt'));
  assert.ok(mesmoIdioma('zh-CN', 'zh-TW'));
  assert.ok(!mesmoIdioma('en', 'pt'));
});

test('tradução: o tradutor fora do ar é um erro (o app mostra o aviso)', async () => {
  await assert.rejects(traduzirFrases(['Be her'], 'pt', async () => null));
});

test('tradução: os nomes dos idiomas no idioma do app, em ordem alfabética', () => {
  assert.equal(nomeDoIdioma('pt', 'pt-BR'), 'Português');
  assert.equal(nomeDoIdioma('pt', 'en-US'), 'Portuguese');
  assert.equal(nomeDoIdioma('es', 'es'), 'Español');
  const nomes = idiomasDaLista('pt-BR').map((x) => x.nome);
  assert.deepEqual(nomes, [...nomes].sort((a, b) => a.localeCompare(b, 'pt-BR')));
  assert.ok(nomes.includes('Inglês') && nomes.includes('Latim'));
});
