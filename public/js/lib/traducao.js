// Tradução da letra, como no Spotify: a pessoa escolhe o idioma (Ajustes guardados: prefs.traduzirLetra) e cada frase
// da letra ganha, embaixo, a tradução em letra menor. A tradução vem do Google Tradutor (o serviço aberto
// translate.googleapis.com, o mesmo das extensões do navegador) e fica guardada no aparelho (localStorage), por letra e
// idioma: abrir a música de novo, até sem internet, mostra a tradução na hora. Nada disso fica guardado na música.

// os idiomas da lista (o código é o do Google Tradutor); o nome aparece no idioma do app (Intl.DisplayNames)
export const IDIOMAS_TRADUCAO = ['pt', 'en', 'es', 'fr', 'it', 'de', 'la', 'pl', 'nl', 'ru', 'ar', 'zh-CN', 'ja', 'ko', 'id', 'tl', 'tr', 'vi', 'fi', 'sw'];

// "Português", "English"…: o nome do idioma no idioma do app, com a primeira letra maiúscula
export function nomeDoIdioma(codigo, locale = 'pt-BR') {
  let nome = '';
  try { nome = new Intl.DisplayNames([locale], { type: 'language' }).of(codigo) || ''; } catch { /* sem Intl */ }
  if (!nome || nome === codigo) nome = codigo;
  return nome.charAt(0).toLocaleUpperCase(locale) + nome.slice(1);
}

// os idiomas da folha, em ordem alfabética do nome (como no Spotify)
export function idiomasDaLista(locale = 'pt-BR') {
  return IDIOMAS_TRADUCAO.map((codigo) => ({ codigo, nome: nomeDoIdioma(codigo, locale) }))
    .sort((a, b) => a.nome.localeCompare(b.nome, locale));
}

// o que entra na tradução: só as frases com letras (a notinha ♪, a linha vazia e a só de símbolos ficam de fora); as
// repetidas (o refrão) vão uma vez só
const TEM_LETRAS = /\p{L}/u;
export function frasesParaTraduzir(linhas) {
  return [...new Set((linhas || []).map((l) => String(l || '').trim()).filter((l) => TEM_LETRAS.test(l)))];
}

// as frases em pedaços de até `limite` caracteres (o endereço do pedido tem tamanho máximo)
export function emPedacos(frases, limite = 1400) {
  const pedacos = [];
  let atual = [];
  let tam = 0;
  for (const f of frases) {
    if (atual.length && tam + f.length + 1 > limite) { pedacos.push(atual); atual = []; tam = 0; }
    atual.push(f);
    tam += f.length + 1;
  }
  if (atual.length) pedacos.push(atual);
  return pedacos;
}

export const urlGoogle = (texto, idioma) => `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(idioma)}&dt=t&q=${encodeURIComponent(texto)}`;

// A resposta do Google: [[["tradução", "original", …], …], null, "en", …]. As frases foram juntas com uma quebra de
// linha entre elas, e a tradução volta com as mesmas quebras: separadas de novo, uma tradução por frase
export function lerRespostaGoogle(json, quantas) {
  if (!Array.isArray(json) || !Array.isArray(json[0])) return null;
  const texto = json[0].map((s) => (Array.isArray(s) && typeof s[0] === 'string' ? s[0] : '')).join('');
  const linhas = texto.split(/\r?\n/).map((l) => l.trim());
  while (linhas.length > quantas && !linhas[linhas.length - 1]) linhas.pop();
  return { linhas: linhas.length === quantas ? linhas : null, origem: typeof json[2] === 'string' ? json[2] : '' };
}

// o idioma da letra é o mesmo escolhido (a letra em português, traduzindo para o português)
export const mesmoIdioma = (origem, idioma) => Boolean(origem) && String(origem).split('-')[0].toLowerCase() === String(idioma).split('-')[0].toLowerCase();

// Traduz as frases da letra. lerJson(url) → o JSON da resposta (ou null). Devolve { [frase]: tradução } e o idioma da
// letra; { mesmo: true } quando a letra já está no idioma escolhido
export async function traduzirFrases(linhas, idioma, lerJson) {
  const frases = frasesParaTraduzir(linhas);
  const mapa = {};
  let origem = '';
  if (!frases.length) return { mapa, origem };
  for (const pedaco of emPedacos(frases)) {
    const r = lerRespostaGoogle(await lerJson(urlGoogle(pedaco.join('\n'), idioma)), pedaco.length);
    if (!r) throw new Error('O tradutor não respondeu');
    origem ||= r.origem;
    if (mesmoIdioma(origem, idioma)) return { mapa: {}, origem, mesmo: true };
    if (r.linhas) pedaco.forEach((f, i) => { mapa[f] = r.linhas[i]; });
    else {
      // (o tradutor juntou ou separou frases: cada uma vai sozinha, poucas por vez)
      for (let i = 0; i < pedaco.length; i += 6) {
        const respostas = await Promise.all(pedaco.slice(i, i + 6).map((f) => lerJson(urlGoogle(f, idioma)).catch(() => null)));
        respostas.forEach((j, n) => { const u = lerRespostaGoogle(j, 1); if (u?.linhas) mapa[pedaco[i + n]] = u.linhas[0]; });
      }
    }
  }
  return { mapa, origem };
}

// a tradução de cada linha da letra (vazia na linha sem tradução ou igual à original)
export const traducaoDasLinhas = (linhas, mapa) => (linhas || []).map((l) => {
  const f = String(l || '').trim();
  const tr = mapa?.[f] || '';
  return tr && tr.toLowerCase() !== f.toLowerCase() ? tr : '';
});

// ---- guardado no aparelho: as últimas 80 traduções (por letra e idioma)
const CHAVE = 'ecoa.traducoes';
const MAXIMO = 80;
export function chaveDaTraducao(linhas, idioma) {
  const texto = frasesParaTraduzir(linhas).join('\n');
  let h = 5381;
  for (let i = 0; i < texto.length; i++) h = ((h * 33) ^ texto.charCodeAt(i)) >>> 0;
  return `${idioma}:${h.toString(36)}:${texto.length}`;
}
const lerGuardadas = () => { try { return JSON.parse(localStorage.getItem(CHAVE) || '{}') || {}; } catch { return {}; } };
export function traducaoGuardada(linhas, idioma) {
  return lerGuardadas()[chaveDaTraducao(linhas, idioma)] || null;
}
export function guardarTraducao(linhas, idioma, valor) {
  try {
    const todas = lerGuardadas();
    const chave = chaveDaTraducao(linhas, idioma);
    delete todas[chave];
    todas[chave] = valor;
    const chaves = Object.keys(todas);
    chaves.slice(0, Math.max(0, chaves.length - MAXIMO)).forEach((c) => delete todas[c]);
    localStorage.setItem(CHAVE, JSON.stringify(todas));
  } catch { /* sem espaço: fica só na memória */ }
}
