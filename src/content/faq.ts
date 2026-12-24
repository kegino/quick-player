export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    "q": "O Quick Player realmente troca de canal mais rápido?",
    "a": "A velocidade de troca depende do aparelho, da rede e do canal. Use o teste de 4 horas para medir no seu equipamento antes de assinar."
  },
  {
    "q": "Tem teste grátis no Quick Player antes de assinar?",
    "a": "Sim, liberamos um teste de 4 horas pelo WhatsApp, sem cartão de crédito, para você conferir abertura, troca de canal, lista, EPG e reprodução na sua própria conexão."
  },
  {
    "q": "Em quais sistemas posso instalar o Quick Player?",
    "a": "A instalação depende do aparelho e do aplicativo indicado para ele. Confirme modelo e sistema antes do teste; Android TV, Google TV, TV Box, Fire TV Stick, Samsung, LG, celular e PC podem usar caminhos diferentes."
  },
  {
    "q": "O Quick Player funciona bem em horários de jogo ao vivo?",
    "a": "Jogos ao vivo exigem internet estável. Se travar, teste cabo ou Wi-Fi 5 GHz, reduza a qualidade e confira se outro aparelho está usando a rede."
  },
  {
    "q": "Como recebo meu login após escolher o plano?",
    "a": "Depois da confirmação do pagamento, os dados de acesso e as instruções são enviados pelo canal de atendimento. Guarde usuário, senha e servidor sem compartilhar."
  },
  {
    "q": "Existe fidelidade ou multa se eu não quiser renovar?",
    "a": "Confira as condições exibidas no checkout antes de pagar. Não assuma renovação ou cancelamento sem ler a oferta vigente."
  }
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  ...[
  {
    "q": "Quantos dispositivos simultâneos o plano básico aceita?",
    "a": "Todos os planos deste site incluem 2 telas simultâneas."
  },
  {
    "q": "O guia de programação (EPG) funciona no Quick Player?",
    "a": "Quando há guia disponível para o canal, o EPG pode ser atualizado no player. Se ficar vazio, confira data/hora do aparelho, force a atualização e reinicie o aplicativo."
  },
  {
    "q": "Meu código de acesso não foi aceito. O que faço?",
    "a": "Confira servidor/URL, usuário e senha sem espaços no começo ou no fim, além da validade do acesso. Não compartilhe sua senha em grupos; se continuar falhando, peça conferência pelo WhatsApp oficial."
  },
  {
    "q": "A lista não carrega ou aparece vazia. Como resolver?",
    "a": "Reinicie o aplicativo, confira a internet, atualize a lista e libere espaço no aparelho. No Fire Stick e na TV Box, limpar o cache do aplicativo costuma ajudar."
  },
  {
    "q": "A tela fica preta, mas o som continua. E agora?",
    "a": "Alterne o decodificador entre hardware e software, teste uma qualidade menor e reinicie o aparelho. Se acontecer só em um canal, informe o nome dele ao suporte."
  },
  {
    "q": "Posso trocar de aparelho depois?",
    "a": "Sim, dentro do limite de 2 telas simultâneas. Feche o player no aparelho antigo antes de entrar no novo para não ocupar uma tela."
  }
]
];
