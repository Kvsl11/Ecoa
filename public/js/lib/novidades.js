// O que mudou em cada versão do app, em registro técnico e formal (a causa, o que foi alterado e o efeito, com os
// números medidos quando houver; impessoal, sem gíria). A primeira da lista é a versão atual (a mesma do
// VERSION do sw.js: um teste confere). As mudanças ficam disponíveis na tela Novidades.
// Cada item: { tipo: 'novo' | 'melhoria' | 'correcao', texto }. Ficam só as 10 últimas versões (um teste confere):
// ao escrever uma nova, apague a mais antiga. A data é a do Brasil (horário de Brasília), não a do servidor.
export const NOVIDADES = [
  {
    versao: 688, data: '2026-12-20', titulo: "Importação de PDF: vídeo, letra e capa conferidos, partes da liturgia do dia completadas; datas no formato dia/mês/ano; opção \"Manter assim\" na Revisão litúrgica",
    itens: [
      { tipo: 'correcao', texto: "No aplicativo Android, o seletor de arquivos aberto por Importar arquivos usava como filtro o primeiro tipo aceito (texto), e o Google Drive e alguns gerenciadores de arquivos exibiam o PDF desabilitado. Foi incluída no + da Biblioteca a opção \"Repertório em PDF\", cujo seletor aceita somente PDF, o que permite escolher o arquivo também no Google Drive." },
      { tipo: 'correcao', texto: "As datas eram formatadas pelo idioma do aparelho; com o aparelho em inglês dos Estados Unidos, o mês aparecia antes do dia (12/20/2026). As datas passaram a ser exibidas sempre com o dia primeiro (20/12/2026), também em inglês e em espanhol, e o calendário passou a exibir o nome do mês e as iniciais dos dias da semana no idioma do aplicativo. O campo de data da importação de PDF passou a usar o mesmo calendário do aplicativo." },
      { tipo: 'correcao', texto: "O vídeo das músicas importadas do PDF sem correspondência no acervo era o primeiro resultado da busca pelo nome, e algumas recebiam o vídeo de outra música (\"Te Deum\" recebia um canto gregoriano em latim). Passaram a ser feitas duas buscas, pelo nome como canto católico e pelo nome com o início da letra; só é aceito o vídeo com o nome do canto no título, com preferência para o que aparece nas duas buscas e para o que cita a parte da missa, e com penalidade para o de outro tempo litúrgico, o instrumental, o playback e a videoaula. Sem vídeo compatível, a música fica sem vídeo. Com o PDF do grupo, as 8 músicas pesquisadas receberam vídeo com o mesmo canto." },
      { tipo: 'correcao', texto: "A letra sincronizada era procurada pelo nome e pelo artista; nas músicas sem artista, como as importadas do PDF, vinha às vezes a letra de outra música com o mesmo nome, exibida no lugar da letra da música. Quando a música tem letra própria (25 palavras diferentes ou mais), a letra sincronizada passou a ser aceita somente se ao menos 45% das palavras dela estão na letra da música; caso contrário, a letra da própria música é sincronizada com a voz do vídeo. As músicas salvas com a letra de outra música passam por revisão automática, que remove essa letra e a refaz; a sincronizada à mão não é alterada." },
      { tipo: 'correcao', texto: "Ao trocar o vídeo ou a música (áudio) de uma música, a capa encontrada para a gravação anterior permanecia no player e nas listas, e no modo música a capa animada continuava com os quadros do vídeo anterior. Com a troca feita à mão, a capa passou a ser a do vídeo escolhido e deixou de ser substituída automaticamente pela capa do álbum; a capa escolhida pela pessoa é mantida. Nos cantos da Liturgia, nos importados do PDF e nas músicas sem artista cujo vídeo foi encontrado automaticamente, a música escolhida no modo música passou a ser também o vídeo, e a capa animada passou a vir dela." },
      { tipo: 'correcao', texto: "Na importação do PDF só com a letra, quando o canto era encontrado no acervo com a cifra, a música era criada com a cifra e o nome do acervo, às vezes escrito de outra forma. O nome passou a ser o que está no PDF." },
      { tipo: 'melhoria', texto: "Após a importação do PDF, a lista do repertório permanecia com as capas genéricas enquanto os vídeos eram encontrados em segundo plano, até que a tela fosse aberta novamente. A lista passou a ser redesenhada à medida que os vídeos chegam (a cada 3 e ao final), exibindo a capa de cada música." },
      { tipo: 'novo', texto: "Na conferência da importação, o nome do repertório passou a trazer a celebração da data escolhida (\"Missa 20/12/2026 – 4º Domingo do Advento\"), e as partes da missa do dia ausentes no PDF passaram a ser completadas pela liturgia: salmo, aclamação, Santo, Cordeiro de Deus e, quando é cantado, o Glória, além das demais partes com canto do acervo próprio para o dia. É usado o canto do acervo e do Hinário que combina com o dia, como na Missa litúrgica (o salmo somente quando contém o refrão do dia; sem ele, o texto oficial da CNBB, assim como a aclamação); o Santo, o Cordeiro e o Glória somente com a letra em português. Cada parte pode ser desmarcada e entra no lugar dela, na ordem da missa." },
      { tipo: 'novo', texto: "Na Revisão litúrgica do repertório, foi incluído o botão \"Manter assim\": com ele, os erros e as atenções deixam de ser exibidos abertos, e a revisão passa a aparecer fechada, como \"Mantido por você\", enquanto os avisos forem os mesmos; ao mudar uma música, uma parte ou a data, a revisão volta a ser exibida. O botão \"Voltar a mostrar os avisos\" desfaz a escolha." },
      { tipo: 'melhoria', texto: "Verificado em navegador, em 390 px, com o PDF do grupo: opção \"Repertório em PDF\" e seletor só de PDF; datas com o dia primeiro em português, inglês e espanhol; vídeos e capas das músicas importadas; salmo, Santo e Cordeiro completados pela liturgia ao desmarcar os do PDF; \"Manter assim\" na Revisão litúrgica. Pendente: não conferido em aparelho; a troca de capa e de capa animada ao trocar o vídeo e a letra sincronizada recusada foram verificadas apenas pelos testes automatizados." },
    ],
  },
  {
    versao: 687, data: '2026-12-20', titulo: "Importação de repertório em PDF exportado por outro aplicativo de cifras",
    itens: [
      { tipo: 'novo', texto: "Foi incluída a importação do PDF de repertório exportado por outros aplicativos de cifras, pela opção Importar arquivos, que passou a aceitar PDF. O texto de cada página é lido com a posição de cada trecho (pdf.js, carregado apenas nesse momento): cada música é separada pelo título no alto da página, com o tom (\"Key\") e a parte da missa escrita abaixo do título; os nomes dos desenhos dos acordes são descartados; o acorde é posicionado na sílaba sobre a qual aparece; as páginas em duas colunas são lidas na ordem correta; e os PDFs somente com a letra também são aceitos. O PDF não é guardado: apenas as músicas e o repertório extraídos dele." },
      { tipo: 'novo', texto: "O refrão marcado no PDF (\"Chorus\", \"Refrão\", \"Coro\") passou a ser reconhecido como refrão e a estrofe marcada (\"Verse\", \"Estrofe\"), como estrofe; nas músicas sem marcação, o bloco que se repete com a mesma letra é tratado como refrão. Linhas isoladas e curtas, como \"Primeira Parte\" ou \"(4° Domingo do Advento)\", passaram a ser comentários, e não letra." },
      { tipo: 'novo', texto: "Antes da criação, uma tela de conferência apresenta cada música com o tom, a origem (já presente na biblioteca, encontrada no acervo litúrgico ou nova) e a parte da missa, convertida para os nomes do aplicativo (\"Ofertório\" para Apresentação das Oferendas, \"Final\" para Canto Final) e passível de alteração; cada música pode ser retirada, e o nome e a data do repertório podem ser ajustados. Ao confirmar, o repertório é criado na ordem do PDF, com o nome da celebração do dia. A música já existente na biblioteca é reutilizada sem alteração; a música do acervo com o mesmo título e o mesmo início da letra recebe o autor do acervo; as demais ficam apenas no repertório e recebem o vídeo e a capa em segundo plano, exceto o salmo e a aclamação." },
      { tipo: 'melhoria', texto: "Verificado em navegador, em 390 px, em português, inglês e espanhol, com o PDF de repertório enviado pelo grupo (10 músicas, 15 páginas): as 10 músicas, os tons, as partes e os refrões foram reconhecidos, o repertório foi criado com o nome \"Missa 20/12/2026 – 4º Domingo do Advento\" e o vídeo foi encontrado para o Santo. Foram incluídos testes automatizados da leitura. Pendente: não executado em aparelho; a posição dos acordes é aproximada pela largura do texto e pode ficar uma ou duas letras deslocada." },
    ],
  },
  {
    versao: 686, data: '2026-12-20', titulo: "Tradução da letra: cada frase deixa de exibir a tradução duas vezes",
    itens: [
      { tipo: 'correcao', texto: "Com a tradução da letra ligada, cada frase exibia a tradução repetida duas vezes ao abrir uma música cuja tradução já estava guardada no aparelho (uma música traduzida antes, ao voltar a ela ou ao chegar a vez dela na fila). A tradução guardada é obtida de imediato, sem consulta ao tradutor, e a rotina que insere as traduções na letra era executada uma segunda vez dentro da primeira: a remoção das traduções anteriores ocorria antes do carregamento, e as duas execuções inseriam a tradução. A remoção passou a ocorrer depois do carregamento, e cada frase passou a exibir a tradução uma única vez; na primeira tradução de uma música, obtida do tradutor com atraso, o problema não ocorria." },
      { tipo: 'melhoria', texto: "Verificado em navegador com a rotina do aplicativo e uma tradução guardada no aparelho: antes da correção, 2 traduções por frase; depois, 1. Pendente: não conferido em aparelho." },
    ],
  },
  {
    versao: 685, data: '2026-12-20', titulo: "PowerPoint da missa: o modelo do Advento, com a oração do acendimento da vela antes da capa, passa a ser preenchido corretamente",
    itens: [
      { tipo: 'correcao', texto: "O modelo de PowerPoint do Advento passou a trazer, antes da capa, o slide \"Oração Acendimento da Vela (Coroa do Advento)\". O gerador tratava sempre o primeiro slide como capa: escrevia a celebração do dia sobre o texto da oração e mantinha na capa verdadeira o exemplo do modelo e a instrução \"EXCLUIR\" em vermelho. A capa passou a ser localizada pelo slide que contém essa instrução, entre os slides anteriores ao primeiro canto; a oração da Coroa permanece inalterada e os modelos sem esse slide continuam a ser preenchidos como antes." },
      { tipo: 'melhoria', texto: "Verificado com o modelo do Advento enviado pelo grupo (573 slides): as sete partes de canto (Entrada, Coleta fraterna, Hino devocional, Oferendas, Comunhão, Aspersão e Saída), as leituras, o salmo, a aclamação, o evangelista e a capa foram preenchidos nos slides corretos, e foi incluído um teste automatizado para esse caso. Basta enviar o novo modelo em Ajustes → PowerPoint. Pendente: o arquivo gerado não foi aberto no PowerPoint nem no aparelho." },
    ],
  },
  {
    versao: 684, data: '2026-12-07', titulo: "Com a tradução da letra ligada, a frase cantada no Tocando agora passa a ser exibida traduzida",
    itens: [
      { tipo: 'melhoria', texto: "Com a tradução da letra ligada, a frase cantada exibida acima do nome da música no Tocando agora (e enviada ao widget do Android) continuava no idioma original, enquanto no Spotify ela acompanha a tradução. A frase passou a ser exibida no idioma escolhido em Traduzir letra assim que a tradução fica pronta, inclusive no modo Cifra, em que a tradução não aparece na letra; ao desligar a tradução, ou quando a letra já está no idioma escolhido, volta a frase original." },
      { tipo: 'melhoria', texto: "Verificado pelos testes automatizados. Pendente: a frase traduzida não foi conferida em navegador nem em aparelho, pois depende de uma música tocando com a letra sincronizada; a publicação da versão 683 e desta versão no site depende do desbloqueio do GitHub Actions, parado por pendência de cobrança da conta." },
    ],
  },
  {
    versao: 683, data: '2026-12-07', titulo: "Tradução da letra no player, com o idioma escolhido em uma lista e a tradução exibida abaixo de cada frase",
    itens: [
      { tipo: 'novo', texto: "Foi incluída a tradução da letra no player, no mesmo formato do Spotify: o botão de tradução no cartão Letra e a pílula Traduzir abaixo da letra na tela toda abrem a lista Traduzir letra, com Desligada e 20 idiomas (entre eles português, inglês, espanhol, italiano, francês, alemão e latim), nomeados no idioma do aplicativo. Com um idioma escolhido, cada frase passa a exibir a tradução logo abaixo, em letra menor, acompanhando o destaque da letra sincronizada; enquanto a tradução é obtida, uma faixa animada ocupa o lugar de cada tradução. O idioma escolhido fica guardado e vale para as demais músicas. Na letra na tela toda, o botão de compartilhar passou para o canto inferior direito, ao lado do botão de reprodução." },
      { tipo: 'melhoria', texto: "A tradução é obtida do serviço aberto do Google Tradutor, com as frases repetidas enviadas uma única vez, e fica guardada no aparelho (as 80 letras mais recentes), sem alterar a música salva: a mesma letra é exibida traduzida de imediato e sem internet. Quando a letra já está no idioma escolhido, nenhuma tradução é exibida; em caso de falha, um aviso é exibido acima da letra e um novo toque em Traduzir repete a tentativa. Ao escolher um idioma no modo Cifra, a tela passa para o modo Letra." },
      { tipo: 'melhoria', texto: "Verificado em navegador, em 390 px, nos três idiomas do aplicativo, com a resposta do tradutor simulada: a lista, a faixa de carregamento, a tradução abaixo das frases no cartão e na tela toda e a pílula com o nome do idioma. Pendente: a resposta real do Google Tradutor não foi obtida neste ambiente (o serviço recusou as consultas do servidor de testes) e o recurso não foi executado em aparelho." },
    ],
  },
  {
    versao: 682, data: '2026-11-15', titulo: "Música criada dentro de um repertório deixa de entrar nas Músicas curtidas; salvar uma música deixa de iniciar o download",
    itens: [
      { tipo: 'correcao', texto: "A música criada do zero a partir de um repertório ou de uma playlist (pelo Criar música da lista, pelo Criar do zero do Adicionar e da fila) era gravada sem a marca de música apenas do repertório e passava a aparecer nas Músicas curtidas. A música criada desse modo passou a ficar apenas no repertório ou na playlist; o + continua a colocá-la nas Músicas curtidas. O download dessas músicas também as mantém apenas no repertório. As músicas criadas antes desta versão permanecem nas Músicas curtidas, pois a origem delas não fica registrada, e podem ser retiradas pelo ✓ sem sair do repertório." },
      { tipo: 'correcao', texto: "Toda música nova (salva nas Músicas curtidas, adicionada a uma playlist ou a um repertório) entrava na fila de download cerca de 2,5 s depois, pela opção Baixar ao salvar, ligada por padrão. O download automático foi removido, junto com a opção em Ajustes → Downloads e internet: o download passou a começar apenas pelo botão de baixar a lista inteira (Músicas curtidas, playlist ou repertório) ou pelo Baixar da própria música (⋮ ou a seta). Os downloads já pedidos e incompletos continuam a ser retomados." },
      { tipo: 'melhoria', texto: "Pendente: não executado em aparelho; conferido pelos testes automatizados." },
    ],
  },
  {
    versao: 681, data: '2026-11-15', titulo: "PDF e PowerPoint passam a ser criados no aplicativo Android; idioma do aplicativo passa a ser escolhido em Ajustes",
    itens: [
      { tipo: 'correcao', texto: "No aplicativo Android, tocar em Gerar PDF ou em Gerar PowerPoint (no modelo do grupo ou simples) não produzia arquivo nem aviso. A causa não era a revisão litúrgica, que apenas indica e não participa da geração: o WebView do Android não executa a impressão do navegador (window.print) nem grava o arquivo de um link de download. O PDF passou a ser aberto pela impressão do Android, com a opção \"Salvar como PDF\", e o PowerPoint, o backup da biblioteca, o repertório em arquivo e o MusicXML passaram a ser gravados na pasta Downloads do aparelho; o PowerPoint é aberto em seguida no aplicativo de apresentações instalado. Disponível mediante atualização do aplicativo." },
      { tipo: 'melhoria', texto: "No aplicativo Android ainda não atualizado, o toque nesses botões continuava sem efeito. Foi incluído o aviso \"Atualize o aplicativo\", com atalho para Ajustes → Sobre, exibido quando a versão instalada não possui a gravação de arquivos ou a impressão." },
      { tipo: 'novo', texto: "O idioma do aplicativo era definido apenas pelo idioma do aparelho. Foi incluída a opção Idioma em Ajustes → Aparência, com Automático (o idioma do aparelho, como antes), Português, English e Español; a escolha fica guardada no aparelho, é aplicada de imediato e vale também para a tela de entrada, as datas e os números." },
      { tipo: 'melhoria', texto: "Verificado em navegador, em 390 px, simulando o aplicativo: o PDF acionou a impressão nativa e o PowerPoint foi entregue à gravação nativa mesmo com erro apontado pela revisão litúrgica; a troca de idioma foi conferida nos três idiomas. Pendente: a parte nativa (gravação na pasta Downloads e impressão do Android) não foi compilada nem executada em aparelho; a montagem do APK é feita pelo workflow Android. O pacote dos downloads (\"ecoa-downloads\") continua sem gravação no aplicativo Android." },
    ],
  },
  {
    versao: 680, data: '2026-11-12', titulo: "Tablet: com música tocando, a página deixa de montar todos os quadros na linha principal; ouvintes das fileiras deixam de se acumular",
    itens: [
      { tipo: 'correcao', texto: "No tablet, com o painel \"Tocando agora\" aberto, a conferência do lugar do vídeo pedia um quadro novo a cada quadro, mesmo sem nada a mover. Com a capa animada do painel, exclusiva do tablet, isso obrigava a página a recalcular o estilo, refazer o teste de toque e entregar a tela a cada quadro, com a tela parada, concorrendo com cada toque. A conferência com o vídeo já no lugar passou a um temporizador de 125 ms, acordado de imediato por toque, troca de tela, giro e tela cheia. Medido em navegador, em 1600 × 1068 px com o processador 4 vezes mais lento, em 4 s de música tocando e tela parada: os quadros montados na linha principal caíram de 236 para 57, os recálculos de estilo de 237 para 57 e os testes de toque de 283 para 101." },
      { tipo: 'correcao', texto: "Cada fileira horizontal exibida (Início, busca, artista) registrava na janela um par de ouvintes de movimento do ponteiro que nunca era removido: a cada visita ao Início, mais ouvintes eram executados a cada movimento do dedo, e cada um mantinha na memória a fileira antiga com as capas dela. Foi adotado um único par de ouvintes para todas as fileiras. Em uma rolagem de teste após cinco trocas de tela, eram 1.080 chamadas desses ouvintes." },
      { tipo: 'melhoria', texto: "Em telas de toque, as fileiras deixaram de ser medidas ao aparecer: a medição serve apenas às setas exibidas com mouse e forçava o cálculo antecipado da tela a cada abertura do Início." },
      { tipo: 'melhoria', texto: "Verificado em navegador que o vídeo continua no lugar correto no painel, no modo vídeo, no painel expandido e no mini player do celular. Pendente: não executado no Xiaomi Pad 7; a medição foi feita em navegador com o formato de tela do tablet e não reproduz a placa gráfica nem a taxa de 144 Hz do aparelho." },
    ],
  },
  {
    versao: 679, data: '2026-11-12', titulo: "Músicas adicionadas ao repertório ou à playlist deixam de entrar nas Músicas curtidas; a prévia da lista compartilhada passa a exibir as capas do aparelho e a barra começa do zero",
    itens: [
      { tipo: 'correcao', texto: "A música ainda não salva, adicionada a um repertório ou a uma playlist (pelo botão de repertório na página da música, pelo Adicionar do repertório, da playlist e da fila, pela troca do canto no repertório, pelo Salvar de uma lista recebida e pelo pedido ao Lúmen), era salva também na biblioteca e passava a aparecer nas Músicas curtidas. Essas músicas passaram a ficar apenas no repertório ou na playlist, como os cantos do \"Montar repertório\"; o + continua a colocá-las nas Músicas curtidas. A música cancelada antes de escolher o repertório deixou de ficar guardada." },
      { tipo: 'correcao', texto: "Tirar das Músicas curtidas uma música que está em algum repertório ou playlist a apagava também de lá, após uma confirmação. A música passou a sair apenas das Músicas curtidas e a permanecer no repertório ou na playlist; as músicas que já estavam no aparelho podem ser retiradas das Músicas curtidas desse modo, pois a origem delas não fica registrada." },
      { tipo: 'correcao', texto: "Na prévia da playlist ou do repertório compartilhado, ao passar para o trecho seguinte, a barra de progresso da nova música aparecia com o tempo em que o trecho anterior havia parado, e a barra da música anterior voltava deslizando até o início. A causa era o evento de tempo do áudio anterior, ainda na fila, ser aplicado à nova música, somado à animação da largura. O tempo passou a ser aplicado apenas ao áudio do trecho atual, o áudio anterior é descarregado ao trocar de música e a barra é zerada sem animação: a nova música começa com a barra no início." },
      { tipo: 'correcao', texto: "O link da playlist e do repertório levava apenas o nome, o artista, a parte da missa e o vídeo de cada música. Na prévia, as faixas exibiam o quadro do vídeo e o topo exibia um mosaico montado com as capas encontradas pela busca, diferente da capa da lista no aparelho de quem enviou. O link passou a levar a capa de cada música (a da Deezer reduzida ao código da imagem) e a capa escolhida para a lista (a foto do aparelho reduzida a 160 × 160 px); a prévia exibe a mesma capa da lista ou, sem ela, o mesmo mosaico das quatro primeiras capas, e as faixas exibem a capa do álbum. As faixas sem capa no link recebem a capa do álbum procurada na Deezer e no iTunes, sem alterar o topo. Um link com 60 músicas com capa da Deezer ficou abaixo de 4.000 caracteres; os links antigos continuam sendo abertos." },
      { tipo: 'melhoria', texto: "Verificado em navegador, em 390 px: a prévia exibiu a capa da lista e a capa do álbum nas faixas; ao trocar de faixa, a barra da música anterior foi zerada de imediato e a da nova começou em 0. Pendente: a inclusão nas Músicas curtidas e a prévia não foram executadas em aparelho." },
    ],
  },
];

// A primeira versão de cada mês. O número mostrado ("2026.10.31-383") é a data da versão e quantas versões o mês já
// teve: recomeça do 1 quando o mês vira. O número de verdade (o do sw.js, que atualiza o app) continua subindo sempre.
// Ao publicar a primeira versão de um mês novo, acrescente aqui o mês com o número dela (um teste confere).
// (outubro de 2026: o app começou nele, na versão 1; novembro começou na 384)
export const PRIMEIRA_DO_MES = { '2026-10': 1, '2026-11': 384, '2026-12': 683 };
export function versaoMostrada(versao, data) {
  const d = String(data || '');
  const primeira = PRIMEIRA_DO_MES[d.slice(0, 7)] ?? 1;
  return `${d.replaceAll('-', '.')}-${Number(versao) - primeira + 1}`;
}
// a versão do app como aparece nos Ajustes e nas Novidades
export const APP_VERSAO = versaoMostrada(NOVIDADES[0].versao, NOVIDADES[0].data);

// as versões que a pessoa ainda não viu (mais nova primeiro); sem nenhuma vista ainda, só a atual
export function novidadesNaoVistas(vista) {
  const v = Number(vista) || 0;
  if (!v) return NOVIDADES.slice(0, 1);
  return NOVIDADES.filter((n) => n.versao > v);
}

// O aviso de versão nova do app de Android: as novidades do APK publicado (Ecoa-versao.json, que o robô monta com as
// novidades que vão dentro dele) que o app instalado ainda não tem. webInstalada: a primeira versão das novidades do
// app instalado. O arquivo de antes, sem as novidades, não mostra nada (antes apareciam as do app instalado, antigas)
export function novidadesQueChegam(publicada, webInstalada = NOVIDADES[0]?.versao) {
  return (Array.isArray(publicada?.novidades) ? publicada.novidades : [])
    .filter((n) => Number(n?.versao) > Number(webInstalada || 0) && n.titulo);
}

// Em qual versão do app de Android cada novidade chegou: historico = [{ codigo, nome, web }] (os APKs que o app
// conhece: os que ele mesmo já foi e os que o robô publicou), web = a primeira versão das novidades que o APK trouxe.
// A novidade v chegou no primeiro APK com web >= v, desde que o APK anterior a ele (conhecido) ainda não a tivesse;
// sem saber o anterior, não dá para dizer: null (a tela mostra só a data, nunca um número errado)
export function versaoDoAppDaNovidade(v, historico = []) {
  const l = historico.filter((h) => Number(h?.codigo) && Number(h.web)).sort((a, b) => a.codigo - b.codigo);
  const i = l.findIndex((h) => Number(h.web) >= Number(v));
  return i > 0 && Number(l[i - 1].web) < Number(v) ? String(l[i].nome) : null;
}
