export interface ClientData {
  id: string;
  key: string;
  name: string;
  owner: string;
  city: string;
  state: string;
  neighborhood: string;
  since: string;
  tier: "starter" | "growth" | "dominance";
  style: "classic" | "modern" | "premium";
  metrics: {
    appointments: { value: number; delta: number };
    newClients: { value: number; delta: number };
    costPerClient: { value: number; delta: number };
    revenue: { value: number; delta: number };
    retention: { value: number; delta: number };
    avgTicket: { value: number; delta: number };
    googleRating: { value: number; delta: number };
    followers: { value: number; delta: number };
  };
  ads: {
    google: { budget: number; clicks: number; impressions: number; ctr: number; conversions: number; cpa: number };
    meta: { budget: number; reach: number; engagement: number; leads: number; cpl: number };
    instagram: { followers: number; posts: number; avgReach: number; avgEngagement: number };
  };
  seo: {
    keywords: Array<{ term: string; position: number; volume: number; trend: "up" | "down" | "stable" }>;
    backlinks: number;
    domainAuthority: number;
    localPackRank: number;
  };
  contentCalendar: Array<{
    day: string;
    type: string;
    title: string;
    platform: string;
    status: "pending" | "scheduled" | "done";
  }>;
  actionItems: Array<{
    priority: "critical" | "high" | "medium" | "low";
    category: string;
    action: string;
    impact: string;
    effort: "low" | "medium" | "high";
  }>;
  competitors: Array<{
    name: string;
    googleRating: number;
    reviews: number;
    distance: string;
    weakness: string;
  }>;
  monthlyRevenue: Array<{ month: string; value: number; target: number }>;
}

export const CLIENTS: Record<string, ClientData> = {
  KINGS2024: {
    id: "kings",
    key: "KINGS2024",
    name: "Kings Cut Barbearia",
    owner: "Rafael Mendes",
    city: "São Paulo",
    state: "SP",
    neighborhood: "Vila Madalena",
    since: "Janeiro 2024",
    tier: "growth",
    style: "modern",
    metrics: {
      appointments: { value: 148, delta: 34 },
      newClients: { value: 67, delta: 89 },
      costPerClient: { value: 4.2, delta: -42 },
      revenue: { value: 14800, delta: 67 },
      retention: { value: 78, delta: 12 },
      avgTicket: { value: 87, delta: 18 },
      googleRating: { value: 4.9, delta: 0.4 },
      followers: { value: 4820, delta: 127 },
    },
    ads: {
      google: { budget: 800, clicks: 1240, impressions: 18500, ctr: 6.7, conversions: 67, cpa: 11.9 },
      meta: { budget: 400, reach: 22000, engagement: 3.8, leads: 43, cpl: 9.3 },
      instagram: { followers: 4820, posts: 28, avgReach: 2400, avgEngagement: 5.2 },
    },
    seo: {
      keywords: [
        { term: "barbearia vila madalena", position: 1, volume: 880, trend: "up" },
        { term: "barbearia perto de mim são paulo", position: 3, volume: 2400, trend: "up" },
        { term: "corte degradê masculino sp", position: 4, volume: 1200, trend: "stable" },
        { term: "barbeiro vila madalena", position: 2, volume: 590, trend: "up" },
        { term: "barbearia masculina são paulo", position: 7, volume: 1900, trend: "up" },
      ],
      backlinks: 48,
      domainAuthority: 22,
      localPackRank: 1,
    },
    contentCalendar: [
      { day: "Segunda", type: "Reels", title: "Transformação completa — antes e depois", platform: "Instagram", status: "scheduled" },
      { day: "Terça", type: "Post", title: "Dica de pomada para cabelo crespo", platform: "Instagram", status: "pending" },
      { day: "Quarta", type: "Stories", title: "Bastidores do atendimento", platform: "Instagram", status: "pending" },
      { day: "Quinta", type: "Reels", title: "3 cortes que estão em alta em 2025", platform: "TikTok", status: "pending" },
      { day: "Sexta", type: "Post", title: "Resultado do cliente VIP da semana", platform: "Instagram", status: "pending" },
      { day: "Sábado", type: "Stories", title: "Contagem regressiva para promoção", platform: "Instagram", status: "pending" },
      { day: "Domingo", type: "Post", title: "Reflexão sobre artesanato de barbearia", platform: "Instagram", status: "pending" },
    ],
    actionItems: [
      { priority: "critical", category: "Google Ads", action: "Aumentar lance nos horários quinta 18h-22h e sábado 9h-12h", impact: "+23% conversões estimadas", effort: "low" },
      { priority: "critical", category: "Reputação", action: "Responder 4 avaliações sem resposta no Google", impact: "Rankeia melhor no local pack", effort: "low" },
      { priority: "high", category: "Instagram", action: "Publicar Reel de transformação hoje — taxa de salvamento 3.2x maior sexta-feira", impact: "+180 seguidores estimados", effort: "medium" },
      { priority: "high", category: "SEO", action: "Adicionar 5 fotos novas ao Google Meu Negócio esta semana", impact: "+42% cliques para rotas", effort: "low" },
      { priority: "medium", category: "CRM", action: "Disparar WhatsApp para 34 clientes inativos há 28+ dias", impact: "R$2.800 em receita potencial", effort: "low" },
      { priority: "medium", category: "Meta Ads", action: "Criar campanha lookalike baseada na sua lista de clientes", impact: "+55 leads estimados/mês", effort: "medium" },
      { priority: "low", category: "SEO", action: "Publicar artigo: melhores barbearias da Vila Madalena 2025", impact: "Posição 1 em palavra-chave de 880/mês", effort: "high" },
    ],
    competitors: [
      { name: "Barbearia do Zé", googleRating: 4.3, reviews: 89, distance: "0.4km", weakness: "Sem agendamento online, atende só presencial" },
      { name: "Studio Hair Man", googleRating: 4.6, reviews: 142, distance: "0.8km", weakness: "Preço alto, sem presença no Instagram" },
      { name: "Barber Club SP", googleRating: 4.1, reviews: 61, distance: "1.2km", weakness: "Fotos antigas, não responde avaliações" },
    ],
    monthlyRevenue: [
      { month: "Jan", value: 6200, target: 8000 },
      { month: "Fev", value: 7100, target: 8000 },
      { month: "Mar", value: 8800, target: 9000 },
      { month: "Abr", value: 9400, target: 9000 },
      { month: "Mai", value: 11200, target: 10000 },
      { month: "Jun", value: 12800, target: 11000 },
      { month: "Jul", value: 14800, target: 12000 },
    ],
  },

  COROA2024: {
    id: "coroa",
    key: "COROA2024",
    name: "Barbearia Coroa",
    owner: "Diego Alves",
    city: "Rio de Janeiro",
    state: "RJ",
    neighborhood: "Leblon",
    since: "Março 2024",
    tier: "dominance",
    style: "premium",
    metrics: {
      appointments: { value: 203, delta: 58 },
      newClients: { value: 91, delta: 103 },
      costPerClient: { value: 3.8, delta: -55 },
      revenue: { value: 19200, delta: 89 },
      retention: { value: 84, delta: 16 },
      avgTicket: { value: 112, delta: 24 },
      googleRating: { value: 5.0, delta: 0.3 },
      followers: { value: 12400, delta: 342 },
    },
    ads: {
      google: { budget: 1500, clicks: 2800, impressions: 38000, ctr: 7.4, conversions: 114, cpa: 13.2 },
      meta: { budget: 900, reach: 48000, engagement: 4.9, leads: 88, cpl: 10.2 },
      instagram: { followers: 12400, posts: 48, avgReach: 6800, avgEngagement: 7.1 },
    },
    seo: {
      keywords: [
        { term: "barbearia leblon", position: 1, volume: 1200, trend: "up" },
        { term: "barbeiro leblon rj", position: 1, volume: 720, trend: "up" },
        { term: "barbearia premium rio de janeiro", position: 2, volume: 980, trend: "up" },
        { term: "corte masculino leblon", position: 1, volume: 590, trend: "stable" },
        { term: "barbearia zona sul carioca", position: 3, volume: 1400, trend: "up" },
      ],
      backlinks: 124,
      domainAuthority: 38,
      localPackRank: 1,
    },
    contentCalendar: [
      { day: "Segunda", type: "Reels", title: "Degradê perfeito — técnica exclusiva da Coroa", platform: "Instagram", status: "scheduled" },
      { day: "Terça", type: "Post", title: "Ambiente premium — por que cada detalhe importa", platform: "Instagram", status: "scheduled" },
      { day: "Quarta", type: "Reels", title: "Entrevista com o barbeiro chefe", platform: "TikTok", status: "pending" },
      { day: "Quinta", type: "Stories", title: "Processo de higienização e esterilização", platform: "Instagram", status: "pending" },
      { day: "Sexta", type: "Post", title: "Cliente VIP — história e transformação", platform: "Instagram", status: "pending" },
      { day: "Sábado", type: "Reels", title: "Abertura especial de sábado — ao vivo", platform: "Instagram", status: "pending" },
      { day: "Domingo", type: "Post", title: "Gratidão — semana em números", platform: "Instagram", status: "pending" },
    ],
    actionItems: [
      { priority: "critical", category: "Meta Ads", action: "Ativar campanha de retargeting para visitantes do Instagram", impact: "+38 agendamentos/mês estimados", effort: "low" },
      { priority: "high", category: "Instagram", action: "Publicar Reels de técnica — formato educativo converte 4.1x", impact: "+400 seguidores estimados", effort: "medium" },
      { priority: "high", category: "Google Ads", action: "Expandir campanha para Ipanema e Barra da Tijuca", impact: "+45% alcance na zona sul", effort: "medium" },
      { priority: "medium", category: "SEO", action: "Criar página de bairro para Ipanema e Gávea", impact: "Captura 1.800 buscas/mês adicionais", effort: "high" },
      { priority: "medium", category: "CRM", action: "Programa de fidelidade VIP — oferecer cortesia no 10o corte", impact: "+22% retenção estimada", effort: "medium" },
      { priority: "low", category: "TikTok", action: "Aumentar frequência para 5 posts/semana no TikTok", impact: "+120 agendamentos/mês em 90 dias", effort: "high" },
    ],
    competitors: [
      { name: "Barbearia Ipanema Style", googleRating: 4.4, reviews: 210, distance: "1.1km", weakness: "Sem Meta Ads ativo, Instagram desatualizado" },
      { name: "The Barber Co. RJ", googleRating: 4.7, reviews: 387, distance: "2.3km", weakness: "Ticket médio menor, foco em volume" },
      { name: "Barber Leblon Club", googleRating: 4.2, reviews: 98, distance: "0.6km", weakness: "Atendimento lento, fila de espera sem sistema" },
    ],
    monthlyRevenue: [
      { month: "Jan", value: 9800, target: 12000 },
      { month: "Fev", value: 11200, target: 12000 },
      { month: "Mar", value: 13400, target: 13000 },
      { month: "Abr", value: 14900, target: 14000 },
      { month: "Mai", value: 16800, target: 15000 },
      { month: "Jun", value: 18100, target: 16000 },
      { month: "Jul", value: 19200, target: 17000 },
    ],
  },

  VOLT2024: {
    id: "volt",
    key: "VOLT2024",
    name: "Barbearia Volt",
    owner: "Marcos Lima",
    city: "Curitiba",
    state: "PR",
    neighborhood: "Batel",
    since: "Junho 2024",
    tier: "starter",
    style: "classic",
    metrics: {
      appointments: { value: 76, delta: 22 },
      newClients: { value: 34, delta: 45 },
      costPerClient: { value: 5.1, delta: -28 },
      revenue: { value: 7200, delta: 38 },
      retention: { value: 65, delta: 8 },
      avgTicket: { value: 72, delta: 12 },
      googleRating: { value: 4.7, delta: 0.6 },
      followers: { value: 1840, delta: 68 },
    },
    ads: {
      google: { budget: 400, clicks: 620, impressions: 9200, ctr: 6.7, conversions: 34, cpa: 11.8 },
      meta: { budget: 200, reach: 11000, engagement: 2.9, leads: 22, cpl: 9.1 },
      instagram: { followers: 1840, posts: 14, avgReach: 920, avgEngagement: 3.8 },
    },
    seo: {
      keywords: [
        { term: "barbearia batel", position: 3, volume: 480, trend: "up" },
        { term: "barbearia curitiba batel", position: 4, volume: 720, trend: "up" },
        { term: "barbeiro curitiba", position: 11, volume: 1600, trend: "stable" },
        { term: "corte masculino curitiba", position: 8, volume: 890, trend: "up" },
        { term: "barbearia perto de mim curitiba", position: 6, volume: 1100, trend: "stable" },
      ],
      backlinks: 18,
      domainAuthority: 12,
      localPackRank: 3,
    },
    contentCalendar: [
      { day: "Segunda", type: "Post", title: "Apresentacao da equipe — conheça seus barbeiros", platform: "Instagram", status: "scheduled" },
      { day: "Terça", type: "Stories", title: "Pergunta do dia — qual seu corte favorito", platform: "Instagram", status: "pending" },
      { day: "Quarta", type: "Reels", title: "Transformação rápida — antes e depois em 30s", platform: "Instagram", status: "pending" },
      { day: "Quinta", type: "Post", title: "Dica de cuidado pós-corte para cabelo liso", platform: "Instagram", status: "pending" },
      { day: "Sexta", type: "Reels", title: "Ambiente da Volt — tour pela barbearia", platform: "TikTok", status: "pending" },
      { day: "Sábado", type: "Stories", title: "Vagas disponíveis hoje — chame no direct", platform: "Instagram", status: "pending" },
      { day: "Domingo", type: "Post", title: "Semana encerrada — obrigado a todos", platform: "Instagram", status: "pending" },
    ],
    actionItems: [
      { priority: "critical", category: "Google Meu Negócio", action: "Completar 100% do perfil — adicionar produtos, horários especiais e fotos de equipe", impact: "+65% visualizações no local pack", effort: "low" },
      { priority: "critical", category: "SEO", action: "Subir de posição 3 para top 1 em barbearia batel — otimizar GMB e coletar avaliações", impact: "+340 cliques/mês orgânicos", effort: "medium" },
      { priority: "high", category: "Instagram", action: "Aumentar frequência de 2 para 5 posts/semana — consistência é o principal fator", impact: "+280 seguidores/mês estimados", effort: "medium" },
      { priority: "high", category: "Google Ads", action: "Criar extensão de chamada e local — aumenta CTR em média 35%", impact: "+12 conversões/mês estimadas", effort: "low" },
      { priority: "medium", category: "Avaliações", action: "Criar fluxo de solicitação de avaliação via WhatsApp pós-atendimento", impact: "+3 avaliações/semana, meta 4.9 em 60 dias", effort: "low" },
      { priority: "medium", category: "CRM", action: "Capturar WhatsApp de 100% dos clientes para lista de transmissão", impact: "Base para campanhas futuras de fidelização", effort: "low" },
      { priority: "low", category: "Meta Ads", action: "Testar campanha de leads com formulário nativo do Instagram", impact: "+18 leads/mês estimados a R$11 cada", effort: "medium" },
    ],
    competitors: [
      { name: "Barbearia do Batel", googleRating: 4.8, reviews: 320, distance: "0.3km", weakness: "Sem presença paga, só orgânico" },
      { name: "Classic Barber Shop", googleRating: 4.5, reviews: 178, distance: "0.7km", weakness: "Instagram desatualizado, sem Reels" },
      { name: "Barber House Curitiba", googleRating: 4.3, reviews: 94, distance: "1.4km", weakness: "Não responde comentários, sem stories" },
    ],
    monthlyRevenue: [
      { month: "Jan", value: 3200, target: 5000 },
      { month: "Fev", value: 3800, target: 5000 },
      { month: "Mar", value: 4600, target: 5500 },
      { month: "Abr", value: 5200, target: 5500 },
      { month: "Mai", value: 5900, target: 6000 },
      { month: "Jun", value: 6700, target: 6500 },
      { month: "Jul", value: 7200, target: 7000 },
    ],
  },
};

export function getClientByKey(key: string): ClientData | null {
  return CLIENTS[key.toUpperCase()] ?? null;
}
