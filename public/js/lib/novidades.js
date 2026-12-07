// O que mudou em cada versão do app, em registro técnico e formal (a causa, o que foi alterado e o efeito, com os
// números medidos quando houver; impessoal, sem gíria). A primeira da lista é a versão atual (a mesma do
// VERSION do sw.js: um teste confere). As mudanças ficam disponíveis na tela Novidades.
// Cada item: { tipo: 'novo' | 'melhoria' | 'correcao', texto }. Ficam só as 10 últimas versões (um teste confere):
// ao escrever uma nova, apague a mais antiga. A data é a do Brasil (horário de Brasília), não a do servidor.
export const NOVIDADES = [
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
  {
    versao: 678, data: '2026-11-12', titulo: "Compartilhar playlist e repertório: cartão nítido e folha que cresce ao ser puxada, como a da música",
    itens: [
      { tipo: 'correcao', texto: "Na folha de compartilhar da playlist e do repertório, o cartão era exibido com 50% de opacidade e reduzido, como os cartões laterais do carrossel da música, e parecia embaçado; ao puxar a folha para cima, o cartão não crescia e os destinos não ficavam no pé. A folha passou a usar o mesmo comportamento da folha da música: o cartão aparece inteiro e nítido, centralizado, e, com a folha puxada, ocupa a altura disponível, com as cores e os destinos embaixo. Verificado em navegador nas larguras de celular (390 px) e de tablet (800 px), com a folha normal e puxada." },
      { tipo: 'melhoria', texto: "Pendente: não executado em aparelho." },
    ],
  },
  {
    versao: 677, data: '2026-11-12', titulo: "Lúmen, convite e mensagens do baixador passam a seguir o idioma do aparelho; a tradução das notificações e do compartilhar passa a ser conferida por teste",
    itens: [
      { tipo: 'correcao', texto: "O Lúmen (Gemini) era instruído a responder sempre em português do Brasil, no celular, no servidor e na conversa ao vivo, e a leitura em voz alta usava a voz em português mesmo com o aparelho em inglês ou espanhol. A resposta, a leitura em voz alta e a voz do aparelho passaram a seguir o idioma do aparelho (português do Brasil, inglês ou espanhol; os demais idiomas ficam em inglês, como o aplicativo). No servidor do computador, a mudança vale após a atualização do servidor." },
      { tipo: 'correcao', texto: "O cartão de reserva do convite, desenhado pelo Android, e o texto que o acompanha estavam fixos em português; passaram a ser lidos dos textos do aplicativo nos três idiomas. Os erros do baixador do celular que ainda não tinham tradução (vídeo longo demais e envio só do áudio) foram incluídos nos dicionários e aparecem traduzidos na notificação de download. Disponível mediante atualização do aplicativo." },
      { tipo: 'melhoria', texto: "Foi incluído um teste que lê no código todos os textos das notificações e os que passam pela tradução fora da tela (o texto de compartilhar, os cartões desenhados, os avisos do sistema) e falha quando algum deles não existe em inglês ou em espanhol. Na conferência atual, todos os textos estão traduzidos; em teste em navegador, o texto copiado ao compartilhar um repertório saiu como \"Setlist · 9 songs · Sun, 11/15/2026\" em inglês e \"Repertorio · 9 canciones · dom, 15/11/2026\" em espanhol, com os nomes das músicas mantidos como foram escritos." },
      { tipo: 'melhoria', texto: "Pendente: a conversa com o Lúmen e a leitura em voz alta não foram executadas em aparelho; o cartão nativo do convite não foi gerado em aparelho." },
    ],
  },
  {
    versao: 676, data: '2026-11-12', titulo: "Cantos da Liturgia passam a vir prontos, com vídeo e capa; o link da playlist e do repertório toca prévias de 30 s e só abre no aplicativo",
    itens: [
      { tipo: 'correcao', texto: "O \"Montar repertório\" e o \"Montar playlist\" da Liturgia (Missa litúrgica e Missa popular: acervo litúrgico, Hinário da CNBB, Cindy Ferrarezi e Músicas para Missa) salvavam cada canto apenas com a cifra; a playlist procurava só o vídeo. A maioria ficava sem capa e, aberta, sem música, sendo preciso escolher um vídeo manualmente. Cada canto passou a receber o mesmo preparo das músicas da Busca: o vídeo procurado pelo nome e pelo autor (no acervo e no Hinário, como canto litúrgico), a capa do vídeo ou a do álbum quando o autor é conhecido, o áudio oficial e a letra sincronizada, três cantos por vez, com o progresso no botão. O mesmo vale para o canto trocado no repertório e para o canto salvo sem vídeo ao ser aberto (no máximo uma vez por semana) ou ao abrir o repertório. Os cantos já salvos assim passam pela revisão automática. Em teste em navegador, com a busca do YouTube simulada, três cantos da Cindy Ferrarezi sem vídeo receberam o vídeo em 5 segundos ao abrir o repertório. O texto oficial da CNBB (leituras e salmo do dia) permanece como está." },
      { tipo: 'novo', texto: "A prévia do link de uma playlist ou de um repertório passou a tocar o trecho de 30 segundos de cada música ao toque: o do Deezer e, sem ele, o do iTunes; sem os dois (caso de muitos cantos de missa), 30 segundos do próprio vídeo. Ao fim do trecho, a próxima música começa; a música sem trecho e sem vídeo é indicada como \"Prévia indisponível\". As capas ausentes são obtidas do Deezer ou do iTunes, completando também o mosaico do topo. O botão do rodapé passou a \"Ouvir completa no app\"." },
      { tipo: 'melhoria', texto: "No navegador, os links compartilhados (de música, playlist e repertório) passaram a abrir sempre a prévia com o convite para o aplicativo, também para quem tem a conta na web; a música e a lista completas só abrem no aplicativo Android. Dentro do aplicativo, o comportamento é o mesmo de antes." },
      { tipo: 'melhoria', texto: "Pendente: verificado em navegador, com o Deezer, o iTunes e a busca do YouTube simulados (o ambiente de teste não alcança esses serviços); não executado em aparelho." },
    ],
  },
  {
    versao: 675, data: '2026-11-12', titulo: "Link compartilhado passa a levar ao aplicativo, e não à entrada pela web; playlist e repertório ganham o compartilhamento com cartão",
    itens: [
      { tipo: 'melhoria', texto: "Na prévia do link de uma música aberta no navegador, o botão \"Ouvir completa\" levava à entrada com a conta pela web. O botão passou a \"Ouvir no app\": no navegador do Android, abre o aplicativo instalado na música; sem o aplicativo, inicia o download do APK publicado no site do Ecoa no GitHub e exibe os passos (baixar, instalar e voltar para abrir o link no aplicativo, onde a pessoa entra com a conta). Nos navegadores internos de outros aplicativos, o mesmo, com a indicação de abrir o link no Chrome caso o download não comece. No iPhone e no computador, como o aplicativo é exclusivo do Android, é exibido o código QR do download para um celular Android. A entrada pela web deixou de ser oferecida no link." },
      { tipo: 'novo', texto: "O compartilhamento de playlist e de repertório enviava apenas o texto com a lista. Passou a abrir a mesma folha do compartilhamento da música, com um cartão em formato vertical (1080 × 1920 px, salvo em 2160 × 3840 px): a capa da lista ou o mosaico das capas das primeiras músicas, o tipo, o nome, a quantidade de músicas com a duração ou a data, e as sete primeiras músicas com a capa, a parte da missa e o artista, seguidas de \"+ N músicas\". Há quatro cores e os destinos Copiar link, WhatsApp, Instagram, Telegram, Facebook, X, Copiar lista, Salvar imagem e Mais." },
      { tipo: 'novo', texto: "O link enviado abre a prévia da lista: sem a conta, a capa, o nome, o resumo, as músicas e o botão \"Abrir no app\", com o mesmo caminho de download do aplicativo; com a conta, a lista na tela, com cada música abrindo ao toque e o botão \"Salvar na biblioteca\", que reúne as músicas já salvas e traz as demais pelo nome. O link leva até 60 músicas, comprimidas (60 músicas em menos de 1.200 caracteres), e o aplicativo Android passou a abrir os links ecoa://lista. Disponível mediante atualização do aplicativo." },
      { tipo: 'melhoria', texto: "Pendente: verificado em navegador, em 390 px, em português, inglês e espanhol, nos perfis de Android e de iPhone, com o retorno pela página de reserva simulado; a abertura do aplicativo instalado pelo link e a instalação do APK não foram executadas em aparelho." },
    ],
  },
  {
    versao: 674, data: '2026-11-12', titulo: "Downloads conferidos no aparelho: a música só aparece como baixada com os arquivos guardados; repertório ganha os botões da playlist",
    itens: [
      { tipo: 'correcao', texto: "A música era exibida como baixada, com a seta verde, apenas pela marcação guardada nela, sem conferência dos arquivos no aparelho. Com o arquivo apagado (dados do aplicativo limpos, falta de espaço, gravação interrompida) ou apenas marcado por outra música com o mesmo vídeo, a seta verde permanecia, o botão \"Baixar\" considerava a música já baixada e nada era reproduzido sem internet. Os arquivos passaram a ser conferidos no armazenamento do aparelho: na abertura do aplicativo e no retorno a ele (no máximo a cada 10 minutos), ao abrir um repertório ou uma playlist, antes de cada download e antes de oferecer \"Remover o download\". O arquivo ausente, vazio ou menor que o baixado é retirado da música, que volta a ser baixada automaticamente, exceto quando o download foi pausado. Em teste em navegador, com três músicas marcadas como baixadas e apenas uma com o arquivo guardado, as três exibiam a seta verde; após a correção, somente a música com o arquivo manteve a seta e as outras duas voltaram para a fila." },
      { tipo: 'correcao', texto: "Após gravar cada arquivo, o aplicativo passou a lê-lo de volta e comparar o tamanho; se o aparelho não guardou o arquivo inteiro, o download conta como falha e é tentado de novo, em vez de a música ficar marcada como baixada. O arquivo de outra música com o mesmo vídeo só é reaproveitado quando está de fato no aparelho." },
      { tipo: 'correcao', texto: "No aplicativo Android sem o servidor do computador, os downloads incompletos e os arquivos ausentes não voltavam a ser baixados automaticamente, porque a nova tentativa exigia o servidor. O baixador do próprio celular passou a valer para essas tentativas. Quando o download não pode começar (sem servidor ou baixador, ou sem áudio e vídeo para baixar), o motivo passou a ser exibido em uma janela; antes, o toque no botão não tinha efeito visível." },
      { tipo: 'novo', texto: "A tela do repertório passou a ter os mesmos botões da playlist, mantendo os existentes: a prévia dos clipes, Compartilhar, Vídeo (as faixas com a imagem do clipe, tocando no vídeo), Editar (retirar músicas e mudar a ordem arrastando) e Ordenar, que altera a ordem guardada do repertório (a do PDF, do PowerPoint e da reprodução), após confirmação, pela ordem da missa (Entrada, Ato Penitencial, Glória… Comunhão, Ação de Graças, Canto Final), por título ou por artista." },
      { tipo: 'melhoria', texto: "Pendente: verificado em navegador, em 390 px, em português, inglês e espanhol; o download completo pelo baixador do celular não foi executado em aparelho." },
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
