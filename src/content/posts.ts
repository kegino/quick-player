import imgSemTravar from "@/assets/blog/iptv-sem-travar.webp";
import imgComoEscolher from "@/assets/blog/como-escolher.webp";
import imgSmartTv from "@/assets/blog/smart-tv.webp";
import imgFutebol from "@/assets/blog/futebol.webp";
import imgGuiaIptv from "@/assets/blog/guia-iptv.webp";
import imgAppsIptv from "@/assets/blog/apps-iptv.webp";
import imgIptv4k from "@/assets/blog/iptv-4k.webp";
import imgIptvAndroid from "@/assets/blog/iptv-android.webp";
import imgIptvLegal from "@/assets/blog/iptv-legal.webp";
import imgIptvVsStreaming from "@/assets/blog/iptv-vs-streaming.webp";
import imgPagamentoSeguro from "@/assets/blog/pagamento-seguro.webp";

export interface FaqItem { q: string; a: string; }

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  date: string;
  updated: string;
  author: string;
  readTime: string;
  category: string;
  body: string[];
  faq: FaqItem[];
}

export const POSTS: BlogPost[] = [
  {
    slug: "o-que-e-quick-player-iptv",
    title: "O que conferir no Quick Player: acesso, lista, EPG e reprodução",
    description: "Entenda os dados de acesso, como carregar a lista, atualizar o EPG e separar erro de código, codec e rede no Quick Player.",
    image: imgGuiaIptv,
    imageAlt: "Televisão durante a conferência de acesso e lista do Quick Player",
    date: "2026-11-17",
    updated: "2026-12-24",
    author: "Equipe Quick Player",
    readTime: "7 min",
    category: "Guia Quick Player",
    body: [
      "Neste guia, o Quick Player é tratado pelo uso prático: instalar o aplicativo indicado, entrar com servidor, usuário e senha, carregar a lista e conferir o EPG. O desempenho varia conforme aparelho, rede e canal.",
      "O resultado depende do aplicativo indicado, do hardware e do codec do canal. Em aparelhos simples, prefira qualidade compatível, feche aplicativos em segundo plano e libere espaço. Se a tela ficar preta com som, alterne o decodificador e teste outro canal.",
      "Confirme qual formato será usado no seu aparelho: código, Xtream Codes ou M3U. Depois da entrada, atualize lista e EPG e confira se categorias, capas e guia aparecem como esperado.",
      "Durante o teste, confira favoritos, histórico, controle parental, faixas de áudio e legendas somente nos títulos em que esses recursos estiverem disponíveis.",
    ],
    faq: [
      { q: "O Quick Player funciona em qualquer Smart TV?", a: "Não presuma. Samsung, LG, Android TV, Google TV, Fire TV Stick e TV Box podem usar aplicativos diferentes; confirme modelo e sistema antes do teste." },
      { q: "Qual a diferença do Quick Player para outros reprodutores?", a: "O Quick Player destaca-se pelo consumo reduzido de memória RAM, guias para código de acesso, lista vazia, EPG e tela preta; o resultado deve ser conferido no teste de 4 horas." },
    ],
  },
  {
    slug: "como-configurar-quick-player-smart-tv",
    title: "Quick Player na Smart TV: instalação e conferência em Samsung, LG e Android",
    description: "Passo a passo para confirmar compatibilidade, instalar o aplicativo indicado, entrar com os dados e atualizar lista e EPG na Smart TV.",
    image: imgSmartTv,
    imageAlt: "Smart TV durante a instalação e conferência do Quick Player",
    date: "2026-11-19",
    updated: "2026-12-24",
    author: "Equipe Quick Player",
    readTime: "8 min",
    category: "Tutoriais",
    body: [
      "Antes de instalar, anote marca, modelo, ano e sistema da TV. O mesmo nome comercial pode esconder sistemas diferentes, e isso muda o aplicativo indicado.",
      "1) Confirme o aplicativo: use a loja da TV ou a instrução recebida para o seu modelo. Não instale um aplicativo só porque o nome é parecido.",
      "2) Primeiro acesso: escolha o método informado — código, Xtream Codes ou M3U. Em Xtream, servidor/URL, usuário e senha precisam ser copiados sem espaços.",
      "3) Reprodução: comece pelo decodificador padrão. Se houver tela preta com som ou imagem quebrada, alterne entre hardware e software e compare o mesmo canal.",
      "4) Conferência: atualize lista e EPG, ajuste data/hora da TV, abra categorias diferentes e só depois organize favoritos.",
    ],
    faq: [
      { q: "Minha Smart TV é antiga, o Quick Player vai rodar bem?", a: "Depende de modelo, sistema, memória e qualidade do canal. Teste primeiro; se a TV não acompanhar, um aparelho externo compatível pode ser alternativa." },
      { q: "Onde consigo os dados de acesso para o Quick Player?", a: "Os dados são enviados pelo atendimento após a solicitação do teste ou confirmação do plano." },
    ],
  },
  {
    slug: "melhores-players-iptv-2026",
    title: "Como Escolher um Player de IPTV: Código, EPG, Cache e Compatibilidade",
    description: "Critérios práticos para escolher um player: compatibilidade, entrada por código, atualização de lista e EPG, cache, decodificador e suporte.",
    image: imgAppsIptv,
    imageAlt: "Critérios para escolher aplicativo de IPTV",
    date: "2026-11-21",
    updated: "2026-12-24",
    author: "Equipe Quick Player",
    readTime: "6 min",
    category: "Comparativos",
    body: [
      "Aplicativo, aparelho, rede e fonte do canal afetam o resultado. Por isso, comparar players sem controlar essas variáveis produz conclusão fraca.",
      "Compare no seu próprio aparelho: tempo para abrir a lista, trocar de canal, atualizar o EPG e recuperar-se de uma queda de rede. Sem medir no mesmo aparelho e na mesma internet, ranking de velocidade vira chute.",
      "Confira navegação pelo controle, busca, favoritos, categorias, áudio, legenda e controle parental somente se esses recursos existirem no aplicativo indicado.",
      "Se o aplicativo oferecer controle parental, teste a senha e confirme quais categorias ficam ocultas em cada aparelho.",
    ],
    faq: [
      { q: "Vale a pena trocar meu app atual pelo Quick Player?", a: "Só vale trocar se o aplicativo atual falhar nos seus testes de código, lista, EPG ou reprodução. Use as 4 horas de teste para comparar." },
      { q: "O Quick Player cobra mensalidade própria?", a: "Confira no checkout e com o atendimento se algum aplicativo separado tem custo próprio; não presuma que todo player compatível é gratuito." },
    ],
  },
  {
    slug: "quick-player-no-fire-stick-tv-box",
    title: "Como Instalar o Quick Player no Fire TV Stick e TV Box Android",
    description: "Instalação no Fire TV Stick e TV Box: compatibilidade, espaço, cache e acesso.",
    image: imgIptvAndroid,
    imageAlt: "Fire TV Stick e TV Box com o aplicativo Quick Player conectado na televisão",
    date: "2026-11-24",
    updated: "2026-12-24",
    author: "Equipe Quick Player",
    readTime: "7 min",
    category: "Tutoriais",
    body: [
      "Fire TV Stick e TV Box variam muito em memória, sistema e decodificação. Antes de instalar, confira modelo, espaço livre e qualidade máxima suportada.",
      "Se a instrução do seu acesso usar Downloader, instale-o pela Amazon Appstore e siga somente o endereço ou código fornecido pelo atendimento. Não baixe APK de resultado aleatório de busca.",
      "Confira o nome do aplicativo antes de confirmar a instalação. Se o arquivo, a origem ou as permissões parecerem diferentes do combinado, pare e peça conferência.",
      "Em TV Box, prefira a loja do aparelho quando houver aplicativo compatível. Instalação manual só com arquivo cuja origem você consiga verificar.",
      "Na primeira abertura, entre com os dados, atualize lista e EPG e teste um canal comum antes de testar qualidade máxima.",
    ],
    faq: [
      { q: "O Fire TV Stick Lite suporta o Quick Player?", a: "Modelos mais simples podem exigir qualidade menor. Para 4K, use modelo compatível e internet estável." },
      { q: "Preciso pagar por algum aplicativo na loja da Amazon?", a: "Confira na loja e nas instruções recebidas. Não pague por aplicativo de nome parecido sem confirmar se ele é o indicado para o seu acesso." },
    ],
  },
  {
    slug: "iptv-travando-como-resolver-no-quick-player",
    title: "IPTV Travando no Player? 7 Conferências Práticas de Rede, Cache e Decodificador",
    description: "Diagnóstico de buffering por cabo, Wi-Fi, cache, espaço, buffer, decodificador, qualidade e horário de uso.",
    image: imgSemTravar,
    imageAlt: "Conferências de rede, cache e decodificador para IPTV travando",
    date: "2026-11-27",
    updated: "2026-12-24",
    author: "Equipe Quick Player",
    readTime: "9 min",
    category: "Desempenho",
    body: [
      "A velocidade nominal é só uma parte do diagnóstico; rede local, aparelho, codec, canal e horário também importam.",
      "1) Prefira cabo Ethernet ao invés do Wi-Fi: Paredes, espelhos e roteadores distantes criam perda de pacotes (jitter) que afetam transmissões em tempo real. Um cabo de rede direto na TV ou TV Box costuma reduzir perda de pacotes e oscilação do Wi-Fi.",
      "2) Se usar Wi-Fi, conecte na frequência de 5 GHz: A rede de 2.4 GHz costuma sofrer interferência de telefones, micro-ondas e vizinhos. A faixa de 5 GHz tem largura de banda muito maior e menor latência.",
      "3) Buffer e decodificador: se o aplicativo permitir, compare buffer padrão e maior. Buffer maior pode absorver oscilação, mas aumenta o atraso; tela preta com som pede teste de decodificador.",
      "4) DNS não é diagnóstico universal: trocar DNS só ajuda quando o problema está na resolução de nomes. Anote a configuração anterior e reverta se nada mudar.",
      "5) Reinicie com critério: desligar modem, roteador e aparelho pode limpar um estado travado, mas não corrige sinal fraco, canal indisponível ou hardware insuficiente.",
    ],
    faq: [
      { q: "Quantos megas preciso para assistir sem travar?", a: "Use como ponto de partida, não garantia: qualidade maior pede mais banda livre e estabilidade. Meça no aparelho, no horário de uso e com a segunda tela ligada." },
      { q: "Quanto de internet o player consome?", a: "Depende de resolução, taxa de quadros e bitrate do canal. Em conexão limitada, acompanhe o consumo durante o teste e prefira qualidade menor." },
    ],
  },
  {
    slug: "m3u-vs-xtream-codes-no-quick-player",
    title: "M3U vs Xtream Codes no Quick Player: Qual Formato Escolher e Como Usar",
    description: "Compare M3U e Xtream Codes por atualização, categorias, EPG, memória do aparelho e facilidade de corrigir acesso.",
    image: imgComoEscolher,
    imageAlt: "Comparativo técnico entre listas M3U e Xtream Codes no Quick Player",
    date: "2026-11-30",
    updated: "2026-12-24",
    author: "Equipe Quick Player",
    readTime: "6 min",
    category: "Tecnologia",
    body: [
      "Ao assinar um serviço de IPTV ou carregar uma lista no Quick Player, você se depara com duas opções principais de conexão: link M3U (arquivo de texto com links diretos) ou API Xtream Codes (usuário, senha e URL do servidor). Compreender a diferença entre elas melhora substancialmente o uso do player.",
      "M3U é uma lista de endereços. Ela pode funcionar bem em players compatíveis, mas listas grandes pesam em aparelhos simples e a atualização depende de recarregar o arquivo ou a URL.",
      "Xtream Codes usa servidor, usuário e senha para consultar categorias e dados no serviço. Isso facilita separar conteúdo e atualizar informações quando o aplicativo oferece esse suporte.",
      "Na prática, compare tempo de abertura, categorias, EPG, busca e recuperação após fechar o aplicativo. O melhor formato é o que passa nesses testes no seu aparelho.",
    ],
    faq: [
      { q: "Qual método devo usar?", a: "Use o método fornecido para o seu acesso. Se houver escolha, teste Xtream e M3U no mesmo aparelho e compare lista, EPG e abertura." },
      { q: "Se eu tiver apenas um link M3U, funciona?", a: "Depende do aplicativo indicado. Confirme suporte a M3U, tamanho da lista e atualização do EPG antes de assinar." },
    ],
  },
  {
    slug: "requisitos-internet-iptv-4k-quick-player",
    title: "Internet para IPTV: banda livre, estabilidade e segunda tela",
    description: "Aprenda a medir banda livre, oscilação e uso simultâneo antes de concluir que a velocidade contratada é suficiente.",
    image: imgIptv4k,
    imageAlt: "Teste de velocidade e requisitos de internet para streaming 4K no Quick Player",
    date: "2026-11-23",
    updated: "2026-12-24",
    author: "Equipe Quick Player",
    readTime: "7 min",
    category: "Dicas de Rede",
    body: [
      "Resolução sozinha não define o consumo: bitrate, codec, taxa de quadros e qualidade escolhida mudam a banda necessária.",
      "Um plano de 500 Mbps não elimina travamento. A velocidade contratada é apenas uma parte da equação: para streaming ao vivo, a estabilidade da rota (ping baixo e ausência de perda de pacotes) é muito mais determinante do que a velocidade de download de pico.",
      "Em vez de decorar um número, deixe margem para a segunda tela e para o restante da casa. Se a qualidade máxima oscila, compare Full HD no mesmo canal e horário.",
      "Ping baixo ajuda, mas perda de pacotes e variação de atraso costumam aparecer como congelamento. Repita a medição no horário de uso, não só de manhã.",
    ],
    faq: [
      { q: "Consigo assistir usando dados móveis?", a: "Depende de cobertura, franquia e qualidade escolhida. Comece em qualidade menor e acompanhe o consumo durante o teste." },
      { q: "Como testar minha internet?", a: "Use o teste de 4 horas no aparelho e horário reais, com a segunda tela ligada, e compare qualidades diferentes." },
    ],
  },
  {
    slug: "assistir-futebol-ao-vivo-quick-player",
    title: "Como Assistir Futebol ao Vivo no Quick Player: Rede, Qualidade e Delay",
    description: "Aprenda a conferir programação esportiva, qualidade, rede e delay antes do jogo.",
    image: imgFutebol,
    imageAlt: "Transmissão de partida de futebol ao vivo em 4K no Quick Player",
    date: "2026-12-01",
    updated: "2026-12-24",
    author: "Equipe Quick Player",
    readTime: "8 min",
    category: "Esportes",
    body: [
      "Para os apaixonados por esportes, o futebol ao vivo é o verdadeiro teste de fogo de qualquer serviço de IPTV. Não há nada pior do que ouvir o vizinho comemorar o gol antes de a bola entrar na sua tela por causa de um atraso excessivo (delay).",
      "Delay depende da fonte, do protocolo, do buffer e da rede. Buffer maior pode reduzir congelamento, mas tende a aumentar o atraso.",
      "Além da baixa latência, a disponibilidade de competições e canais deve ser conferida no teste e na programação do dia; nenhum guia deve prometer cobertura total sem confirmação.",
      "Em clássicos e finais, teste antes do apito inicial, prefira cabo ou Wi-Fi 5 GHz e tenha uma qualidade menor como plano B.",
    ],
    faq: [
      { q: "Os jogos passam com narração em português?", a: "Depende do canal e da transmissão disponível; confira as faixas de áudio durante o teste." },
      { q: "Posso assistir no celular fora de casa?", a: "Se o aplicativo indicado for compatível e houver tela disponível, sim. Confira dados móveis e limite de 2 telas simultâneas." },
    ],
  },
  {
    slug: "quick-player-no-celular-android-iphone",
    title: "Quick Player no celular: Android, iPhone, dados móveis e segunda tela",
    description: "Confira compatibilidade, entrada com os dados, consumo de dados, Picture-in-Picture e limite de telas no Android e iPhone.",
    image: imgIptvAndroid,
    imageAlt: "Smartphone reproduzindo canais ao vivo e filmes com o Quick Player",
    date: "2026-12-05",
    updated: "2026-12-24",
    author: "Equipe Quick Player",
    readTime: "6 min",
    category: "Mobile",
    body: [
      "No celular, o limite costuma ser compatibilidade do aplicativo, franquia de dados e a tela que já está ocupada em casa.",
      "No Android, confirme se o aplicativo indicado está na loja do aparelho ou se a instalação manual foi realmente combinada. Verifique origem e permissões antes de instalar.",
      "No iPhone e iPad, confirme qual aplicativo aceita o formato do seu acesso. Nem todo player de iOS trata código, M3U, Xtream e EPG da mesma forma.",
      "Picture-in-Picture, Chromecast e AirPlay dependem do aplicativo e do sistema. Teste esses recursos durante as 4 horas se eles forem importantes para você.",
    ],
    faq: [
      { q: "Posso transmitir do celular para a TV?", a: "Somente se aplicativo, celular e TV oferecerem Chromecast, AirPlay ou espelhamento compatível. Confira no teste." },
      { q: "O aplicativo consome muita bateria?", a: "Depende de brilho, qualidade, rede móvel e decodificador. Compare o consumo durante o teste." },
    ],
  },
  {
    slug: "iptv-vs-servicos-streaming-tradicionais",
    title: "IPTV ou streaming tradicional: como comparar sem conta enganosa",
    description: "Compare preço total, canais ao vivo, catálogo, telas, qualidade e o que você realmente cancelaria antes de falar em economia.",
    image: imgIptvVsStreaming,
    imageAlt: "Comparativo entre serviços de streaming tradicionais e a plataforma Quick Player",
    date: "2026-12-09",
    updated: "2026-12-24",
    author: "Equipe Quick Player",
    readTime: "7 min",
    category: "Economia e Lazer",
    body: [
      "A comparação honesta começa pelo seu uso: quais serviços você paga hoje, quais títulos realmente assiste e se precisa de canais ao vivo.",
      "Um serviço com canais ao vivo e catálogo não substitui automaticamente cada streaming. Confira títulos, áudio, legenda, qualidade e limite de telas no teste.",
      "Na tabela de custos, a economia é imediata: com planos do Quick Player começando a partir de R$ 35 mensais, a conta depende de quais serviços a pessoa realmente cancelaria; compare preço, canais ao vivo, catálogo e limite de telas antes de concluir que há economia.",
      "Some somente os serviços que você cancelaria de verdade. Se manter os outros, o novo plano é custo adicional, não economia.",
    ],
    faq: [
      { q: "Os filmes são atualizados com frequência?", a: "A entrada de títulos varia. Confira o catálogo disponível durante o teste, sem presumir lançamento ou permanência." },
      { q: "Existe fidelidade?", a: "Confira prazo, renovação e cancelamento nas condições exibidas no checkout antes de pagar." },
    ],
  },
  {
    slug: "como-fazer-teste-gratis-quick-player",
    title: "Como Fazer o Teste Grátis de 4 Horas no Quick Player",
    description: "Veja como solicitar seu teste grátis no Quick Player, instalar, entrar com o código e conferir lista, EPG e estabilidade por 4 horas.",
    image: imgPagamentoSeguro,
    imageAlt: "Passo a passo para solicitar teste grátis e ativação no Quick Player",
    date: "2026-12-13",
    updated: "2026-12-24",
    author: "Equipe Quick Player",
    readTime: "5 min",
    category: "Ativação",
    body: [
      "A forma honesta de avaliar é testar na sua televisão, com a sua internet e no horário em que você costuma assistir. O teste do Quick Player dura 4 horas.",
      "Para solicitar, chame pelo WhatsApp e informe modelo e sistema do aparelho. Não envie senha de outros serviços nem dados bancários para liberar o teste.",
      "Guarde os dados recebidos exatamente como foram enviados. Se o aplicativo pedir servidor, usuário e senha em campos separados, não cole tudo no mesmo campo.",
      "Durante as 4 horas, confira instalação, código, lista, EPG, áudio, legenda, segunda tela e reprodução no horário em que pretende assistir.",
      "Se o teste passar, compare os prazos e confira as condições finais no checkout antes de pagar.",
    ],
    faq: [
      { q: "O teste grátis tem custo oculto?", a: "O teste anunciado é gratuito e sem cartão. Se qualquer cobrança aparecer, não conclua e peça conferência pelo atendimento." },
      { q: "Quanto tempo demora para receber o teste após chamar no WhatsApp?", a: "O prazo depende do atendimento no momento; peça o teste e aguarde as instruções oficiais." },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}


// Aliases for compatibility
export const BLOG_POSTS = POSTS;
export const getPostBySlug = getPost;
