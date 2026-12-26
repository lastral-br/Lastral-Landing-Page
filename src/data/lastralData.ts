export const WHATSAPP_DISPLAY = "+55 (83) 99127-1934";

export const WHATSAPP_URL =
  "https://wa.me/5583991271934?text=" +
  encodeURIComponent(
    "Olá, vim pelo site da lastral e quero conversar sobre um projeto para minha empresa."
  );

export function whatsappForSolution(solutionTitle: string) {
  return (
    "https://wa.me/5583991271934?text=" +
    encodeURIComponent(
      `Olá, vim pelo site da lastral e quero entender como funciona ${solutionTitle} para a minha empresa.`
    )
  );
}

export const NAV_LINKS = [
  { label: "Soluções", href: "#solucoes" },
  { label: "Projetos", href: "#projetos" },
  { label: "Processo", href: "#processo" },
  { label: "Capacidades", href: "#capacidades" },
  { label: "Perguntas", href: "#perguntas" },
];

export interface SolutionItem {
  id: string;
  slug: string;
  anchorId: string;
  title: string;
  shortTitle: string;
  railMeta: string;
  badge: string;
  headlineStrong: string;
  headlineSoft: string;
  summary: string;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  galleryLabels?: [string, string];
  cards: [
    { title: string; body: string },
    { title: string; body: string },
  ];
  subpage: {
    eyebrow: string;
    heroTitle: string;
    heroLead: string;
    deliverablesTitle: string;
    deliverables: { title: string; body: string }[];
    forWhoTitle: string;
    forWho: string[];
    referenceLink?: { label: string; href: string };
  };
}

export const SOLUTIONS: SolutionItem[] = [
  {
    id: "landing-pages",
    slug: "landing-pages",
    anchorId: "solucao-landing-pages",
    title: "Landing Pages",
    shortTitle: "Landing Pages",
    railMeta: "Presença forte e conversão",
    badge: "Conversão direta",
    headlineStrong: "Uma página clara que transforma visita em conversa.",
    headlineSoft:
      " Estruturamos copy, design e carregamento rápido para quem anuncia ou prospecta fechar mais clientes.",
    summary:
      "Páginas desenhadas sob medida para apresentar sua empresa com autoridade e levar o visitante direto para o WhatsApp ou agendamento.",
    image: "/previews/hero-landing.webp",
    imageAlt: "Preview da landing page Órion Elite desenvolvida pela equipe",
    cards: [
      {
        title: "Velocidade real no celular",
        body: "Imagens leves, código limpo e abertura rápida no 4G para não perder quem clicou no seu anúncio.",
      },
      {
        title: "Texto direto e fácil de ler",
        body: "Organizamos o que você vende para o cliente entender o valor em poucos segundos e chamar a equipe.",
      },
    ],
    subpage: {
      eyebrow: "Solução · Landing Pages",
      heroTitle: "Páginas feitas para vender com clareza desde o primeiro clique.",
      heroLead:
        "Criamos páginas institucionais e comerciais rápidas, responsivas e preparadas para transformar tráfego pago, orgânico ou prospecção ativa em pedidos de orçamento.",
      deliverablesTitle: "O que entra na entrega",
      deliverables: [
        {
          title: "Estrutura sob medida para o seu negócio",
          body: "Desenhamos cada seção em torno do que convence o seu cliente real, sem modelos genéricos reaproveitados.",
        },
        {
          title: "Performance e SEO técnico prontos",
          body: "Otimizamos imagens em WebP, metadados, contraste, acessibilidade e carregamento para notas altas no Google.",
        },
        {
          title: "Botões e caminhos claros de conversão",
          body: "Integramos WhatsApp com mensagem pré-preenchida, formulários objetivos ou link direto de agenda.",
        },
      ],
      forWhoTitle: "Quando faz sentido começar por aqui",
      forWho: [
        "Sua empresa ainda depende só do Instagram ou tem um site antigo que não passa confiança.",
        "Você investe em tráfego pago ou prospecção, mas sente que o link atual desperdiça cliques.",
        "Quer lançar uma oferta ou posicionar uma nova marca com agilidade.",
      ],
      referenceLink: {
        label: "Ver projeto publicado: Órion Elite",
        href: "https://oriontirocomarco.vercel.app/",
      },
    },
  },
  {
    id: "software-personalizado",
    slug: "software-personalizado",
    anchorId: "solucao-software-personalizado",
    title: "Software Personalizado",
    shortTitle: "Software Exclusivo",
    railMeta: "Sob medida para sua empresa",
    badge: "Exclusivo",
    headlineStrong: "Um sistema construído exatamente para o problema da sua operação.",
    headlineSoft:
      " Quando nenhuma ferramenta pronta encaixa no seu fluxo, desenhamos uma plataforma própria para o seu negócio.",
    summary:
      "Sistemas web exclusivos como plataformas de ensino, portais de clientes e ferramentas internas moldadas à regra da sua empresa.",
    image: "/previews/hero-ppg-dashboard.webp",
    imageAlt: "Tela inicial da Plataforma Pedro Gomide, software educacional sob medida",
    secondaryImage: "/previews/hero-ppg-akademia.webp",
    secondaryImageAlt: "Laboratório interativo de geometria 3D Akademia na Plataforma Pedro Gomide",
    galleryLabels: ["Painel pedagógico do aluno", "Laboratório interativo 3D (Akademia)"],
    cards: [
      {
        title: "Feito para a sua regra de negócio",
        body: "Em vez de adaptar sua equipe a um software engessado, o sistema nasce seguindo o jeito que você trabalha.",
      },
      {
        title: "Propriedade e evolução contínua",
        body: "Arquitetura moderna em nuvem, autenticação segura e base limpa para ganhar novos recursos conforme você cresce.",
      },
    ],
    subpage: {
      eyebrow: "Solução · Software Personalizado",
      heroTitle: "Software exclusivo quando sua operação precisa de algo único.",
      heroLead:
        "Projetamos plataformas web completas do zero, como áreas de membros, sistemas educacionais, portais de gestão e ferramentas internas desenhadas para o seu processo.",
      deliverablesTitle: "Como estruturamos projetos exclusivos",
      deliverables: [
        {
          title: "Mapeamento real de telas e fluxos",
          body: "Antes de escrever código, definimos quem usa o sistema, o que precisa acontecer em cada clique e o que fica fora da versão inicial.",
        },
        {
          title: "Interface clara e banco de dados seguro",
          body: "Login, permissões por perfil, controle de acesso e interface responsiva que sua equipe aprende a usar rápido.",
        },
        {
          title: "Publicação pronta para uso real",
          body: "Entregamos em ambiente de produção com domínio próprio, acompanhamento inicial e espaço aberto para novas fases.",
        },
      ],
      forWhoTitle: "Para quem faz sentido",
      forWho: [
        "Empresas que têm uma regra própria que planilhas e SaaS genéricos já não conseguem atender.",
        "Negócios de educação, consultoria ou serviços que querem uma plataforma própria com a própria marca.",
        "Operações que querem transformar um processo interno em produto digital.",
      ],
      referenceLink: {
        label: "Ver projeto publicado: Plataforma Pedro Gomide",
        href: "https://plataformapedrogomide.vercel.app/",
      },
    },
  },
  {
    id: "automacao-chatbots",
    slug: "automacao-chatbots",
    anchorId: "solucao-automacao-chatbots",
    title: "Automação & Chatbots",
    shortTitle: "Automação & Bots",
    railMeta: "Atendimento e triagem 24h",
    badge: "WhatsApp e fluxos",
    headlineStrong: "Sua empresa respondendo no primeiro minuto, todos os dias.",
    headlineSoft:
      " Fluxos no WhatsApp que acolhem o contato, tiram dúvidas frequentes e encaminham quem está pronto para fechar.",
    summary:
      "Atendimento automatizado, triagem comercial, agendamentos e avisos conectados diretamente à rotina do time.",
    image: "/previews/hero-software.webp",
    imageAlt: "Preview de agenda e automação de atendimento",
    cards: [
      {
        title: "Triagem automática no WhatsApp",
        body: "O cliente recebe resposta imediata, escolhe o assunto e já chega organizado para o vendedor ou atendente.",
      },
      {
        title: "Menos tarefa repetitiva na equipe",
        body: "Confirmações de horário, envios de resumo e retomadas de contato rodam sozinhos em segundo plano.",
      },
    ],
    subpage: {
      eyebrow: "Solução · Automação & Chatbots",
      heroTitle: "Atendimento rápido no WhatsApp sem sobrecarregar sua equipe.",
      heroLead:
        "Montamos fluxos de conversa e automações que respondem na hora, qualificam cada contato e mantêm sua agenda e seu comercial sempre em movimento.",
      deliverablesTitle: "O que implementamos",
      deliverables: [
        {
          title: "Recepção e triagem inteligente",
          body: "Identifica o interesse do cliente, responde dúvidas comuns e direciona casos complexos para um humano com contexto.",
        },
        {
          title: "Agendamento e lembretes automáticos",
          body: "Confirma horários, reduz faltas e envia alertas no momento certo para cliente e equipe.",
        },
        {
          title: "Registro automático dos contatos",
          body: "Cada conversa importante vira dado organizado para você saber quantos leads entraram e o que converteu.",
        },
      ],
      forWhoTitle: "Quando vale investir em automação",
      forWho: [
        "Você recebe mensagens fora do horário comercial e perde vendas por demora na resposta.",
        "A equipe gasta horas respondendo sempre as mesmas perguntas sobre preço, endereço ou disponibilidade.",
        "Contatos esfriam porque ninguém lembra de fazer follow-up no dia seguinte.",
      ],
    },
  },
  {
    id: "dashboards",
    slug: "dashboards",
    anchorId: "solucao-dashboards",
    title: "Dashboards",
    shortTitle: "Dashboards",
    railMeta: "Vendas, leads e caixa",
    badge: "Gestão visual",
    headlineStrong: "Os números da empresa claros sem cruzar cinco planilhas.",
    headlineSoft:
      " Painéis modulares de vendas, atendimentos, agenda e financeiro conectados aos dados que você já usa.",
    summary:
      "Acompanhamento direto de faturamento, funil comercial, origem de contatos e metas em desktop e celular.",
    image: "/previews/hero-dashboard.webp",
    imageAlt: "Preview de dashboard de acompanhamento comercial e financeiro",
    cards: [
      {
        title: "Módulos prontos adaptados a você",
        body: "Partimos de blocos validados de funil, caixa e metas para entregar rápido sem perder personalização.",
      },
      {
        title: "Decisão rápida no dia a dia",
        body: "Bata o olho no celular ou no computador e veja o que cresceu, o que travou e onde agir.",
      },
    ],
    subpage: {
      eyebrow: "Solução · Dashboards",
      heroTitle: "Painéis limpos para enxergar o que realmente importa na semana.",
      heroLead:
        "Transformamos dados espalhados em painéis objetivos de vendas, leads, agenda e financeiro, para você tomar decisão com segurança sem esperar relatório manual.",
      deliverablesTitle: "O que entregamos no seu painel",
      deliverables: [
        {
          title: "Indicadores escolhidos com você",
          body: "Sem poluição visual. Colocamos na tela principal apenas as métricas que movem o caixa e a operação.",
        },
        {
          title: "Filtros por período, equipe e origem",
          body: "Compare semanas, campanhas ou vendedores em dois cliques, sem fórmulas quebradas.",
        },
        {
          title: "Acesso seguro no computador e no celular",
          body: "Layout pensado para consulta rápida em reunião ou fora do escritório.",
        },
      ],
      forWhoTitle: "Indicado para quem",
      forWho: [
        "Fecha o mês sem saber exatamente de onde vieram os melhores clientes.",
        "Perde horas toda sexta-feira montando gráfico em planilha para acompanhar metas.",
        "Precisa dar visibilidade simples para sócios ou gestores.",
      ],
    },
  },
  {
    id: "cardapio-digital",
    slug: "cardapio-digital",
    anchorId: "solucao-cardapio-digital",
    title: "Cardápio Digital + 3D",
    shortTitle: "Cardápio + 3D",
    railMeta: "Pedido direto + 3D opcional",
    badge: "3D sob demanda",
    headlineStrong: "Cardápio ágil no celular com visualização 3D nos pratos estrela.",
    headlineSoft:
      " Base leve para o cliente escolher e pedir direto com você, usando 3D como opcional onde aumenta o apelo visual.",
    summary:
      "Experiência rápida pelo QR Code na mesa ou link da bio, mantendo a margem dos pedidos diretos com a casa.",
    image: "/previews/hero-cardapio.webp",
    imageAlt: "Preview de cardápio digital responsivo para restaurantes",
    cards: [
      {
        title: "Pedido direto sem comissão pesada",
        body: "O cliente monta o pedido no celular em segundos e finaliza direto no WhatsApp da sua operação.",
      },
      {
        title: "Modelagem 3D como adicional estratégico",
        body: "Você não precisa modelar o menu inteiro. O 3D entra nos carros-chefe que mais chamam atenção e elevam o ticket.",
      },
    ],
    subpage: {
      eyebrow: "Solução · Cardápio Digital + 3D",
      heroTitle: "Seu cardápio mais rápido, bonito e pronto para pedido direto.",
      heroLead:
        "Criamos uma vitrine mobile leve para restaurantes, hamburguerias e cafeterias receberem pedidos próprios, com a opção de incluir visualização 3D nos pratos principais.",
      deliverablesTitle: "Como funciona na prática",
      deliverables: [
        {
          title: "Navegação instantânea no celular",
          body: "Fotos otimizadas, categorias claras e escolha de adicionais sem travar no 4G.",
        },
        {
          title: "Pedido organizado no WhatsApp",
          body: "O resumo chega pronto com itens, observações e endereço, economizando tempo no balcão.",
        },
        {
          title: "Adicional 3D sob medida",
          body: "Destaque seus pratos assinatura com visualização interativa 3D opcional, sem travar a atualização diária do restante do menu.",
        },
      ],
      forWhoTitle: "Ideal para",
      forWho: [
        "Restaurantes e hamburguerias que querem fortalecer o canal próprio além dos aplicativos de entrega.",
        "Casas com QR Code na mesa que hoje abrem um PDF pesado e difícil de ler no celular.",
        "Marcas de gastronomia que querem diferenciar visualmente seus pratos principais.",
      ],
    },
  },
];

export interface ProjectTile {
  name: string;
  subtitle: string;
  tag: string;
  href: string;
  external: boolean;
}

export const PROJECTS_STRIP: ProjectTile[] = [
  {
    name: "Órion Elite",
    subtitle: "Clube de Tiro com Arco da Paraíba",
    tag: "Em produção",
    href: "https://oriontirocomarco.vercel.app/",
    external: true,
  },
  {
    name: "Plataforma Pedro Gomide",
    subtitle: "Software educacional ENEM sob medida",
    tag: "Em produção",
    href: "https://plataformapedrogomide.vercel.app/",
    external: true,
  },
  {
    name: "Cardápio Digital + 3D",
    subtitle: "Vitrine mobile para food service",
    tag: "Demonstração",
    href: "/solucoes/cardapio-digital",
    external: false,
  },
  {
    name: "Dashboards Modulares",
    subtitle: "Painel comercial, leads e caixa",
    tag: "Demonstração",
    href: "/solucoes/dashboards",
    external: false,
  },
];

export const MANIFESTO_SEGMENTS = [
  { text: "A", accent: false },
  { text: "maioria", accent: false },
  { text: "das", accent: false },
  { text: "empresas", accent: false },
  { text: "não", accent: false },
  { text: "precisa", accent: false },
  { text: "de", accent: false },
  { text: "um", accent: false },
  { text: "projeto", accent: false },
  { text: "demorado", accent: false },
  { text: "e", accent: false },
  { text: "complicado.", accent: false },
  { text: "Precisa", accent: false },
  { text: "de", accent: false },
  { text: "produtos", accent: true },
  { text: "bem", accent: true },
  { text: "feitos,", accent: true },
  { text: "rápidos", accent: false },
  { text: "de", accent: false },
  { text: "colocar", accent: false },
  { text: "no", accent: false },
  { text: "ar", accent: false },
  { text: "e", accent: false },
  { text: "pensados", accent: false },
  { text: "para", accent: false },
  { text: "gerar", accent: true },
  { text: "resultado", accent: true },
  { text: "em", accent: false },
  { text: "vendas,", accent: false },
  { text: "atendimento", accent: false },
  { text: "e", accent: false },
  { text: "gestão.", accent: false },
];

export const PROCESS_STAGES = [
  {
    stage: "Etapa 1",
    title: "Diagnóstico e primeira versão",
    items: [
      "Entendemos onde sua operação trava hoje e qual solução traz retorno mais rápido.",
      "Fechamos escopo, prioridades e visual alinhado à sua marca.",
      "Você já navega em uma primeira versão real por link de prévia.",
    ],
  },
  {
    stage: "Etapa 2",
    title: "Integração e ajuste fino",
    items: [
      "Ligamos WhatsApp, formulários, banco de dados ou regras exclusivas do seu negócio.",
      "Ajustamos textos, velocidade no celular e detalhes de uso junto com você.",
      "Testamos cada fluxo antes de abrir para o público.",
    ],
  },
  {
    stage: "Etapa 3",
    title: "Publicação e escala contínua",
    items: [
      "Colocamos tudo no ar no seu domínio com monitoramento e desempenho otimizado.",
      "Entregamos uma base limpa e simples para sua equipe operar no dia a dia.",
      "Deixamos espaço pronto para evoluir e conectar novas frentes quando quiser.",
    ],
  },
];

export const CAPABILITIES_MINI = [
  {
    title: "Escopo enxuto",
    body: "Definimos o que gera resultado primeiro para colocar seu produto no ar sem atrasos.",
  },
  {
    title: "Design com clareza",
    body: "Hierarquia visual limpa, leitura agradável e atenção real aos detalhes de interface.",
  },
  {
    title: "Rápido em qualquer tela",
    body: "Código leve e imagens otimizadas para abrir bem tanto no computador quanto no celular.",
  },
  {
    title: "Exclusivo quando precisa",
    body: "De uma landing direta a um software feito só para a sua empresa, tudo na mesma qualidade.",
  },
];

export const DARK_PILLARS = [
  {
    title: "Feito para a sua realidade",
    body: "Cada projeto parte do jeito que sua empresa vende e atende, sem empurrar funções que ninguém usa.",
  },
  {
    title: "Qualidade visível",
    body: "Cuidamos do texto, do acabamento visual e da velocidade para sua marca transmitir confiança imediata.",
  },
  {
    title: "Entrega por etapas",
    body: "Você acompanha a evolução de perto em links reais, sem ficar semanas no escuro esperando o fim.",
  },
  {
    title: "Base pronta para crescer",
    body: "Comece resolvendo uma dor hoje e expanda para novas páginas, automações ou módulos amanhã.",
  },
  {
    title: "Contato direto com quem faz",
    body: "Sem intermediários. Você conversa direto com quem projeta, programa e mantém seu produto no ar.",
  },
];

export const FAQ_ITEMS = [
  {
    q: "Por onde faz mais sentido começar com a lastral?",
    a: "Começamos pelo gargalo mais urgente. Se falta presença forte para converter anúncios e indicações, fazemos sua Landing Page. Se o atendimento no WhatsApp está travando vendas, começamos por Automação. E se sua empresa tem uma regra própria que nenhuma ferramenta atende, desenhamos um Software Personalizado.",
  },
  {
    q: "Quanto tempo leva para colocar o projeto no ar?",
    a: "O prazo varia conforme o tamanho do escopo. Landing pages e cardápios mais diretos costumam ficar prontos em poucos dias. Softwares personalizados e automações completas rodam em etapas curtas, sempre com prévia navegável logo no início.",
  },
  {
    q: "Vocês desenvolvem software exclusivo do zero?",
    a: "Sim. Quando uma ferramenta pronta não resolve o seu fluxo, construímos o sistema sob medida para a sua empresa, com login, painel e regras próprias, como fizemos na Plataforma Pedro Gomide.",
  },
  {
    q: "No Cardápio Digital, preciso fazer 3D de todos os pratos?",
    a: "Não. A base do cardápio funciona de forma leve para todo o menu. O 3D entra como opcional nos pratos principais que mais chamam atenção e ajudam a aumentar o pedido médio.",
  },
  {
    q: "Os projetos mostrados na página estão realmente no ar?",
    a: "Sim. Tanto o site do Clube Órion Elite quanto a Plataforma Pedro Gomide estão publicados e podem ser abertos direto pelos links desta página.",
  },
];
