// Lê um PDF de repertório exportado por outro app de cifras (uma música por página ou mais: o título grande no alto,
// "Key: C" à direita e, logo abaixo, a parte da missa — Entrada, Salmo, Comunhão…; depois os desenhos dos acordes e a
// cifra, com o acorde em cima da sílaba, às vezes em duas colunas) e devolve cada música em ChordPro, com o título, o
// tom e a parte. O PDF em si não fica guardado: só o que se tira dele.
//
// Recebe o texto de cada página com a posição de cada pedaço, como o pdf.js entrega (getTextContent):
//   paginas: [{ largura, altura, itens: [{ str, x, y (de cima para baixo), w, tam (tamanho da fonte), fonte }] }]
// medir(texto, tam), opcional: a largura do texto (no navegador, pelo canvas), para pôr o acorde na sílaba certa; sem
// ela, a largura de cada letra é a média da linha.
//
// O refrão: o marcado no PDF ("Chorus", "Refrão", "Coro"…) e, nas músicas sem marcação, o bloco que se repete igual.

const ACORDE = /^\(?[A-G](?:#|b|♯|♭)?(?:m|M|maj|min|dim|aug|sus|add|º|°|\+|-|[0-9]|\(|\))*(?:\/[A-G](?:#|b|♯|♭)?)?\)?$/;
export const ehAcorde = (s) => ACORDE.test(s);
const ehLinhaDeAcordes = (texto) => {
  const ps = texto.trim().split(/\s+/).filter(Boolean);
  return ps.length > 0 && ps.every(ehAcorde);
};

// as marcações de parte que os apps escrevem (em inglês ou em português)
const ROTULOS = [
  [/^(chorus|refr[aã]o|refrain|coro|r\.?)$/i, 'chorus'],
  [/^(verse|estrofe|verso)$/i, 'verse'],
  [/^(bridge|ponte)$/i, 'bridge'],
  [/^(pre-?chorus|pr[eé]-?refr[aã]o|intro|introdu[cç][aã]o|outro|final|solo|interl[uú]dio|interlude|tag|ending|coda)$/i, 'comment'],
];
function rotuloDe(texto) {
  const t = texto.trim().replace(/:$/, '').replace(/\s*\d+$/, '');
  for (const [re, tipo] of ROTULOS) if (re.test(t)) return tipo;
  return null;
}

// tira acentos, acordes e tudo que não é letra: "tu__-u_a" e "tu- - u-a" ficam iguais
export const chaveDoTexto = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, '');

const mediana = (xs) => {
  const v = [...xs].sort((a, b) => a - b);
  return v.length ? v[Math.floor(v.length / 2)] : 0;
};

// junta os pedaços na mesma altura numa linha (da esquerda para a direita)
function emLinhas(itens) {
  const linhas = [];
  for (const it of [...itens].sort((a, b) => a.y - b.y || a.x - b.x)) {
    const l = linhas.find((x) => Math.abs(x.y - it.y) <= 2);
    if (l) l.itens.push(it); else linhas.push({ y: it.y, itens: [it] });
  }
  for (const l of linhas) {
    l.itens.sort((a, b) => a.x - b.x);
    // (os pedaços colados, sem espaço entre eles no PDF, continuam colados: "Dai-n" + "-os")
    let texto = '';
    l.itens.forEach((it, k) => {
      const ant = l.itens[k - 1];
      it.ini = texto.length + (ant && it.x - (ant.x + ant.w) > it.tam * 0.15 && !/\s$/.test(texto) && !/^\s/.test(it.str) ? 1 : 0);
      texto += (it.ini > texto.length ? ' ' : '') + it.str;
    });
    l.texto = texto.replace(/\s+/g, ' ').trim();
    l.bruto = texto;
    l.x = l.itens[0].x;
    l.tam = Math.max(...l.itens.map((i) => i.tam));
  }
  return linhas.sort((a, b) => a.y - b.y);
}

// cada acorde da linha de acordes, com a posição (um pedaço pode ter mais de um acorde: reparte pela largura)
function acordesDaLinha(l) {
  const out = [];
  for (const it of l.itens) {
    const s = it.str;
    const porLetra = s.length ? it.w / s.length : 0;
    for (const m of s.matchAll(/\S+/g)) out.push({ nome: m[0], x: it.x + m.index * porLetra });
  }
  return out;
}

// põe os acordes na letra pela posição: o acorde vai na letra que está embaixo do começo dele
function juntarAcordes(acordes, letra, medir) {
  const s = letra.bruto;
  const n = s.length;
  // a posição (x) de cada letra da linha, pedaço por pedaço
  const xs = new Array(n + 1);
  for (const it of letra.itens) {
    const m = it.str.length;
    const escala = medir && m && medir(it.str, it.tam) > 0 ? it.w / medir(it.str, it.tam) : 0;
    for (let j = 0; j <= m; j++) xs[it.ini + j] = it.x + (escala ? medir(it.str.slice(0, j), it.tam) * escala : (it.w / Math.max(1, m)) * j);
  }
  for (let i = 0; i <= n; i++) if (xs[i] === undefined) xs[i] = i ? xs[i - 1] : letra.x;
  const pos = acordes.map((a) => {
    if (a.x <= xs[0]) return { ...a, i: 0 };
    if (a.x >= xs[n]) return { ...a, i: n, fim: a.x - xs[n] };
    let melhor = 0;
    let dist = Infinity;
    for (let i = 0; i <= n; i++) {
      const d = Math.abs(xs[i] - a.x);
      if (d < dist) { dist = d; melhor = i; }
    }
    return { ...a, i: melhor };
  });
  let out = '';
  let k = 0;
  for (let i = 0; i <= n; i++) {
    while (k < pos.length && pos[k].i === i) {
      // (o acorde depois do fim da letra fica separado por um espaço, como no PDF)
      if (pos[k].i === n && pos[k].fim > 2 && !/\s$/.test(out)) out += ' ';
      out += `[${pos[k].nome}]`;
      k++;
    }
    if (i < n) out += s[i];
  }
  return out.replace(/\s+/g, ' ').trim();
}

// separa o cabeçalho de cada página nova de música (título, tom, parte) do corpo
function cabecalho(linhas, pagina, corpo) {
  const topo = pagina.altura * 0.16;
  const iTitulo = linhas.findIndex((l) => l.y < topo && l.tam >= corpo * 1.4 && !/^key\s*:/i.test(l.texto));
  if (iTitulo < 0) return null;
  const titulo = linhas[iTitulo];
  const usadas = new Set([titulo]);
  let tom = '';
  for (const l of linhas) {
    if (l.y >= topo) break;
    const m = /(?:^|\s)key\s*:\s*([A-G][#b]?m?)\b/i.exec(l.texto);
    if (m) {
      tom = m[1];
      // (o "Key:" pode estar na mesma linha do título: fica só o título)
      if (l === titulo) titulo.texto = titulo.itens.filter((i) => !/key\s*:/i.test(i.str)).map((i) => i.str).join(' ').replace(/\s*key\s*:.*$/i, '').trim();
      else usadas.add(l);
    }
  }
  // a parte: a linha menor logo embaixo do título
  const sub = linhas.find((l) => !usadas.has(l) && l.y > titulo.y && l.y - titulo.y <= corpo * 2.8 && l.tam < titulo.tam && !ehLinhaDeAcordes(l.texto));
  if (sub) usadas.add(sub);
  return { titulo: titulo.texto.trim(), tom, parte: sub ? sub.texto.trim() : '', usadas, fim: Math.max(...[...usadas].map((l) => l.y)) };
}

// duas colunas: quando há letra começando depois do meio da página (e também na metade da esquerda)
function colunas(linhas, pagina) {
  const letra = linhas.flatMap((l) => l.itens).filter((i) => i.str.trim() && !ehLinhaDeAcordes(i.str));
  const direita = letra.filter((i) => i.x > pagina.largura * 0.4);
  const esquerda = letra.filter((i) => i.x < pagina.largura * 0.3);
  if (!direita.length || !esquerda.length || direita.length < 2) return [linhas];
  const corte = Math.min(...direita.map((i) => i.x)) - 4;
  const itens = linhas.flatMap((l) => l.itens);
  return [emLinhas(itens.filter((i) => i.x < corte)), emLinhas(itens.filter((i) => i.x >= corte))];
}

// as linhas de cada página (sem cabeçalho e número da página), em ordem de leitura, com as músicas separadas
function musicasCruas(paginas) {
  const todos = paginas.flatMap((p) => p.itens).filter((i) => i.str.trim());
  const corpo = mediana(todos.map((i) => i.tam)) || 12;
  const musicas = [];
  let atual = null;
  paginas.forEach((pagina, np) => {
    let linhas = emLinhas(pagina.itens.filter((i) => i.str.trim()));
    // o número da página, sozinho no rodapé
    linhas = linhas.filter((l) => !(l.y > pagina.altura * 0.9 && /^\d{1,3}$/.test(l.texto)));
    const cab = cabecalho(linhas, pagina, corpo);
    if (cab) {
      atual = { titulo: cab.titulo, tom: cab.tom, parte: cab.parte, linhas: [], comeco: true };
      musicas.push(atual);
      linhas = linhas.filter((l) => !cab.usadas.has(l) && l.y > cab.fim);
    }
    if (!atual) { atual = { titulo: '', tom: '', parte: '', linhas: [], comeco: true }; musicas.push(atual); }
    colunas(linhas, pagina).forEach((col, nc) => {
      col.forEach((l, i) => atual.linhas.push({ ...l, pagina: np, coluna: nc, quebra: i === 0 }));
    });
  });
  return { musicas, corpo };
}

// as linhas viram blocos: acorde em cima de letra vira uma linha ChordPro; espaço maior, página ou coluna nova e
// marcação ("Chorus") começam outro bloco
function blocosDe(cru, corpo, medir) {
  const ls = cru.linhas;
  const blocos = [];
  let bloco = null;
  let ultimaY = null;
  let viuLetra = false;
  let marcado = false; // a marcação ("Chorus") vale para o bloco que vem logo depois dela
  const novo = (tipo = '', rotulo = '') => {
    if (marcado && bloco && !bloco.linhas.length) { marcado = false; return; }
    marcado = false;
    bloco = { tipo, rotulo, linhas: [], marcado: Boolean(tipo) };
    blocos.push(bloco);
  };
  for (let i = 0; i < ls.length; i++) {
    const l = ls[i];
    const prox = ls[i + 1];
    const separado = l.quebra || ultimaY === null || l.y - ultimaY > corpo * 1.9;
    const r = rotuloDe(l.texto);
    if (r && l.itens.length <= 2) {
      if (r === 'comment') { novo('comment', l.texto.replace(/:$/, '')); bloco = null; } else { novo(r, ''); marcado = true; }
      ultimaY = l.y;
      continue;
    }
    if (ehLinhaDeAcordes(l.texto)) {
      const comLetra = prox && !prox.quebra && prox.coluna === l.coluna && prox.pagina === l.pagina && prox.y - l.y <= corpo * 1.7
        && !ehLinhaDeAcordes(prox.texto) && !rotuloDe(prox.texto);
      // os nomes dos desenhos dos acordes, no alto da primeira página: longe da linha seguinte
      if (!viuLetra && !comLetra && (!prox || prox.y - l.y > corpo * 5 || prox.pagina !== l.pagina)) continue;
      if (separado || !bloco) novo();
      if (comLetra) {
        bloco.linhas.push(juntarAcordes(acordesDaLinha(l), prox, medir));
        viuLetra = true;
        ultimaY = prox.y;
        i++;
      } else {
        bloco.linhas.push(acordesDaLinha(l).map((a) => `[${a.nome}]`).join(' '));
        ultimaY = l.y;
      }
      continue;
    }
    viuLetra = true;
    if (separado || !bloco) novo();
    bloco.linhas.push(l.texto);
    ultimaY = l.y;
  }
  return blocos.filter((b) => b.tipo === 'comment' || b.linhas.length);
}

const soLetra = (linha) => linha.replace(/\[[^\]]*\]/g, '');

// o tipo de cada bloco: o marcado no PDF; sem marcação, o bloco que se repete igual é o refrão. Uma linha sozinha,
// curta e sem acorde ("Primeira Parte") ou entre parênteses ("(4° Domingo do Advento)") vira um comentário
function classificar(lista) {
  let blocos = lista;
  const marcada = blocos.some((b) => b.tipo === 'chorus');
  const conta = new Map();
  for (const b of blocos) if (b.tipo !== 'comment') { const k = chaveDoTexto(b.linhas.map(soLetra).join(' ')); conta.set(k, (conta.get(k) || 0) + 1); }
  const iguais = blocos.filter((b) => b.tipo !== 'comment').length > 1 && conta.size === 1;
  for (const b of blocos) {
    if (b.tipo) continue;
    if (b.linhas.length === 1 && !/\[/.test(b.linhas[0])) {
      const t = b.linhas[0].trim();
      if (/^\(.*\)$/.test(t) || (t.split(/\s+/).length <= 3 && !/[,.;:!?]/.test(t))) { b.tipo = 'comment'; b.rotulo = t.replace(/^\((.*)\)$/, '$1'); continue; }
    }
    const k = chaveDoTexto(b.linhas.map(soLetra).join(' '));
    b.tipo = !marcada && !iguais && k && conta.get(k) > 1 ? 'chorus' : 'verse';
  }
  // dois refrões seguidos (sem marcação) são um refrão só
  blocos = blocos.filter((b, i) => {
    const ant = blocos.slice(0, i).reverse().find((x) => !x.removido);
    if (b.tipo === 'chorus' && !b.marcado && ant?.tipo === 'chorus' && !ant.marcado) { ant.linhas.push(...b.linhas); b.removido = true; return false; }
    return true;
  });
  // cada linha um bloco (o PDF pula linha entre todas): junta as seguidas do mesmo tipo
  const normais = blocos.filter((b) => b.tipo !== 'comment');
  if (normais.length >= 4 && normais.filter((b) => b.linhas.length === 1).length >= normais.length * 0.7) {
    const juntos = [];
    for (const b of blocos) {
      const ant = juntos[juntos.length - 1];
      if (ant && ant.tipo === b.tipo && b.tipo !== 'comment' && !ant.marcado) ant.linhas.push(...b.linhas);
      else juntos.push({ ...b, linhas: [...b.linhas] });
    }
    return juntos;
  }
  return blocos;
}

function chordProDe(m, blocos) {
  const out = [`{title: ${m.titulo.replace(/[{}]/g, '')}}`];
  if (m.tom) out.push(`{key: ${m.tom}}`);
  if (m.parteFinal) out.push(`{x_parte: ${m.parteFinal.replace(/[{}]/g, '')}}`);
  for (const b of blocos) {
    out.push('');
    if (b.tipo === 'comment') { out.push(`{comment: ${b.rotulo.replace(/[{}]/g, '')}}`); continue; }
    out.push(`{start_of_${b.tipo}}`, ...b.linhas, `{end_of_${b.tipo}}`);
  }
  return out.join('\n') + '\n';
}

// as músicas do PDF: [{ titulo, tom, parte, chordpro, comAcordes, refroes }]
export function lerMusicasDoPdf(paginas, { medir } = {}) {
  const { musicas, corpo } = musicasCruas(paginas || []);
  return musicas.map((m) => {
    const blocos = classificar(blocosDe(m, corpo, medir));
    const texto = blocos.flatMap((b) => b.linhas).join('\n');
    // (a "parte" igual ao título, como "Vocação" embaixo de "Vocação", não é uma parte da missa)
    const parte = m.parte && chaveDoTexto(m.parte) === chaveDoTexto(m.titulo) ? '' : m.parte;
    return {
      titulo: m.titulo || 'Música importada',
      tom: m.tom,
      parte,
      chordpro: chordProDe({ ...m, titulo: m.titulo || 'Música importada', parteFinal: parte }, blocos),
      comAcordes: /\[[A-G]/.test(texto),
      refroes: blocos.filter((b) => b.tipo === 'chorus').length,
    };
  }).filter((m) => m.chordpro.split('\n').some((l) => l && !l.startsWith('{')));
}
