export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    "q": "O Quick Player realmente troca de canal mais rápido?",
    "a": "Sim. O Quick Player usa cache otimizado e decodificação H265/HLS para reduzir o tempo de carregamento entre canais ao vivo, ideal para quem acompanha futebol e programação ao vivo."
  },
  {
    "q": "Tem teste grátis no Quick Player antes de assinar?",
    "a": "Sim, liberamos um teste completo de 4 horas pelo WhatsApp, sem cartão de crédito, para você medir o zapping e a estabilidade na sua própria conexão."
  },
  {
    "q": "Em quais sistemas posso instalar o Quick Player?",
    "a": "O aplicativo roda em Android TV, Google TV, TV Box, Fire TV Stick, Smart TVs Samsung e LG compatíveis, além de celulares Android, iPhone e PC via M3U/Xtream."
  },
  {
    "q": "O Quick Player funciona bem em horários de jogo ao vivo?",
    "a": "Com servidores H265 de baixa latência e rotas otimizadas para o Brasil, o Quick Player mantém fluidez mesmo em rodadas de campeonato, desde que a internet local esteja estável."
  },
  {
    "q": "Como recebo meu login após escolher o plano?",
    "a": "Depois da confirmação do pagamento, enviamos seu usuário, senha e URL da lista diretamente no WhatsApp junto com instruções rápidas para o Quick Player."
  },
  {
    "q": "Existe fidelidade ou multa se eu não quiser renovar?",
    "a": "Nenhuma. Os planos são pré-pagos pelo período contratado e não há renovação automática nem multa de cancelamento."
  }
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  ...[
  {
    "q": "Quantos dispositivos simultâneos o plano básico aceita?",
    "a": "Todos os planos já liberam 2 telas simultâneas sem custo extra na oferta promocional."
  },
  {
    "q": "O guia de programação (EPG) funciona no Quick Player?",
    "a": "Sim, a lista já inclui EPG atualizado para você conferir horários e programas em exibição diretamente na tela do Quick Player."
  }
]
];
